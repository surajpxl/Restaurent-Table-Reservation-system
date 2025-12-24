const express = require('express');
const Reservation = require('../models/Reservation');
const Table = require('../models/Table');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Book table
router.post('/book', auth, async (req, res) => {
  try {
    const { tableId, dateTime, guests } = req.body;
    
    // Check if table exists and is available
    const table = await Table.findById(tableId);
    if (!table || table.status !== 'available') {
      return res.status(400).json({ msg: 'Table not available' });
    }

    // Check capacity
    if (table.capacity < guests) {
      return res.status(400).json({ msg: 'Table too small for guests' });
    }

    // Create reservation
    const reservation = new Reservation({
      user: req.user.id,
      table: tableId,
      dateTime: new Date(dateTime),
      guests,
      status: 'confirmed'
    });

    await reservation.save();

    // Update table status
    table.status = 'booked';
    await table.save();

    res.json({ 
      msg: 'Table booked successfully!',
      reservation 
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get user reservations
router.get('/my', auth, async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user.id })
      .populate('table', 'number capacity')
      .sort({ dateTime: -1 });
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Add this route to existing reservations.js
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ msg: 'Reservation not found' });
    }

    if (reservation.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    // Cancel reservation
    reservation.status = 'cancelled';
    await reservation.save();

    // Free up the table
    const table = await Table.findById(reservation.table);
    if (table) {
      table.status = 'available';
      await table.save();
    }

    res.json({ msg: 'Reservation cancelled successfully' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


// Delete a single reservation (admin or owner)
router.delete('/:id', auth, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ msg: 'Reservation not found' });
    }

    // allow owner or admin
    if (
      reservation.user.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    await reservation.deleteOne();
    res.json({ msg: 'Reservation removed from history' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


module.exports = router;
