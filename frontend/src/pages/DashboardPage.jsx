// Page principale de l'application : affiche les articles de l'utilisateur
// Permet aussi de créer et supprimer des articles
import { useState, useEffect } from 'react';
import articleService from '../services/articleService';
import ArticleCard from '../components/Articles/ArticleCard';
import ArticleForm from '../components/Articles/ArticleForm';
import LoadingSpinner from '../components/Common/LoadingSpinner';

function DashboardPage() {
  const [articles, setArticles] = useState([]);   // Liste des articles
  const [loading, setLoading] = useState(true);   // Chargement en cours
  const [error, setError] = useState(null);        // Erreur éventuelle
  const [showForm, setShowForm] = useState(false); // Affiche ou cache le formulaire de création

  // Au montage du composant, on charge les articles
  useEffect(() => {
    loadArticles();
  }, []); // [] = une seule fois

  // Fonction de chargement séparée (réutilisée après création d'un article)
  const loadArticles = async () => {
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

  // Appelée quand un article est créé avec succès : ferme le formulaire et recharge
  const handleArticleCreated = () => {
    setShowForm(false);
    loadArticles(); // On recharge pour afficher le nouvel article
  };

  // Suppression : appelle l'API puis retire l'article du state sans recharger toute la liste
  const handleDelete = async (id) => {
    try {
      await articleService.deleteArticle(id);
      // Filtre par _id (string MongoDB) ou id (virtual Mongoose)
      setArticles(prev => prev.filter(a => a._id !== id && a.id !== id));
    } catch (err) {
      setError(err.message || 'Erreur lors de la suppression');
    }
  };

  // Pendant le chargement, on affiche le spinner à la place du contenu
  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Tableau de bord</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? 'Annuler' : 'Nouvel article'}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {showForm && (
        <ArticleForm onSuccess={handleArticleCreated} onCancel={() => setShowForm(false)} />
      )}

      {articles.length === 0 && !showForm ? (
        <div className="text-center text-gray-500 py-12">
          <p className="mb-4">Aucun article pour le moment</p>
          <button
            onClick={() => setShowForm(true)}
            className="text-blue-600 hover:text-blue-800"
          >
            Créer votre premier article
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => (
            <ArticleCard
              key={article._id || article.id}
              {...article}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
