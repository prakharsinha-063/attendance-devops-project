const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const supertest = require('supertest');
const app = require('../server');

const request = supertest(app);
const root = path.resolve(__dirname, '..');

// --- File existence tests ---
test('required project files exist', () => {
  [
    'server.js',
    'Dockerfile',
    'docker-compose.yml',
    '.github/workflows/deploy.yml',
    'Jenkinsfile',
    'k8s/deployment.yaml',
    'k8s/service.yaml',
    'ansible/playbook.yml',
    'prometheus.yml',
    'public/index.html',
    'models/Attendance.js',
    'routes/attendanceRoutes.js',
    'config/logger.js'
  ].forEach((file) => {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} should exist`);
  });
});

test('package.json includes expected scripts', () => {
  const pkg = require('../package.json');
  assert.equal(pkg.scripts.start, 'node server.js');
  assert.equal(pkg.scripts.test, 'node --test tests/*.test.js');
});

// --- API tests ---
test('GET /health returns 200 with ok status', async () => {
  const res = await request.get('/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
});

test('GET /api returns API info', async () => {
  const res = await request.get('/api');
  assert.equal(res.status, 200);
  assert.ok(res.body.message);
  assert.ok(res.body.endpoints);
});

test('GET /metrics returns prometheus metrics', async () => {
  const res = await request.get('/metrics');
  assert.equal(res.status, 200);
  assert.ok(res.text.includes('http_requests_total'));
});

test('POST /api/attendance/add - adds attendance record', async () => {
  const res = await request.post('/api/attendance/add').send({
    studentName: 'Test Student',
    rollNumber: '101',
    date: '2026-05-19',
    status: 'Present'
  });
  assert.ok([200, 201].includes(res.status));
  assert.ok(res.body.message);
});

test('POST /api/attendance/add - fails without required fields', async () => {
  const res = await request.post('/api/attendance/add').send({ rollNumber: '102' });
  assert.equal(res.status, 400);
  assert.ok(res.body.message);
});

test('GET /api/attendance/all - returns array', async () => {
  const res = await request.get('/api/attendance/all');
  assert.ok([200].includes(res.status));
  assert.ok(Array.isArray(res.body));
});

test('GET /unknown-route returns 404', async () => {
  const res = await request.get('/unknown-route-xyz');
  assert.equal(res.status, 404);
});