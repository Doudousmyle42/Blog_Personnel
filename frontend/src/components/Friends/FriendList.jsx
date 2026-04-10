// Liste de tous les amis : affiche une FriendCard par ami
// Reçoit la liste et les fonctions d'action depuis FriendsPage
import FriendCard from './FriendCard';

function FriendList({ friends, onRemove, onBlock }) {
  // Rendu conditionnel : message vide si aucun ami
  if (!friends || friends.length === 0) {
    return <div className="text-gray-600 text-center py-8">Aucun ami pour le moment</div>;
  }

  return (
    // Grille responsive : 1 colonne sur mobile, 2 sur tablette, 3 sur desktop
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* map() : génère une carte pour chaque ami du tableau */}
      {friends.map(friend => (
        <FriendCard
          key={friend._id || friend.id}  // Clé unique obligatoire pour les listes React
          friend={friend}                // Objet User de l'ami
          onRemove={onRemove}
          onBlock={onBlock}
        />
      ))}
    </div>
  );
}

export default FriendList;
