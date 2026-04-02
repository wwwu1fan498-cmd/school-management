const express = require('express');
const router = express.Router();
const { Gallery } = require('../models/Announcement');
const { protect, authorize } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { category, mediaType } = req.query;
    const query = { isActive: true };
    if (category) query.category = category;
    if (mediaType) query.mediaType = mediaType;
    const items = await Gallery.find(query).sort({ date: -1 });
    res.json({ success: true, gallery: items });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const item = await Gallery.create({ ...req.body, uploadedBy: req.user._id });
    res.status(201).json({ success: true, item });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Gallery.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Gallery item removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
