const { Category } = require('../models');

/**
 * Seeds the database with initial categories
 */
const seedCategories = async () => {
  try {
    // Categories to seed
    const categories = [
      {
        name: 'Destinations',
        slug: 'destinations',
        description: 'Articles about various destinations in Ninh Binh province'
      },
      {
        name: 'Travel Tips',
        slug: 'travel-tips',
        description: 'Useful tips and advice for travelers visiting Ninh Binh'
      },
      {
        name: 'Culture',
        slug: 'culture',
        description: 'Insights into the rich culture and traditions of Ninh Binh'
      },
      {
        name: 'Food',
        slug: 'food',
        description: 'Explore the local cuisine and specialties of Ninh Binh'
      },
      {
        name: 'Events',
        slug: 'events',
        description: 'Information about festivals and events in Ninh Binh'
      }
    ];
    
    // Check if categories already exist
    const count = await Category.count();
    
    if (count === 0) {
      // Bulk create categories
      await Category.bulkCreate(categories);
      console.log('Categories created successfully');
    } else {
      console.log('Categories already exist');
    }
  } catch (error) {
    console.error('Error seeding categories:', error);
  }
};

// Export the seeder function
module.exports = seedCategories;

// Run the seeder if this file is executed directly
if (require.main === module) {
  seedCategories()
    .then(() => {
      console.log('Categories seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Categories seeding failed:', error);
      process.exit(1);
    });
}