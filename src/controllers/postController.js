const { Post, Category, AdminUser, Sequelize } = require('../models');
const { Op } = Sequelize;

/**
 * @desc    Get all posts (paginated)
 * @route   GET /api/v1/posts
 * @access  Public
 */
const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    
    const { count, rows: posts } = await Post.findAndCountAll({
      attributes: ['id', 'title', 'slug', 'featuredImageUrl', 'createdAt'],
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit,
      offset
    });
    
    res.json({
      items: posts,
      page,
      limit,
      totalItems: count,
      totalPages: Math.ceil(count / limit)
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching posts'
      }
    });
  }
};

/**
 * @desc    Get a single post by slug
 * @route   GET /api/v1/posts/:slug
 * @access  Public
 */
const getPostBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    
    const post = await Post.findOne({
      where: { slug },
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: AdminUser,
          as: 'author',
          attributes: ['id', 'username']
        }
      ]
    });
    
    if (!post) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested post could not be found'
        }
      });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Get post by slug error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching the post'
      }
    });
  }
};

/**
 * @desc    Get all posts for admin (paginated)
 * @route   GET /api/v1/admin/posts
 * @access  Private
 */
const getAdminPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    
    const { count, rows: posts } = await Post.findAndCountAll({
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: AdminUser,
          as: 'author',
          attributes: ['id', 'username']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit,
      offset
    });
    
    res.json({
      items: posts,
      page,
      limit,
      totalItems: count,
      totalPages: Math.ceil(count / limit)
    });
  } catch (error) {
    console.error('Get admin posts error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching posts'
      }
    });
  }
};

/**
 * @desc    Get a single post by ID (admin)
 * @route   GET /api/v1/admin/posts/:id
 * @access  Private
 */
const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findByPk(id, {
      include: [
        {
          model: Category,
          as: 'category'
        },
        {
          model: AdminUser,
          as: 'author',
          attributes: ['id', 'username']
        }
      ]
    });
    
    if (!post) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested post could not be found'
        }
      });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Get post by ID error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while fetching the post'
      }
    });
  }
};

/**
 * @desc    Create a new post
 * @route   POST /api/v1/admin/posts
 * @access  Private
 */
const createPost = async (req, res) => {
  try {
    const { title, slug, content, featuredImageUrl, categoryId } = req.body;
    
    // Check if post with the same slug already exists
    const existingPost = await Post.findOne({ where: { slug } });
    if (existingPost) {
      return res.status(400).json({
        error: {
          code: 'VAL-001',
          message: 'Validation Failed',
          details: 'A post with this slug already exists'
        }
      });
    }
    
    // Verify category exists
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(400).json({
        error: {
          code: 'VAL-001',
          message: 'Validation Failed',
          details: 'The specified category does not exist'
        }
      });
    }
    
    // Create new post
    const post = await Post.create({
      title,
      slug,
      content,
      featuredImageUrl,
      categoryId,
      authorId: req.user.id
    });
    
    // Return the post with its category
    const newPost = await Post.findByPk(post.id, {
      include: [
        {
          model: Category,
          as: 'category'
        },
        {
          model: AdminUser,
          as: 'author',
          attributes: ['id', 'username']
        }
      ]
    });
    
    res.status(201).json(newPost);
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while creating the post'
      }
    });
  }
};

/**
 * @desc    Update a post
 * @route   PUT /api/v1/admin/posts/:id
 * @access  Private
 */
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, content, featuredImageUrl, categoryId } = req.body;
    
    // Find post
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested post could not be found'
        }
      });
    }
    
    // Check if updated slug conflicts with existing posts
    if (slug !== post.slug) {
      const existingPost = await Post.findOne({ where: { slug } });
      if (existingPost) {
        return res.status(400).json({
          error: {
            code: 'VAL-001',
            message: 'Validation Failed',
            details: 'A post with this slug already exists'
          }
        });
      }
    }
    
    // Verify category exists if changing
    if (categoryId && categoryId !== post.categoryId) {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        return res.status(400).json({
          error: {
            code: 'VAL-001',
            message: 'Validation Failed',
            details: 'The specified category does not exist'
          }
        });
      }
    }
    
    // Update post
    await post.update({
      title,
      slug,
      content,
      featuredImageUrl,
      categoryId: categoryId || post.categoryId
    });
    
    // Return the updated post with its category
    const updatedPost = await Post.findByPk(post.id, {
      include: [
        {
          model: Category,
          as: 'category'
        },
        {
          model: AdminUser,
          as: 'author',
          attributes: ['id', 'username']
        }
      ]
    });
    
    res.json(updatedPost);
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while updating the post'
      }
    });
  }
};

/**
 * @desc    Delete a post
 * @route   DELETE /api/v1/admin/posts/:id
 * @access  Private
 */
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find post
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({
        error: {
          code: 'RES-001',
          message: 'Resource Not Found',
          details: 'The requested post could not be found'
        }
      });
    }
    
    // Delete post
    await post.destroy();
    
    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({
      error: {
        code: 'SERVER-001',
        message: 'Internal Server Error',
        details: 'An error occurred while deleting the post'
      }
    });
  }
};

module.exports = {
  getPosts,
  getPostBySlug,
  getAdminPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};