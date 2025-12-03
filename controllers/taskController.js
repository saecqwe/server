const Task = require('../models/Task');

// @desc    Assign a task
// @route   POST /api/tasks
// @access  Private/Admin, Private/CommunityCoordinator, Private/GroupCaptain
const assignTask = async (req, res) => {
  try {
    const { title, description, assignedTo, dueDate } = req.body;
    const task = new Task({
      title,
      description,
      assignedTo,
      dueDate,
      assignedBy: req.user._id,
    });
    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update task status
// @route   PUT /api/tasks/:id/status
// @access  Private
const updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (task) {
      // Check if the user is assigned to the task
      if (!task.assignedTo.includes(req.user._id)) {
        return res.status(403).json({ message: 'User not authorized to update this task' });
      }
      task.status = req.body.status || task.status;
      const updatedTask = await task.save();
      res.json(updatedTask);
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my tasks
// @route   GET /api/tasks/mytasks
// @access  Private
const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user._id });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  assignTask,
  updateTaskStatus,
  getMyTasks,
};
