// Affichage complet d'un article avec ses commentaires
// Reçoit l'article et les commentaires via props depuis ArticleDetailPage
import CommentList from '../Comments/CommentList.jsx';
import CommentForm from '../Comments/CommentForm.jsx';

function ArticleDetail({ article, comments, onAddComment }) {
  // author est un objet populé { _id, username, fullName, ... }
  const authorName = article.author?.username || article.author?.fullName || 'Auteur inconnu';

  return (
    <div className="max-w-3xl mx-auto">
      <article className="bg-white rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{article.title}</h1>

        {/* Auteur et date de publication */}
        <div className="text-gray-600 mb-6">
          <span>{authorName}</span> •{' '}
          <span>{new Date(article.createdAt).toLocaleDateString('fr-FR')}</span>
        </div>

        {/* Contenu principal de l'article */}
        <div className="prose max-w-none mb-6 text-gray-800 whitespace-pre-line">
          {article.content}
        </div>

        {/* Badge public/privé avec couleur conditionnelle */}
        <span className={`px-3 py-1 rounded text-sm ${
          article.isPublic
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {article.isPublic ? 'Public' : 'Privé'}
        </span>
      </article>

      {/* Section commentaires affichée seulement si l'article les accepte */}
      {article.allowComments && (
        <section className="bg-white rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Commentaires</h2>
          {/* onAddComment est une fonction passée depuis le parent pour ajouter un commentaire */}
          <CommentForm onSubmit={onAddComment} />
          <CommentList comments={comments} />
        </section>
      )}
    </div>
  );
}

export default ArticleDetail;
