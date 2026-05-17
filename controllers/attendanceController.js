const fs = require('fs/promises');
const path = require('path');
const mongoose = require('mongoose');

const Attendance = require('../models/Attendance');

const dataDir = path.join(__dirname, '..', 'data');
const dataFile = path.join(dataDir, 'attendance.json');

const isMongoConnected = () => mongoose.connection.readyState === 1;

const readLocalRecords = async () => {
  try {
    const content = await fs.readFile(dataFile, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }
};

const writeLocalRecords = async (records) => {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(records, null, 2));
};

const addAttendance = async (req, res) => {
  try {
    const { studentName, rollNumber = '', date, status = 'Present' } = req.body;

    if (!studentName || !date) {
      return res.status(400).json({
        message: 'studentName and date are required'
      });
    }

    const payload = {
      studentName,
      rollNumber,
      date,
      status
    };

    if (!isMongoConnected()) {
      const records = await readLocalRecords();
      const attendance = {
        _id: `local-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString(),
        storage: 'local-demo'
      };

      records.unshift(attendance);
      await writeLocalRecords(records);

      return res.status(201).json({
        message: 'Attendance Added',
        data: attendance
      });
    }

    const attendance = await Attendance.create(payload);

    return res.status(201).json({
      message: 'Attendance Added',
      data: attendance
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Unable to add attendance',
      error: error.message
    });
  }
};

const getAllAttendance = async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const records = await readLocalRecords();
      return res.status(200).json(records);
    }

    const records = await Attendance.find().sort({ createdAt: -1 });
    return res.status(200).json(records);
  } catch (error) {
    return res.status(500).json({
      message: 'Unable to fetch attendance records',
      error: error.message
    });
  }
};

module.exports = {
  addAttendance,
  getAllAttendance
};
