import express from 'express';
import { addComment, getComments, deleteComment } from '../controllers/commentController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import optionalAuth from '../middleware/optionalAuth.js';
import { validateCreateComment } from '../utils/validators.js';

const router = express.Router();

router.post('/:articleId', authMiddleware, validateCreateComment, addComment);
// optionalAuth : nécessaire pour vérifier l'accès aux commentaires d'articles privés
router.get('/:articleId', optionalAuth, getComments);
router.delete('/:commentId', authMiddleware, deleteComment);

export default router;
