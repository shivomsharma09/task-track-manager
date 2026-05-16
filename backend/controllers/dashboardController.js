const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = asyncHandler(async (req, res) => {
  let query = {};

  // If member, only show stats for projects they're part of
  if (req.user.role !== 'admin') {
    // Get user's projects first
    const userProjects = await Project.find({
      $or: [{ admin: req.user.id }, { members: req.user.id }]
    }).select('_id');

    const projectIds = userProjects.map(p => p._id);

    query = {
      $or: [
        { admin: req.user.id }, // Projects where user is admin
        { _id: { $in: projectIds } } // Projects where user is a member
      ]
    };
  }

  // Get projects based on access
  const projects = await Project.find(query);

  // Get project IDs for task queries
  const projectIds = projects.map(p => p._id);

  // Build task query
  let taskQuery = {};
  if (projectIds.length > 0) {
    taskQuery = { projectId: { $in: projectIds } };
  } else {
    taskQuery = { projectId: null }; // No projects, no tasks
  }

  // If member, only show tasks assigned to them
  if (req.user.role !== 'admin') {
    taskQuery = {
      ...taskQuery,
      $or: [
        { assignedTo: req.user.id }, // Tasks assigned to user
        { projectId: { $in: projectIds } } // Tasks in user's projects
      ]
    };
  }

  // Get tasks based on access
  const tasks = await Task.find(taskQuery);

  // Calculate statistics
  const totalProjects = projects.length;
  const totalTasks = tasks.length;

  // Project status stats
  const pendingProjects = projects.filter(p => p.status === 'Pending').length;
  const inProgressProjects = projects.filter(p => p.status === 'In Progress').length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;

  // Task status stats
  const todoTasks = tasks.filter(t => t.status === 'Todo').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const overdueTasks = tasks.filter(t => {
    return t.status === 'Overdue' ||
           (t.deadline && t.deadline < new Date() && t.status !== 'Completed');
  }).length;

  // Calculate average project progress
  const totalProgress = projects.reduce((sum, project) => sum + (project.progress || 0), 0);
  const averageProgress = totalProjects > 0 ? Math.round(totalProgress / totalProjects) : 0;

  // Recent activity (last 5 tasks updated)
  const recentTasks = await Task.find(taskQuery)
    .sort({ updatedAt: -1 })
    .limit(5)
    .populate('assignedTo', 'name')
    .populate('projectId', 'title');

  const recentActivity = recentTasks.map(task => ({
    id: task._id,
    title: task.title,
    description: task.description,
    status: task.status,
    updatedAt: task.updatedAt,
    assignedTo: task.assignedTo ? { name: task.assignedTo.name } : null,
    project: task.projectId ? { title: task.projectId.title } : null,
    action: `Task ${task.status.toLowerCase()}`
  }));

  // User productivity (tasks completed by user)
  const userCompletedTasks = tasks.filter(t =>
    t.assignedTo && t.assignedTo.equals(req.user.id) && t.status === 'Completed'
  ).length;

  res.status(200).json({
    totalProjects,
    totalTasks,
    pendingProjects,
    inProgressProjects,
    completedProjects,
    todoTasks,
    inProgressTasks,
    completedTasks,
    overdueTasks,
    averageProgress,
    userCompletedTasks,
    recentActivity
  });
});

module.exports = {
  getDashboardStats
};