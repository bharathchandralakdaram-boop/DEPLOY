const { getComplaintsData, setComplaintsData } = require('../data/complaints');

const VALID_CATEGORIES = ['Wi-Fi', 'Classroom', 'Hostel', 'Laboratory', 'Maintenance', 'Cleanliness', 'Electricity', 'Equipment', 'Other'];
const VALID_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const VALID_STATUSES = ['Pending', 'In Progress', 'Resolved'];

/**
 * @desc    Get all complaints with optional filtering & search
 * @route   GET /api/complaints
 */
const getComplaints = (req, res, next) => {
  try {
    let list = getComplaintsData();
    const { category, status, priority, search } = req.query;

    if (category) {
      list = list.filter(c => c.category.toLowerCase() === category.toLowerCase());
    }

    if (status) {
      list = list.filter(c => c.status.toLowerCase() === status.toLowerCase());
    }

    if (priority) {
      list = list.filter(c => c.priority.toLowerCase() === priority.toLowerCase());
    }

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(c => 
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        (c.location && c.location.toLowerCase().includes(q)) ||
        (c.roomNumber && c.roomNumber.toLowerCase().includes(q)) ||
        (c.studentName && c.studentName.toLowerCase().includes(q))
      );
    }

    res.status(200).json({
      success: true,
      count: list.length,
      data: list
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single complaint by ID
 * @route   GET /api/complaints/:id
 */
const getComplaintById = (req, res, next) => {
  try {
    const list = getComplaintsData();
    const found = list.find(c => c.id.toLowerCase() === req.params.id.toLowerCase());

    if (!found) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      });
    }

    res.status(200).json({
      success: true,
      data: found
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new complaint ticket
 * @route   POST /api/complaints
 */
const createComplaint = (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      priority,
      location,
      roomNumber,
      studentName,
      studentEmail,
      evidenceImage
    } = req.body;

    // Required Field Validations
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Complaint title is required' });
    }
    if (!description || !description.trim()) {
      return res.status(400).json({ success: false, message: 'Complaint description is required' });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ success: false, message: 'Category is required' });
    }
    if (!priority || !priority.trim()) {
      return res.status(400).json({ success: false, message: 'Priority is required' });
    }
    if (!location || !location.trim()) {
      return res.status(400).json({ success: false, message: 'Location/Building is required' });
    }
    if (!studentName || !studentName.trim()) {
      return res.status(400).json({ success: false, message: 'Student name is required' });
    }
    if (!studentEmail || !studentEmail.trim()) {
      return res.status(400).json({ success: false, message: 'Student email is required' });
    }

    // Validate Category & Priority
    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ success: false, message: `Invalid category. Allowed: ${VALID_CATEGORIES.join(', ')}` });
    }
    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ success: false, message: `Invalid priority. Allowed: ${VALID_PRIORITIES.join(', ')}` });
    }

    const list = getComplaintsData();
    const newId = `CMP-2026-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date().toISOString();

    const newComplaint = {
      id: newId,
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      priority: priority.trim(),
      location: location.trim(),
      roomNumber: roomNumber ? roomNumber.trim() : 'N/A',
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim(),
      status: 'Pending',
      evidenceImage: evidenceImage || '',
      createdAt: now,
      updatedAt: now,
      updates: [
        {
          id: `UPD-${newId.replace('CMP-2026-', '')}-1`,
          message: `Complaint submitted by ${studentName.trim()}`,
          status: 'Submitted',
          createdAt: now,
          updatedBy: studentName.trim()
        }
      ]
    };

    setComplaintsData([newComplaint, ...list]);

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      data: newComplaint
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update complaint details
 * @route   PUT /api/complaints/:id
 */
const updateComplaint = (req, res, next) => {
  try {
    const list = getComplaintsData();
    const index = list.findIndex(c => c.id.toLowerCase() === req.params.id.toLowerCase());

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    const target = list[index];
    const { title, description, category, priority, location, roomNumber, evidenceImage } = req.body;

    if (category && !VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ success: false, message: `Invalid category` });
    }
    if (priority && !VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ success: false, message: `Invalid priority` });
    }

    const updated = {
      ...target,
      ...(title !== undefined && { title: title.trim() }),
      ...(description !== undefined && { description: description.trim() }),
      ...(category !== undefined && { category: category.trim() }),
      ...(priority !== undefined && { priority: priority.trim() }),
      ...(location !== undefined && { location: location.trim() }),
      ...(roomNumber !== undefined && { roomNumber: roomNumber.trim() }),
      ...(evidenceImage !== undefined && { evidenceImage }),
      updatedAt: new Date().toISOString()
    };

    list[index] = updated;
    setComplaintsData(list);

    res.status(200).json({
      success: true,
      message: 'Complaint updated successfully',
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete complaint
 * @route   DELETE /api/complaints/:id
 */
const deleteComplaint = (req, res, next) => {
  try {
    const list = getComplaintsData();
    const index = list.findIndex(c => c.id.toLowerCase() === req.params.id.toLowerCase());

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    const filtered = list.filter(c => c.id.toLowerCase() !== req.params.id.toLowerCase());
    setComplaintsData(filtered);

    res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Patch complaint status
 * @route   PATCH /api/complaints/:id/status
 */
const updateStatus = (req, res, next) => {
  try {
    const { status, note } = req.body;

    if (!status || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${VALID_STATUSES.join(', ')}`
      });
    }

    const list = getComplaintsData();
    const index = list.findIndex(c => c.id.toLowerCase() === req.params.id.toLowerCase());

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    const now = new Date().toISOString();
    const target = list[index];

    const newUpdateItem = {
      id: `UPD-${target.id.replace('CMP-2026-', '')}-${(target.updates || []).length + 1}`,
      message: note || `Status updated to ${status} by Admin`,
      status: status,
      createdAt: now,
      updatedBy: 'Admin'
    };

    const updated = {
      ...target,
      status: status,
      updatedAt: now,
      updates: [...(target.updates || []), newUpdateItem]
    };

    list[index] = updated;
    setComplaintsData(list);

    res.status(200).json({
      success: true,
      message: `Status updated to ${status}`,
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add update/progress note to complaint timeline
 * @route   POST /api/complaints/:id/updates
 */
const addComplaintUpdate = (req, res, next) => {
  try {
    const { message, updatedBy } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Update message is required' });
    }

    const list = getComplaintsData();
    const index = list.findIndex(c => c.id.toLowerCase() === req.params.id.toLowerCase());

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    const now = new Date().toISOString();
    const target = list[index];

    const newUpdateItem = {
      id: `UPD-${target.id.replace('CMP-2026-', '')}-${(target.updates || []).length + 1}`,
      message: message.trim(),
      status: target.status,
      createdAt: now,
      updatedBy: updatedBy || 'Admin'
    };

    const updated = {
      ...target,
      updatedAt: now,
      updates: [...(target.updates || []), newUpdateItem]
    };

    list[index] = updated;
    setComplaintsData(list);

    res.status(200).json({
      success: true,
      message: 'Progress update recorded',
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getComplaints,
  getComplaintById,
  createComplaint,
  updateComplaint,
  deleteComplaint,
  updateStatus,
  addComplaintUpdate
};
