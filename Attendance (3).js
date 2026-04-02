const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protect, authorize } = require('../middleware/auth');

// GET all students (Admin/Teacher)
router.get('/', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { class: cls, standard, search, page = 1, limit = 20 } = req.query;
    const query = { isActive: true };
    if (cls) query.class = cls;
    if (standard) query.standard = standard;
    if (search) query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { rollNumber: { $regex: search, $options: 'i' } },
      { admissionNumber: { $regex: search, $options: 'i' } }
    ];
    const total = await Student.countDocuments(query);
    const students = await Student.find(query)
      .sort({ class: 1, rollNumber: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    res.json({ success: true, count: students.length, total, pages: Math.ceil(total / limit), students });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single student
router.get('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ success: true, student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create student (Admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, student });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update student (Admin only)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ success: true, student });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE student (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ success: true, message: 'Student deactivated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET stats
router.get('/stats/overview', protect, authorize('admin'), async (req, res) => {
  try {
    const total = await Student.countDocuments({ isActive: true });
    const byClass = await Student.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$class', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    const byGender = await Student.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$gender', count: { $sum: 1 } } }
    ]);
    res.json({ success: true, total, byClass, byGender });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
