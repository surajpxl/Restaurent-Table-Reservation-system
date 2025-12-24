const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const Table = require('./models/Table');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurent')
  .then(async () => {
    console.log('🌱 Seeding database...');
    
    // Clear existing data
    await MenuItem.deleteMany({});
    await Table.deleteMany({});
    
    // Insert 12 complete menu items
    const menuItems = await MenuItem.insertMany([
      {
        name: 'Butter Chicken',
        description: 'Creamy tomato-based curry with tender chicken tikka',
        price: 350,
        category: 'main',
        image: 'https://plus.unsplash.com/premium_photo-1661419883163-bb4df1c10109?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnV0dGVyJTIwY2hpY2tlbnxlbnwwfHwwfHx8MA%3D%3D',
        available: true
      },
      {
        name: 'Garlic Naan',
        description: 'Soft tandoori flatbread topped with garlic and butter',
        price: 80,
        category: 'starter',
        image: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FybGljJTIwbmFhbnxlbnwwfHwwfHx8MA%3D%3D',
        available: true
      },
      {
        name: 'Dal Makhani',
        description: 'Slow-cooked black lentils with butter and cream makhani',
        price: 280,
        category: 'main',
        image: 'https://media.istockphoto.com/id/1437065088/photo/spicy-dal-makhani-or-butter-daal-served-in-a-dish-isolated-on-grey-background-top-view-of.webp?a=1&b=1&s=612x612&w=0&k=20&c=DUIuY9mWljqeCLWSWEh_ajhJt3s-Uq1u5H3LUt07v9Q=',
        available: true
      },
      {
        name: 'Mango Lassi',
        description: 'Refreshing sweet yogurt drink with ripe mango pulp',
        price: 120,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuZ28lMjBsYXNzaXxlbnwwfHwwfHx8MA%3D%3D',
        available: true
      },
      {
        name: 'Paneer Tikka',
        description: 'Grilled marinated cottage cheese cubes with spices',
        price: 320,
        category: 'starter',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGFuZWVyJTIwdGlra2F8ZW58MHx8MHx8fDA%3D',
        available: true
      },
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center, served with ice cream',
        price: 220,
        category: 'dessert',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        available: true
      },
      {
        name: 'Chicken Biryani',
        description: 'Fragrant basmati rice cooked with chicken and saffron',
        price: 380,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hpY2tlbiUyMGJpcnlhbml8ZW58MHx8MHx8fDA%3D',
        available: true
      },
      {
        name: 'Masala Dosa',
        description: 'Crispy fermented rice crepe filled with spiced potatoes',
        price: 180,
        category: 'starter',
        image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFzYWxhJTIwRG9zYXxlbnwwfHwwfHx8MA%3D%3D',
        available: true
      },
      {
        name: 'Gulab Jamun',
        description: 'Deep-fried milk dumplings soaked in rose syrup',
        price: 150,
        category: 'dessert',
        image: 'https://media.istockphoto.com/id/163064596/photo/gulab-jamun.webp?a=1&b=1&s=612x612&w=0&k=20&c=F_5_AgCdrsecO13W-wiuCZAwYZPBpN3UETTyYtQQlLM=',
        available: true
      },
      {
        name: 'Masala Chai',
        description: 'Traditional spiced tea with milk and     cardamom',
        price: 60,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1625033405953-f20401c7d848?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TWFzYWxhJTIwQ2hhaXxlbnwwfHwwfHx8MA%3D%3D',
        available: true
      },
      {
        name: 'Fish Curry',
        description: 'Fresh fish cooked in coconut and tamarind      gravy',
        price: 420,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1654863404432-cac67587e25d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RmlzaCUyMEN1cnJ5fGVufDB8fDB8fHww',
        available: true
      },
      {
        name: 'Raita',
        description: 'Cooling yogurt with cucumber and roasted cumin',
        price: 90,
        category: 'starter',
        image: 'data:image/jpeg;base64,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',
        available: true
      }
    ]);

    // Seed tables too
    await Table.insertMany([
      { number: 1, capacity: 4, status: 'available' },
      { number: 2, capacity: 6, status: 'available' },
      { number: 3, capacity: 2, status: 'available' },
      { number: 4, capacity: 8, status: 'available' },
      { number: 5, capacity: 4, status: 'available' }
    ]);

    console.log(`✅ Seeded ${menuItems.length} menu items & 5 tables!`);
    process.exit();
  })
  .catch(err => {
    console.error('❌ Seed error:', err);
    process.exit(1);
  });
