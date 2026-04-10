# 📱 RAPPORT FRONTEND - APPLICATION BLOG PERSONNEL AVEC REACT

## Configuration du Projet avec Vite et React

**Niveau :** Débutant à Intermédiaire  
**Framework :** React 18 + Vite  
**Durée estimée :** 10-15 heures  
**Architecture :** Composants fonctionnels, JSX, Hooks

---

## PARTIE 1 : SETUP ET INSTALLATION (10%)

### 1.1 Création du Projet avec Vite

Vite est l'outil de build recommandé pour React car il offre un démarrage ultra-rapide et le Hot Module Replacement (HMR).

```bash
# Créer le projet
npm create vite@latest blog-frontend -- --template react
cd blog-frontend

# Installer les dépendances
npm install

# Installer les packages additionnels
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer

# Initialiser TailwindCSS
npx tailwindcss init -p

# Démarrer le serveur de développement
npm run dev
```

### 1.2 Structure du Projet Recommandée

```
blog-frontend/
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Layout.jsx
│   │   ├── Common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── Auth/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── Articles/
│   │   │   ├── ArticleCard.jsx
│   │   │   ├── ArticleForm.jsx
│   │   │   ├── ArticleList.jsx
│   │   │   └── ArticleDetail.jsx
│   │   ├── Friends/
│   │   │   ├── FriendCard.jsx
│   │   │   ├── FriendSearch.jsx
│   │   │   └── FriendList.jsx
│   │   └── Comments/
│   │       ├── CommentCard.jsx
│   │       ├── CommentForm.jsx
│   │       └── CommentList.jsx
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ArticleDetailPage.jsx
│   │   ├── FriendsPage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── NotFoundPage.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── useAuth.js
│   ├── hooks/
│   │   ├── useFetch.js
│   │   ├── useForm.js
│   │   └── useLocalStorage.js
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── articleService.js
│   │   ├── userService.js
│   │   └── friendService.js
│   ├── utils/
│   │   ├── tokenStorage.js
│   │   ├── constants.js
│   │   └── helpers.js
│   ├── styles/
│   │   ├── index.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .env.production
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

### 1.3 Configuration Vite (vite.config.js)

```jsx
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
  }
})
```

### 1.4 Configuration TailwindCSS (tailwind.config.js)

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#1e40af',
      },
    },
  },
  plugins: [],
}
```

### 1.5 Fichier Principal (src/main.jsx)

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### 1.6 CSS Global (src/styles/index.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  @apply font-sans text-gray-900 bg-gray-50;
}

a {
  @apply text-blue-600 hover:text-blue-800 transition-colors;
}

