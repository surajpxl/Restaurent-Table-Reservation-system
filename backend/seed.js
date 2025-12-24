const mongoose = require('mongoose');
const Table = require('./models/Table');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Table.deleteMany({});
  await Table.insertMany([
    { number: 1, capacity: 4, status: 'available' },
    { number: 2, capacity: 6, status: 'available' },
    { number: 3, capacity: 2, status: 'available' }
  ]);
  console.log('Tables seeded');
  process.exit();
});
