const { Tour } = require('../models');

/**
 * @desc    Get all tours
 * @route   GET /api/v1/tours
 * @access  Public
 */
const getTours = async (req, res) => {
  try {
    const tours = await Tour.findAll({
      attributes: ['id', 'name', 'description', 'price', 'durationDays', 'bannerImageUrl']
    });
    
    res.json(tours);
  } catch (error) {
    console.error('Get tours error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching tours'
      }
    });
  }
};

/**
 * @desc    Get a single tour by ID
 * @route   GET /api/v1/tours/:id
 * @access  Public
 */
const getTourById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const tour = await Tour.findByPk(id);
    
    if (!tour) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested tour could not be found'
        }
      });
    }
    
    res.json(tour);
  } catch (error) {
    console.error('Get tour by ID error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching the tour'
      }
    });
  }
};

/**
 * @desc    Get all tours (admin)
 * @route   GET /api/v1/admin/tours
 * @access  Private
 */
const getAdminTours = async (req, res) => {
  try {
    const tours = await Tour.findAll();
    
    res.json(tours);
  } catch (error) {
    console.error('Get admin tours error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching tours'
      }
    });
  }
};

/**
 * @desc    Create a new tour
 * @route   POST /api/v1/admin/tours
 * @access  Private
 */
const createTour = async (req, res) => {
  try {
    const { name, description, itinerary, price, durationDays, bannerImageUrl } = req.body;
    
    // Create new tour
    const tour = await Tour.create({
      name,
      description,
      itinerary,
      price,
      durationDays,
      bannerImageUrl
    });
    
    res.status(201).json(tour);
  } catch (error) {
    console.error('Create tour error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while creating the tour'
      }
    });
  }
};

/**
 * @desc    Update a tour
 * @route   PUT /api/v1/admin/tours/:id
 * @access  Private
 */
const updateTour = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, itinerary, price, durationDays, bannerImageUrl } = req.body;
    
    // Find tour
    const tour = await Tour.findByPk(id);
    if (!tour) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested tour could not be found'
        }
      });
    }
    
    // Update tour
    await tour.update({
      name,
      description,
      itinerary,
      price,
      durationDays,
      bannerImageUrl
    });
    
    res.json(tour);
  } catch (error) {
    console.error('Update tour error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while updating the tour'
      }
    });
  }
};

/**
 * @desc    Delete a tour
 * @route   DELETE /api/v1/admin/tours/:id
 * @access  Private
 */
const deleteTour = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find tour
    const tour = await Tour.findByPk(id);
    if (!tour) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested tour could not be found'
        }
      });
    }
    
    // Delete tour
    await tour.destroy();
    
    res.status(200).json({ message: 'Tour deleted successfully' });
  } catch (error) {
    console.error('Delete tour error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while deleting the tour'
      }
    });
  }
};

module.exports = {
  getTours,
  getTourById,
  getAdminTours,
  createTour,
  updateTour,
  deleteTour
};