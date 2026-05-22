require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const client = require('prom-client');

const connectDB = require('./config/db');
const attendanceRoutes = require('./routes/attendanceRoutes');
const logger = require('./config/logger');

const app = express();
const PORT = process.env.PORT || 5000;

// Prometheus metrics
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status']
});

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Request logging middleware
app.use((req, res, next) => {
  res.on('finish', () => {
    logger.info(`${req.method} ${req.url} ${res.statusCode}`);
    httpRequestCounter.inc({ method: req.method, route: req.url, status: res.statusCode });
  });
  next();
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'student-attendance-management-system'
  });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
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
  logger.info(`Server running on port ${PORT}`);
});

module.exports = app;