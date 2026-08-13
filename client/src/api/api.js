/**
 * CampusFix Central API Helper
 * Communicates with backend REST API endpoints using fetch().
 * Includes realistic fallback data for standalone frontend testing.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

// Initial Mock Seed Data (used as fallback when backend is unreachable)
const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-2026-101',
    title: 'Wi-Fi connectivity failure on Library 3rd Floor',
    description: 'The Wi-Fi access point in the east wing quiet study area keeps disconnecting every few minutes.',
    category: 'Wi-Fi',
    priority: 'High',
    location: 'Central Library',
    roomNumber: 'Room 304',
    status: 'In Progress',
    studentName: 'Alex Mercer',
    studentEmail: 'student@campusfix.com',
    createdAt: '2026-08-11T09:30:00.000Z',
    updatedAt: '2026-08-12T14:15:00.000Z',
    evidenceImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    updates: [
      { id: 'UPD-101-1', status: 'Submitted', createdAt: '2026-08-11T09:30:00.000Z', message: 'Complaint submitted by Alex Mercer', updatedBy: 'Alex Mercer' },
      { id: 'UPD-101-2', status: 'Pending', createdAt: '2026-08-11T10:15:00.000Z', message: 'Acknowledged by System Administrator', updatedBy: 'Admin' },
      { id: 'UPD-101-3', status: 'In Progress', createdAt: '2026-08-12T14:15:00.000Z', message: 'IT Infrastructure team dispatched', updatedBy: 'Admin' }
    ]
  },
  {
    id: 'CMP-2026-102',
    title: 'AC cooling unit leaking water in Lab 202',
    description: 'The main wall-mounted AC unit above desk 12 is dripping water continuously.',
    category: 'Laboratory',
    priority: 'Critical',
    location: 'Science & Innovation Block',
    roomNumber: 'Lab 202',
    status: 'Pending',
    studentName: 'Alex Mercer',
    studentEmail: 'student@campusfix.com',
    createdAt: '2026-08-12T11:20:00.000Z',
    updatedAt: '2026-08-12T11:20:00.000Z',
    evidenceImage: '',
    updates: [
      { id: 'UPD-102-1', status: 'Submitted', createdAt: '2026-08-12T11:20:00.000Z', message: 'Complaint submitted by Alex Mercer', updatedBy: 'Alex Mercer' }
    ]
  },
  {
    id: 'CMP-2026-103',
    title: 'Projector HDMI display flickers in Seminar Hall B',
    description: 'The ceiling projector color shifts to green and flickers intermittently when connected via HDMI.',
    category: 'Equipment',
    priority: 'Medium',
    location: 'Academic Block A',
    roomNumber: 'Seminar Hall B',
    status: 'Resolved',
    studentName: 'Alex Mercer',
    studentEmail: 'student@campusfix.com',
    createdAt: '2026-08-08T15:45:00.000Z',
    updatedAt: '2026-08-10T16:30:00.000Z',
    evidenceImage: '',
    updates: [
      { id: 'UPD-103-1', status: 'Submitted', createdAt: '2026-08-08T15:45:00.000Z', message: 'Complaint submitted', updatedBy: 'Alex Mercer' },
      { id: 'UPD-103-2', status: 'Resolved', createdAt: '2026-08-10T16:30:00.000Z', message: 'Tested projector connection. System functioning normally.', updatedBy: 'Admin' }
    ]
  }
];

// Local storage helpers for offline fallback
const getLocalComplaints = () => {
  try {
    const stored = localStorage.getItem('campusfix_complaints');
    return stored ? JSON.parse(stored) : INITIAL_COMPLAINTS;
  } catch (e) {
    return INITIAL_COMPLAINTS;
  }
};

const saveLocalComplaints = (data) => {
  localStorage.setItem('campusfix_complaints', JSON.stringify(data));
};

/**
 * Generic fetch wrapper.
 * - Unwraps backend { success, data } envelope automatically.
 * - Falls back to local function if fetch fails.
 */
async function fetchWithFallback(url, options = {}, fallbackFn) {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const json = await response.json();

    // Unwrap the backend envelope: { success: true, data: ... }
    if (json && json.success && json.data !== undefined) {
      return json.data;
    }

    // If there's no envelope, return raw (some endpoints like delete return { success, message })
    return json;
  } catch (error) {
    console.warn(`[CampusFix API] Fetch failed for ${url}. Using local fallback:`, error.message);
    return fallbackFn();
  }
}

