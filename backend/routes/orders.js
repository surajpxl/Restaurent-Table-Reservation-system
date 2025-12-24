const express = require('express');
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Get user's orders
router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all orders (admin only)
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create order (authenticated users)
router.post('/', auth, async (req, res) => {
  try {
    const { tableNumber, items } = req.body;

    // Validate menu items and calculate total
    let total = 0;
    const orderItems = [];
    
    for (let item of items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      if (!menuItem || !menuItem.available) {
        return res.status(400).json({ msg: `Item ${menuItem?.name} not available` });
      }
      orderItems.push({
        menuItem: menuItem._id,
        quantity: item.quantity,
        price: menuItem.price
      });
      total += menuItem.price * item.quantity;
    }

    const order = new Order({
      user: req.user._id,
      tableNumber,
      items: orderItems,
      total
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// Update order status (admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ msg: 'Order not found' });

    // Only admins or order owner can update status
    if (req.user.role !== 'admin' && order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status }, 
      { new: true }
    ).populate('items.menuItem', 'name price');

    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// Delete order (admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ msg: 'Order not found' });

    if (req.user.role !== 'admin') {
      return res.status(403).json({ msg: 'Admin access required' });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
