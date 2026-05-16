const asyncHandler = require('express-async-handler');
const Project = require('../models/Project');
const User = require('../models/User');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
const getProjects = asyncHandler(async (req, res) => {
  // Admin sees all projects, member sees only projects they are assigned to
  let query = {};
  if (req.user.role !== 'admin') {
    query = { $or: [{ admin: req.user.id }, { members: req.user.id }] };
  }
  const projects = await Project.find(query).populate('admin', 'name email').populate('members', 'name email');
  res.status(200).json(projects);
});

// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Private
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('admin', 'name email')
    .populate('members', 'name email');

  if (project) {
    // Check if user has access to this project
    const hasAccess =
      req.user.role === 'admin' ||
      project.admin._id.equals(req.user.id) ||
      project.members.some(member => member._id.equals(req.user.id));

    if (hasAccess) {
      res.status(200).json(project);
    } else {
      res.status(403);
      throw new Error('Not authorized to access this project');
    }
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

// @desc    Create a project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = asyncHandler(async (req, res) => {
  const { title, description, deadline, status, progress } = req.body;

  const project = await Project.create({
    title,
    description,
    admin: req.user.id,
    deadline,
    status,
    progress,
  });

  if (project) {
    res.status(201).json(project);
  } else {
    res.status(400);
    throw new Error('Invalid project data');
  }
});

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private/Admin
const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    // Check if user is admin or the project admin
    if (req.user.role === 'admin' || project.admin.equals(req.user.id)) {
      const updatedProject = await Project.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      ).populate('admin', 'name email').populate('members', 'name email');

      res.status(200).json(updatedProject);
    } else {
      res.status(403);
      throw new Error('Not authorized to update this project');
    }
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    // Check if user is admin or the project admin
    if (req.user.role === 'admin' || project.admin.equals(req.user.id)) {
      await project.remove();
      res.status(200).json({ message: 'Project removed' });
    } else {
      res.status(403);
      throw new Error('Not authorized to delete this project');
    }
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

// @desc    Add member to project
// @route   PUT /api/projects/:id/add-member
// @access  Private/Admin
const addMemberToProject = asyncHandler(async (req, res) => {
  const { userId } = req.body;
  const project = await Project.findById(req.params.id);

  if (project) {
    // Check if user is admin or the project admin
    if (req.user.role === 'admin' || project.admin.equals(req.user.id)) {
      // Check if user exists
      const user = await User.findById(userId);
      if (!user) {
        res.status(404);
        throw new Error('User not found');
      }

      // Check if user is already a member
      if (project.members.includes(userId)) {
        res.status(400);
        throw new Error('User is already a member of this project');
      }

      // Add member
      project.members.push(userId);
      await project.save();
      res.status(200).json(project);
    } else {
      res.status(403);
      throw new Error('Not authorized to add members to this project');
    }
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

// @desc    Remove member from project
// @route   PUT /api/projects/:id/remove-member
// @access  Private/Admin
const removeMemberFromProject = asyncHandler(async (req, res) => {
  const { userId } = req.body;
  const project = await Project.findById(req.params.id);

  if (project) {
    // Check if user is admin or the project admin
    if (req.user.role === 'admin' || project.admin.equals(req.user.id)) {
      // Check if user exists
      const user = await User.findById(userId);
      if (!user) {
        res.status(404);
        throw new Error('User not found');
      }

      // Check if user is a member
      if (!project.members.includes(userId)) {
        res.status(400);
        throw new Error('User is not a member of this project');
      }

      // Remove member
      project.members = project.members.filter(id => id.toString() !== userId);
      await project.save();
      res.status(200).json(project);
    } else {
      res.status(403);
      throw new Error('Not authorized to remove members from this project');
    }
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  addMemberToProject,
  removeMemberFromProject,
};