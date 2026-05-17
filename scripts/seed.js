require('dotenv').config();

const mongoose = require('mongoose');
const Attendance = require('../models/Attendance');

const records = [
  {
    studentName: 'Rahul Sharma',
    rollNumber: '101',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  },
  {
    studentName: 'Ananya Verma',
    rollNumber: '102',
    date: new Date().toISOString().split('T')[0],
    status: 'Absent'
  }
];

const seed = async () => {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is required to seed the database.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  await Attendance.deleteMany({});
  await Attendance.insertMany(records);
  await mongoose.disconnect();

  console.log('Sample attendance records inserted.');
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
