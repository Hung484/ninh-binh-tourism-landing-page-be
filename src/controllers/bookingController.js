const { Booking, Tour } = require('../models');
const { sendBookingCreatedEvent, sendBookingStatusUpdatedEvent } = require('../utils/events');

/**
 * @desc    Create a new booking
 * @route   POST /api/v1/bookings
 * @access  Public
 */
const createBooking = async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, numberOfGuests, bookingDate, tourId } = req.body;
    
    // Check if tour exists
    const tour = await Tour.findByPk(tourId);
    if (!tour) {
      return res.status(400).json({
        error: {
          code: 'VAL-001',
          message: 'Validation Failed',
          details: 'The specified tour does not exist'
        }
      });
    }
    
    // Create booking
    const booking = await Booking.create({
      customerName,
      customerEmail,
      customerPhone,
      numberOfGuests,
      bookingDate,
      tourId,
      status: 'Pending'
    });
    
    // Send event for notification
    await sendBookingCreatedEvent({
      bookingId: booking.id,
      customerName: booking.customerName,
      customerEmail: booking.customerEmail,
      tour: {
        id: tour.id,
        name: tour.name
      },
      bookingDate: booking.bookingDate
    });
    
    res.status(201).json({
      message: 'Booking successful',
      booking: {
        id: booking.id,
        status: booking.status,
        bookingDate: booking.bookingDate
      }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while creating the booking'
      }
    });
  }
};

/**
 * @desc    Get all bookings (admin)
 * @route   GET /api/v1/admin/bookings
 * @access  Private
 */
const getAdminBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const status = req.query.status || null;
    
    // Build where clause if status filter is provided
    const whereClause = status ? { status } : {};
    
    const { count, rows: bookings } = await Booking.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: Tour,
          as: 'tour',
          attributes: ['id', 'name']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit,
      offset
    });
    
    res.json({
      items: bookings,
      page,
      limit,
      totalItems: count,
      totalPages: Math.ceil(count / limit)
    });
  } catch (error) {
    console.error('Get admin bookings error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching bookings'
      }
    });
  }
};

/**
 * @desc    Get a single booking by ID (admin)
 * @route   GET /api/v1/admin/bookings/:id
 * @access  Private
 */
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await Booking.findByPk(id, {
      include: [
        {
          model: Tour,
          as: 'tour'
        }
      ]
    });
    
    if (!booking) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested booking could not be found'
        }
      });
    }
    
    res.json(booking);
  } catch (error) {
    console.error('Get booking by ID error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching the booking'
      }
    });
  }
};

/**
 * @desc    Update a booking's status
 * @route   PUT /api/v1/admin/bookings/:id
 * @access  Private
 */
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Validate status
    if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
      return res.status(400).json({
        error: {
          code: 'VAL-001',
          message: 'Validation Failed',
          details: 'Status must be one of: Pending, Confirmed, Cancelled'
        }
      });
    }
    
    // Find booking
    const booking = await Booking.findByPk(id, {
      include: [
        {
          model: Tour,
          as: 'tour',
          attributes: ['id', 'name']
        }
      ]
    });
    
    if (!booking) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested booking could not be found'
        }
      });
    }
    
    // If status hasn't changed, return the booking without updating
    if (booking.status === status) {
      return res.json(booking);
    }
    
    // Update booking
    const oldStatus = booking.status;
    booking.status = status;
    await booking.save();
    
    // Send event for notification
    await sendBookingStatusUpdatedEvent({
      bookingId: booking.id,
      customerEmail: booking.customerEmail,
      tourName: booking.tour.name,
      newStatus: status,
      oldStatus
    });
    
    res.json(booking);
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while updating the booking status'
      }
    });
  }
};

module.exports = {
  createBooking,
  getAdminBookings,
  getBookingById,
  updateBookingStatus
};