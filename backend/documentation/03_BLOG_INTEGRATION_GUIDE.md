# 🔗 BLOG PERSONNEL - GUIDE D'INTÉGRATION

## Connecter Backend + Frontend + Déploiement

---

## PARTIE 1 : PRÉPARER LES PROJETS

### 1.1 Structure finale du projet global

```
blog-project/
├── blog-backend/          # Port 5000
│   ├── src/
│   ├── package.json
│   └── .env
│
├── blog-frontend/         # Port 5173
│   ├── src/
│   ├── package.json
│   └── .env
│
└── README.md
```

### 1.2 Configuration de chaque projet

**Backend (.env)**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog-personal
JWT_SECRET=super_secret_key_change_in_production
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:5000/api
```

---

## PARTIE 2 : TESTER CHAQUE FONCTION

### 2.1 Tester le Backend d'abord

```bash
# Démarrer MongoDB
mongod

# Dans blog-backend/
npm run dev

# Tester l'API
curl http://localhost:5000/api/health
# Réponse : { "status": "OK" }
```

### 2.2 Tester l'authentification avec curl

```bash
# 1. S'inscrire
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Jean Dupont",
    "username": "jean_d",
    "email": "jean@example.com",
    "password": "password123"
  }'

# Réponse :
# {
#   "message": "Utilisateur créé",
#   "user": { "id": "...", "username": "jean_d", ... },
#   "accessToken": "eyJhbG...",
#   "refreshToken": "..."
# }

# 2. Se connecter
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "jean_d", "password": "password123"}'

# 3. Créer un article (avec token)
ACCESS_TOKEN="votre_token_ici"
curl -X POST http://localhost:5000/api/articles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "title": "Mon premier article",
    "content": "Contenu de l'\''article...",
    "isPublic": true,
    "allowComments": true
  }'
```

### 2.3 Tester le Frontend

```bash
# Dans blog-frontend/
npm run dev

# L'app s'ouvre sur http://localhost:5173
```

---

## PARTIE 3 : INTÉGRATION COMPLÈTE

### 3.1 Checklist d'intégration

**Authentification**
- [ ] Inscription fonctionne
- [ ] Connexion fonctionne
- [ ] Token sauvegardé dans localStorage
- [ ] Déconnexion efface le token
- [ ] Pages protégées

**Articles**
- [ ] Créer un article
- [ ] Afficher les articles
- [ ] Modifier un article (que l'auteur)
- [ ] Supprimer un article (que l'auteur)
- [ ] Voir les détails d'un article

**Amis**
- [ ] Rechercher des utilisateurs
- [ ] Ajouter un ami
- [ ] Accepter une demande d'ami
- [ ] Supprimer un ami
- [ ] Voir les articles publics des amis

**Commentaires**
- [ ] Ajouter un commentaire
- [ ] Afficher les commentaires
- [ ] Supprimer son commentaire

### 3.2 Flux utilisateur complet

```
1. Utilisateur se rend sur http://localhost:5173
   ↓
2. Pas connecté → Page de login
   ↓
3. S'inscrire avec : fullName, username, email, password
   ↓
4. Backend valide et crée l'utilisateur
   ↓
5. Frontend reçoit le token et le sauvegarde
   ↓
6. Redirect vers /dashboard
   ↓
7. Voir ses articles + articles publics des amis
   ↓
8. Créer un nouvel article (privé ou public)
   ↓
9. Aller dans "Mes amis" et rechercher d'autres utilisateurs
   ↓
10. Ajouter un ami (demande en attente)
   ↓
11. L'ami doit accepter la demande
   ↓
12. Une fois acceptée, voir les articles publics de l'ami
```

---

## PARTIE 4 : UTILISER POSTMAN

### 4.1 Importer la collection

Créer un fichier `postman_collection.json` :

```json
{
  "info": {
    "name": "Blog API",
    "version": "1.0"
  },
  "variable": [
    {
      "key": "BASE_URL",
      "value": "http://localhost:5000/api"
    },
    {
      "key": "ACCESS_TOKEN",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "url": {"raw": "{{BASE_URL}}/auth/register", "host": ["{{BASE_URL}}"], "path": ["auth", "register"]},
            "body": {
              "raw": "{\"fullName\":\"Jean Dupont\",\"username\":\"jean_d\",\"email\":\"jean@example.com\",\"password\":\"password123\"}"
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "url": {"raw": "{{BASE_URL}}/auth/login", "host": ["{{BASE_URL}}"], "path": ["auth", "login"]},
            "body": {
              "raw": "{\"username\":\"jean_d\",\"password\":\"password123\"}"
            }
          }
        }
      ]
    }
  ]
}
```

Importer dans Postman : File → Import → Sélectionner le fichier

---

## PARTIE 5 : DÉBOGUER LES ERREURS

### 5.1 Erreurs courantes

**"CORS error"**
```javascript
// ✅ Solution : Vérifier que CORS_ORIGIN dans .env du backend = URL du frontend
CORS_ORIGIN=http://localhost:5173
```

**"Token invalide"**
```javascript
// ✅ Solution : Vérifier que le token est envoyé dans le header
Authorization: Bearer votre_token_ici
```

**"401 Unauthorized"**
```javascript
// ✅ Solution : Le token a expiré, se reconnecter
// ✅ Solution 2 : Implémenter le refresh token
```

**"Pas de données chargées"**
```javascript
// ✅ Solution : Vérifier dans React DevTools que l'état (state) se met à jour
// ✅ Solution 2 : Vérifier la console du navigateur pour les erreurs
// ✅ Solution 3 : Vérifier les requêtes réseau dans l'onglet Network
```

### 5.2 Outils de débogge

```javascript
// Afficher les requêtes axios
// Dans src/services/api.js, ajouter :
api.interceptors.request.use((config) => {
  console.log('📤 Requête :', config);
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log('📥 Réponse :', response);
    return response;
  },
  (error) => {
    console.error('❌ Erreur :', error);
    throw error;
  }
);
```

---

## PARTIE 6 : DÉPLOIEMENT

### 6.1 Déployer le Backend (Heroku)

```bash
# 1. Créer un compte Heroku et installer la CLI
npm i -g heroku

