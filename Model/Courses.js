const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  studentID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  courseName: {
    type: String,
    required: true,
  },
  courseCode: {
    type: String,
    required: true,
  },
  credits: {
    type: Number,
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);
