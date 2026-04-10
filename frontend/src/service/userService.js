import api from './api';

export const getProfile = () => api('/users/me');

export const updateProfile = (data) =>
  api('/users/me', {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const getUserById = (id) => api(`/users/${id}`);
