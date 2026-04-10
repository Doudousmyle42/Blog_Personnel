# 🎨 BLOG PERSONNEL - APPLICATION FRONTEND

## Guide Complet React 18 + Context API + TailwindCSS

**Niveau :** Débutant  
**Durée :** 10-15 heures  
**Framework :** React 18, Vite

---

## PARTIE 1 : SETUP INITIAL (15%)

### 1.1 Créer le projet

```bash
# Créer avec Vite (plus rapide que Create React App)
npm create vite@latest blog-frontend -- --template react
cd blog-frontend

# Installer les dépendances
npm install

# Installer les packages additionnels
npm install axios react-router-dom tailwindcss postcss autoprefixer
npm install -D tailwindcss postcss autoprefixer
```

### 1.2 Initialiser TailwindCSS

```bash
# Créer config Tailwind
npx tailwindcss init -p
```

### 1.3 Structure du projet

```
blog-frontend/
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Footer.jsx
│   │   ├── Forms/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   ├── ArticleForm.jsx
│   │   │   └── CommentForm.jsx
│   │   ├── Cards/
│   │   │   ├── ArticleCard.jsx
│   │   │   ├── FriendCard.jsx
│   │   │   └── CommentCard.jsx
│   │   └── Common/
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       └── Modal.jsx
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ArticleDetailPage.jsx
│   │   ├── FriendsPage.jsx
│   │   └── ProfilePage.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── useAuth.js
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── articleService.js
│   │   ├── userService.js
│   │   ├── friendService.js
│   │   └── commentService.js
│   ├── utils/
│   │   ├── tokenStorage.js
│   │   └── toast.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── vite.config.js
├── tailwind.config.js
└── package.json
```

### 1.4 Fichier .env.example

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Blog Personnel
```

### 1.5 Configuration TailwindCSS (tailwind.config.js)

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 1.6 Fichier principal (src/main.jsx)

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### 1.7 CSS global (src/index.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-gray-50;
}

.container {
  @apply max-w-7xl mx-auto px-4;
}
```

---

## PARTIE 2 : AUTHENTIFICATION ET CONTEXT (20%)

### 2.1 Token Storage Utils (src/utils/tokenStorage.js)

```javascript
export const tokenStorage = {
  getAccessToken: () => localStorage.getItem('accessToken'),
  getRefreshToken: () => localStorage.getItem('refreshToken'),
  
  setTokens: (accessToken, refreshToken) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },
  
  clearTokens: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },
  
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  
  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
  }
};
```

### 2.2 Auth Context (src/context/AuthContext.jsx)

```javascript
import React, { createContext, useState, useEffect } from 'react';
import { tokenStorage } from '../utils/tokenStorage';
import authService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Charger l'utilisateur au montage
  useEffect(() => {
    const storedUser = tokenStorage.getUser();
    if (storedUser) {
      setUser(storedUser);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await authService.login(username, password);
      tokenStorage.setTokens(response.accessToken, response.refreshToken);
      tokenStorage.setUser(response.user);
      setUser(response.user);
      setIsAuthenticated(true);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const register = async (fullName, username, email, password) => {
    try {
      const response = await authService.register(fullName, username, email, password);
      tokenStorage.setTokens(response.accessToken, response.refreshToken);
      tokenStorage.setUser(response.user);
      setUser(response.user);
      setIsAuthenticated(true);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    tokenStorage.clearTokens();
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
```

### 2.3 Custom Hook useAuth (src/context/useAuth.js)

```javascript
import { useContext } from 'react';
import { AuthContext } from './AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }
  
  return context;
};
```

### 2.4 Protected Route (src/components/PrivateRoute.jsx)

```javascript
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Chargement...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};
```

---

## PARTIE 3 : SERVICES API (15%)

### 3.1 Configuration API (src/services/api.js)

```javascript
import axios from 'axios';
import { tokenStorage } from '../utils/tokenStorage';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Ajouter le token à chaque requête
api.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Gérer les erreurs
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clearTokens();
      window.location.href = '/login';
    }
    throw error.response?.data || error.message;
  }
);

export default api;
```

### 3.2 Auth Service (src/services/authService.js)

```javascript
import api from './api';

const authService = {
  login: (username, password) =>
    api.post('/auth/login', { username, password }),

  register: (fullName, username, email, password) =>
    api.post('/auth/register', { fullName, username, email, password }),

  refreshToken: (refreshToken) =>
    api.post('/auth/refresh-token', { refreshToken })
};

export default authService;
```

