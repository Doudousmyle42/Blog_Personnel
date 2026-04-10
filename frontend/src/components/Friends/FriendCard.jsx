// Carte d'un ami : affiche ses informations et les actions possibles
// 'friend' est ici un objet User (l'autre utilisateur dans la relation)
function FriendCard({ friend, onRemove, onBlock }) {
  const userId = friend._id || friend.id;
  // Première lettre pour l'avatar
  const avatarLetter = (friend.fullName || friend.username || '?').charAt(0).toUpperCase();

  return (
    <div className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        {/* Avatar généré à partir de la première lettre du nom */}
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
          {avatarLetter}
        </div>
        <div>
          <p className="font-semibold">{friend.fullName}</p>
          <p className="text-sm text-gray-500">@{friend.username}</p>
        </div>
      </div>

      <div className="flex gap-2">
        {/* Les boutons ne s'affichent que si les fonctions correspondantes sont passées en props */}
        {onRemove && (
          <button
            onClick={() => onRemove(userId)}
            className="text-sm text-red-600 hover:text-red-800"
          >
            Retirer
          </button>
        )}
        {onBlock && (
          <button
            onClick={() => onBlock(userId)}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            Bloquer
          </button>
        )}
      </div>
    </div>
  );
}

export default FriendCard;
