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