### 3.3 Article Service (src/services/articleService.js)

```javascript
import api from './api';

const articleService = {
  getArticles: () =>
    api.get('/articles'),

  getArticleById: (id) =>
    api.get(`/articles/${id}`),

  createArticle: (data) =>
    api.post('/articles', data),

  updateArticle: (id, data) =>
    api.put(`/articles/${id}`, data),

  deleteArticle: (id) =>
    api.delete(`/articles/${id}`)
};

export default articleService;
```

### 3.4 Friend Service (src/services/friendService.js)

```javascript
import api from './api';

const friendService = {
  getFriends: () =>
    api.get('/friends'),

  addFriend: (userId) =>
    api.post(`/friends/add/${userId}`),

  acceptFriend: (userId) =>
    api.put(`/friends/accept/${userId}`),

  removeFriend: (userId) =>
    api.delete(`/friends/${userId}`),

  blockUser: (userId) =>
    api.post(`/friends/block/${userId}`),

  searchUsers: (username) =>
    api.get(`/users/search/${username}`)
};

export default friendService;
```

### 3.5 Comment Service (src/services/commentService.js)

```javascript
import api from './api';

const commentService = {
  getComments: (articleId) =>
    api.get(`/comments/${articleId}`),

  addComment: (articleId, text) =>
    api.post(`/comments/${articleId}`, { text }),

  deleteComment: (commentId) =>
    api.delete(`/comments/${commentId}`)
};

export default commentService;
```

---

## PARTIE 4 : PAGES LOGIN ET REGISTER (15%)

### 4.1 Page Login (src/pages/LoginPage.jsx)

```javascript
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(username, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Connexion</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom d'utilisateur
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Pas encore inscrit ?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}
```

### 4.2 Page Register (src/pages/RegisterPage.jsx)

```javascript
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await register(fullName, username, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Erreur d\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center mb-6">S'inscrire</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom complet
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom d'utilisateur
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Inscription...' : 'S\'inscrire'}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Déjà inscrit ?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
```

---

## PARTIE 5 : DASHBOARD ET ARTICLES (20%)

### 5.1 Page Dashboard (src/pages/DashboardPage.jsx)

```javascript
import { useState, useEffect } from 'react';
import articleService from '../services/articleService';
import ArticleCard from '../components/Cards/ArticleCard';
import ArticleForm from '../components/Forms/ArticleForm';

export default function DashboardPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const data = await articleService.getArticles();
      setArticles(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleCreated = () => {
    setShowForm(false);
    loadArticles();
  };

  if (loading) {
    return <div className="text-center py-10">Chargement...</div>;
  }

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Tableau de bord</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? 'Annuler' : 'Nouvel article'}
        </button>
      </div>

      {showForm && (
        <ArticleForm onSuccess={handleArticleCreated} />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <ArticleCard key={article._id} article={article} />
        ))}
      </div>

      {articles.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          Aucun article pour le moment
        </div>
      )}
    </div>
  );
}
```

### 5.2 Composant ArticleCard (src/components/Cards/ArticleCard.jsx)

```javascript
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

export default function ArticleCard({ article, onDelete }) {
  const { user } = useAuth();
  const isAuthor = user?.id === article.author._id;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-2">{article.title}</h2>
      <p className="text-gray-600 mb-4 line-clamp-3">{article.content}</p>
      
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-500">
          Par {article.author.username}
        </span>
        <span className={`text-xs px-2 py-1 rounded ${
          article.isPublic 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {article.isPublic ? 'Public' : 'Privé'}
        </span>
      </div>

      <div className="flex gap-2">
        <Link
          to={`/articles/${article._id}`}
          className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
        >
          Voir
        </Link>
        {isAuthor && (
          <>
            <Link
              to={`/articles/${article._id}/edit`}
              className="flex-1 bg-yellow-600 text-white text-center py-2 rounded hover:bg-yellow-700"
            >
              Modifier
            </Link>
            <button
              onClick={() => onDelete(article._id)}
              className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
            >
              Supprimer
            </button>
          </>
        )}
      </div>
    </div>
  );
}
```

---

## PARTIE 6 : AMIS ET DÉTAIL ARTICLE (15%)

### 6.1 Page Friends (src/pages/FriendsPage.jsx)

```javascript
import { useState, useEffect } from 'react';
import friendService from '../services/friendService';
import FriendCard from '../components/Cards/FriendCard';

