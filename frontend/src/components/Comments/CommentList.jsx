// Liste de commentaires : affiche un CommentCard par commentaire
import CommentCard from './CommentCard.jsx';

function CommentList({ comments }) {
  // Rendu conditionnel : message si la liste est vide ou inexistante
  if (!comments || comments.length === 0) {
    return <p className="text-gray-500 text-center py-4">Aucun commentaire pour le moment.</p>;
  }

  return (
    <div className="space-y-2">
      {/* map() : génère un CommentCard pour chaque commentaire */}
      {comments.map(comment => (
        // key obligatoire pour identifier chaque élément dans une liste React
        <CommentCard key={comment.id} comment={comment} />
      ))}
    </div>
  );
}

export default CommentList;
