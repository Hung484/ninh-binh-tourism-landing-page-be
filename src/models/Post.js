const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Post extends Model {
    static associate(models) {
      // Post belongs to a category
      Post.belongsTo(models.Category, {
        foreignKey: 'categoryId',
        as: 'category'
      });
      
      // Post has an author (admin user)
      Post.belongsTo(models.AdminUser, {
        foreignKey: 'authorId',
        as: 'author'
      });
    }
  }
  
  Post.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [5, 200]
        }
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: true,
          len: [5, 200],
          is: /^[a-z0-9]+(?:-[a-z0-9]+)*$/i // Slug format validation
        }
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      featuredImageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'featured_image_url'
      },
      categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'category_id',
        references: {
          model: 'categories',
          key: 'id'
        }
      },
      authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'author_id',
        references: {
          model: 'admin_users',
          key: 'id'
        }
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at'
      }
    },
    {
      sequelize,
      modelName: 'Post',
      tableName: 'posts',
      underscored: true
    }
  );
  
  return Post;
};