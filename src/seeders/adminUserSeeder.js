require('dotenv').config();
const bcrypt = require('bcryptjs');
const { AdminUser } = require('../models');

/**
 * Seeds the database with an initial admin user
 */
const seedAdminUser = async () => {
  try {
    // Check if admin user already exists
    const existingAdmin = await AdminUser.findOne({ where: { username: 'admin' } });
    
    if (!existingAdmin) {
      // Generate password hash
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('adminpassword', salt);
      
      // Create admin user
      await AdminUser.create({
        username: 'admin',
        passwordHash,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
  } catch (error) {
    console.error('Error seeding admin user:', error);
  }
};

// Export the seeder function
module.exports = seedAdminUser;

// Run the seeder if this file is executed directly
if (require.main === module) {
  seedAdminUser()
    .then(() => {
      console.log('Admin user seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Admin user seeding failed:', error);
      process.exit(1);
    });
}