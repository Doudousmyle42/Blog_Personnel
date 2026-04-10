# 📱 BLOG PERSONNEL - API BACKEND

## Guide Complet Node.js + Express + MongoDB

**Niveau :** Débutant  
**Durée :** 10-15 heures  
**Langage :** JavaScript (Node.js)

---

## PARTIE 1 : ARCHITECTURE ET SETUP (15%)

### 1.1 Structure du projet

```
blog-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── articleController.js
│   │   ├── friendController.js
│   │   └── commentController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── articleRoutes.js
│   │   ├── friendRoutes.js
│   │   └── commentRoutes.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Article.js
│   │   ├── Friend.js
│   │   └── Comment.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── tokenUtils.js
│   │   └── validators.js
│   └── server.js
├── .env
├── .gitignore
└── package.json
```

### 1.2 Initialisation du projet

```bash
# 1. Créer le dossier
mkdir blog-backend && cd blog-backend

# 2. Initialiser npm
npm init -y

# 3. Installer les dépendances
npm install express mongoose bcryptjs jsonwebtoken dotenv cors joi
npm install --save-dev nodemon
```

### 1.3 package.json

```json
{
  "name": "blog-backend",
  "version": "1.0.0",
  "main": "src/server.js",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "dotenv": "^16.0.3",
    "cors": "^2.8.5",
    "joi": "^17.9.2"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  }
}
```

### 1.4 Fichier .env

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog-personal
JWT_SECRET=your_secret_key_change_in_production
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_refresh_secret
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

### 1.5 Serveur principal (src/server.js)

```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const app = express();

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());

// Connexion BD
connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/articles', require('./routes/articleRoutes'));
app.use('/api/friends', require('./routes/friendRoutes'));
app.use('/api/comments', require('./routes/commentRoutes'));

// Route health
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Error handler
app.use(require('./middleware/errorHandler'));

// Démarrer
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur sur port ${PORT}`);
});
```

---

## PARTIE 2 : MODÈLES DE DONNÉES (20%)

### 2.1 Modèle User (src/models/User.js)

```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Nom requis'],
    minlength: 3
  },
  username: {
    type: String,
    required: [true, 'Username requis'],
    unique: true,
    lowercase: true,
    minlength: 3
  },
  email: {
    type: String,
    required: [true, 'Email requis'],
    unique: true,
    match: [/^\\S+@\\S+\\.\\S+$/, 'Email invalide']
  },
  password: {
    type: String,
    required: [true, 'Password requis'],
    minlength: 6,
    select: false
  },
  profileImage: String,
  bio: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

