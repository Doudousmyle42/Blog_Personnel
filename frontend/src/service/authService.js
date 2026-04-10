import api from './api';

const authService = {
  login: (username, password) =>
    api.post('/auth/login', { username, password }),

  register: (fullName, username, email, password) =>
    api.post('/auth/register', { fullName, username, email, password }),

  refreshToken: (refreshToken) =>
    api.post('/auth/refresh-token', { refreshToken })
};

export default authService;