# 2. Se connecter
heroku login

# 3. Créer l'app
cd blog-backend
heroku create blog-api-personnalisé

# 4. Ajouter MongoDB Atlas
# Créer un cluster sur https://www.mongodb.com/cloud/atlas
# Copier la URI

heroku config:set MONGODB_URI=mongodb+srv://...

# 5. Déployer
git push heroku main

# 6. Vérifier
heroku logs --tail
```

### 6.2 Déployer le Frontend (Vercel)

```bash
# 1. Créer un compte sur vercel.com

# 2. Installer Vercel CLI
npm i -g vercel

# 3. Déployer
cd blog-frontend
vercel

# 4. Mettre à jour .env.production
# VITE_API_URL=https://votre-backend-heroku.herokuapp.com/api

# 5. Redéployer
vercel --prod
```

### 6.3 Workflow de déploiement final

```
Blog Backend (Heroku)
└─ https://blog-api-xyz.herokuapp.com/api

Blog Frontend (Vercel)
└─ https://blog-frontend.vercel.app
   └─ Appelle https://blog-api-xyz.herokuapp.com/api
```

---

## PARTIE 7 : BONNES PRATIQUES

### 7.1 Sécurité

```javascript
// ✅ Variables sensibles dans .env (JAMAIS committer)
// ✅ JWT_SECRET long et aléatoire (min 32 caractères)
// ✅ Valider TOUTES les données du frontend
// ✅ Hasher les passwords avec bcrypt
// ✅ HTTPS en production
// ✅ CORS restrictif (une URL uniquement)
```

### 7.2 Performance

```javascript
// ✅ Pagination des articles
router.get('/articles', authMiddleware, async (req, res) => {
  const page = req.query.page || 1;
  const limit = 10;
  const articles = await Article.find()
    .limit(limit)
    .skip((page - 1) * limit);
  res.json(articles);
});

// ✅ Lazy loading des commentaires
// ✅ Caching des données fréquentes
// ✅ Compression des réponses
```

### 7.3 Monitoring

```bash
# Backend logs
heroku logs --tail

# Frontend errors
# Installer Sentry pour les erreurs en production
npm install @sentry/react
```

---

## PARTIE 8 : AMÉLIORATIONS FUTURES

### 8.1 Features optionnelles

- [ ] Upload d'image de profil
- [ ] Notifications en temps réel (WebSocket)
- [ ] Recherche textuelle avancée
- [ ] Pagination
- [ ] Système de likes
- [ ] Mentions d'utilisateurs (@username)
- [ ] Hashtags
- [ ] Dark mode
- [ ] Notifications email
- [ ] Deux facteurs d'authentification

### 8.2 Optimisations

- [ ] Compression des images
- [ ] CDN pour les assets statiques
- [ ] Redis pour le caching
- [ ] Elastic Search pour la recherche
- [ ] Service workers pour offline mode

---

## RÉSUMÉ

✅ **Backend** fonctionnelle sur http://localhost:5000  
✅ **Frontend** connecté sur http://localhost:5173  
✅ **CORS** configuré pour la communication  
✅ **Authentification** JWT fonctionne  
✅ **Tous les endpoints** testés  
✅ **Déployé** en production (Heroku + Vercel)  

---

## CHECKLIST FINAL

- [ ] Backend npm run dev fonctionne
- [ ] Frontend npm run dev fonctionne
- [ ] Inscription fonctionne
- [ ] Connexion fonctionne
- [ ] Créer un article fonctionne
- [ ] Voir les articles fonctionne
- [ ] Modifier un article fonctionne
- [ ] Ajouter un ami fonctionne
- [ ] Accepter une demande d'ami fonctionne
- [ ] Ajouter un commentaire fonctionne
- [ ] Code commité sur GitHub
- [ ] Backend déployé sur Heroku
- [ ] Frontend déployé sur Vercel

---

**Félicitations ! 🎉 Votre blog personnel est terminé !**

