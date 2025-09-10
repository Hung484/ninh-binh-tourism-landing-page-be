const { Category } = require('../models');

/**
 * @desc    Get all categories
 * @route   GET /api/v1/categories
 * @access  Public
 */
const getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({
      attributes: ['id', 'name', 'slug']
    });
    
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching categories'
      }
    });
  }
};

/**
 * @desc    Get all categories (admin version with all fields)
 * @route   GET /api/v1/admin/categories
 * @access  Private
 */
const getAdminCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    
    res.json(categories);
  } catch (error) {
    console.error('Get admin categories error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching categories'
      }
    });
  }
};

/**
 * @desc    Create a new category
 * @route   POST /api/v1/admin/categories
 * @access  Private
 */
const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;
    
    // Check if category with the same slug already exists
    const existingCategory = await Category.findOne({ where: { slug } });
    if (existingCategory) {
      return res.status(400).json({
        error: {
          code: 'VAL-001',
          message: 'Validation Failed',
          details: 'A category with this slug already exists'
        }
      });
    }
    
    // Create new category
    const category = await Category.create({
      name,
      slug,
      description
    });
    
    res.status(201).json(category);
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while creating the category'
      }
    });
  }
};

/**
 * @desc    Update a category
 * @route   PUT /api/v1/admin/categories/:id
 * @access  Private
 */
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, description } = req.body;
    
    // Find category
    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested category could not be found'
        }
      });
    }
    
    // Check if updated slug conflicts with existing categories
    if (slug !== category.slug) {
      const existingCategory = await Category.findOne({ where: { slug } });
      if (existingCategory) {
        return res.status(400).json({
          error: {
            code: 'VAL-001',
            message: 'Validation Failed',
            details: 'A category with this slug already exists'
          }
        });
      }
    }
    
    // Update category
    await category.update({
      name,
      slug,
      description
    });
    
    res.json(category);
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while updating the category'
      }
    });
  }
};

/**
 * @desc    Delete a category
 * @route   DELETE /api/v1/admin/categories/:id
 * @access  Private
 */
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find category
    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested category could not be found'
        }
      });
    }
    
    // Delete category
    await category.destroy();
    
    res.status(200).json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while deleting the category'
      }
    });
  }
};

module.exports = {
  getCategories,
  getAdminCategories,
  createCategory,
  updateCategory,
  deleteCategory
};