export const api = {
  // GET /api/complaints
  async getComplaints() {
    return fetchWithFallback(
      `${API_BASE_URL}/api/complaints`,
      { method: 'GET' },
      () => getLocalComplaints()
    );
  },

  // GET /api/complaints/:id
  async getComplaintById(id) {
    return fetchWithFallback(
      `${API_BASE_URL}/api/complaints/${id}`,
      { method: 'GET' },
      () => {
        const complaints = getLocalComplaints();
        const found = complaints.find(c => c.id === id);
        if (!found) throw new Error('Complaint not found');
        return found;
      }
    );
  },

  // POST /api/complaints
  async createComplaint(complaintData) {
    return fetchWithFallback(
      `${API_BASE_URL}/api/complaints`,
      {
        method: 'POST',
        body: JSON.stringify(complaintData)
      },
      () => {
        const complaints = getLocalComplaints();
        const newId = `CMP-2026-${Math.floor(100 + Math.random() * 900)}`;
        const now = new Date().toISOString();
        const newComplaint = {
          id: newId,
          ...complaintData,
          status: 'Pending',
          createdAt: now,
          updatedAt: now,
          updates: [
            {
              id: `UPD-${newId.replace('CMP-2026-', '')}-1`,
              status: 'Submitted',
              createdAt: now,
              message: `Complaint submitted by ${complaintData.studentName || 'Student'}`,
              updatedBy: complaintData.studentName || 'Student'
            }
          ]
        };
        const updatedList = [newComplaint, ...complaints];
        saveLocalComplaints(updatedList);
        return newComplaint;
      }
    );
  },

  // PUT /api/complaints/:id
  async updateComplaint(id, updateData) {
    return fetchWithFallback(
      `${API_BASE_URL}/api/complaints/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(updateData)
      },
      () => {
        const complaints = getLocalComplaints();
        const index = complaints.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Complaint not found');
        const updated = { ...complaints[index], ...updateData, updatedAt: new Date().toISOString() };
        complaints[index] = updated;
        saveLocalComplaints(complaints);
        return updated;
      }
    );
  },

  // DELETE /api/complaints/:id
  async deleteComplaint(id) {
    return fetchWithFallback(
      `${API_BASE_URL}/api/complaints/${id}`,
      { method: 'DELETE' },
      () => {
        const complaints = getLocalComplaints();
        const filtered = complaints.filter(c => c.id !== id);
        saveLocalComplaints(filtered);
        return { message: 'Complaint deleted successfully' };
      }
    );
  },

  // PATCH /api/complaints/:id/status
  async updateStatus(id, status, note = '') {
    return fetchWithFallback(
      `${API_BASE_URL}/api/complaints/${id}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status, note })
      },
      () => {
        const complaints = getLocalComplaints();
        const index = complaints.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Complaint not found');
        const now = new Date().toISOString();
        const currentUpdates = complaints[index].updates || [];
        const newUpdate = {
          id: `UPD-${id.replace('CMP-2026-', '')}-${currentUpdates.length + 1}`,
          status,
          createdAt: now,
          message: note || `Status updated to ${status} by Admin`,
          updatedBy: 'Admin'
        };
        const updated = { ...complaints[index], status, updatedAt: now, updates: [...currentUpdates, newUpdate] };
        complaints[index] = updated;
        saveLocalComplaints(complaints);
        return updated;
      }
    );
  },

  // POST /api/complaints/:id/updates
  async addUpdateNote(id, message) {
    return fetchWithFallback(
      `${API_BASE_URL}/api/complaints/${id}/updates`,
      {
        method: 'POST',
        body: JSON.stringify({ message })
      },
      () => {
        const complaints = getLocalComplaints();
        const index = complaints.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Complaint not found');
        const now = new Date().toISOString();
        const currentUpdates = complaints[index].updates || [];
        const newUpdate = {
          id: `UPD-${id.replace('CMP-2026-', '')}-${currentUpdates.length + 1}`,
          status: complaints[index].status,
          createdAt: now,
          message: message,
          updatedBy: 'Admin'
        };
        const updated = { ...complaints[index], updatedAt: now, updates: [...currentUpdates, newUpdate] };
        complaints[index] = updated;
        saveLocalComplaints(complaints);
        return updated;
      }
    );
  },

  // GET /api/stats
  async getStats() {
    return fetchWithFallback(
      `${API_BASE_URL}/api/stats`,
      { method: 'GET' },
      () => {
        const complaints = getLocalComplaints();
        const total = complaints.length;
        const pending = complaints.filter(c => c.status === 'Pending' || c.status === 'Submitted').length;
        const inProgress = complaints.filter(c => c.status === 'In Progress').length;
        const resolved = complaints.filter(c => c.status === 'Resolved').length;
        const critical = complaints.filter(c => c.priority === 'Critical').length;
        const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;
        return { total, pending, inProgress, resolved, critical, resolutionRate };
      }
    );
  }
};
