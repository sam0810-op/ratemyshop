import express from 'express';
import {
  createStore,
  getStores,
  getStoreById,
} from '../controllers/storecontroller.js';
import { protect, authorizeRoles } from '../middleware/authmiddleware.js';

const router = express.Router();

router.get('/', protect, getStores);
router.get('/:id', protect, getStoreById);
router.post('/', protect, authorizeRoles('admin'), createStore);

export default router;
