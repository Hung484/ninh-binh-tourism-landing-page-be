const jwt = require('jsonwebtoken');
const { AdminUser } = require('../models');

/**
 * Generate a JWT token for an admin user
 * @param {Object} user - AdminUser model instance
 * @returns {String} JWT token
 */
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

/**
 * @desc    Login admin user
 * @route   POST /api/v1/admin/login
 * @access  Public
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Check if user exists
    const user = await AdminUser.findOne({ where: { username } });
    if (!user) {
      return res.status(401).json({
        error: {
          code: 'AUTH-001',
          message: 'Invalid credentials',
          details: 'The provided username or password is incorrect'
        }
      });
    }
    
    // Check password
    const isMatch = await user.checkPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        error: {
          code: 'AUTH-001',
          message: 'Invalid credentials',
          details: 'The provided username or password is incorrect'
        }
      });
    }
    
    // Return JWT token
    res.json({
      token: generateToken(user)
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred during login'
      }
    });
  }
};

/**
 * @desc    Get current admin user profile
 * @route   GET /api/v1/admin/profile
 * @access  Private
 */
const getProfile = async (req, res) => {
  try {
    res.json({
      id: req.user.id,
      username: req.user.username,
      createdAt: req.user.createdAt
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching profile'
      }
    });
  }
};

module.exports = {
  login,
  getProfile
};