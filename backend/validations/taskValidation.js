const Joi = require('joi');

const taskSchema = Joi.object({
  title: Joi.string().required().trim(),
  description: Joi.string().trim(),
  assignedTo: Joi.string().regex(/^[0-9a-fA-F]{24}$/), // MongoDB ObjectId
  projectId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(), // MongoDB ObjectId
  priority: Joi.string().valid('Low', 'Medium', 'High'),
  status: Joi.string().valid('Todo', 'In Progress', 'Completed', 'Overdue'),
  deadline: Joi.date(),
});

module.exports = { taskSchema };