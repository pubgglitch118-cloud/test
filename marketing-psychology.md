const { env } = require('../config/env');
const { verifyAccessToken } = require('../utils/tokens');
const { query } = require('../lib/db');

async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[env.ACCESS_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const payload = verifyAccessToken(token);
    const result = await query(
      `SELECT id, name, email, provider, is_active
       FROM users
       WHERE id = $1
       LIMIT 1`,
      [payload.sub]
    );

    const user = result.rows[0];
    if (!user || !user.is_active) {
      return res.status(401).json({ error: 'Invalid session.' });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired session.' });
  }
}

module.exports = { requireAuth };