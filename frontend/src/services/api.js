// Configuration centrale d'Axios : toutes les requêtes HTTP passent par ici
import axios from 'axios';
import { tokenStorage } from '../utils/tokenStorage';

// Création d'une instance Axios avec des paramètres par défaut
const api = axios.create({
  // URL de base du backend (lue depuis .env ou valeur par défaut en local)
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  // Timeout : annule la requête si le serveur ne répond pas en 10 secondes
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Intercepteur de REQUÊTE : s'exécute avant chaque appel API
// Il ajoute automatiquement le token JWT dans le header Authorization
api.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getAccessToken();
    if (token) {
      // Format standard Bearer Token pour l'authentification
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Flag pour éviter les boucles infinies de refresh
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  failedQueue = [];
};

// Intercepteur de RÉPONSE : s'exécute après chaque réponse du serveur
api.interceptors.response.use(
  // Si succès : retourne directement response.data (évite d'écrire .data partout)
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    // Si le serveur répond 401 (non autorisé) → tentative de refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      const refreshToken = tokenStorage.getRefreshToken();

      // Pas de refresh token disponible → déconnexion
      if (!refreshToken) {
        tokenStorage.clearTokens();
        window.location.href = '/login';
        return Promise.reject(error.response?.data || error.message);
      }

      if (isRefreshing) {
        // Une autre requête est déjà en train de rafraîchir → on attend
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        }).catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Appel direct à axios pour éviter l'intercepteur (évite boucle infinie)
        const response = await axios.post(
          `${api.defaults.baseURL}/auth/refresh-token`,
          { refreshToken },
          { headers: { 'Content-Type': 'application/json' } }
        );

        const { accessToken } = response.data;
        tokenStorage.setTokens(accessToken, refreshToken);
        api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        processQueue(null, accessToken);
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        tokenStorage.clearTokens();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error.response?.data || error.message);
  }
);

export default api;
