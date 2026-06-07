const API_URL = 'http://localhost:5000/api'; 

document.addEventListener('DOMContentLoaded', () => {
    fetchCompanies();
    fetchStudents();
    fetchInterviews();

    // Save Company Form
    document.getElementById('companyForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            name: document.getElementById('compName').value,
            role: document.getElementById('compRole').value,
            ctc: document.getElementById('compCtc').value,
            location: document.getElementById('compLocation').value
        };
        try {
            const res = await fetch(`${API_URL}/companies`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) { e.target.reset(); fetchCompanies(); }
        } catch (err) { console.error('Error saving company:', err); }
    });

    // Save Student Form
    document.getElementById('studentForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            name: document.getElementById('studName').value,
            email: document.getElementById('studEmail').value,
            batch: document.getElementById('studBatch').value
        };
        try {
            const res = await fetch(`${API_URL}/students`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) { e.target.reset(); fetchStudents(); }
        } catch (err) { console.error('Error saving student:', err); }
    });

    // Schedule Interview Form
    document.getElementById('interviewForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            student: document.getElementById('intStudent').value,       
            company: document.getElementById('intCompany').value,       
            interviewDate: document.getElementById('intDate').value,   
            result: document.getElementById('intResult').value         
        };
        try {
            const res = await fetch(`${API_URL}/interviews`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) { e.target.reset(); fetchInterviews(); }
        } catch (err) { console.error('Error scheduling interview:', err); }
    });
});

// Helper function to extract array from API response safely
function getArrayData(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.data)) return data.data;
    if (data && Array.isArray(data.companies)) return data.companies;
    if (data && Array.isArray(data.students)) return data.students;
    if (data && Array.isArray(data.interviews)) return data.interviews;
    return null;
}

// --- FETCH FUNCTIONS ---

async function fetchCompanies() {
    const listElement = document.getElementById('companyList');
    const dropdown = document.getElementById('intCompany');
    try {
        const res = await fetch(`${API_URL}/companies`);
        const rawData = await res.json();
        const data = getArrayData(rawData);
        
        if (!data || data.length === 0) {
            listElement.innerHTML = '<div>No companies added yet.</div>';
            return;
        }
        listElement.innerHTML = data.map(c => `<div class="data-item"><strong>${c.name || 'N/A'}</strong> - ${c.role || 'N/A'} (${c.location || 'N/A'})</div>`).join('');
        dropdown.innerHTML = '<option value="">Select Company</option>' + data.map(c => `<option value="${c._id}">${c.name || 'N/A'}</option>`).join('');
    } catch (err) { 
        listElement.innerHTML = '<div>Failed to load companies.</div>'; 
    }
}

async function fetchStudents() {
    const listElement = document.getElementById('studentList');
    const dropdown = document.getElementById('intStudent');
    try {
        const res = await fetch(`${API_URL}/students`);
        const rawData = await res.json();
        const data = getArrayData(rawData);

        if (!data || data.length === 0) {
            listElement.innerHTML = '<div>No students added yet.</div>';
            return;
        }
        listElement.innerHTML = data.map(s => `<div class="data-item"><strong>${s.name || 'N/A'}</strong> (${s.batch || 'N/A'})</div>`).join('');
        dropdown.innerHTML = '<option value="">Select Student</option>' + data.map(s => `<option value="${s._id}">${s.name || 'N/A'}</option>`).join('');
    } catch (err) { 
        listElement.innerHTML = '<div>Failed to load students.</div>'; 
    }
}

async function fetchInterviews() {
    const listElement = document.getElementById('interviewList');
    try {
        const res = await fetch(`${API_URL}/interviews`);
        const rawData = await res.json();
        const data = getArrayData(rawData);

        if (!data || data.length === 0) {
            listElement.innerHTML = '<div>No interviews scheduled yet.</div>';
            return;
        }
        listElement.innerHTML = data.map(i => {
            let statusClass = '';
            if (i.result === 'Selected') statusClass = 'status-selected';
            if (i.result === 'Rejected') statusClass = 'status-rejected';
            const studentName = i.student?.name || `Student ID: ${i.student || 'Unknown'}`;
            const companyName = i.company?.name || `Company ID: ${i.company || 'Unknown'}`;
            const dateStr = i.interviewDate ? new Date(i.interviewDate).toLocaleDateString() : 'No date';
            return `<div class="data-item ${statusClass}"><strong>${studentName}</strong> at <strong>${companyName}</strong><br>Date: ${dateStr} | Status: <strong>${i.result || 'Pending'}</strong></div>`;
        }).join('');
    } catch (err) { 
        listElement.innerHTML = '<div>Failed to load interviews.</div>'; 
    }
}
