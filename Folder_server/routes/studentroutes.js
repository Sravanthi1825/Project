const express = require('express');
const router = express.Router();
const Tutor = require('../models/Tutor');

// Get all tutors - visible to students
router.get('/alltutors', async (req, res) => {
  try {
    const tutors = await Tutor.find({});
    res.status(200).json(tutors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tutors' });
  }
});

module.exports = router;
