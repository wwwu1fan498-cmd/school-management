const express = require('express');
const router = express.Router();
const { Announcement } = require('../models/Announcement');
const { protect, authorize } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { category, priority, limit = 10 } = req.query;
    const query = { isActive: true, $or: [{ expiresAt: { $gt: new Date() } }, { expiresAt: null }] };
    if (category) query.category = category;
    if (priority) query.priority = priority;
    const announcements = await Announcement.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .populate('createdBy', 'name');
    res.json({ success: true, announcements });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const ann = await Announcement.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, announcement: ann });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const ann = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, announcement: ann });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Announcement.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Announcement removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
