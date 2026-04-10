// Service articles : toutes les opérations CRUD sur les articles (Create, Read, Update, Delete)
import api from './api';

const articleService = {
  // GET /articles → récupère la liste de tous les articles (avec filtres optionnels)
  getArticles: async (params = {}) => {
    const response = await api.get('/articles', { params });
    return response;
  },

  // GET /articles/:id → récupère un seul article par son identifiant
  getArticleById: async (id) => {
    const response = await api.get(`/articles/${id}`);
    return response;
  },

  // POST /articles → crée un nouvel article avec les données du formulaire
  createArticle: async (articleData) => {
    const response = await api.post('/articles', articleData);
    return response;
  },

  // PUT /articles/:id → modifie un article existant (envoi de toutes les nouvelles données)
  updateArticle: async (id, articleData) => {
    const response = await api.put(`/articles/${id}`, articleData);
    return response;
  },

  // DELETE /articles/:id → supprime définitivement un article
  deleteArticle: async (id) => {
    const response = await api.delete(`/articles/${id}`);
    return response;
  },

  // GET /comments/:articleId → récupère les commentaires d'un article
  getComments: async (articleId) => {
    const response = await api.get(`/comments/${articleId}`);
    return response;
  },

  // POST /comments/:articleId → ajoute un commentaire à un article
  addComment: async (articleId, commentData) => {
    const response = await api.post(`/comments/${articleId}`, commentData);
    return response;
  }
};

export default articleService;
