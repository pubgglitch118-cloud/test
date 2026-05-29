function errorHandler(error, req, res, next) {
  console.error('[ERROR]', error);
  if (res.headersSent) return next(error);
  return res.status(error.statusCode || 500).json({
    error: error.publicMessage || 'Internal server error.'
  });
}

module.exports = { errorHandler };