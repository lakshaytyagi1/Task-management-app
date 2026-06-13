export function notFound(req, res, next) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  if (err.code === 11000) {
    return res.status(409).json({ message: 'That email is already registered' });
  }

  if (err.name === 'ValidationError') {
    const first = Object.values(err.errors)[0];
    return res.status(400).json({ message: first?.message || 'Validation failed' });
  }

  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  if (status === 500) {
    console.error(err);
  }
  res.status(status).json({ message: err.message || 'Something went wrong' });
}
