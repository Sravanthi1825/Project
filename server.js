const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Local MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/digitalpatashaala', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected (Local)"))
.catch(err => console.error("❌ Mongo Error", err));

// Models
const Student = require('./models/Student');
const Tutor = require('./models/Tutor');

// 📩 Student registration
app.post('/api/student/register', async (req, res) => {
  try {
    console.log("Incoming student data:", req.body);  // ✅ See what data is received

    const student = new Student(req.body);            // Try to save it
    await student.save();

    res.json({ success: true, message: "Student registered!" });
  } catch (err) {
    console.error("Registration error:", err);        // ✅ Print full error details
    res.status(500).json({ error: err.message });
  }
});


// 📩 Tutor registration
app.post('/api/tutor/register', async (req, res) => {
  try {
    const tutor = new Tutor(req.body);
    await tutor.save();
    res.json({ success: true, message: "Tutor registered!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🌐 Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ✅ Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
