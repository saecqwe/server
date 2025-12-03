const express = require('express');
const router = express.Router();
const {
  assignTask,
  updateTaskStatus,
  getMyTasks,
} = require('../controllers/taskController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('admin', 'community_coordinator', 'group_captain'), assignTask);

router.route('/mytasks')
  .get(protect, getMyTasks);

router.route('/:id/status')
  .put(protect, updateTaskStatus);

module.exports = router;
