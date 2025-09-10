const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate(models) {
      // Booking belongs to a tour
      Booking.belongsTo(models.Tour, {
        foreignKey: 'tourId',
        as: 'tour'
      });
    }
  }
  
  Booking.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      customerName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'customer_name',
        validate: {
          notEmpty: true,
          len: [2, 100]
        }
      },
      customerEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'customer_email',
        validate: {
          isEmail: true
        }
      },
      customerPhone: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'customer_phone',
        validate: {
          notEmpty: true,
          len: [5, 20]
        }
      },
      numberOfGuests: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'number_of_guests',
        validate: {
          isInt: true,
          min: 1
        }
      },
      bookingDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: 'booking_date',
        validate: {
          isDate: true,
          isAfter: new Date().toISOString().split('T')[0] // Booking date must be in the future
        }
      },
      tourId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'tour_id',
        references: {
          model: 'tours',
          key: 'id'
        }
      },
      status: {
        type: DataTypes.ENUM('Pending', 'Confirmed', 'Cancelled'),
        allowNull: false,
        defaultValue: 'Pending'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    },
    {
      sequelize,
      modelName: 'Booking',
      tableName: 'bookings',
      underscored: true,
      timestamps: true,
      updatedAt: false // We only need created_at for bookings
    }
  );
  
  return Booking;
};