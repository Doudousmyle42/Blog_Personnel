import api from './api';

const articleService = {
  getArticles: () =>
    api.get('/articles'),

  getArticleById: (id) =>
    api.get(`/articles/${id}`),

  createArticle: (data) =>
    api.post('/articles', data),

  updateArticle: (id, data) =>
    api.put(`/articles/${id}`, data),

  deleteArticle: (id) =>
    api.delete(`/articles/${id}`)
};

export default articleService;