button {
  @apply transition-colors duration-200;
}
```

---

## PARTIE 2 : CONCEPTS FONDAMENTAUX REACT (15%)

### 2.1 JSX et Composants Fonctionnels

JSX est une syntaxe qui permet d'écrire du HTML dans du JavaScript. Les composants sont des fonctions JavaScript qui retournent du JSX.

```jsx
// src/components/Common/Button.jsx
// Composant simple avec props
function Button({ children, onClick, variant = "primary", disabled = false }) {
  const baseClasses = "px-4 py-2 rounded font-medium transition-colors";
  
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-300 text-gray-900 hover:bg-gray-400",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };

  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${disabledClasses}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
```

### 2.2 Props et Destructuration

Les props permettent de passer des données d'un composant parent vers un enfant. La destructuration rend le code plus lisible.

```jsx
// src/components/Articles/ArticleCard.jsx
function ArticleCard({ 
  id, 
  title, 
  excerpt, 
  author, 
  createdAt, 
  onEdit, 
  onDelete 
}) {
  const formatDate = (date) => new Date(date).toLocaleDateString('fr-FR');

  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-3">{excerpt}</p>
      
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{author} • {formatDate(createdAt)}</span>
      </div>

      <div className="flex gap-2 mt-4">
        <button 
          onClick={() => onEdit(id)}
          className="text-blue-600 hover:text-blue-800"
        >
          Modifier
        </button>
        <button 
          onClick={() => onDelete(id)}
          className="text-red-600 hover:text-red-800"
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default ArticleCard;
```

### 2.3 État avec useState

Le hook `useState` gère l'état interne d'un composant. Chaque changement d'état provoque un re-rendu.

```jsx
// src/components/Auth/LoginForm.jsx
import { useState } from 'react';
import Button from '../Common/Button.jsx';
import Input from '../Common/Input.jsx';

function LoginForm({ onSubmit }) {
  // Déclaration du state
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Gestion des changements d'input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));

    // Effacer l'erreur quand l'utilisateur commence à taper
    if (errors[name]) {
      setErrors(prevState => ({
        ...prevState,
        [name]: ''
      }));
    }
  };

  // Validation basique
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = 'Le nom d\'utilisateur est requis';
    }
    
    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Input
          label="Nom d'utilisateur"
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
        />
      </div>

      <div>
        <Input
          label="Mot de passe"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
      </div>

      {errors.submit && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {errors.submit}
        </div>
      )}

      <Button 
        type="submit" 
        disabled={isLoading}
        variant="primary"
      >
        {isLoading ? 'Connexion...' : 'Se connecter'}
      </Button>
    </form>
  );
}

export default LoginForm;
```

---

## PARTIE 3 : HOOKS AVANCÉS (20%)

### 3.1 useEffect pour les Effets Secondaires

Le hook `useEffect` permet d'effectuer des actions après le rendu du composant (appels API, timers, subscriptions, etc.).

```jsx
// src/components/Articles/ArticleList.jsx
import { useState, useEffect } from 'react';
import ArticleCard from './ArticleCard.jsx';
import LoadingSpinner from '../Common/LoadingSpinner.jsx';
import articleService from '../../services/articleService';

