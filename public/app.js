const form = document.getElementById('attendanceForm');
const tableBody = document.getElementById('attendanceTable');
const formMessage = document.getElementById('formMessage');
const apiStatus = document.getElementById('apiStatus');
const statusDot = document.querySelector('.status-dot');
const refreshButton = document.getElementById('refreshButton');

const today = () => new Date().toISOString().split('T')[0];

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const setMessage = (text, type = '') => {
  formMessage.textContent = text;
  formMessage.className = `message ${type}`.trim();
};

const checkApiHealth = async () => {
  try {
    const response = await fetch('/health');
    if (!response.ok) {
      throw new Error('Server unavailable');
    }

    apiStatus.textContent = 'Online';
    statusDot.classList.add('online');
  } catch (error) {
    apiStatus.textContent = 'Offline';
    statusDot.classList.remove('online');
  }
};

const renderRecords = (records) => {
  if (!records.length) {
    tableBody.innerHTML = '<tr><td colspan="4">No attendance records found.</td></tr>';
    return;
  }

  tableBody.innerHTML = records
    .map((record) => {
      const statusClass = record.status === 'Absent' ? 'absent' : 'present';
      return `
        <tr>
          <td>${escapeHtml(record.studentName)}</td>
          <td>${escapeHtml(record.rollNumber || '-')}</td>
          <td>${escapeHtml(record.date)}</td>
          <td><span class="badge ${statusClass}">${escapeHtml(record.status)}</span></td>
        </tr>
      `;
    })
    .join('');
};

const loadAttendance = async () => {
  tableBody.innerHTML = '<tr><td colspan="4">Loading records...</td></tr>';

  try {
    const response = await fetch('/api/attendance/all');
    const records = await response.json();

    if (!response.ok) {
      throw new Error(records.message || 'Unable to load attendance');
    }

    renderRecords(records);
  } catch (error) {
    tableBody.innerHTML = `<tr><td colspan="4">${error.message}</td></tr>`;
  }
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  setMessage('Submitting attendance...');

  const formData = new FormData(form);
  const payload = {
    studentName: formData.get('studentName'),
    rollNumber: formData.get('rollNumber'),
    status: formData.get('status'),
    date: today()
  };

  try {
    const response = await fetch('/api/attendance/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Unable to submit attendance');
    }

    form.reset();
    setMessage('Attendance marked successfully.', 'success');
    await loadAttendance();
  } catch (error) {
    setMessage(error.message, 'error');
  }
});

refreshButton.addEventListener('click', loadAttendance);

checkApiHealth();
loadAttendance();
