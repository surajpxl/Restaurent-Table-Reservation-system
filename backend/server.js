const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');  // ✅ ADD THIS LINE
require('dotenv').config();

const app = express();

// ✅ MIDDLEWARE ORDER - PERFECT!
app.use(cors({ 
  origin: ['http://localhost:5173', 'http://localhost:3000'], 
  credentials: true 
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));

// ✅ STATIC FILES - ABSOLUTE PATH FIX
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));  // ✅ THIS LINE FIXES IMAGES

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurent')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB error:', err)); 

// ✅ Routes AFTER static middleware
app.use('/api/auth', require('./routes/auth'));
app.use('/api/menu', require('./routes/menu'));
app.use('/api/tables', require('./routes/tables'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/reservations', require('./routes/reservations'));


app.get('/api/test', (req, res) => res.json({ message: 'Server working!' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
