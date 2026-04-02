const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Marks = require('../models/Marks');
const Attendance = require('../models/Attendance');
const { Announcement } = require('../models/Announcement');
const { protect, authorize } = require('../middleware/auth');

// Dashboard stats
router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
  try {
    const [totalStudents, totalTeachers, totalAnnouncements, recentStudents] = await Promise.all([
      Student.countDocuments({ isActive: true }),
      Teacher.countDocuments({ isActive: true }),
      Announcement.countDocuments({ isActive: true }),
      Student.find({ isActive: true }).sort({ createdAt: -1 }).limit(5)
    ]);
    const byClass = await Student.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$standard', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json({ success: true, stats: { totalStudents, totalTeachers, totalAnnouncements }, byClass, recentStudents });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Manage users
router.get('/users', protect, authorize('admin'), async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/users/:id/toggle', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
