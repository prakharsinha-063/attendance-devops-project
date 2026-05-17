require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/db');
const attendanceRoutes = require('./routes/attendanceRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'student-attendance-management-system'
  });
});

app.get('/api', (req, res) => {
  res.status(200).json({
    message: 'Attendance API Running',
    endpoints: {
      addAttendance: 'POST /api/attendance/add',
      getAttendance: 'GET /api/attendance/all'
    }
  });
});

app.use('/api/attendance', attendanceRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
