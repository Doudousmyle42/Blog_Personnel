// Composant garde : protège les routes accessibles uniquement aux utilisateurs connectés
// Il est utilisé dans App.jsx pour envelopper chaque page privée
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

function ProtectedRoute({ children }) {
  // On récupère l'état de connexion depuis le contexte d'authentification
  const { isAuthenticated, loading } = useAuth();

  // Pendant la vérification initiale (au montage de l'app), on attend
  if (loading) {
    return <div>Chargement...</div>;
  }

  // Si l'utilisateur n'est pas connecté, on le redirige vers la page de connexion
  // 'replace' empêche de revenir en arrière vers la page protégée avec le bouton retour
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Si connecté, on affiche la page demandée (children = contenu entre les balises)
  return children;
}

export default ProtectedRoute;
