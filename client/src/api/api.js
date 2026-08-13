/**
 * CampusFix Central API Helper
 * Communicates with backend endpoints using fetch() and VITE_API_URL env variable.
 * Includes realistic fallback data management for standalone frontend testing & Vercel deployment.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Initial Mock Seed Data
const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-2026-101',
    title: 'Wi-Fi connectivity failure on Library 3rd Floor',
    description: 'The Wi-Fi access point in the east wing quiet study area keeps disconnecting every few minutes. Signal strength drops drastically.',
    category: 'Wi-Fi',
    priority: 'High',
    building: 'Central Library',
    roomNumber: 'Room 304',
    status: 'In Progress',
    submittedBy: 'student@campusfix.com',
    studentName: 'Alex Mercer',
    studentId: 'STU-2024-8841',
    department: 'Computer Science & Engineering',
    createdAt: '2026-08-11T09:30:00.000Z',
    updatedAt: '2026-08-12T14:15:00.000Z',
    evidenceImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    timeline: [
      { status: 'Submitted', timestamp: '2026-08-11T09:30:00.000Z', message: 'Complaint submitted by Alex Mercer' },
      { status: 'Pending', timestamp: '2026-08-11T10:15:00.000Z', message: 'Acknowledged by System Administrator' },
      { status: 'In Progress', timestamp: '2026-08-12T14:15:00.000Z', message: 'IT Infrastructure team dispatched to check router hardware' }
    ]
  },
  {
    id: 'CMP-2026-102',
    title: 'AC cooling unit leaking water in Lab 202',
    description: 'The main wall-mounted AC unit above desk 12 is dripping water continuously onto circuit testing equipment.',
    category: 'Laboratory',
    priority: 'Critical',
    building: 'Science & Innovation Block',
    roomNumber: 'Lab 202',
    status: 'Pending',
    submittedBy: 'student@campusfix.com',
    studentName: 'Alex Mercer',
    studentId: 'STU-2024-8841',
    department: 'Computer Science & Engineering',
    createdAt: '2026-08-12T11:20:00.000Z',
    updatedAt: '2026-08-12T11:20:00.000Z',
    evidenceImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    timeline: [
      { status: 'Submitted', timestamp: '2026-08-12T11:20:00.000Z', message: 'Complaint submitted by Alex Mercer' },
      { status: 'Pending', timestamp: '2026-08-12T11:20:00.000Z', message: 'Queued for Facility Management team review' }
    ]
  },
  {
    id: 'CMP-2026-103',
    title: 'Projector HDMI display flickers in Seminar Hall B',
    description: 'During morning lectures, the ceiling projector color balance shifts to green and flickers intermittently when connected to HDMI.',
    category: 'Equipment',
    priority: 'Medium',
    building: 'Academic Block A',
    roomNumber: 'Seminar Hall B',
    status: 'Resolved',
    submittedBy: 'student@campusfix.com',
    studentName: 'Alex Mercer',
    studentId: 'STU-2024-8841',
    department: 'Computer Science & Engineering',
    createdAt: '2026-08-08T15:45:00.000Z',
    updatedAt: '2026-08-10T16:30:00.000Z',
    evidenceImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    timeline: [
      { status: 'Submitted', timestamp: '2026-08-08T15:45:00.000Z', message: 'Complaint submitted' },
      { status: 'Pending', timestamp: '2026-08-09T09:00:00.000Z', message: 'Assigned to AV Support' },
      { status: 'In Progress', timestamp: '2026-08-09T14:00:00.000Z', message: 'Replacing faulty HDMI cable and adapter box' },
      { status: 'Resolved', timestamp: '2026-08-10T16:30:00.000Z', message: 'Tested projector connection. System functioning normally.' }
    ]
  },
  {
    id: 'CMP-2026-104',
    title: 'Broken desk chair and loose armrest in Room 108',
    description: 'Chair on row 3 has a snapped backrest bolt making it unsafe to sit on.',
    category: 'Classroom',
    priority: 'Low',
    building: 'Humanities Complex',
    roomNumber: 'Room 108',
    status: 'Submitted',
    submittedBy: 'rahul.s@campusfix.com',
    studentName: 'Rahul Sharma',
    studentId: 'STU-2024-5512',
    department: 'Electrical Engineering',
    createdAt: '2026-08-13T08:15:00.000Z',
    updatedAt: '2026-08-13T08:15:00.000Z',
    evidenceImage: '',
    timeline: [
      { status: 'Submitted', timestamp: '2026-08-13T08:15:00.000Z', message: 'Complaint registered in portal' }
    ]
  },
  {
    id: 'CMP-2026-105',
    title: 'Restroom water dispenser filter replacement needed',
    description: 'Filter replacement indicator light is flashing red on Block C ground floor water cooler.',
    category: 'Cleanliness',
    priority: 'Medium',
    building: 'Hostel Block C',
    roomNumber: 'Ground Floor Lobby',
    status: 'In Progress',
    submittedBy: 'priya.v@campusfix.com',
    studentName: 'Priya Verma',
    studentId: 'STU-2024-9903',
    department: 'Mechanical Engineering',
    createdAt: '2026-08-10T13:00:00.000Z',
    updatedAt: '2026-08-11T11:00:00.000Z',
    evidenceImage: '',
    timeline: [
      { status: 'Submitted', timestamp: '2026-08-10T13:00:00.000Z', message: 'Complaint filed' },
      { status: 'Pending', timestamp: '2026-08-11T09:00:00.000Z', message: 'Forwarded to Sanitation & Plumbing Supervisor' },
      { status: 'In Progress', timestamp: '2026-08-11T11:00:00.000Z', message: 'New filter ordered and scheduled for installation' }
    ]
  }
];

// Helper to access persistent local storage fallback
const getLocalComplaints = () => {
  const stored = localStorage.getItem('campusfix_complaints');
  if (!stored) {
    localStorage.setItem('campusfix_complaints', JSON.stringify(INITIAL_COMPLAINTS));
    return INITIAL_COMPLAINTS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return INITIAL_COMPLAINTS;
  }
};

const saveLocalComplaints = (data) => {
  localStorage.setItem('campusfix_complaints', JSON.stringify(data));
};

// Generic fetch wrapper with graceful offline fallback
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

    return await response.json();
  } catch (error) {
    console.warn(`[CampusFix API] Fetch failed for ${url}. Executing local fallback:`, error.message);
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
          status: 'Submitted',
          createdAt: now,
          updatedAt: now,
          timeline: [
            {
              status: 'Submitted',
              timestamp: now,
              message: `Complaint submitted by ${complaintData.studentName || complaintData.submittedBy || 'Student'}`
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

        const updated = {
          ...complaints[index],
          ...updateData,
          updatedAt: new Date().toISOString()
        };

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
        return { success: true, message: 'Complaint deleted successfully', id };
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
        const currentTimeline = complaints[index].timeline || [];
        
        const newTimelineEvent = {
          status,
          timestamp: now,
          message: note || `Status updated to ${status} by Admin`
        };

        const updated = {
          ...complaints[index],
          status,
          updatedAt: now,
          timeline: [...currentTimeline, newTimelineEvent]
        };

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
        const currentTimeline = complaints[index].timeline || [];

        const newTimelineEvent = {
          status: complaints[index].status,
          timestamp: now,
          message: message
        };

        const updated = {
          ...complaints[index],
          updatedAt: now,
          timeline: [...currentTimeline, newTimelineEvent]
        };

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

        return {
          total,
          pending,
          inProgress,
          resolved,
          critical,
          resolutionRate
        };
      }
    );
  }
};
