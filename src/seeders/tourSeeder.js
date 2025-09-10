const { Tour } = require('../models');

/**
 * Seeds the database with initial tours
 */
const seedTours = async () => {
  try {
    // Tours to seed
    const tours = [
      {
        name: 'Trang An Scenic Landscape Complex Tour',
        description: 'Explore the stunning limestone karsts and waterways of the UNESCO-listed Trang An Scenic Landscape Complex. This tour includes a boat ride through caves and visits to ancient temples.',
        itinerary: `
        Day 1:
        - 08:00 AM: Pick up from your hotel in Ninh Binh
        - 09:00 AM: Arrive at Trang An, begin boat ride through the scenic landscape
        - 12:00 PM: Lunch at a local restaurant
        - 02:00 PM: Visit Bai Dinh Pagoda, the largest complex of Buddhist temples in Vietnam
        - 05:00 PM: Return to your hotel
        `,
        price: 45.00,
        durationDays: 1,
        bannerImageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Trang_An_2.jpg/1200px-Trang_An_2.jpg'
      },
      {
        name: 'Tam Coc - Bich Dong Day Tour',
        description: 'Tam Coc, known as "Halong Bay on land," offers breathtaking scenery of limestone formations and rice fields. This tour includes boat rides and a visit to the ancient Bich Dong Pagoda.',
        itinerary: `
        Day 1:
        - 08:30 AM: Pick up from your hotel
        - 09:30 AM: Arrive at Tam Coc, begin boat ride
        - 12:30 PM: Lunch at a local restaurant
        - 02:00 PM: Cycle through rice fields to Bich Dong Pagoda
        - 04:00 PM: Visit Mua Cave and climb 500 steps for panoramic views
        - 05:30 PM: Return to your hotel
        `,
        price: 50.00,
        durationDays: 1,
        bannerImageUrl: 'https://vietnam.travel/sites/default/files/styles/top_banner/public/2017-06/vietnam-travel-5.jpg?itok=XVnHP3Qw'
      },
      {
        name: 'Hoa Lu Ancient Capital and Tam Coc Tour',
        description: 'Discover Vietnam\'s first feudal dynasty at Hoa Lu Ancient Capital, followed by a boat trip along the picturesque Tam Coc river surrounded by rice fields and limestone mountains.',
        itinerary: `
        Day 1:
        - 08:00 AM: Pick up from your hotel
        - 09:00 AM: Visit Hoa Lu Ancient Capital, explore temples dedicated to Emperor Dinh and Le
        - 11:30 AM: Lunch at a local restaurant
        - 01:30 PM: Boat trip through Tam Coc
        - 04:00 PM: Free time to explore or cycle around the village
        - 05:30 PM: Return to your hotel
        `,
        price: 55.00,
        durationDays: 1,
        bannerImageUrl: 'https://www.originvietnam.com/wp-content/uploads/hoa-lu-tam-coc-tour.jpg'
      },
      {
        name: 'Ninh Binh Comprehensive 2-Day Tour',
        description: 'Experience the best of Ninh Binh with this comprehensive 2-day tour, including Trang An, Tam Coc, Mua Cave, Hoa Lu Ancient Capital, and Bai Dinh Pagoda.',
        itinerary: `
        Day 1:
        - 08:00 AM: Pick up from Hanoi or your hotel in Ninh Binh
        - 10:30 AM: Visit Hoa Lu Ancient Capital
        - 12:30 PM: Lunch at a local restaurant
        - 02:00 PM: Boat trip through Tam Coc
        - 04:30 PM: Check-in at hotel
        - 06:30 PM: Dinner at local restaurant
        
        Day 2:
        - 07:30 AM: Breakfast at hotel
        - 08:30 AM: Visit Bai Dinh Pagoda
        - 12:00 PM: Lunch at a local restaurant
        - 01:30 PM: Boat trip through Trang An
        - 04:30 PM: Visit Mua Cave and climb for panoramic views
        - 06:00 PM: Return to Hanoi or your hotel in Ninh Binh
        `,
        price: 150.00,
        durationDays: 2,
        bannerImageUrl: 'https://www.touropia.com/gfx/b/2018/06/tam_coc.jpg'
      },
      {
        name: 'Van Long Nature Reserve Bird Watching Tour',
        description: 'Perfect for nature lovers, this specialized tour takes you to Van Long Nature Reserve, the largest wetland in Northern Vietnam and home to many rare bird species and the endangered Delacour\'s langur.',
        itinerary: `
        Day 1:
        - 05:30 AM: Early pick up from your hotel (for best bird watching)
        - 06:30 AM: Arrive at Van Long Nature Reserve
        - 07:00 AM: Boat trip through the reserve with expert guide for bird watching
        - 10:00 AM: Break for breakfast/brunch at local restaurant
        - 11:30 AM: Continue exploration of the reserve on foot
        - 02:00 PM: Lunch at a local restaurant
        - 03:30 PM: Return to your hotel
        `,
        price: 65.00,
        durationDays: 1,
        bannerImageUrl: 'https://images.vietnamtourism.gov.vn/vn/images/2021/THANG3/cuc_phuong_2.jpg'
      }
    ];
    
    // Check if tours already exist
    const count = await Tour.count();
    
    if (count === 0) {
      // Bulk create tours
      await Tour.bulkCreate(tours);
      console.log('Tours created successfully');
    } else {
      console.log('Tours already exist');
    }
  } catch (error) {
    console.error('Error seeding tours:', error);
  }
};

// Export the seeder function
module.exports = seedTours;

// Run the seeder if this file is executed directly
if (require.main === module) {
  seedTours()
    .then(() => {
      console.log('Tours seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Tours seeding failed:', error);
      process.exit(1);
    });
}