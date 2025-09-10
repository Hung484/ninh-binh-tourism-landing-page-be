const express = require('express');
const { body } = require('express-validator');
const { 
  getPosts, 
  getPostBySlug, 
  getAdminPosts, 
  getPostById, 
  createPost, 
  updatePost, 
  deletePost 
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');

// Create separate routers for public and admin routes
const publicRouter = express.Router();
const adminRouter = express.Router();

// Validation rules
const postValidation = [
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 5, max: 200 })
    .withMessage('Title must be between 5 and 200 characters'),
  body('slug')
    .notEmpty()
    .withMessage('Slug is required')
    .isLength({ min: 5, max: 200 })
    .withMessage('Slug must be between 5 and 200 characters')
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage('Slug must be in a valid format (e.g., "post-title")'),
  body('content')
    .notEmpty()
    .withMessage('Content is required'),
  body('categoryId')
    .notEmpty()
    .withMessage('Category is required')
    .isInt()
    .withMessage('Category ID must be a number')
];

// Public routes
publicRouter.get('/', getPosts);
publicRouter.get('/:slug', getPostBySlug);

// Admin routes (protected)
adminRouter.use(protect); // Apply auth middleware to all admin routes
adminRouter.get('/', getAdminPosts);
adminRouter.get('/:id', getPostById);
adminRouter.post('/', validateRequest(postValidation), createPost);
adminRouter.put('/:id', validateRequest(postValidation), updatePost);
adminRouter.delete('/:id', deletePost);

module.exports = {
  public: publicRouter,
  admin: adminRouter
};