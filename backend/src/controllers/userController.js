import mongoose from 'mongoose';
import User from '../models/User.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable', code: 'USER_NOT_FOUND' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
      return res.status(400).json({ message: 'Identifiant utilisateur invalide' });
    }

    const user = await User.findById(req.params.userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable', code: 'USER_NOT_FOUND' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Met à jour le profil de l'utilisateur identifié par :userId
export const updateProfile = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
      return res.status(400).json({ message: 'Identifiant utilisateur invalide' });
    }

    if (req.userId !== req.params.userId) {
      return res.status(403).json({ message: 'Vous ne pouvez modifier que votre profil', code: 'FORBIDDEN' });
    }

    const { fullName, bio, profileImage } = req.body;

    const updates = {};
    if (fullName !== undefined) updates.fullName = fullName;
    if (bio !== undefined) updates.bio = bio;
    if (profileImage !== undefined) updates.profileImage = profileImage;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ message: 'Profil modifié avec succès', user });
  } catch (error) {
    next(error);
  }
};

// Met à jour le profil de l'utilisateur connecté via /users/me
export const updateOwnProfile = async (req, res, next) => {
  try {
    const { fullName, username, bio, profileImage } = req.body;

    // Vérifier l'unicité du username si changé
    if (username) {
      const existing = await User.findOne({ username, _id: { $ne: req.userId } });
      if (existing) {
        return res.status(400).json({ message: 'Ce nom d\'utilisateur est déjà pris' });
      }
    }

    const updates = {};
    if (fullName !== undefined) updates.fullName = fullName;
    if (username !== undefined) updates.username = username;
    if (bio !== undefined) updates.bio = bio;
    if (profileImage !== undefined) updates.profileImage = profileImage;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ message: 'Profil modifié avec succès', user });
  } catch (error) {
    next(error);
  }
};

export const searchUsers = async (req, res, next) => {
  try {
    const { username } = req.params;

    // Échapper les caractères spéciaux pour éviter le ReDoS
    const escaped = username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const users = await User.find({
      username: new RegExp(escaped, 'i')
    }).select('-password').limit(10);

    res.json(users);
  } catch (error) {
    next(error);
  }
};
