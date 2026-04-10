import mongoose from 'mongoose';
import Comment from '../models/Comment.js';
import Article from '../models/Article.js';

export const addComment = async (req, res, next) => {
  try {
    const { text } = req.body;
    const { articleId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(articleId)) {
      return res.status(400).json({ message: 'Identifiant article invalide' });
    }

    const article = await Article.findById(articleId);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    if (!article.allowComments) {
      return res.status(403).json({ message: 'Commentaires désactivés' });
    }

    const comment = new Comment({ text, article: articleId, author: req.userId });
    await comment.save();
    await comment.populate('author', '-password');

    res.status(201).json({ message: 'Commentaire ajouté', comment });
  } catch (error) {
    next(error);
  }
};

export const getComments = async (req, res, next) => {
  try {
    const { articleId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(articleId)) {
      return res.status(400).json({ message: 'Identifiant article invalide' });
    }

    const article = await Article.findById(articleId);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    // Les commentaires d'un article privé ne sont accessibles qu'à l'auteur
    if (!article.isPublic && article.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Article privé' });
    }

    const comments = await Comment.find({ article: articleId })
      .populate('author', '-password')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.commentId)) {
      return res.status(400).json({ message: 'Identifiant commentaire invalide' });
    }

    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: 'Commentaire introuvable' });
    }

    if (comment.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Vous ne pouvez supprimer que vos commentaires' });
    }

    await Comment.findByIdAndDelete(req.params.commentId);

    res.json({ message: 'Commentaire supprimé' });
  } catch (error) {
    next(error);
  }
};
