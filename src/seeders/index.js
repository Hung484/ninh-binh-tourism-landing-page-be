const seedAdminUser = require('./adminUserSeeder');
const seedCategories = require('./categorySeeder');
const seedTours = require('./tourSeeder');

/**
 * Run all seeders
 */
const runSeeders = async () => {
  try {
    // Run seeders in sequence
    await seedAdminUser();
    await seedCategories();
    await seedTours();
    
    console.log('All data seeded successfully');
  } catch (error) {
    console.error('Error running seeders:', error);
  }
};

// Export the seeder function
module.exports = runSeeders;

// Run the seeders if this file is executed directly
if (require.main === module) {
  runSeeders()
    .then(() => {
      console.log('Database seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Database seeding failed:', error);
      process.exit(1);
    });
}