const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./authRoutes');
const categoryRoutes = require('./categoryRoutes');
const postRoutes = require('./postRoutes');
const tourRoutes = require('./tourRoutes');
const bookingRoutes = require('./bookingRoutes');
const subscriberRoutes = require('./subscriberRoutes');

// Public API routes
router.use('/categories', categoryRoutes.public);
router.use('/posts', postRoutes.public);
router.use('/tours', tourRoutes.public);
router.use('/bookings', bookingRoutes.public);
router.use('/subscriptions', subscriberRoutes.public);

// Admin API routes
router.use('/admin', authRoutes);
router.use('/admin/categories', categoryRoutes.admin);
router.use('/admin/posts', postRoutes.admin);
router.use('/admin/tours', tourRoutes.admin);
router.use('/admin/bookings', bookingRoutes.admin);
router.use('/admin/subscribers', subscriberRoutes.admin);

module.exports = router;