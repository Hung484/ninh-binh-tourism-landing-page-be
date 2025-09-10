const jwt = require('jsonwebtoken');
const { AdminUser } = require('../models');

/**
 * Middleware to protect routes that require authentication
 */
const protect = async (req, res, next) => {
  let token;
  
  // Check if auth header exists and has the correct format
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token from auth header
      token = req.headers.authorization.split(' ')[1];
      
      // Verify the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Find the admin user (exclude password)
      req.user = await AdminUser.findByPk(decoded.id, {
        attributes: { exclude: ['passwordHash'] }
      });
      
      if (!req.user) {
        return res.status(401).json({
          error: {
            code: 'AUTH-001',
            message: 'Not authorized, user not found',
            details: 'The token is valid but the user no longer exists'
          }
        });
      }
      
      next();
    } catch (error) {
      console.error('Auth middleware error:', error);
      return res.status(401).json({
        error: {
          code: 'AUTH-001',
          message: 'Not authorized, token failed',
          details: 'The provided authentication token is invalid or expired'
        }
      });
    }
  }
  
  if (!token) {
    return res.status(401).json({
      error: {
        code: 'AUTH-001',
        message: 'Not authorized, no token',
        details: 'This endpoint requires authentication. Please provide a valid token.'
      }
    });
  }
};

module.exports = { protect };