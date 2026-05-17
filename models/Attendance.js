const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    rollNumber: {
      type: String,
      trim: true,
      default: ''
    },
    date: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['Present', 'Absent'],
      default: 'Present'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Attendance', attendanceSchema);
