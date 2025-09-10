const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Subscriber extends Model {
    static associate(models) {
      // No associations for subscribers
    }
  }
  
  Subscriber.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true
        }
      },
      subscribedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'subscribed_at',
        defaultValue: DataTypes.NOW
      }
    },
    {
      sequelize,
      modelName: 'Subscriber',
      tableName: 'subscribers',
      timestamps: false
    }
  );
  
  return Subscriber;
};