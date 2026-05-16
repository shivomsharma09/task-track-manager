const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  res.status(200).json(users);
});

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private/Admin or self
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');

  if (user) {
    // Check if the requesting user is the same as the requested user or is an admin
    if (req.user.role === 'admin' || req.user.id === user.id) {
      res.status(200).json(user);
    } else {
      res.status(403);
      throw new Error('Not authorized to view this user');
    }
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin or self
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    // Check if the requesting user is the same as the user being updated or is an admin
    if (req.user.role === 'admin' || req.user.id === user.id) {
      // Prevent non-admin from changing role
      if (req.user.role !== 'admin' && req.body.role) {
        delete req.body.role;
      }

      const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      ).select('-password');

      res.status(200).json(updatedUser);
    } else {
      res.status(403);
      throw new Error('Not authorized to update this user');
    }
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    // Prevent deleting yourself
    if (user.id === req.user.id) {
      res.status(400);
      throw new Error('Cannot delete yourself');
    }

    await user.remove();
    res.status(200).json({ message: 'User removed' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

module.exports = {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};