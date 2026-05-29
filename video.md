const express = require('express');
const bcrypt = require('bcryptjs');
const { z } = require('zod');
const { OAuth2Client } = require('google-auth-library');
const { query, withTransaction } = require('../lib/db');
const { env } = require('../config/env');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  parseExpiresAt
} = require('../utils/tokens');
const { setAuthCookies, clearAuthCookies } = require('../utils/cookies');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

const registerSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(190),
  password: z.string().min(8).max(120),
  remember: z.boolean().optional().default(true)
});

const loginSchema = z.object({
  email: z.string().email().max(190),
  password: z.string().min(8).max(120),
  remember: z.boolean().optional().default(false)
});

const googleSchema = z.object({
  credential: z.string().min(20),
  remember: z.boolean().optional().default(true)
});

const resetSchema = z.object({
  email: z.string().email().max(190)
});

function sanitizeUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    provider: row.provider
  };
}

async function createSessionAndRespond({ res, user, remember, userAgent, ipAddress }) {
  const accessToken = signAccessToken(user);

  const sessionRecord = await query(
    `INSERT INTO refresh_sessions (user_id, token_hash, user_agent, ip_address, expires_at)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [user.id, 'temp', userAgent || null, ipAddress || null, new Date(Date.now() + (remember ? 30 : 7) * 24 * 60 * 60 * 1000)]
  );

  const sessionId = sessionRecord.rows[0].id;
  const refreshToken = signRefreshToken(user, sessionId);
  const refreshHash = hashToken(refreshToken);
  const refreshExpiry = parseExpiresAt(refreshToken);

  await query(
    `UPDATE refresh_sessions
     SET token_hash = $1, expires_at = $2
     WHERE id = $3`,
    [refreshHash, refreshExpiry, sessionId]
  );

  setAuthCookies(res, accessToken, refreshToken);
  return res.json({ user: sanitizeUser(user) });
}

router.get('/me', requireAuth, async (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
});

router.post('/register', async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body || {});
    const existing = await query(`SELECT id, provider FROM users WHERE email = $1 LIMIT 1`, [data.email.toLowerCase()]);
    if (existing.rows[0]) {
      return res.status(409).json({ error: 'Email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(data.password, 12);
    const result = await query(
      `INSERT INTO users (name, email, password_hash, provider)
       VALUES ($1, $2, $3, 'email')
       RETURNING id, name, email, provider`,
      [data.name.trim(), data.email.toLowerCase(), passwordHash]
    );

    const user = result.rows[0];
    return createSessionAndRespond({
      res,
      user,
      remember: data.remember,
      userAgent: req.get('user-agent'),
      ipAddress: req.ip
    });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid registration data.' });
    }
    return next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body || {});
    const result = await query(
      `SELECT id, name, email, provider, password_hash, is_active
       FROM users
       WHERE email = $1
       LIMIT 1`,
      [data.email.toLowerCase()]
    );

    const user = result.rows[0];
    if (!user || !user.password_hash || !user.is_active) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(data.password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    return createSessionAndRespond({
      res,
      user,
      remember: data.remember,
      userAgent: req.get('user-agent'),
      ipAddress: req.ip
    });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid login data.' });
    }
    return next(error);
  }
});

router.post('/google', async (req, res, next) => {
  try {
    const data = googleSchema.parse(req.body || {});
    const ticket = await googleClient.verifyIdToken({
      idToken: data.credential,
      audience: env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    if (!payload?.email || !payload?.sub || !payload.email_verified) {
      return res.status(401).json({ error: 'Google account verification failed.' });
    }

    const email = payload.email.toLowerCase();
    const name = payload.name || email.split('@')[0];
    const googleSub = payload.sub;

    const user = await withTransaction(async (client) => {
      const existing = await client.query(
        `SELECT id, name, email, provider, google_sub
         FROM users
         WHERE email = $1 OR google_sub = $2
         LIMIT 1`,
        [email, googleSub]
      );

      if (existing.rows[0]) {
        const updated = await client.query(
          `UPDATE users
           SET google_sub = COALESCE(google_sub, $1),
               provider = 'google',
               name = COALESCE(NULLIF(name, ''), $2)
           WHERE id = $3
           RETURNING id, name, email, provider`,
          [googleSub, name, existing.rows[0].id]
        );
        return updated.rows[0];
      }

      const inserted = await client.query(
        `INSERT INTO users (name, email, google_sub, provider)
         VALUES ($1, $2, $3, 'google')
         RETURNING id, name, email, provider`,
        [name, email, googleSub]
      );
      return inserted.rows[0];
    });

    return createSessionAndRespond({
      res,
      user,
      remember: data.remember,
      userAgent: req.get('user-agent'),
      ipAddress: req.ip
    });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid Google login request.' });
    }
    return next(error);
  }
});

router.post('/refresh', async (req, res, next) => {
  try {
    const token = req.cookies?.[env.REFRESH_COOKIE_NAME];
    if (!token) {
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Refresh token is missing.' });
    }

    const payload = verifyRefreshToken(token);
    const hashed = hashToken(token);

    const sessionResult = await query(
      `SELECT rs.id, rs.user_id, rs.expires_at, rs.revoked_at,
              u.name, u.email, u.provider, u.is_active
       FROM refresh_sessions rs
       JOIN users u ON u.id = rs.user_id
       WHERE rs.id = $1 AND rs.token_hash = $2
       LIMIT 1`,
      [payload.sid, hashed]
    );

    const session = sessionResult.rows[0];
    if (!session || session.revoked_at || !session.is_active || new Date(session.expires_at) < new Date()) {
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Refresh token is invalid.' });
    }

    const user = sanitizeUser(session);
    const accessToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user, session.id);

    await query(
      `UPDATE refresh_sessions
       SET token_hash = $1, expires_at = $2
       WHERE id = $3`,
      [hashToken(newRefreshToken), parseExpiresAt(newRefreshToken), session.id]
    );

    setAuthCookies(res, accessToken, newRefreshToken);
    return res.json({ user });
  } catch (error) {
    clearAuthCookies(res);
    return res.status(401).json({ error: 'Could not refresh session.' });
  }
});

router.post('/logout', async (req, res, next) => {
  try {
    const token = req.cookies?.[env.REFRESH_COOKIE_NAME];
    if (token) {
      try {
        const payload = verifyRefreshToken(token);
        await query(
          `UPDATE refresh_sessions
           SET revoked_at = NOW()
           WHERE id = $1`,
          [payload.sid]
        );
      } catch (error) {
        // ignore invalid token during logout
      }
    }

    clearAuthCookies(res);
    return res.json({ success: true });
  } catch (error) {
    return next(error);
  }
});

router.post('/reset-request', async (req, res, next) => {
  try {
    resetSchema.parse(req.body || {});
    return res.json({ success: true, message: 'If the email exists, a reset message will be sent.' });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid email.' });
    }
    return next(error);
  }
});

module.exports = router;