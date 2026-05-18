// Global error handler middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Database errors
  if (err.message.includes('Database error')) {
    return res.status(500).json({
      error: 'Database error',
      message: 'An error occurred while processing your request',
    });
  }

  // Validation errors
  if (err.message.includes('Validation error')) {
    return res.status(400).json({
      error: 'Validation error',
      message: err.message,
    });
  }

  // Email already exists
  if (err.message.includes('Email already exists')) {
    return res.status(409).json({
      error: 'Conflict',
      message: 'Email already exists',
    });
  }

  // Default error
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
};

module.exports = errorHandler;
