import express from 'express';
import {
  getProfile,
  getUserById,
  updateProfile,
  updateOwnProfile,
  searchUsers
} from '../controllers/userController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { validateUpdateProfile } from '../utils/validators.js';

const router = express.Router();

// IMPORTANT : routes statiques avant /:userId pour éviter les conflits
router.get('/me', authMiddleware, getProfile);
router.put('/me', authMiddleware, validateUpdateProfile, updateOwnProfile);
router.get('/search/:username', authMiddleware, searchUsers);
router.get('/:userId', getUserById);
router.put('/:userId', authMiddleware, validateUpdateProfile, updateProfile);

export default router;
