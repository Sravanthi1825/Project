const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  grade: String,
  age: Number,
  address: String,
  email: String,
  password: String,
});

module.exports = mongoose.models.Student || mongoose.model("Student", studentSchema);
