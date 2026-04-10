import mongoose from 'mongoose';
import Article from '../models/Article.js';
import Comment from '../models/Comment.js';
import Friend from '../models/Friend.js';

export const createArticle = async (req, res, next) => {
  try {
    const { title, content, isPublic, allowComments } = req.body;

    const article = new Article({
      title,
      content,
      author: req.userId,
      isPublic: isPublic !== undefined ? isPublic : true,
      allowComments: allowComments !== undefined ? allowComments : true
    });

    await article.save();
    await article.populate('author', '-password');

    res.status(201).json({ message: 'Article créé', article });
  } catch (error) {
    next(error);
  }
};

export const getArticles = async (req, res, next) => {
  try {
    const friends = await Friend.find({
      $or: [
        { requester: req.userId, status: 'accepted' },
        { recipient: req.userId, status: 'accepted' }
      ]
    });

    const friendIds = friends.map(f =>
      f.requester.toString() === req.userId ? f.recipient : f.requester
    );

    const articles = await Article.find({
      $or: [
        { author: req.userId },
        { author: { $in: friendIds }, isPublic: true }
      ]
    }).populate('author', '-password').sort({ createdAt: -1 });

    res.json(articles);
  } catch (error) {
    next(error);
  }
};

export const getArticleDetail = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.articleId)) {
      return res.status(400).json({ message: 'Identifiant article invalide' });
    }

    const article = await Article.findById(req.params.articleId)
      .populate('author', '-password');

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    // Les articles privés ne sont accessibles qu'à leur auteur
    if (!article.isPublic && article.author._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Article privé' });
    }

    res.json(article);
  } catch (error) {
    next(error);
  }
};

export const updateArticle = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.articleId)) {
      return res.status(400).json({ message: 'Identifiant article invalide' });
    }

    const article = await Article.findById(req.params.articleId);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    if (article.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Vous ne pouvez modifier que vos articles' });
    }

    const { title, content, isPublic, allowComments } = req.body;
    if (title) article.title = title;
    if (content) article.content = content;
    if (isPublic !== undefined) article.isPublic = isPublic;
    if (allowComments !== undefined) article.allowComments = allowComments;

    await article.save();
    await article.populate('author', '-password');

    res.json({ message: 'Article modifié', article });
  } catch (error) {
    next(error);
  }
};

export const deleteArticle = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.articleId)) {
      return res.status(400).json({ message: 'Identifiant article invalide' });
    }

    const article = await Article.findById(req.params.articleId);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    if (article.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Vous ne pouvez supprimer que vos articles' });
    }

    // Supprimer les commentaires associés
    await Comment.deleteMany({ article: req.params.articleId });
    await Article.findByIdAndDelete(req.params.articleId);

    res.json({ message: 'Article supprimé' });
  } catch (error) {
    next(error);
  }
};
