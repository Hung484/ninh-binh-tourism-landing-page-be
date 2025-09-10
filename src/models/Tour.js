const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Tour extends Model {
    static associate(models) {
      // A tour can have many bookings
      Tour.hasMany(models.Booking, {
        foreignKey: 'tourId',
        as: 'bookings'
      });
    }
  }
  
  Tour.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [5, 100]
        }
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      itinerary: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0
        }
      },
      durationDays: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'duration_days',
        validate: {
          isInt: true,
          min: 1
        }
      },
      bannerImageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'banner_image_url'
      }
    },
    {
      sequelize,
      modelName: 'Tour',
      tableName: 'tours',
      timestamps: false
    }
  );
  
  return Tour;
};