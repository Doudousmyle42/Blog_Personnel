// Affiche un commentaire individuel avec l'auteur, la date et le contenu
function CommentCard({ comment }) {
  // Formate la date en format français (ex: 08/04/2026)
  const formatDate = (date) => new Date(date).toLocaleDateString('fr-FR');

  // author est un objet populé { _id, username, fullName, ... }
  const authorName = comment.author?.username || comment.author?.fullName || 'Anonyme';

  return (
    <div className="border-b py-4">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-800">@{authorName}</span>
        <span className="text-sm text-gray-500">{formatDate(comment.createdAt)}</span>
      </div>
      <p className="text-gray-700">{comment.text}</p>
    </div>
  );
}

export default CommentCard;
