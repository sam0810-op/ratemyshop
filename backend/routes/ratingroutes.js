import express from 'express';
import { submitRating, getUserRating } from '../controllers/ratingcontroller.js';
import { protect, authorizeRoles } from '../middleware/authmiddleware.js';

const router = express.Router();

router.post('/', protect, authorizeRoles('user'), submitRating);
router.get('/:storeId', protect, authorizeRoles('user'), getUserRating);

export default router;
