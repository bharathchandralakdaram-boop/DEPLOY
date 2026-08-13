/**
 * In-Memory Seed Data for CampusFix Backend
 * Pre-seeded with 8+ realistic complaints for demo and testing.
 */

let complaints = [
  {
    id: 'CMP-2026-101',
    title: 'Wi-Fi connectivity failure on Library 3rd Floor',
    description: 'The Wi-Fi access point in the east wing quiet study area drops connection every few minutes. Signal strength is erratic.',
    category: 'Wi-Fi',
    priority: 'High',
    location: 'Central Library',
    roomNumber: 'Room 304',
    studentName: 'Alex Mercer',
    studentEmail: 'student@campusfix.com',
    status: 'In Progress',
    evidenceImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    createdAt: '2026-08-11T09:30:00.000Z',
    updatedAt: '2026-08-12T14:15:00.000Z',
    updates: [
      {
        id: 'UPD-101-1',
        message: 'Complaint submitted by Alex Mercer',
        status: 'Submitted',
        createdAt: '2026-08-11T09:30:00.000Z',
        updatedBy: 'Alex Mercer'
      },
      {
        id: 'UPD-101-2',
        message: 'Acknowledged by System Administrator',
        status: 'Pending',
        createdAt: '2026-08-11T10:15:00.000Z',
        updatedBy: 'Admin'
      },
      {
        id: 'UPD-101-3',
        message: 'IT Infrastructure team dispatched to replace router hardware',
        status: 'In Progress',
        createdAt: '2026-08-12T14:15:00.000Z',
        updatedBy: 'Admin'
      }
    ]
  },
  {
    id: 'CMP-2026-102',
    title: 'AC cooling unit leaking water in Lab 202',
    description: 'The main wall-mounted AC unit above desk 12 is dripping water continuously onto circuit testing equipment.',
    category: 'Laboratory',
    priority: 'Critical',
    location: 'Science & Innovation Block',
    roomNumber: 'Lab 202',
    studentName: 'Alex Mercer',
    studentEmail: 'student@campusfix.com',
    status: 'Pending',
    evidenceImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    createdAt: '2026-08-12T11:20:00.000Z',
    updatedAt: '2026-08-12T11:20:00.000Z',
    updates: [
      {
        id: 'UPD-102-1',
        message: 'Complaint submitted by Alex Mercer',
        status: 'Submitted',
        createdAt: '2026-08-12T11:20:00.000Z',
        updatedBy: 'Alex Mercer'
      },
      {
        id: 'UPD-102-2',
        message: 'Queued for Facility Management team review',
        status: 'Pending',
        createdAt: '2026-08-12T11:20:00.000Z',
        updatedBy: 'System'
      }
    ]
  },
  {
    id: 'CMP-2026-103',
    title: 'Projector HDMI display flickers in Seminar Hall B',
    description: 'During morning lectures, the ceiling projector color balance shifts to green and flickers intermittently when connected to HDMI.',
    category: 'Equipment',
    priority: 'Medium',
    location: 'Academic Block A',
    roomNumber: 'Seminar Hall B',
    studentName: 'Alex Mercer',
    studentEmail: 'student@campusfix.com',
    status: 'Resolved',
    evidenceImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    createdAt: '2026-08-08T15:45:00.000Z',
    updatedAt: '2026-08-10T16:30:00.000Z',
    updates: [
      {
        id: 'UPD-103-1',
        message: 'Complaint submitted',
        status: 'Submitted',
        createdAt: '2026-08-08T15:45:00.000Z',
        updatedBy: 'Alex Mercer'
      },
      {
        id: 'UPD-103-2',
        message: 'Assigned to AV Support',
        status: 'Pending',
        createdAt: '2026-08-09T09:00:00.000Z',
        updatedBy: 'Admin'
      },
      {
        id: 'UPD-103-3',
        message: 'Replacing faulty HDMI cable and adapter box',
        status: 'In Progress',
        createdAt: '2026-08-09T14:00:00.000Z',
        updatedBy: 'Admin'
      },
      {
        id: 'UPD-103-4',
        message: 'Tested projector connection. System functioning normally.',
        status: 'Resolved',
        createdAt: '2026-08-10T16:30:00.000Z',
        updatedBy: 'Admin'
      }
    ]
  },
  {
    id: 'CMP-2026-104',
    title: 'Broken desk chair and loose armrest in Room 108',
    description: 'Chair on row 3 has a snapped backrest bolt making it unsafe to sit on during classes.',
    category: 'Classroom',
    priority: 'Low',
    location: 'Humanities Complex',
    roomNumber: 'Room 108',
    studentName: 'Rahul Sharma',
    studentEmail: 'rahul.s@campusfix.com',
    status: 'Pending',
    evidenceImage: '',
    createdAt: '2026-08-13T08:15:00.000Z',
    updatedAt: '2026-08-13T08:15:00.000Z',
    updates: [
      {
        id: 'UPD-104-1',
        message: 'Complaint registered in portal',
        status: 'Submitted',
        createdAt: '2026-08-13T08:15:00.000Z',
        updatedBy: 'Rahul Sharma'
      }
    ]
  },
  {
    id: 'CMP-2026-105',
    title: 'Restroom water dispenser filter replacement needed',
    description: 'Filter replacement indicator light is flashing red on Block C ground floor water cooler.',
    category: 'Cleanliness',
    priority: 'Medium',
    location: 'Hostel Block C',
    roomNumber: 'Ground Floor Lobby',
    studentName: 'Priya Verma',
    studentEmail: 'priya.v@campusfix.com',
    status: 'In Progress',
    evidenceImage: '',
    createdAt: '2026-08-10T13:00:00.000Z',
    updatedAt: '2026-08-11T11:00:00.000Z',
    updates: [
      {
        id: 'UPD-105-1',
        message: 'Complaint filed',
        status: 'Submitted',
        createdAt: '2026-08-10T13:00:00.000Z',
        updatedBy: 'Priya Verma'
      },
      {
        id: 'UPD-105-2',
        message: 'Forwarded to Sanitation & Plumbing Supervisor',
        status: 'Pending',
        createdAt: '2026-08-11T09:00:00.000Z',
        updatedBy: 'Admin'
      },
      {
        id: 'UPD-105-3',
        message: 'New filter ordered and scheduled for installation',
        status: 'In Progress',
        createdAt: '2026-08-11T11:00:00.000Z',
        updatedBy: 'Admin'
      }
    ]
  },
  {
    id: 'CMP-2026-106',
    title: 'Main circuit breaker tripping in Electronics Lab',
    description: 'Power cuts off every time 3 or more oscilloscope stations are powered simultaneously.',
    category: 'Electricity',
    priority: 'Critical',
    location: 'Engineering Block B',
    roomNumber: 'Lab 305',
    studentName: 'David Chen',
    studentEmail: 'david.c@campusfix.com',
    status: 'In Progress',
    evidenceImage: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=600&q=80',
    createdAt: '2026-08-12T16:00:00.000Z',
    updatedAt: '2026-08-13T09:30:00.000Z',
    updates: [
      {
        id: 'UPD-106-1',
        message: 'High priority electrical issue reported',
        status: 'Submitted',
        createdAt: '2026-08-12T16:00:00.000Z',
        updatedBy: 'David Chen'
      },
      {
        id: 'UPD-106-2',
        message: 'Chief Electrician assigned to inspect load distributor',
        status: 'In Progress',
        createdAt: '2026-08-13T09:30:00.000Z',
        updatedBy: 'Admin'
      }
    ]
  },
  {
    id: 'CMP-2026-107',
    title: 'Elevator door sensor jam in Administrative Building',
    description: 'Elevator 2 door sensor gets stuck on 2nd floor causing doors to re-open continuously.',
    category: 'Maintenance',
    priority: 'High',
    location: 'Administration Block',
    roomNumber: 'Elevator 2',
    studentName: 'Sofia Patel',
    studentEmail: 'sofia.p@campusfix.com',
    status: 'Resolved',
    evidenceImage: '',
    createdAt: '2026-08-07T11:00:00.000Z',
    updatedAt: '2026-08-08T17:00:00.000Z',
    updates: [
      {
        id: 'UPD-107-1',
        message: 'Elevator door fault logged',
        status: 'Submitted',
        createdAt: '2026-08-07T11:00:00.000Z',
        updatedBy: 'Sofia Patel'
      },
      {
        id: 'UPD-107-2',
        message: 'Elevator maintenance contractor recalibrated infrared door sensors',
        status: 'Resolved',
        createdAt: '2026-08-08T17:00:00.000Z',
        updatedBy: 'Admin'
      }
    ]
  },
  {
    id: 'CMP-2026-108',
    title: 'Spill cleanup required near Student Dining Hall entrance',
    description: 'Liquid spill on tile floor creating a slip hazard near the main cafeteria entrance doors.',
    category: 'Cleanliness',
    priority: 'Medium',
    location: 'Student Union Building',
    roomNumber: 'Dining Hall Entrance',
    studentName: 'Marcus Johnson',
    studentEmail: 'marcus.j@campusfix.com',
    status: 'Resolved',
    evidenceImage: '',
    createdAt: '2026-08-12T12:00:00.000Z',
    updatedAt: '2026-08-12T12:45:00.000Z',
    updates: [
      {
        id: 'UPD-108-1',
        message: 'Janitorial request created',
        status: 'Submitted',
        createdAt: '2026-08-12T12:00:00.000Z',
        updatedBy: 'Marcus Johnson'
      },
      {
        id: 'UPD-108-2',
        message: 'Sanitation team cleaned area and placed caution wet floor sign',
        status: 'Resolved',
        createdAt: '2026-08-12T12:45:00.000Z',
        updatedBy: 'Admin'
      }
    ]
  }
];

module.exports = {
  getComplaintsData: () => complaints,
  setComplaintsData: (newData) => { complaints = newData; }
};
