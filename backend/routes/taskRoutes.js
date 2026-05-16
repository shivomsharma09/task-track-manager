const express = require('express');
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const { taskSchema } = require('../validations/taskValidation');

const router = express.Router();

router.use(protect); // All routes require authentication

router.get('/', getTasks);
router.get('/:id', getTaskById);
router.post('/', validationMiddleware(taskSchema), createTask);
router.put('/:id', validationMiddleware(taskSchema), updateTask);
router.delete('/:id', deleteTask);

module.exports = router;