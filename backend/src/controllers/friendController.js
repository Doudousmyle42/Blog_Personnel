import Friend from '../models/Friend.js';
import User from '../models/User.js';

export const addFriend = async (req, res, next) => {
  try {
    const { userId } = req.params;

    if (userId === req.userId) {
      return res.status(400).json({ message: 'Vous ne pouvez pas vous ajouter vous-même', code: 'SELF_ADD_ERROR' });
    }

    const friend = await User.findById(userId);
    if (!friend) {
      return res.status(404).json({ message: 'Utilisateur introuvable', code: 'USER_NOT_FOUND' });
    }

    const existing = await Friend.findOne({
      $or: [
        { requester: req.userId, recipient: userId },
        { requester: userId, recipient: req.userId }
      ]
    });

    if (existing) {
      return res.status(400).json({ message: 'Une relation existe déjà avec cet utilisateur', code: 'RELATION_EXISTS' });
    }

    const friendRequest = new Friend({ requester: req.userId, recipient: userId, status: 'pending' });
    await friendRequest.save();
    await friendRequest.populate('requester recipient', '-password');

    res.status(201).json({ message: "Demande d'ami envoyée", friendRequest });
  } catch (error) {
    next(error);
  }
};

export const getFriends = async (req, res, next) => {
  try {
    const friends = await Friend.find({
      $or: [
        { requester: req.userId, status: 'accepted' },
        { recipient: req.userId, status: 'accepted' }
      ]
    }).populate('requester recipient', '-password').sort({ createdAt: -1 });

    res.json(friends);
  } catch (error) {
    next(error);
  }
};

export const getPendingRequests = async (req, res, next) => {
  try {
    const pending = await Friend.find({
      recipient: req.userId,
      status: 'pending'
    }).populate('requester', '-password').sort({ createdAt: -1 });

    res.json(pending);
  } catch (error) {
    next(error);
  }
};

export const acceptFriend = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const friendRequest = await Friend.findOne({
      requester: userId,
      recipient: req.userId,
      status: 'pending'
    });

    if (!friendRequest) {
      return res.status(404).json({ message: "Demande d'ami non trouvée", code: 'REQUEST_NOT_FOUND' });
    }

    friendRequest.status = 'accepted';
    await friendRequest.save();

    res.json({ message: 'Ami accepté', friendRequest });
  } catch (error) {
    next(error);
  }
};

export const removeFriend = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const friend = await Friend.findOne({
      $or: [
        { requester: req.userId, recipient: userId },
        { requester: userId, recipient: req.userId }
      ],
      status: 'accepted'
    });

    if (!friend) {
      return res.status(404).json({ message: 'Ami non trouvé', code: 'FRIEND_NOT_FOUND' });
    }

    await Friend.deleteOne({ _id: friend._id });

    res.json({ message: 'Ami supprimé' });
  } catch (error) {
    next(error);
  }
};

export const blockUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    if (userId === req.userId) {
      return res.status(400).json({ message: 'Vous ne pouvez pas vous bloquer vous-même', code: 'SELF_BLOCK_ERROR' });
    }

    await Friend.deleteOne({
      $or: [
        { requester: req.userId, recipient: userId },
        { requester: userId, recipient: req.userId }
      ]
    });

    const blocked = new Friend({ requester: req.userId, recipient: userId, status: 'blocked' });
    await blocked.save();

    res.json({ message: 'Utilisateur bloqué', blocked });
  } catch (error) {
    next(error);
  }
};
