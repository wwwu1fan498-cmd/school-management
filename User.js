const express = require('express');
const router = express.Router();
const Marks = require('../models/Marks');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    const { studentId, class: cls, examType, academicYear } = req.query;
    const query = {};
    if (studentId) query.studentId = studentId;
    if (cls) query.class = cls;
    if (examType) query.examType = examType;
    if (academicYear) query.academicYear = academicYear;
    const marks = await Marks.find(query).populate('studentId', 'name rollNumber').sort({ createdAt: -1 });
    res.json({ success: true, marks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/student/:studentId', protect, async (req, res) => {
  try {
    const marks = await Marks.find({ studentId: req.params.studentId }).sort({ createdAt: -1 });
    res.json({ success: true, marks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const marks = await Marks.create({ ...req.body, enteredBy: req.user._id });
    res.status(201).json({ success: true, marks });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const marks = await Marks.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, marks });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Marks.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Marks record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
