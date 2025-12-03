const express = require('express');
const router = express.Router();
const {
  createDiscussion,
  getMessageHistory,
} = require('../controllers/discussionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createDiscussion);
router.route('/:id/messages').get(protect, getMessageHistory);

module.exports = router;
