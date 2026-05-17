const express = require('express');

const {
  addAttendance,
  getAllAttendance
} = require('../controllers/attendanceController');

const router = express.Router();

router.post('/add', addAttendance);
router.get('/all', getAllAttendance);

module.exports = router;
