const express = require('express');
const router = express.Router();
const {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
} = require('../controllers/groupController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('admin', 'community_coordinator'), createGroup)
  .get(protect, getGroups);

router.route('/:id')
  .get(protect, getGroupById)
  .put(protect, authorize('admin', 'community_coordinator'), updateGroup)
  .delete(protect, authorize('admin'), deleteGroup);

module.exports = router;
