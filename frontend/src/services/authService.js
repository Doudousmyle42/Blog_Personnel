// Service d'authentification : regroupe tous les appels API liés à la connexion/inscription
import api from './api';

const authService = {
  // Envoie le nom d'utilisateur et le mot de passe au serveur pour se connecter
  // Le serveur renvoie les tokens JWT et les infos de l'utilisateur
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    return response;
  },

  // Crée un nouveau compte utilisateur sur le serveur
  register: async (fullName, username, email, password) => {
    const response = await api.post('/auth/register', {
      fullName,
      username,
      email,
      password
    });
    return response;
  },

  // Invalide la session côté serveur (optionnel selon le backend)
  logout: async () => {
    await api.post('/auth/logout');
  }
};

export default authService;
