require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const runSeeders = require('./seeders');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (for uploaded images)
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/v1', routes);

// Error handling middleware
app.use(errorHandler);

// Handle 404 - Keep this as the last route
app.use((req, res) => {
  res.status(404).json({
    error: {
      code: 'RES-001',
      message: 'Resource Not Found',
      details: `The requested URL ${req.path} was not found on this server.`
    }
  });
});

// Database Connection and Server Startup
const startServer = async () => {
  try {
    // Sync database models
    await sequelize.sync();
    console.log('Database synchronized successfully');
    
    // Run seeders for initial data
    await runSeeders();
    
    // Start the server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

startServer();

// For testing purposes
module.exports = app;