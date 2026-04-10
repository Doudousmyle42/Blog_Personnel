import express from 'express';
import {
  createArticle,
  getArticles,
  getArticleDetail,
  updateArticle,
  deleteArticle
} from '../controllers/articleController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import optionalAuth from '../middleware/optionalAuth.js';
import { validateCreateArticle, validateUpdateArticle } from '../utils/validators.js';

const router = express.Router();

router.post('/', authMiddleware, validateCreateArticle, createArticle);
router.get('/', authMiddleware, getArticles);
// optionalAuth : identifie l'utilisateur si connecté pour vérifier l'accès aux articles privés
router.get('/:articleId', optionalAuth, getArticleDetail);
router.put('/:articleId', authMiddleware, validateUpdateArticle, updateArticle);
router.delete('/:articleId', authMiddleware, deleteArticle);

export default router;
