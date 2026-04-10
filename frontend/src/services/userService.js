// Service utilisateur : gère les opérations sur le profil de l'utilisateur connecté
import api from './api';

const userService = {
  // GET /users/me → récupère le profil de l'utilisateur actuellement connecté
  getProfile: async () => {
    const response = await api.get('/users/me');
    return response;
  },

  // PUT /users/me → met à jour les informations du profil de l'utilisateur connecté
  updateProfile: async (data) => {
    const response = await api.put('/users/me', data);
    return response;
  },

  // GET /users/search/:username → recherche des utilisateurs par nom d'utilisateur
  searchUsers: async (username) => {
    const response = await api.get(`/users/search/${username}`);
    return response;
  },

  // GET /users/:id → récupère le profil d'un autre utilisateur par son id
  getUserById: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response;
  }
};

export default userService;
