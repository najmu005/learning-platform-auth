const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const { getAllUsers, deleteUser, getMe, updateMe, getUserById } = require('../controllers/userController');

router.use(protect);

router.get('/me', getMe);
router.put('/me', updateMe);
router.get('/', restrictTo('admin'), getAllUsers);
router.get('/:id', restrictTo('admin'), getUserById);
router.delete('/:id', restrictTo('admin'), deleteUser);

module.exports = router;
