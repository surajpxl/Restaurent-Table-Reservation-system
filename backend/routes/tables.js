const express = require('express');
const Table = require('../models/Table');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router(); // ← THIS WAS MISSING!

// Get all tables
router.get('/', async (req, res) => {
  try {
    const tables = await Table.find().sort({ number: 1 });
    res.json(tables);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// FIXED: Check availability
router.get('/available', async (req, res) => {
  try {
    const { date, time } = req.query;
    if (!date || !time) {
      return res.status(400).json({ msg: 'Date and time required' });
    }

    // Simple version: return available tables
    const tables = await Table.find({ status: 'available' });
    res.json(tables);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Admin: Create table
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const table = new Table(req.body);
    await table.save();
    res.status(201).json(table);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// Admin: Update table
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!table) return res.status(404).json({ msg: 'Table not found' });
    res.json(table);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// Admin: Delete table
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    await Table.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Table deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
