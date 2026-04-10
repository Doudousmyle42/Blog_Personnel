// Hook personnalisé pour accéder facilement au contexte d'authentification
// Au lieu d'écrire useContext(AuthContext) partout, on écrit juste useAuth()
import { useContext } from 'react';
import { AuthContext } from './AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);

  // Sécurité : erreur explicite si useAuth est utilisé en dehors de AuthProvider
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }

  // Retourne toutes les valeurs du contexte : user, isAuthenticated, login, logout...
  return context;
};