export default function FriendsPage() {
  const [friends, setFriends] = useState([]);
  const [searchUsername, setSearchUsername] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFriends();
  }, []);

  const loadFriends = async () => {
    try {
      const data = await friendService.getFriends();
      setFriends(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchUsername.trim()) return;

    try {
      const results = await friendService.searchUsers(searchUsername);
      setSearchResults(results);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleAddFriend = async (userId) => {
    try {
      await friendService.addFriend(userId);
      loadFriends();
      setSearchResults([]);
      setSearchUsername('');
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-10">Chargement...</div>;
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Mes amis</h1>

      {/* Recherche */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={searchUsername}
            onChange={(e) => setSearchUsername(e.target.value)}
            placeholder="Rechercher un utilisateur..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Rechercher
          </button>
        </div>
      </form>

      {/* Résultats de recherche */}
      {searchResults.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Résultats</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchResults.map((user) => (
              <div key={user._id} className="bg-white rounded-lg shadow p-4">
                <p className="font-bold">{user.username}</p>
                <p className="text-gray-600">{user.fullName}</p>
                <button
                  onClick={() => handleAddFriend(user._id)}
                  className="mt-2 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                >
                  Ajouter
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Liste des amis */}
      <h2 className="text-xl font-bold mb-4">Mes amis ({friends.length})</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {friends.map((friend) => (
          <FriendCard
            key={friend._id}
            friend={friend}
            onUpdate={loadFriends}
          />
        ))}
      </div>

      {friends.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          Vous n'avez pas encore d'amis
        </div>
      )}
    </div>
  );
}
```

### 6.2 Page Article Detail (src/pages/ArticleDetailPage.jsx)

```javascript
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import articleService from '../services/articleService';
import commentService from '../services/commentService';
import CommentForm from '../components/Forms/CommentForm';
import CommentCard from '../components/Cards/CommentCard';

export default function ArticleDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticle();
    loadComments();
  }, [id]);

  const loadArticle = async () => {
    try {
      const data = await articleService.getArticleById(id);
      setArticle(data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const loadComments = async () => {
    try {
      const data = await commentService.getComments(id);
      setComments(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentAdded = () => {
    loadComments();
  };

  if (loading) {
    return <div className="text-center py-10">Chargement...</div>;
  }

  if (!article) {
    return <div className="text-center py-10">Article introuvable</div>;
  }

  return (
    <div className="container py-8">
      <article className="bg-white rounded-lg shadow p-8 mb-8">
        <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
        <p className="text-gray-600 mb-4">
          Par <strong>{article.author.username}</strong> le{' '}
          {new Date(article.createdAt).toLocaleDateString()}
        </p>
        <div className="prose prose-sm max-w-none">
          {article.content}
        </div>
      </article>

      {/* Commentaires */}
      {article.allowComments && (
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-6">Commentaires</h2>

          <CommentForm articleId={id} onSuccess={handleCommentAdded} />

          <div className="mt-6 space-y-4">
            {comments.map((comment) => (
              <CommentCard
                key={comment._id}
                comment={comment}
                onDelete={loadComments}
              />
            ))}
          </div>

          {comments.length === 0 && (
            <p className="text-gray-500 text-center py-4">
              Aucun commentaire pour le moment
            </p>
          )}
        </div>
      )}
    </div>
  );
}
```

---

## PARTIE 7 : ROUTING PRINCIPAL (10%)

### 7.1 App.jsx

```javascript
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PrivateRoute } from './components/PrivateRoute';
import Layout from './components/Layout/Layout';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import FriendsPage from './pages/FriendsPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="*"
            element={
              <PrivateRoute>
                <Layout>
                  <Routes>
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/articles/:id" element={<ArticleDetailPage />} />
                    <Route path="/friends" element={<FriendsPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                  </Routes>
                </Layout>
              </PrivateRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
```

---

## PARTIE 8 : LANCER LE FRONTEND

```bash
# 1. Créer .env
cp .env.example .env

# 2. Démarrer en développement
npm run dev

# 3. L'app s'ouvre sur http://localhost:5173
```

---

## RÉSUMÉ FRONTEND

✅ **React Hooks** = useState, useEffect, useContext  
✅ **Context API** = Gérer l'authentification globalement  
✅ **React Router** = Navigation sans rechargement  
✅ **Axios** = Requêtes HTTP avec tokens  
✅ **TailwindCSS** = Styling rapide et responsive  

---

**Frontend terminé ! Passons à l'intégration.**

