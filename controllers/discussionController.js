const Discussion = require('../models/Discussion');

// @desc    Create a discussion
// @route   POST /api/discussions
// @access  Private
const createDiscussion = async (req, res) => {
  try {
    const { title, groupId } = req.body;
    const discussion = new Discussion({
      title,
      groupId,
    });
    const createdDiscussion = await discussion.save();
    res.status(201).json(createdDiscussion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get message history for a discussion
// @route   GET /api/discussions/:id/messages
// @access  Private
const getMessageHistory = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id).populate({
      path: 'messages.senderId',
      select: 'name profilePic',
    });
    if (discussion) {
      res.json(discussion.messages);
    } else {
      res.status(404).json({ message: 'Discussion not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createDiscussion,
  getMessageHistory,
};
