const express = require('express');
const { body } = require('express-validator');
const { 
  getTours, 
  getTourById, 
  getAdminTours, 
  createTour, 
  updateTour, 
  deleteTour 
} = require('../controllers/tourController');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');

// Create separate routers for public and admin routes
const publicRouter = express.Router();
const adminRouter = express.Router();

// Validation rules
const tourValidation = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 5, max: 100 })
    .withMessage('Name must be between 5 and 100 characters'),
  body('description')
    .notEmpty()
    .withMessage('Description is required'),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('durationDays')
    .notEmpty()
    .withMessage('Duration is required')
    .isInt({ min: 1 })
    .withMessage('Duration must be a positive integer')
];

// Public routes
publicRouter.get('/', getTours);
publicRouter.get('/:id', getTourById);

// Admin routes (protected)
adminRouter.use(protect); // Apply auth middleware to all admin routes
adminRouter.get('/', getAdminTours);
adminRouter.post('/', validateRequest(tourValidation), createTour);
adminRouter.put('/:id', validateRequest(tourValidation), updateTour);
adminRouter.delete('/:id', deleteTour);

module.exports = {
  public: publicRouter,
  admin: adminRouter
};