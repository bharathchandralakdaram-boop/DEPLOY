const express = require('express');
const router = express.Router();
const {
  getComplaints,
  getComplaintById,
  createComplaint,
  updateComplaint,
  deleteComplaint,
  updateStatus,
  addComplaintUpdate
} = require('../controllers/complaintController');

// GET all & POST new
router.route('/')
  .get(getComplaints)
  .post(createComplaint);

// GET single, PUT update, DELETE single
router.route('/:id')
  .get(getComplaintById)
  .put(updateComplaint)
  .delete(deleteComplaint);

// PATCH status
router.patch('/:id/status', updateStatus);

// POST updates note
router.post('/:id/updates', addComplaintUpdate);

module.exports = router;
