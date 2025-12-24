const express = require('express');
const MenuItem = require('../models/MenuItem');
const { auth, adminAuth } = require('../middleware/auth');
const multer = require('multer');
const fs = require('fs');           // ✅ AUTO-CREATE DIR
const path = require('path');
const router = express.Router();

// ✅ PERFECT MULTER WITH AUTO-CREATE
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/images/';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files allowed!'), false);
    }
  }
});

// ✅ FLEXIBLE GET - Supports ?available=true/false/all
router.get('/', async (req, res) => {
  try {
    let query = {};
    const available = req.query.available;
    if (available === 'true') query.available = true;
    else if (available === 'false') query.available = false;
    
    const items = await MenuItem.find(query);
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ POST - PERFECT (no change)
router.post('/', auth, adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, available } = req.body;
    
    if (!name || !description || !price) {
      return res.status(400).json({ message: 'Name, description, and price required' });
    }

    const newItem = {
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price),
      available: available === 'true' || true
    };

    const validCategories = ['starter', 'main', 'dessert', 'drink'];
    if (category && !validCategories.includes(category)) {
      return res.status(400).json({ 
        message: `Invalid category. Must be: ${validCategories.join(', ')}` 
      });
    }
    if (category) newItem.category = category;

    if (req.file) {
      newItem.image = `/uploads/images/${req.file.filename}`;
    }

    const menuItem = await MenuItem.create(newItem);
    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Create error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// ✅ PUT & DELETE - PERFECT (no change)
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ msg: 'Deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
