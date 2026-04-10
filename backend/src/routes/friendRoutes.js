import express from 'express';
import {
  addFriend,
  getFriends,
  getPendingRequests,
  acceptFriend,
  removeFriend,
  blockUser
} from '../controllers/friendController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/add/:userId', authMiddleware, addFriend);
router.get('/', authMiddleware, getFriends);
router.get('/pending', authMiddleware, getPendingRequests);
router.put('/accept/:userId', authMiddleware, acceptFriend);
router.delete('/:userId', authMiddleware, removeFriend);
router.post('/block/:userId', authMiddleware, blockUser);

export default router;
