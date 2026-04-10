// Composant liste d'articles : charge et affiche tous les articles avec un système de filtre
import { useState, useEffect } from 'react';
import ArticleCard from './ArticleCard.jsx';
import LoadingSpinner from '../Common/LoadingSpinner.jsx';
import articleService from '../../services/articleService';

function ArticleList() {
  const [articles, setArticles] = useState([]);   // Tous les articles récupérés de l'API
  const [loading, setLoading] = useState(true);   // Indicateur de chargement
  const [error, setError] = useState(null);        // Message d'erreur éventuel
  const [filter, setFilter] = useState('all');    // Filtre actif : 'all', 'public' ou 'private'

  // Chargement des articles au montage du composant ([] = une seule fois)
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await articleService.getArticles();
        setArticles(data);
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement des articles');
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Suppression : appelle l'API puis retire l'article du state local (sans recharger)
  const handleDelete = async (id) => {
    try {
      await articleService.deleteArticle(id);
      // filter() crée un nouveau tableau sans l'article supprimé
      setArticles(articles.filter(article => article.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // Filtre les articles côté client selon le bouton sélectionné
  const filteredArticles = articles.filter(article => {
    if (filter === 'public') return article.isPublic;
    if (filter === 'private') return !article.isPublic;
    return true; // 'all' : retourne tout
  });

  // Affichage conditionnel selon l'état du composant
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">Aucun article trouvé</p>
      </div>
    );
  }

  return (
    <div>
      {/* Boutons de filtre : le bouton actif est mis en gras bleu */}
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'font-bold text-blue-600' : 'text-gray-600'}
        >
          Tous
        </button>
        <button
          onClick={() => setFilter('public')}
          className={filter === 'public' ? 'font-bold text-blue-600' : 'text-gray-600'}
        >
          Publics
        </button>
        <button
          onClick={() => setFilter('private')}
          className={filter === 'private' ? 'font-bold text-blue-600' : 'text-gray-600'}
        >
          Privés
        </button>
      </div>

      <div className="grid gap-4">
        {filteredArticles.length > 0 ? (
          // map() : on crée une ArticleCard pour chaque article
          // key={article.id} : obligatoire pour que React identifie chaque élément de liste
          // {...article} : spread operator — passe toutes les propriétés de l'article comme props
          filteredArticles.map(article => (
            <ArticleCard
              key={article.id}
              {...article}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <div className="text-center text-gray-600">
            Aucun article trouvé pour ce filtre
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleList;
