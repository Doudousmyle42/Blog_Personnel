// Carte d'aperçu d'un article : affichée dans la liste du tableau de bord
// Reçoit toutes ses données via les props (passées depuis ArticleList ou DashboardPage)
import { Link } from 'react-router-dom';

function ArticleCard({ _id, title, content, author, createdAt, isPublic, onEdit, onDelete }) {
  // Utilise _id (toujours présent) ou id (virtual Mongoose)
  const articleId = _id;

  // Formate la date en français (ex: 08/04/2026)
  const formatDate = (date) => new Date(date).toLocaleDateString('fr-FR');

  // Extrait les 150 premiers caractères du contenu pour l'aperçu
  const excerpt = content ? content.slice(0, 150) + (content.length > 150 ? '...' : '') : '';

  // author est un objet populé { _id, username, fullName, ... } ou null
  const authorName = author?.username || author?.fullName || 'Auteur inconnu';

  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow bg-white">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold">{title}</h3>
        {/* Badge vert si public, gris si privé — couleur choisie avec ternaire */}
        <span className={`text-xs px-2 py-1 rounded ${isPublic ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {isPublic ? 'Public' : 'Privé'}
        </span>
      </div>

      {/* Extrait du contenu */}
      <p className="text-gray-600 mb-3">{excerpt}</p>

      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{authorName} • {formatDate(createdAt)}</span>
      </div>

      <div className="flex gap-2 mt-4">
        {/* Link navigue vers la page détail de l'article */}
        <Link to={`/articles/${articleId}`} className="text-blue-600 hover:text-blue-800 text-sm">
          Lire
        </Link>
        {/* onEdit et onDelete ne s'affichent que si les fonctions sont fournies par le parent */}
        {onEdit && (
          <button onClick={() => onEdit(articleId)} className="text-blue-600 hover:text-blue-800 text-sm">
            Modifier
          </button>
        )}
        {onDelete && (
          <button onClick={() => onDelete(articleId)} className="text-red-600 hover:text-red-800 text-sm">
            Supprimer
          </button>
        )}
      </div>
    </div>
  );
}

export default ArticleCard;
