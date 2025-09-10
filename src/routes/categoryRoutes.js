const express = require('express');
const { body } = require('express-validator');
const { 
  getCategories, 
  getAdminCategories, 
  createCategory, 
  updateCategory, 
  deleteCategory 
} = require('../controllers/categoryController');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');

// Create separate routers for public and admin routes
const publicRouter = express.Router();
const adminRouter = express.Router();

// Validation rules
const categoryValidation = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('slug')
    .notEmpty()
    .withMessage('Slug is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Slug must be between 2 and 100 characters')
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage('Slug must be in a valid format (e.g., "category-name")')
];

// Public routes
publicRouter.get('/', getCategories);

// Admin routes (protected)
adminRouter.use(protect); // Apply auth middleware to all admin routes
adminRouter.get('/', getAdminCategories);
adminRouter.post('/', validateRequest(categoryValidation), createCategory);
adminRouter.put('/:id', validateRequest(categoryValidation), updateCategory);
adminRouter.delete('/:id', deleteCategory);

module.exports = {
  public: publicRouter,
  admin: adminRouter
};