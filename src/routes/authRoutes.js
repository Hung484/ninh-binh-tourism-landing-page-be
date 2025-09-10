const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { login, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');

// Validation rules
const loginValidation = [
  body('username')
    .notEmpty()
    .withMessage('Username is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Routes
router.post('/login', validateRequest(loginValidation), login);
router.get('/profile', protect, getProfile);

module.exports = router;