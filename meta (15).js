const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const { env } = require('./config/env');
const { pool } = require('./lib/db');
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
const oauthRoutes = require('./routes/oauth');
const { errorHandler } = require('./middleware/error-handler');

const app = express();
const projectRoot = path.resolve(__dirname, '..', '..');

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again later.' }
});

app.get('/api/health', async (req, res, next) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok' });
  } catch (error) {
    return next(error);
  }
});

app.use('/api', apiLimiter);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/oauth', oauthRoutes);

// Explicit frontend files only - do not expose backend source or sensitive files.
app.get(['/', '/index.html', '/main.html'], (req, res) => {
  res.sendFile(path.join(projectRoot, 'index.html'));
});

app.get('/login.html', (req, res) => {
  res.sendFile(path.join(projectRoot, 'login.html'));
});

app.get('/contact/index.html', (req, res) => {
  res.sendFile(path.join(projectRoot, 'contact', 'index.html'));
});

app.get('/login/index.html', (req, res) => {
  res.sendFile(path.join(projectRoot, 'login', 'index.html'));
});

app.get('/uploads/:file', (req, res) => {
  return res.status(404).send('Not found');
});

app.use((req, res) => {
  return res.status(404).json({ error: 'Not found.' });
});

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`Tenvora backend listening on http://localhost:${env.PORT}`);
});