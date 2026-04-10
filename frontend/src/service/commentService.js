import api from './api';

const commentService = {
  getComments: (articleId) =>
    api.get(`/comments/${articleId}`),

  addComment: (articleId, text) =>
    api.post(`/comments/${articleId}`, { text }),

  deleteComment: (commentId) =>
    api.delete(`/comments/${commentId}`)
};

export default commentService;