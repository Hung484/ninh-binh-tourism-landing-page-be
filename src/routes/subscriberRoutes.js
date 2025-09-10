const express = require('express');
const { body } = require('express-validator');
const { 
  subscribe, 
  getSubscribers, 
  deleteSubscriber 
} = require('../controllers/subscriberController');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');

// Create separate routers for public and admin routes
const publicRouter = express.Router();
const adminRouter = express.Router();

// Validation rules
const subscribeValidation = [
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email address')
];

// Public routes
publicRouter.post('/', validateRequest(subscribeValidation), subscribe);

// Admin routes (protected)
adminRouter.use(protect); // Apply auth middleware to all admin routes
adminRouter.get('/', getSubscribers);
adminRouter.delete('/:id', deleteSubscriber);

module.exports = {
  public: publicRouter,
  admin: adminRouter
};