const express = require('express');
const router = express.Router();
const {
  submitFeedback,
  getFeedback,
} = require('../controllers/feedbackController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, submitFeedback)
  .get(protect, authorize('admin', 'community_coordinator', 'group_captain'), getFeedback);

module.exports = router;
