// routes/tutorroutes.js
const express = require('express');
const router = express.Router();
const Tutor = require('../Models/Tutor');

router.get('/', async (req, res) => {
  try {
    const tutors = await Tutor.find();
    res.json(tutors);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tutors' });
  }
});

module.exports = router;


// Tutor schema including all required fields
const tutorSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  subject: String,
  experience: String
});
router.get('/', async (req, res) => {
  try {
    const tutors = await Tutor.find();
    res.json(tutors);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tutors' });
  }
});



// Prevent OverwriteModelError
const Tutor = mongoose.models.Tutor || mongoose.model('Tutor', tutorSchema);

// Register tutor route
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, subject, experience } = req.body;

    const existingTutor = await Tutor.findOne({ email });
    if (existingTutor) {
      return res.status(400).json({ error: 'Tutor already registered' });
    }

    const newTutor = new Tutor({ name, email, password, subject, experience });
    await newTutor.save();

    res.status(201).json({
      success: true,
      tutor: newTutor,
      message: 'Tutor registered successfully'
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login tutor route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const tutor = await Tutor.findOne({ email });

    if (!tutor || tutor.password !== password) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    res.json({ success: true, tutor });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get tutor by ID
router.get('/:id', async (req, res) => {
  try {
    const tutor = await Tutor.findById(req.params.id);
    if (!tutor) return res.status(404).json({ error: 'Tutor not found' });
    res.json(tutor);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ VERY IMPORTANT
module.exports = router;
