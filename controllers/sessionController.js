const Session = require('../models/Session');

// @desc    Create a session
// @route   POST /api/sessions
// @access  Private/Admin, Private/CommunityCoordinator, Private/GroupCaptain
const createSession = async (req, res) => {
  try {
    const { title, description, groupId, scheduledAt } = req.body;
    const session = new Session({
      title,
      description,
      groupId,
      scheduledAt,
      createdBy: req.user._id,
    });
    const createdSession = await session.save();
    res.status(201).json(createdSession);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark attendance for a session
// @route   POST /api/sessions/:id/attendance
// @access  Private/Admin, Private/CommunityCoordinator, Private/GroupCaptain
const markAttendance = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (session) {
      session.attendance = req.body.attendance;
      await session.save();
      res.json(session);
    } else {
      res.status(404).json({ message: 'Session not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get session by ID
// @route   GET /api/sessions/:id
// @access  Private
const getSessionById = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (session) {
      res.json(session);
    } else {
      res.status(404).json({ message: 'Session not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all sessions for a group
// @route   GET /api/sessions
// @access  Private
const getSessions = async (req, res) => {
  try {
    const { groupId } = req.query;
    const filter = groupId ? { groupId } : {};
    const sessions = await Session.find(filter);
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSession,
  markAttendance,
  getSessions,
  getSessionById,
};
