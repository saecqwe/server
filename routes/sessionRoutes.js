const express = require('express');
const router = express.Router();
const {
  createSession,
  markAttendance,
  getSessions,
  getSessionById,
} = require('../controllers/sessionController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('admin', 'community_coordinator', 'group_captain'), createSession)
  .get(protect, getSessions);

router.route('/:id')
  .get(protect, getSessionById);

router.route('/:id/attendance')
  .post(protect, authorize('admin', 'community_coordinator', 'group_captain'), markAttendance);

module.exports = router;
