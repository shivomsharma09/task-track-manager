const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().required().trim(),
  email: Joi.string().email().required().trim(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'member').default('member'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().trim(),
  password: Joi.string().required(),
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim(),
  email: Joi.string().email().trim(),
  role: Joi.string().valid('admin', 'member'),
});

module.exports = {
  registerSchema,
  loginSchema,
  updateUserSchema,
};