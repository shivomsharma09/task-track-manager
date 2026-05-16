const Joi = require('joi');

const projectSchema = Joi.object({
  title: Joi.string().required().trim(),
  description: Joi.string().trim(),
  deadline: Joi.date(),
  status: Joi.string().valid('Pending', 'In Progress', 'Completed'),
  progress: Joi.number().min(0).max(100),
});

module.exports = { projectSchema };