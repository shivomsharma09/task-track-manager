const express = require('express');
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const { updateUserSchema } = require('../validations/userValidation');

const router = express.Router();

router.use(protect); // All routes require authentication

router.get('/', roleMiddleware('admin'), getUsers);
router.get('/:id', getUserById);
router.put('/:id', validationMiddleware(updateUserSchema), updateUser);
router.delete('/:id', roleMiddleware('admin'), deleteUser);

module.exports = router;