const mongoose = require("mongoose");

const tutorSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  subjects: [String],
  experience: Number
});

// ✅ Prevent OverwriteModelError
module.exports = mongoose.models.Tutor || mongoose.model("tutor", tutorSchema);
