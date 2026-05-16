const express = require('express');
const Joi = require('joi');
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  addMemberToProject,
  removeMemberFromProject,
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const { projectSchema } = require('../validations/projectValidation');

const router = express.Router();

router.use(protect); // All routes require authentication

router.get('/', getProjects);
router.get('/:id', getProjectById);
router.post('/', roleMiddleware('admin'), validationMiddleware(projectSchema), createProject);
router.put('/:id', roleMiddleware('admin'), validationMiddleware(projectSchema), updateProject);
router.delete('/:id', roleMiddleware('admin'), deleteProject);
router.put('/:id/add-member', roleMiddleware('admin'), validationMiddleware(Joi.object({ userId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required() })), addMemberToProject);
router.put('/:id/remove-member', roleMiddleware('admin'), validationMiddleware(Joi.object({ userId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required() })), removeMemberFromProject);

module.exports = router;