// Page de détail d'un article : affiche le contenu complet + les commentaires
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import articleService from '../services/articleService';
import CommentList from '../components/Comments/CommentList';
import CommentForm from '../components/Comments/CommentForm';
import LoadingSpinner from '../components/Common/LoadingSpinner';

function ArticleDetailPage() {
  // useParams récupère l'id depuis l'URL (ex: /articles/42 → id = "42")
  const { id } = useParams();
  const [article, setArticle] = useState(null);   // null = pas encore chargé
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Premier useEffect : charge l'article quand l'id dans l'URL change
  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const data = await articleService.getArticleById(id);
        setArticle(data);
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement de l\'article');
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]); // Se relance si l'id change (navigation entre articles)

  // Deuxième useEffect : charge les commentaires seulement quand l'article est disponible
  useEffect(() => {
    if (!article) return; // Attend que l'article soit chargé

    const fetchComments = async () => {
      try {
        const data = await articleService.getComments(article._id);
        setComments(data);
      } catch (err) {
        console.error('Erreur lors du chargement des commentaires', err);
      }
    };

    fetchComments();
  }, [article]); // Se relance quand article change (= quand il est chargé)

  // Ajoute un commentaire : appelle l'API puis ajoute le nouveau commentaire dans le state
  const handleAddComment = async (commentData) => {
    try {
      const response = await articleService.addComment(article._id, commentData);
      const newComment = response.comment || response;
      setComments(prev => [newComment, ...prev]);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'ajout du commentaire');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!article) return <div>Article non trouvé</div>;

  // author est un objet populé { _id, username, fullName, ... }
  const authorName = article.author?.username || article.author?.fullName || 'Auteur inconnu';

  return (
    <div className="max-w-3xl mx-auto">
      <article className="bg-white rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{article.title}</h1>

        <div className="text-gray-600 mb-6">
          <span>{authorName}</span> •{' '}
          <span>{new Date(article.createdAt).toLocaleDateString('fr-FR')}</span>
        </div>

        <div className="prose max-w-none mb-6 text-gray-800 whitespace-pre-line">
          {article.content}
        </div>

        {article.isPublic ? (
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm">
            Public
          </span>
        ) : (
          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded text-sm">
            Privé
          </span>
        )}
      </article>

      {article.allowComments && (
        <section className="bg-white rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Commentaires</h2>

          <CommentForm onSubmit={handleAddComment} />

          <CommentList comments={comments} />
        </section>
      )}
    </div>
  );
}

export default ArticleDetailPage;
