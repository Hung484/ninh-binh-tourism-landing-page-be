const express = require('express');
const { body } = require('express-validator');
const { 
  createBooking, 
  getAdminBookings, 
  getBookingById, 
  updateBookingStatus 
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');

// Create separate routers for public and admin routes
const publicRouter = express.Router();
const adminRouter = express.Router();

// Validation rules
const bookingValidation = [
  body('customerName')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('customerEmail')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email address'),
  body('customerPhone')
    .notEmpty()
    .withMessage('Phone number is required')
    .isLength({ min: 5, max: 20 })
    .withMessage('Phone number must be between 5 and 20 characters'),
  body('numberOfGuests')
    .notEmpty()
    .withMessage('Number of guests is required')
    .isInt({ min: 1 })
    .withMessage('Number of guests must be at least 1'),
  body('bookingDate')
    .notEmpty()
    .withMessage('Booking date is required')
    .isDate()
    .withMessage('Must be a valid date')
    .custom((value) => {
      const today = new Date().toISOString().split('T')[0];
      return value >= today;
    })
    .withMessage('Booking date must be today or in the future'),
  body('tourId')
    .notEmpty()
    .withMessage('Tour ID is required')
    .isInt()
    .withMessage('Tour ID must be a number')
];

const bookingStatusValidation = [
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['Pending', 'Confirmed', 'Cancelled'])
    .withMessage('Status must be one of: Pending, Confirmed, Cancelled')
];

// Public routes
publicRouter.post('/', validateRequest(bookingValidation), createBooking);

// Admin routes (protected)
adminRouter.use(protect); // Apply auth middleware to all admin routes
adminRouter.get('/', getAdminBookings);
adminRouter.get('/:id', getBookingById);
adminRouter.put('/:id', validateRequest(bookingStatusValidation), updateBookingStatus);

module.exports = {
  public: publicRouter,
  admin: adminRouter
};