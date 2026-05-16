const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');
const Project = require('../models/Project');
const User = require('../models/User');

// @desc    Get tasks (with filtering)
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  // Build query based on user role and filters
  let query = {};

  // If member, only show tasks assigned to them or in projects they're part of
  if (req.user.role !== 'admin') {
    // Get user's projects first
    const userProjects = await Project.find({
      $or: [{ admin: req.user.id }, { members: req.user.id }]
    }).select('_id');

    const projectIds = userProjects.map(p => p._id);

    query = {
      $or: [
        { assignedTo: req.user.id },
        { projectId: { $in: projectIds } }
      ]
    };
  }

  // Apply filters from query params
  if (req.query.status) query.status = req.query.status;
  if (req.query.priority) query.priority = req.query.priority;
  if (req.query.projectId) query.projectId = req.query.projectId;
  if (req.query.assignedTo) query.assignedTo = req.query.assignedTo;

  const tasks = await Task.find(query)
    .populate('assignedTo', 'name email')
    .populate('projectId', 'title')
    .sort({ createdAt: -1 });

  res.status(200).json(tasks);
});

// @desc    Get task by ID
// @route   GET /api/tasks/:id
// @access  Private
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id)
    .populate('assignedTo', 'name email')
    .populate('projectId', 'title');

  if (task) {
    // Check if user has access to this task
    const project = await Project.findById(task.projectId);
    const hasAccess =
      req.user.role === 'admin' ||
      project.admin.equals(req.user.id) ||
      project.members.some(member => member._id.equals(req.user.id)) ||
      task.assignedTo?.equals(req.user.id);

    if (hasAccess) {
      res.status(200).json(task);
    } else {
      res.status(403);
      throw new Error('Not authorized to access this task');
    }
  } else {
    res.status(404);
    throw new Error('Task not found');
  }
});

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const { title, description, assignedTo, projectId, priority, status, deadline } = req.body;

  // Validate project exists
  const project = await Project.findById(projectId);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  // Check if user has permission to create tasks in this project
  const hasPermission =
    req.user.role === 'admin' ||
    project.admin.equals(req.user.id) ||
    project.members.some(member => member._id.equals(req.user.id));

  if (!hasPermission) {
    res.status(403);
    throw new Error('Not authorized to create tasks in this project');
  }

  // Validate assignee exists and is part of the project (if specified)
  if (assignedTo) {
    const assignee = await User.findById(assignedTo);
    if (!assignee) {
      res.status(404);
      throw new Error('Assignee not found');
    }

    // Check if assignee is part of the project
    const isAssigneeInProject =
      assignee._id.equals(project.admin) ||
      project.members.some(member => member._id.equals(assignee._id));

    if (!isAssigneeInProject) {
      res.status(400);
      throw new Error('Assignee must be a member of the project');
    }
  }

  const task = await Task.create({
    title,
    description,
    assignedTo: assignedTo || null,
    projectId,
    priority,
    status,
    deadline,
  });

  if (task) {
    res.status(201).json(task);
  } else {
    res.status(400);
    throw new Error('Invalid task data');
  }
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task) {
    // Check if user has permission to update this task
    const project = await Project.findById(task.projectId);
    const hasPermission =
      req.user.role === 'admin' ||
      project.admin.equals(req.user.id) ||
      project.members.some(member => member._id.equals(req.user.id)) ||
      // Members can update their own assigned tasks
      (task.assignedTo && task.assignedTo.equals(req.user.id));

    if (hasPermission) {
      // If updating assignee, validate the new assignee
      if (req.body.assignedTo) {
        const assignee = await User.findById(req.body.assignedTo);
        if (!assignee) {
          res.status(404);
          throw new Error('Assignee not found');
        }

        // Check if assignee is part of the project
        const isAssigneeInProject =
          assignee._id.equals(project.admin) ||
          project.members.some(member => member._id.equals(assignee._id));

        if (!isAssigneeInProject) {
          res.status(400);
          throw new Error('Assignee must be a member of the project');
        }
      }

      const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      ).populate('assignedTo', 'name email').populate('projectId', 'title');

      res.status(200).json(updatedTask);
    } else {
      res.status(403);
      throw new Error('Not authorized to update this task');
    }
  } else {
    res.status(404);
    throw new Error('Task not found');
  }
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task) {
    // Check if user has permission to delete this task
    const project = await Project.findById(task.projectId);
    const hasPermission =
      req.user.role === 'admin' ||
      project.admin.equals(req.user.id) ||
      project.members.some(member => member._id.equals(req.user.id));

    if (hasPermission) {
      await task.remove();
      res.status(200).json({ message: 'Task removed' });
    } else {
      res.status(403);
      throw new Error('Not authorized to delete this task');
    }
  } else {
    res.status(404);
    throw new Error('Task not found');
  }
});

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};