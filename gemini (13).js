const express = require('express');
const { z } = require('zod');
const { query } = require('../lib/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const messageSchema = z.object({
  text: z.string().trim().min(1).max(4000),
  locale: z.string().trim().min(2).max(10).optional().default('en')
});

function mapMessage(row) {
  return {
    id: row.id,
    role: row.role,
    type: row.type,
    text: row.body,
    locale: row.locale,
    timestamp: row.created_at
  };
}

async function ensureIntro(userId, locale = 'en') {
  const existing = await query(
    `SELECT id FROM chat_messages WHERE user_id = $1 LIMIT 1`,
    [userId]
  );

  if (!existing.rows.length) {
    await query(
      `INSERT INTO chat_messages (user_id, role, type, body, locale)
       VALUES ($1, 'system', 'intro', NULL, $2)`,
      [userId, locale]
    );
  }
}

router.use(requireAuth);

router.get('/messages', async (req, res, next) => {
  try {
    const locale = String(req.query.locale || 'en');
    await ensureIntro(req.user.id, locale);
    const result = await query(
      `SELECT id, role, type, body, locale, created_at
       FROM chat_messages
       WHERE user_id = $1
       ORDER BY created_at ASC`,
      [req.user.id]
    );

    return res.json({ messages: result.rows.map(mapMessage) });
  } catch (error) {
    return next(error);
  }
});

router.post('/messages', async (req, res, next) => {
  try {
    const data = messageSchema.parse(req.body || {});
    await ensureIntro(req.user.id, data.locale);

    const result = await query(
      `INSERT INTO chat_messages (user_id, role, type, body, locale)
       VALUES ($1, 'user', 'text', $2, $3)
       RETURNING id, role, type, body, locale, created_at`,
      [req.user.id, data.text, data.locale]
    );

    return res.status(201).json({ message: mapMessage(result.rows[0]) });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid message.' });
    }
    return next(error);
  }
});

router.delete('/messages', async (req, res, next) => {
  try {
    await query(`DELETE FROM chat_messages WHERE user_id = $1`, [req.user.id]);
    await ensureIntro(req.user.id, 'en');
    return res.json({ success: true });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;