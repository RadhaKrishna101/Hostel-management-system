const API = '/api/v1/hostel-students';

const form = document.getElementById('studentForm');
const nameInput = document.getElementById('studentName');
const roomSelect = document.getElementById('roomNumber');
const tableBody = document.getElementById('studentsTableBody');
const reportType = document.getElementById('reportType');

function showAlert(message, type = 'success') {
    document.getElementById('alertArea').innerHTML =
        `<div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${escapeHtml(message)}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>`;
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    }[ch]));
}

async function request(url, options = {}) {
    const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options
    });
    if (response.status === 204) return null;
    const text = await response.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    if (!response.ok) {
        const message = data?.messages
            ? Object.values(data.messages).join(' | ')
            : (data?.message || data?.error || `Request failed (${response.status})`);
        throw new Error(message);
    }
    return data;
}

function formatMoney(value) {
    return Number(value || 0).toFixed(2);
}

function renderStudents(students) {
    if (!students.length) {
        tableBody.innerHTML = '<tr><td colspan="8" class="text-center text-muted">No records found.</td></tr>';
    } else {
        tableBody.innerHTML = students.map(s => `
            <tr>
                <td>${s.studentId}</td>
                <td>${escapeHtml(s.studentName)}</td>
                <td>${escapeHtml(s.roomNumber)}</td>
                <td>${escapeHtml(s.admissionDate)}</td>
                <td>₹${formatMoney(s.totalFees)}</td>
                <td>₹${formatMoney(s.feesPaid)}</td>
                <td>₹${formatMoney(s.pendingFees)}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" data-action="edit" data-id="${s.studentId}">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${s.studentId}">Delete</button>
                </td>
            </tr>`).join('');
    }
    document.getElementById('recordCount').textContent = `${students.length} record(s)`;
}

async function loadAllStudents() {
    try {
        const students = await request(API);
        renderStudents(students);
    } catch (error) {
        showAlert(error.message, 'danger');
        tableBody.innerHTML = '<tr><td colspan="8" class="text-center text-danger">Could not load records.</td></tr>';
    }
}

function resetForm() {
    form.reset();
    document.getElementById('studentId').value = '';
    document.getElementById('formTitle').textContent = 'Add Hostel Student';
    document.getElementById('saveButton').textContent = 'Save Student';
    document.getElementById('cancelEditButton').classList.add('d-none');
    updatePendingPreview();
}

function updatePendingPreview() {
    const total = Number(document.getElementById('totalFees').value || 0);
    const paid = Number(document.getElementById('feesPaid').value || 0);
    document.getElementById('pendingPreview').textContent =
        `Pending fees: ₹${Math.max(0, total - paid).toFixed(2)}`;
}

// Required suggestion: use event listeners to prevent non-English letters, spaces and digits.
// The input event also sanitizes pasted or dragged text, not just keyboard input.
nameInput.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey ||
        ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'].includes(event.key)) return;
    if (!/^[A-Za-z]$/.test(event.key)) event.preventDefault();
});
nameInput.addEventListener('input', () => {
    nameInput.value = nameInput.value.replace(/[^A-Za-z]/g, '');
});
['totalFees', 'feesPaid'].forEach(id =>
    document.getElementById(id).addEventListener('input', updatePendingPreview));

form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const totalFees = Number(document.getElementById('totalFees').value);
    const feesPaid = Number(document.getElementById('feesPaid').value);
    if (feesPaid > totalFees) {
        showAlert('Fees paid cannot be greater than total fees.', 'danger');
        return;
    }

    const payload = {
        studentName: nameInput.value,
        roomNumber: roomSelect.value,
        admissionDate: document.getElementById('admissionDate').value,
        totalFees,
        feesPaid
    };
    const id = document.getElementById('studentId').value;
    try {
        await request(id ? `${API}/${id}` : API, {
            method: id ? 'PUT' : 'POST',
            body: JSON.stringify(payload)
        });
        showAlert(id ? 'Student updated successfully.' : 'Student added successfully.');
        resetForm();
        await loadAllStudents();
    } catch (error) {
        showAlert(error.message, 'danger');
    }
});

document.getElementById('cancelEditButton').addEventListener('click', resetForm);

tableBody.addEventListener('click', async event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const id = button.dataset.id;
    if (button.dataset.action === 'edit') {
        try {
            const s = await request(`${API}/${id}`);
            document.getElementById('studentId').value = s.studentId;
            nameInput.value = s.studentName;
            roomSelect.value = s.roomNumber;
            document.getElementById('admissionDate').value = s.admissionDate;
            document.getElementById('totalFees').value = s.totalFees;
            document.getElementById('feesPaid').value = s.feesPaid;
            document.getElementById('formTitle').textContent = `Edit Student #${id}`;
            document.getElementById('saveButton').textContent = 'Update Student';
            document.getElementById('cancelEditButton').classList.remove('d-none');
            updatePendingPreview();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (error) { showAlert(error.message, 'danger'); }
    } else if (button.dataset.action === 'delete') {
        if (!window.confirm(`Delete student record #${id}? This cannot be undone.`)) return;
        try {
            await request(`${API}/${id}`, { method: 'DELETE' });
            showAlert('Student deleted successfully.');
            await runSelectedReport();
        } catch (error) { showAlert(error.message, 'danger'); }
    }
});

function updateReportFilters() {
    const type = reportType.value;
    document.getElementById('pendingFilter').classList.toggle('d-none', type !== 'pending');
    document.getElementById('roomFilter').classList.toggle('d-none', type !== 'room');
    document.getElementById('dateStartFilter').classList.toggle('d-none', type !== 'admissions');
    document.getElementById('dateEndFilter').classList.toggle('d-none', type !== 'admissions');
}
reportType.addEventListener('change', updateReportFilters);

async function runSelectedReport() {
    try {
        let url = API;
        if (reportType.value === 'pending') {
            const amount = document.getElementById('pendingAmount').value || '0';
            url += `/reports/pending-fees?amount=${encodeURIComponent(amount)}`;
        } else if (reportType.value === 'room') {
            const room = document.getElementById('reportRoom').value;
            if (!room) throw new Error('Please select a room for the room report.');
            url += `/reports/room?roomNo=${encodeURIComponent(room)}`;
        } else if (reportType.value === 'admissions') {
            const start = document.getElementById('reportStart').value;
            const end = document.getElementById('reportEnd').value;
            if (!start || !end) throw new Error('Please select both start and end dates.');
            if (start > end) throw new Error('Start date must be on or before end date.');
            url += `/reports/admissions?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`;
        }
        renderStudents(await request(url));
    } catch (error) { showAlert(error.message, 'danger'); }
}

document.getElementById('runReportButton').addEventListener('click', runSelectedReport);
document.getElementById('refreshButton').addEventListener('click', loadAllStudents);

// Populate the report room dropdown from the same allowed room list as the entry form.
[...roomSelect.querySelectorAll('option')].filter(option => option.value).forEach(option => {
    const clone = option.cloneNode(true);
    document.getElementById('reportRoom').appendChild(clone);
});

loadAllStudents();
updateReportFilters();
