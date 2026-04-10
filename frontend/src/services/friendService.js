// Service amis : gère toutes les interactions sociales entre utilisateurs
import api from './api';

const friendService = {
  // GET /friends → récupère la liste des amis de l'utilisateur connecté
  getFriends: async () => {
    const response = await api.get('/friends');
    return response;
  },

  // POST /friends/add/:id → envoie une demande d'ami à un utilisateur
  addFriend: async (userId) => {
    const response = await api.post(`/friends/add/${userId}`);
    return response;
  },

  // PUT /friends/accept/:id → accepte une demande d'ami reçue
  acceptFriend: async (userId) => {
    const response = await api.put(`/friends/accept/${userId}`);
    return response;
  },

  // DELETE /friends/:id → retire un ami de la liste
  removeFriend: async (userId) => {
    const response = await api.delete(`/friends/${userId}`);
    return response;
  },

  // POST /friends/block/:id → bloque un utilisateur (il disparaît de la liste)
  blockUser: async (userId) => {
    const response = await api.post(`/friends/block/${userId}`);
    return response;
  },

  // GET /users/search/:username → recherche des utilisateurs par leur nom d'utilisateur
  searchUsers: async (username) => {
    const response = await api.get(`/users/search/${username}`);
    return response;
  }
};

export default friendService;
