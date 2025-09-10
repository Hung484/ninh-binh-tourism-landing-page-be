const { Subscriber } = require('../models');

/**
 * @desc    Subscribe to newsletter
 * @route   POST /api/v1/subscriptions
 * @access  Public
 */
const subscribe = async (req, res) => {
  try {
    const { email } = req.body;
    
    // Check if email is already subscribed
    const existingSubscriber = await Subscriber.findOne({ where: { email } });
    if (existingSubscriber) {
      return res.status(400).json({
        error: {
          code: 'VAL-001',
          message: 'Validation Failed',
          details: 'This email is already subscribed to our newsletter'
        }
      });
    }
    
    // Create new subscriber
    await Subscriber.create({ email });
    
    res.status(201).json({
      message: 'Subscription successful'
    });
  } catch (error) {
    console.error('Subscribe error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while processing your subscription'
      }
    });
  }
};

/**
 * @desc    Get all subscribers (admin)
 * @route   GET /api/v1/admin/subscribers
 * @access  Private
 */
const getSubscribers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    
    const { count, rows: subscribers } = await Subscriber.findAndCountAll({
      order: [['subscribedAt', 'DESC']],
      limit,
      offset
    });
    
    res.json({
      items: subscribers,
      page,
      limit,
      totalItems: count,
      totalPages: Math.ceil(count / limit)
    });
  } catch (error) {
    console.error('Get subscribers error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching subscribers'
      }
    });
  }
};

/**
 * @desc    Delete a subscriber
 * @route   DELETE /api/v1/admin/subscribers/:id
 * @access  Private
 */
const deleteSubscriber = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find subscriber
    const subscriber = await Subscriber.findByPk(id);
    if (!subscriber) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested subscriber could not be found'
        }
      });
    }
    
    // Delete subscriber
    await subscriber.destroy();
    
    res.status(200).json({ message: 'Subscriber deleted successfully' });
  } catch (error) {
    console.error('Delete subscriber error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while deleting the subscriber'
      }
    });
  }
};

module.exports = {
  subscribe,
  getSubscribers,
  deleteSubscriber
};