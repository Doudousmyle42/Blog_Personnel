// Composant racine de l'application : configure le routage et les contextes globaux
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Pages accessibles sans être connecté
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

// Pages accessibles uniquement si l'utilisateur est connecté
import DashboardPage from './pages/DashboardPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import FriendsPage from './pages/FriendsPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    // BrowserRouter gère la navigation entre les pages sans rechargement
    <Router>
      {/* AuthProvider rend les infos de connexion disponibles partout dans l'app */}
      <AuthProvider>
        <Routes>
          {/* Routes publiques : accessibles sans connexion */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Routes protégées : Layout ajoute Header + Footer autour des pages */}
          <Route element={<Layout />}>
            {/* ProtectedRoute redirige vers /login si l'utilisateur n'est pas connecté */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            {/* :id est un paramètre dynamique — change selon l'article consulté */}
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

          {/* Toute URL inconnue affiche la page 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
