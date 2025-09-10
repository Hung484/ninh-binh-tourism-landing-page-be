/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  // Default error response
  const error = {
    code: 'SERVER-001',
    message: 'Internal Server Error',
    details: 'An unexpected error occurred on the server'
  };
  
  // HTTP status - default 500
  let statusCode = 500;
  
  // Handle Sequelize validation errors
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    statusCode = 400;
    error.code = 'VAL-001';
    error.message = 'Validation Failed';
    error.details = err.errors.map(e => e.message).join(', ');
  }
  
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    error.code = 'AUTH-001';
    error.message = 'Authentication Failed';
    error.details = err.message;
  }
  
  // Send the response
  res.status(statusCode).json({ error });
};

module.exports = errorHandler;