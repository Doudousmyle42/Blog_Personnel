const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  // Erreur Mongoose - validation
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      message: messages[0],
      code: 'VALIDATION_ERROR',
      errors: messages
    });
  }

  // Erreur Mongoose - doublon
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).json({
      message: `${field} déjà utilisé`,
      code: 'DUPLICATE_KEY',
      field: field
    });
  }

  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      message: 'Token invalide',
      code: 'JWT_ERROR'
    });
  }

  // Erreur par défaut
  const statusCode = err.status || 500;
  const message = err.message || 'Erreur serveur interne';

  res.status(statusCode).json({
    message: message,
    code: err.code || 'INTERNAL_ERROR',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export default errorHandler;
