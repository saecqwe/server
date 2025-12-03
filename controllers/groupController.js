const Group = require('../models/Group');
const Discussion = require('../models/Discussion');

// @desc    Create a group
// @route   POST /api/groups
// @access  Private/Admin, Private/CommunityCoordinator
const createGroup = async (req, res) => {
  try {
    const { name, description } = req.body;
    const group = new Group({
      name,
      description,
    });

    const discussion = new Discussion({
      title: name,
      groupId: group._id,
    });
    await discussion.save();

    group.discussionId = discussion._id;
    const createdGroup = await group.save();
    
    res.status(201).json(createdGroup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all groups
// @route   GET /api/groups
// @access  Private
const getGroups = async (req, res) => {
  try {
    const groups = await Group.find({});
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get group by ID
// @route   GET /api/groups/:id
// @access  Private
const getGroupById = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (group) {
      res.json(group);
    } else {
      res.status(404).json({ message: 'Group not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update group
// @route   PUT /api/groups/:id
// @access  Private/Admin, Private/CommunityCoordinator
const updateGroup = async (req, res) => {
  try {
    const { name, description, captainIds, coordinatorIds, memberIds } = req.body;
    const group = await Group.findById(req.params.id);
    if (group) {
      group.name = name || group.name;
      group.description = description || group.description;
      group.captainIds = captainIds || group.captainIds;
      group.coordinatorIds = coordinatorIds || group.coordinatorIds;
      group.memberIds = memberIds || group.memberIds;
      const updatedGroup = await group.save();
      res.json(updatedGroup);
    } else {
      res.status(404).json({ message: 'Group not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete group
// @route   DELETE /api/groups/:id
// @access  Private/Admin
const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (group) {
      await group.remove();
      res.json({ message: 'Group removed' });
    } else {
      res.status(404).json({ message: 'Group not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
};
