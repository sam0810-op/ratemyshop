import express from 'express';
import { signup, login, changePassword } from '../controllers/authcontroller.js';
import { protect } from '../middleware/authmiddleware.js';

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// Protected route: user must be logged in to change password
router.put('/change-password', protect, changePassword);

export default router;
