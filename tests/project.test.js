const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');

test('required project files exist', () => {
  [
    'server.js',
    'Dockerfile',
    'docker-compose.yml',
    '.github/workflows/deploy.yml',
    'public/index.html',
    'models/Attendance.js',
    'routes/attendanceRoutes.js'
  ].forEach((file) => {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} should exist`);
  });
});

test('package.json includes expected scripts', () => {
  const pkg = require('../package.json');

  assert.equal(pkg.scripts.start, 'node server.js');
  assert.equal(pkg.scripts.test, 'node --test tests/*.test.js');
});
