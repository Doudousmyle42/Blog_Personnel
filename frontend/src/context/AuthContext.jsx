// Contexte d'authentification : partage l'état de connexion dans toute l'application
// Tous les composants enfants peuvent accéder à user, login, logout... sans passer par les props
import React, { createContext, useState, useEffect } from 'react';
import { tokenStorage } from '../utils/tokenStorage';
import authService from '../services/authService';

// Création du contexte (boîte vide au départ, remplie par AuthProvider)
export const AuthContext = createContext();

// AuthProvider est le composant qui englobe toute l'app dans App.jsx
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);           // Données de l'utilisateur connecté
  const [loading, setLoading] = useState(true);     // true pendant la vérification initiale
  const [isAuthenticated, setIsAuthenticated] = useState(false); // true si connecté

  // Au démarrage de l'app : on vérifie si un utilisateur était déjà connecté (données en localStorage)
  useEffect(() => {
    const storedUser = tokenStorage.getUser();
    if (storedUser) {
      setUser(storedUser);
      setIsAuthenticated(true);
    }
    setLoading(false); // La vérification est terminée, on peut afficher l'app
  }, []); // [] = s'exécute une seule fois au montage du composant

  // Fonction de connexion : appelle l'API, sauvegarde les tokens et met à jour l'état
  const login = async (username, password) => {
    try {
      const response = await authService.login(username, password);
      tokenStorage.setTokens(response.accessToken, response.refreshToken);
      tokenStorage.setUser(response.user);
      setUser(response.user);
      setIsAuthenticated(true);
      return response;
    } catch (error) {
      throw error; // Propage l'erreur pour que le composant appelant puisse l'afficher
    }
  };

  // Fonction d'inscription : crée le compte et connecte l'utilisateur directement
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

  // Fonction de déconnexion : supprime les tokens et remet l'état à zéro
  const logout = () => {
    tokenStorage.clearTokens();
    setUser(null);
    setIsAuthenticated(false);
  };

  // Toutes les valeurs partagées avec les composants enfants via le contexte
  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout
  };

  return (
    // AuthContext.Provider rend toutes les valeurs disponibles dans les composants enfants
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};