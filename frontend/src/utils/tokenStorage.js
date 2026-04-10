// Utilitaire pour gérer les tokens JWT et les données utilisateur dans le localStorage
// Le localStorage persiste les données même après fermeture du navigateur
export const tokenStorage = {
  // Récupère le token d'accès (utilisé pour chaque requête API)
  getAccessToken: () => localStorage.getItem('accessToken'),
  // Récupère le token de rafraîchissement (permet de renouveler l'access token)
  getRefreshToken: () => localStorage.getItem('refreshToken'),

  // Sauvegarde les deux tokens après connexion
  setTokens: (accessToken, refreshToken) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },

  // Supprime tous les tokens et l'utilisateur — appelé à la déconnexion
  clearTokens: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  // Récupère l'objet utilisateur (JSON.parse car le localStorage ne stocke que du texte)
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Sauvegarde l'utilisateur (JSON.stringify pour convertir l'objet en texte)
  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
  }
};