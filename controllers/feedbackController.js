const Feedback = require('../models/Feedback');

// @desc    Submit feedback
// @route   POST /api/feedback
// @access  Private
const submitFeedback = async (req, res) => {
  try {
    const { sessionId, discussionId, answers } = req.body;
    const feedback = new Feedback({
      sessionId,
      discussionId,
      answers,
      submittedBy: req.user._id,
    });
    const createdFeedback = await feedback.save();
    res.status(201).json(createdFeedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get feedback
// @route   GET /api/feedback
// @access  Private/Admin, Private/CommunityCoordinator, Private/GroupCaptain
const getFeedback = async (req, res) => {
  try {
    // This is a simplified implementation. In a real app, you'd filter
    // feedback based on the user's role and group membership.
    const feedback = await Feedback.find({})
      .populate('submittedBy', 'name email')
      .populate('sessionId', 'title')
      .populate('discussionId', 'title');
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  submitFeedback,
  getFeedback,
};
