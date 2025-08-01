const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const http = require("http");
const socketIO = require("socket.io");

// Mongo Models
const Tutor = require("./models/tutor");

const Session = require("./Models/Session");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, "../public")));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/digitalpatashaala', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB error:", err));

mongoose.connection.on('connected', () => {
  console.log('Mongoose connection open to mongodb://localhost:27017/digitalpatashaala');
});
mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});
mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Mongoose connection disconnected through app termination');
  process.exit(0);
});


// ============================
// Routes
// ============================

// ✅ GET all tutors (used in student dashboard)
app.get("/api/tutors", async (req, res) => {
  try {
    const tutors = await Tutor.find();
    res.status(200).json(tutors);
  } catch (err) {
    res.status(500).json({ error: "Error fetching tutors" });
  }
});

// ✅ Student Registration
app.post('/api/student/register', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ success: true, message: "Student registered!" });
  } catch (err) {
    console.error("❌ Student registration failed:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Student Login
app.post("/api/student/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const student = await Student.findOne({ email });

    if (!student || student.password !== password) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    res.json({ success: true, student });
  } catch (err) {
    console.error("❌ Student login failed:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: "Error fetching students" });
  }
});




// ✅ Send session request
app.post("/api/session/request", async (req, res) => {
  const { studentId, tutorId } = req.body;
  try {
    const existing = await Session.findOne({ studentId, tutorId });
    if (existing) {
      return res.status(409).json({ error: "Session already exists" });
    }

    const session = new Session({
      studentId,
      tutorId,
      status: 'pending',
      createdAt: new Date(),
    });
    await session.save();
    res.status(200).json({ message: "Session requested successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error requesting session" });
  }
});
const Student = require("./Models/Student");

app.get("/api/sessions/tutor/:tutorId", async (req, res) => {
  try {
    const sessions = await Session.find({ tutorId: req.params.tutorId })
      .populate("studentId"); // must match your Session schema
    res.json(sessions);
  } catch (err) {
    console.error("Error fetching tutor sessions:", err);
    res.status(500).json({ error: "Error fetching tutor sessions" });
  }
});




// ✅ Get sessions for a student
app.get("/api/sessions/student/:studentId", async (req, res) => {
  try {
    const sessions = await Session.find({ studentId: req.params.studentId }).populate("tutorId");
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: "Error fetching student sessions" });
  }
});




// ✅ Tutor accepts/rejects session
app.post('/api/session/respond', async (req, res) => {
  const { sessionId, action, message } = req.body;
  try {
    const session = await Session.findById(sessionId);
    if (!session) return res.status(404).json({ error: 'Session not found' });

    session.status = action;
    if (message && action === 'rejected') session.customMessage = message;
    await session.save();

    res.json({ message: `Session ${action}` });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update session' });
  }
});

// ✅ Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// ============================
// Socket Server
// ============================
const server = http.createServer(app);
const io = socketIO(server);

io.on("connection", (socket) => {
  console.log("⚡ A user connected");
  socket.on("disconnect", () => {
    console.log("👋 User disconnected");
  });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