function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Effect pour récupérer les articles au montage
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await articleService.getArticles();
        setArticles(data);
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement des articles');
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []); // Tableau vide = exécution une seule fois au montage

  const handleDelete = async (id) => {
    try {
      await articleService.deleteArticle(id);
      // Mettre à jour le state après suppression
      setArticles(articles.filter(article => article.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (articles.length === 0) return <div>Aucun article trouvé</div>;

  return (
    <div className="grid gap-4">
      {articles.map(article => (
        <ArticleCard
          key={article.id}
          {...article}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default ArticleList;
```

### 3.2 useContext pour le Partage d'État Global

Le Context API permet de partager des données entre composants sans passer par les props (évite le "prop drilling").

```jsx
// src/context/AuthContext.jsx
import { createContext, useState, useEffect } from 'react';
import { tokenStorage } from '../utils/tokenStorage';

// Création du contexte
export const AuthContext = createContext();

// Provider du contexte
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, isLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  // Vérifier l'authentification au montage
  useEffect(() => {
    const storedUser = tokenStorage.getUser();
    if (storedUser) {
      setUser(storedUser);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = (userData, tokens) => {
    setUser(userData);
    setIsAuthenticated(true);
    tokenStorage.setUser(userData);
    tokenStorage.setTokens(tokens.accessToken, tokens.refreshToken);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    tokenStorage.clearTokens();
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
```

```jsx
// src/context/useAuth.js
import { useContext } from 'react';
import { AuthContext } from './AuthContext';

// Hook personnalisé pour utiliser l'AuthContext
export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  
  return context;
}
```

### 3.3 Hooks Personnalisés

Créer des hooks personnalisés permet de réutiliser la logique entre composants.

```jsx
// src/hooks/useFetch.js
import { useState, useEffect } from 'react';

// Hook personnalisé pour les appels API
export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(url, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json',
            ...options.headers
          },
          ...options
        });

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, options]);

  return { data, loading, error };
}
```

```jsx
// src/hooks/useForm.js
import { useState } from 'react';

// Hook personnalisé pour la gestion des formulaires
export function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Effacer l'erreur
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSubmit(values);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    reset,
    setValues,
    setErrors
  };
}
```

---

## PARTIE 4 : ROUTAGE AVEC REACT ROUTER (20%)

### 4.1 Configuration du Routeur

```jsx
// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Pages publiques
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

// Pages protégées
import DashboardPage from './pages/DashboardPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import FriendsPage from './pages/FriendsPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Routes publiques */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Routes protégées avec layout */}
          <Route element={<Layout />}>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/articles/:id"
              element={
                <ProtectedRoute>
                  <ArticleDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/friends"
              element={
                <ProtectedRoute>
                  <FriendsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Route 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
```

### 4.2 Route Protégée

```jsx
// src/components/Auth/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
```

### 4.3 Navigation entre les Pages

```jsx
// src/components/Layout/Header.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

function Header() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Blog Personnel
        </Link>

        {isAuthenticated && (
          <div className="flex gap-6 items-center">
            <Link to="/" className="hover:text-blue-600">
              Tableau de bord
            </Link>
            <Link to="/friends" className="hover:text-blue-600">
              Amis
            </Link>
            <Link to="/profile" className="hover:text-blue-600">
              Profil
            </Link>
            <span className="text-gray-600">{user?.nom}</span>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Déconnexion
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
```

---

## PARTIE 5 : GESTION DES DONNÉES ET API (20%)

### 5.1 Configuration Axios

```jsx
// src/services/api.js
import axios from 'axios';
import { tokenStorage } from '../utils/tokenStorage';

// Créer l'instance Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Intercepteur pour les requêtes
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

// Intercepteur pour les réponses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide
      tokenStorage.clearTokens();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### 5.2 Services API par Domaine

```jsx
// src/services/authService.js
import api from './api';

const authService = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
  },

  register: async (nom, prenom, username, password) => {
    const response = await api.post('/auth/register', {
      nom,
      prenom,
      username,
      password
    });
    return response.data;
  },

  logout: async () => {
    await api.post('/auth/logout');
  }
};

export default authService;
```

```jsx
// src/services/articleService.js
import api from './api';

const articleService = {
  getArticles: async (params = {}) => {
    const response = await api.get('/articles', { params });
    return response.data;
  },

  getArticleById: async (id) => {
    const response = await api.get(`/articles/${id}`);
    return response.data;
  },

  createArticle: async (articleData) => {
    const response = await api.post('/articles', articleData);
    return response.data;
  },

  updateArticle: async (id, articleData) => {
    const response = await api.put(`/articles/${id}`, articleData);
    return response.data;
  },

  deleteArticle: async (id) => {
    const response = await api.delete(`/articles/${id}`);
    return response.data;
  },

  // Gestion des commentaires
  getComments: async (articleId) => {
    const response = await api.get(`/articles/${articleId}/comments`);
    return response.data;
  },

  addComment: async (articleId, commentData) => {
    const response = await api.post(`/articles/${articleId}/comments`, commentData);
    return response.data;
  }
};

export default articleService;
```

### 5.3 Récupération et Affichage de Données

```jsx
// src/pages/ArticleDetailPage.jsx
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import articleService from '../services/articleService';
import CommentList from '../components/Comments/CommentList';
import CommentForm from '../components/Comments/CommentForm';
import LoadingSpinner from '../components/Common/LoadingSpinner';

function ArticleDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Récupérer l'article
  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const data = await articleService.getArticleById(id);
        setArticle(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  // Récupérer les commentaires
  useEffect(() => {
    if (!article) return;

    const fetchComments = async () => {
      try {
        const data = await articleService.getComments(article.id);
        setComments(data);
      } catch (err) {
        console.error('Erreur lors du chargement des commentaires', err);
      }
    };

    fetchComments();
  }, [article]);

  const handleAddComment = async (commentData) => {
    try {
      const newComment = await articleService.addComment(article.id, commentData);
      setComments([...comments, newComment]);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!article) return <div>Article non trouvé</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <article className="bg-white rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{article.titre}</h1>
        
        <div className="text-gray-600 mb-6">
          <span>{article.auteur}</span> • 
          <span> {new Date(article.dateCreation).toLocaleDateString('fr-FR')}</span>
        </div>

        <div className="prose max-w-none mb-6">
          {article.contenu}
        </div>

        {article.estPublique ? (
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm">
            Public
          </span>
        ) : (
          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded text-sm">
            Privé
          </span>
        )}
      </article>

      {article.accepteCommentaires && (
        <section className="bg-white rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Commentaires</h2>
          
          <CommentForm onSubmit={handleAddComment} />
          
          <CommentList comments={comments} />
        </section>
      )}
    </div>
  );
}

export default ArticleDetailPage;
```

---

## PARTIE 6 : LISTES ET RENDU CONDITIONNEL (10%)

### 6.1 Rendu de Listes avec map()

```jsx
// src/components/Friends/FriendList.jsx
import FriendCard from './FriendCard';

function FriendList({ friends, onRemove, onBlock }) {
  if (friends.length === 0) {
    return <div className="text-gray-600 text-center py-8">Aucun ami trouvé</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {friends.map(friend => (
        <FriendCard
          key={friend.id}
          friend={friend}
          onRemove={onRemove}
          onBlock={onBlock}
        />
      ))}
    </div>
  );
}

export default FriendList;
```

### 6.2 Rendu Conditionnel

```jsx
// src/components/Articles/ArticleList.jsx
import { useState, useEffect } from 'react';
import ArticleCard from './ArticleCard';
import LoadingSpinner from '../Common/LoadingSpinner';

function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'public', 'private'

  useEffect(() => {
    // Récupérer les articles...
  }, []);

  // Filtrer les articles
  const filteredArticles = articles.filter(article => {
    if (filter === 'public') return article.estPublique;
    if (filter === 'private') return !article.estPublique;
    return true;
  });

  // Rendu conditionnel
  if (loading) return <LoadingSpinner />;
  
  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">Aucun article trouvé</p>
        <a href="/new-article" className="text-blue-600 hover:text-blue-800">
          Créer votre premier article
        </a>
      </div>
    );
  }

  return (
    <div>
      {/* Filtres */}
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'font-bold' : 'text-gray-600'}
        >
          Tous
        </button>
        <button
          onClick={() => setFilter('public')}
          className={filter === 'public' ? 'font-bold' : 'text-gray-600'}
        >
          Publics
        </button>
        <button
          onClick={() => setFilter('private')}
          className={filter === 'private' ? 'font-bold' : 'text-gray-600'}
        >
          Privés
        </button>
      </div>

      {/* Liste des articles */}
      <div className="space-y-4">
        {filteredArticles.length > 0 ? (
          filteredArticles.map(article => (
            <ArticleCard key={article.id} {...article} />
          ))
        ) : (
          <div className="text-center text-gray-600">
            Aucun article trouvé pour ce filtre
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleList;
```

---

## PARTIE 7 : GESTION DES ÉVÉNEMENTS (10%)

### 7.1 Événements de Base

```jsx
// src/components/Common/Input.jsx
function Input({ 
  label, 
  name, 
  type = "text", 
  value, 
  onChange, 
  onFocus,
  onBlur,
  error,
  required = false 
}) {
  return (
    <div className="flex flex-col">
      {label && (
        <label htmlFor={name} className="font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}
      
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`
          px-3 py-2 border rounded-lg focus:outline-none focus:ring-2
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
        `}
        required={required}
      />
      
      {error && <span className="text-red-600 text-sm mt-1">{error}</span>}
    </div>
  );
}

export default Input;
```

### 7.2 Gestion des Événements de Clavier

```jsx
// src/components/Friends/FriendSearch.jsx
import { useState } from 'react';

function FriendSearch({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleKeyDown = (e) => {
    // Recherche en appuyant sur Entrée
    if (e.key === 'Enter') {
      onSearch(searchTerm);
    }
    // Effacer la recherche en appuyant sur Échap
    else if (e.key === 'Escape') {
      setSearchTerm('');
      onSearch('');
    }
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Rechercher un ami par nom d'utilisateur..."
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="w-full px-4 py-2 border rounded-lg"
      />
      <p className="text-sm text-gray-600 mt-2">
        Appuyez sur Entrée pour rechercher ou Échap pour effacer
      </p>
    </div>
  );
}

export default FriendSearch;
```

---

## PARTIE 8 : GESTION D'ÉTAT GLOBALE AVEC CONTEXT API (15%)

### 8.1 Créer une Thématique Globale

```jsx
// src/context/ThemeContext.jsx
import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  // Charger la préférence au montage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  };

  const value = {
    isDark,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
```

### 8.2 Utiliser le Context dans les Composants

```jsx
// src/components/Layout/Header.jsx
import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

function Header() {
  const { isDark, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={isDark ? 'bg-gray-900 text-white' : 'bg-white'}>
      {/* Contenu */}
      <button onClick={toggleTheme}>
        {isDark ? '☀️' : '🌙'}
      </button>
    </header>
  );
}

export default Header;
```

---

## PARTIE 9 : STRUCTURE DE L'APPLICATION (10%)

### 9.1 Organisation des Fichiers par Domaine

Cette structure organise le code par domaine métier (Auth, Articles, Amis, etc.) plutôt que par type de fichier.

```
src/
├── components/
│   ├── Auth/                    # Tous les composants d'authentification
│   │   ├── LoginForm.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── index.js             # Export centralisé
│   ├── Articles/                # Tous les composants d'articles
│   │   ├── ArticleCard.jsx
│   │   ├── ArticleForm.jsx
│   │   ├── ArticleList.jsx
│   │   └── index.js
│   ├── Layout/
│   ├── Common/
│   └── index.js                 # Exporte tous les composants
├── pages/                       # Pages complètes
├── hooks/                       # Hooks personnalisés réutilisables
├── context/                     # Contextes globaux
├── services/                    # Services API organisés par domaine
├── utils/                       # Fonctions utilitaires
└── styles/                      # Fichiers CSS globaux
```

### 9.2 Exporter Depuis les Dossiers

```jsx
// src/components/index.js
// Exporte centralisée pour un import plus simple
export { default as Header } from './Layout/Header';
export { default as Footer } from './Layout/Footer';
export { default as ArticleCard } from './Articles/ArticleCard';
export { default as Button } from './Common/Button';
// ...
```

```jsx
// Dans un composant, au lieu de :
// import ArticleCard from '../components/Articles/ArticleCard';
// import Button from '../components/Common/Button';

// On peut faire :
// import { ArticleCard, Button } from '../components';
```

---

## PARTIE 10 : BONNES PRATIQUES (5%)

### 10.1 Nommage Cohérent

```jsx
// ✅ Bons noms
function UserProfile() {}        // Composant - PascalCase
const getUserData = () => {}     // Fonction - camelCase
const API_BASE_URL = '...'       // Constante - UPPER_SNAKE_CASE
const isLoading = false;         // Booléen - préfixe 'is'
const handleClick = () => {}     // Gestionnaire - préfixe 'handle'
const onSuccess = () => {}       // Callback - préfixe 'on'

// ❌ Mauvais noms
function userProfile() {}        // Pas PascalCase
const get_user_data = () => {}   // Snake_case au lieu de camelCase
const loading = false;           // Booléen sans préfixe clair
const clickHandler = () => {}    // 'Handler' suffixe au lieu de 'handle' préfixe
```

### 10.2 Décomposer les Composants Trop Longs

```jsx
// ❌ Mauvais - Composant trop long
function Dashboard() {
  // 300+ lignes de code...
  return (
    <div>
      {/* Articles */}
      {/* Amis */}
      {/* Statistiques */}
      {/* Tout ensemble */}
    </div>
  );
}

// ✅ Bon - Composants décomposés
function Dashboard() {
  return (
    <div>
      <ArticlesSection />
      <FriendsSection />
      <StatisticsSection />
    </div>
  );
}

function ArticlesSection() {
  return (
    // Logique des articles
  );
}
```

### 10.3 Éviter le Prop Drilling

```jsx
// ❌ Mauvais - Prop drilling
function App() {
  const [user, setUser] = useState(null);
  return <ComponentA user={user} />;
}

function ComponentA({ user }) {
  return <ComponentB user={user} />;
}

function ComponentB({ user }) {
  return <ComponentC user={user} />;
}

function ComponentC({ user }) {
  return <div>{user.nom}</div>;
}

// ✅ Bon - Utiliser le Context
function App() {
  return (
    <AuthProvider>
      <ComponentA />
    </AuthProvider>
  );
}

function ComponentC() {
  const { user } = useAuth();
  return <div>{user.nom}</div>;
}
```

### 10.4 Gestion des Erreurs

```jsx
// ✅ Bonne gestion des erreurs
function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setError(null);
        const data = await articleService.getArticles();
        setArticles(data);
      } catch (err) {
        setError(err.message || 'Une erreur s\'est produite');
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Afficher l'erreur à l'utilisateur
  if (error) {
    return <div className="bg-red-50 text-red-700 p-4">{error}</div>;
  }

  // ...
}
```

---

## RÉSUMÉ DES CONCEPTS CLÉS

| Concept | Utilité | Exemple |
|---------|---------|---------|
| **JSX** | Syntaxe pour écrire du HTML en JS | `<Button>Cliquer</Button>` |
| **Props** | Passer des données d'un parent à un enfant | `<Card title="Mon article" />` |
| **useState** | Gérer l'état local d'un composant | `const [count, setCount] = useState(0)` |
| **useEffect** | Effets secondaires (API, timers) | `useEffect(() => {}, [])` |
| **useContext** | Partager l'état globalement | `const { user } = useAuth()` |
| **Hooks personnalisés** | Réutiliser la logique | `const { data } = useFetch(url)` |
| **React Router** | Navigation entre pages | `<Route path="/" element={<Home />} />` |
| **Rendu conditionnel** | Afficher selon une condition | `{isLoading ? <Spinner /> : <Content />}` |
| **Listes** | Rendu dynamique avec map() | `{items.map(item => <Item key={id} />)}` |

---

## COMMANDES IMPORTANTES

```bash
# Démarrer le développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview

# Linting (si configuré)
npm run lint

# Tests (si configuré)
npm test
```

---

## PROCHAINES ÉTAPES

1. **Implémenter les pages** : LoginPage, RegisterPage, DashboardPage, etc.
2. **Connecter l'API** : Intégrer avec le backend
3. **Ajouter la validation** : Côté client avec des messages d'erreur
4. **Améliorer le style** : Personnaliser TailwindCSS
5. **Tester** : Ajouter React Testing Library
6. **Déployer** : Vercel, Netlify ou votre serveur

---

## RESSOURCES UTILES

- **Documentation officielle React** : https://react.dev/
- **Vite Documentation** : https://vitejs.dev/
- **React Router** : https://reactrouter.com/
- **TailwindCSS** : https://tailwindcss.com/
- **Axios** : https://axios-http.com/

---

*Ce rapport respecte les concepts et bonnes pratiques vues dans le cours React.js. Il sert de guide complet pour développer l'application frontend du blog personnel.*