// Hash password avant save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Comparer passwords
userSchema.methods.matchPassword = async function(pwd) {
  return await bcrypt.compare(pwd, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

### 2.2 Modèle Article (src/models/Article.js)

```javascript
const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Titre requis'],
    minlength: 5
  },
  content: {
    type: String,
    required: [true, 'Contenu requis'],
    minlength: 10
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isPublic: { type: Boolean, default: true },
  allowComments: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Article', articleSchema);
```

### 2.3 Modèle Friend (src/models/Friend.js)

```javascript
const mongoose = require('mongoose');

const friendSchema = new mongoose.Schema({
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'blocked'],
    default: 'pending'
  },
  createdAt: { type: Date, default: Date.now }
});

friendSchema.index({ requester: 1, recipient: 1 }, { unique: true });

module.exports = mongoose.model('Friend', friendSchema);
```

### 2.4 Modèle Comment (src/models/Comment.js)

```javascript
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Texte requis'],
    minlength: 1,
    maxlength: 500
  },
  article: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article',
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comment', commentSchema);
```

---

## PARTIE 3 : AUTHENTIFICATION (20%)

### 3.1 Configuration DB (src/config/database.js)

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connecté');
  } catch (error) {
    console.error('❌ Erreur MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### 3.2 Token Utils (src/utils/tokenUtils.js)

```javascript
const jwt = require('jsonwebtoken');

const generateAccessToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: '30d'
  });
};

const verifyToken = (token, secret) => {
  try {
    return jwt.verify(token, secret);
  } catch {
    return null;
  }
};

module.exports = { generateAccessToken, generateRefreshToken, verifyToken };
```

### 3.3 Auth Middleware (src/middleware/authMiddleware.js)

```javascript
const { verifyToken } = require('../utils/tokenUtils');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Token manquant' });
    }

    const decoded = verifyToken(token, process.env.JWT_SECRET);

    if (!decoded) {
      return res.status(401).json({ message: 'Token invalide' });
    }

    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Erreur auth' });
  }
};

module.exports = authMiddleware;
```

### 3.4 Auth Controller (src/controllers/authController.js)

```javascript
const User = require('../models/User');
const { generateAccessToken, generateRefreshToken } = require('../utils/tokenUtils');

exports.register = async (req, res) => {
  try {
    const { fullName, username, email, password } = req.body;

    // Validation
    if (!fullName || !username || !email || !password) {
      return res.status(400).json({ message: 'Tous les champs requis' });
    }

    // Vérifier si user existe
    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      return res.status(400).json({ message: 'Email/username déjà utilisé' });
    }

    // Créer user
    const user = new User({ fullName, username, email, password });
    await user.save();

    // Générer tokens
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    res.status(201).json({
      message: 'Utilisateur créé',
      user: { id: user._id, username: user.username, email: user.email },
      accessToken,
      refreshToken
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username/password requis' });
    }

    const user = await User.findOne({ username }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    res.json({
      message: 'Connecté',
      user: { id: user._id, username: user.username, email: user.email },
      accessToken,
      refreshToken
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
```

---

## PARTIE 4 : ROUTES UTILISATEURS ET AMIS (20%)

### Routes (src/routes/userRoutes.js)

```javascript
const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', authMiddleware, userController.getProfile);
router.get('/:userId', userController.getUserById);
router.put('/:userId', authMiddleware, userController.updateProfile);
router.get('/search/:username', userController.searchUsers);

module.exports = router;
```

### Routes Amis (src/routes/friendRoutes.js)

```javascript
const express = require('express');
const friendController = require('../controllers/friendController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/add/:userId', authMiddleware, friendController.addFriend);
router.get('/', authMiddleware, friendController.getFriends);
router.put('/accept/:userId', authMiddleware, friendController.acceptFriend);
router.delete('/:userId', authMiddleware, friendController.removeFriend);
router.post('/block/:userId', authMiddleware, friendController.blockUser);

module.exports = router;
```

---

## PARTIE 5 : ROUTES ARTICLES (20%)

### Routes Articles (src/routes/articleRoutes.js)

```javascript
const express = require('express');
const articleController = require('../controllers/articleController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, articleController.createArticle);
router.get('/', authMiddleware, articleController.getArticles);
router.get('/:articleId', articleController.getArticleDetail);
router.put('/:articleId', authMiddleware, articleController.updateArticle);
router.delete('/:articleId', authMiddleware, articleController.deleteArticle);

module.exports = router;
```

### Contrôleur Articles (src/controllers/articleController.js)

```javascript
const Article = require('../models/Article');
const Friend = require('../models/Friend');

exports.createArticle = async (req, res) => {
  try {
    const { title, content, isPublic, allowComments } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Titre/contenu requis' });
    }

    const article = new Article({
      title, content, author: req.userId,
      isPublic: isPublic !== undefined ? isPublic : true,
      allowComments: allowComments !== undefined ? allowComments : true
    });

    await article.save();
    await article.populate('author', '-password');

    res.status(201).json({ message: 'Article créé', article });
  } catch (error) {
    res.status(500).json({ message: 'Erreur' });
  }
};

exports.getArticles = async (req, res) => {
  try {
    // Récupérer mes amis acceptés
    const friends = await Friend.find({
      $or: [
        { requester: req.userId, status: 'accepted' },
        { recipient: req.userId, status: 'accepted' }
      ]
    });

    const friendIds = friends.map(f =>
      f.requester.toString() === req.userId ? f.recipient : f.requester
    );

    // Articles : mes articles + articles publics amis
    const articles = await Article.find({
      $or: [
        { author: req.userId },
        { author: { $in: friendIds }, isPublic: true }
      ]
    }).populate('author', '-password').sort({ createdAt: -1 });

    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: 'Erreur' });
  }
};

exports.getArticleDetail = async (req, res) => {
  try {
    const article = await Article.findById(req.params.articleId)
      .populate('author', '-password');

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    res.json(article);
  } catch (error) {
    res.status(500).json({ message: 'Erreur' });
  }
};

exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.articleId);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    if (article.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Vous ne pouvez modifier que vos articles' });
    }

    const { title, content, isPublic, allowComments } = req.body;
    article.title = title || article.title;
    article.content = content || article.content;
    if (isPublic !== undefined) article.isPublic = isPublic;
    if (allowComments !== undefined) article.allowComments = allowComments;

    await article.save();
    await article.populate('author', '-password');

    res.json({ message: 'Article modifié', article });
  } catch (error) {
    res.status(500).json({ message: 'Erreur' });
  }
};

exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.articleId);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    if (article.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Vous ne pouvez supprimer que vos articles' });
    }

    await Article.findByIdAndDelete(req.params.articleId);

    res.json({ message: 'Article supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur' });
  }
};
```

---

## PARTIE 6 : COMMENTAIRES (10%)

### Routes Commentaires (src/routes/commentRoutes.js)

```javascript
const express = require('express');
const commentController = require('../controllers/commentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/:articleId', authMiddleware, commentController.addComment);
router.get('/:articleId', commentController.getComments);
router.delete('/:commentId', authMiddleware, commentController.deleteComment);

module.exports = router;
```

### Contrôleur Commentaires

```javascript
const Comment = require('../models/Comment');
const Article = require('../models/Article');

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const { articleId } = req.params;

    if (!text) {
      return res.status(400).json({ message: 'Texte requis' });
    }

    const article = await Article.findById(articleId);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable' });
    }

    if (!article.allowComments) {
      return res.status(403).json({ message: 'Commentaires désactivés' });
    }

    const comment = new Comment({
      text, article: articleId, author: req.userId
    });

    await comment.save();
    await comment.populate('author', '-password');

    res.status(201).json({ message: 'Commentaire ajouté', comment });
  } catch (error) {
    res.status(500).json({ message: 'Erreur' });
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ article: req.params.articleId })
      .populate('author', '-password')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Erreur' });
  }
};

exports.deleteComment = async (req, res) => {
  try {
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
    res.status(500).json({ message: 'Erreur' });
  }
};
```

---

## PARTIE 7 : LANCER LE SERVEUR

```bash
# 1. Copier .env.example vers .env
cp .env.example .env

# 2. En développement
npm run dev

# 3. En production
npm start

# 4. Tester
curl http://localhost:5000/api/health
```

---

## RÉSUMÉ BACKEND

✅ **JWT** = Token pour prouver l'identité  
✅ **Bcrypt** = Hash sécurisé des passwords  
✅ **Middleware** = Code qui s'exécute avant les routes  
✅ **Mongoose** = Interaction avec MongoDB  
✅ **CORS** = Autoriser le frontend à accéder à l'API  

---

**Backend terminé ! Passons au Frontend avec React.**

