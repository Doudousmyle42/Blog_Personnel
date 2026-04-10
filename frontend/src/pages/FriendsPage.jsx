// Page de gestion des amis : recherche, ajout, retrait et blocage
import { useState, useEffect } from 'react';
import FriendList from '../components/Friends/FriendList';
import FriendSearch from '../components/Friends/FriendSearch';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import friendService from '../services/friendService';
import { useAuth } from '../context/useAuth';

function FriendsPage() {
  const { user: currentUser } = useAuth();
  const [friends, setFriends] = useState([]);          // Liste des autres utilisateurs acceptés
  const [searchResults, setSearchResults] = useState([]); // Résultats de la recherche
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Chargement de la liste d'amis au montage du composant
  useEffect(() => {
    const fetchFriends = async () => {
      try {
        setLoading(true);
        const data = await friendService.getFriends();
        // getFriends retourne des docs Friend { requester, recipient, status }
        // On extrait l'autre utilisateur (pas le current user)
        const otherUsers = data.map(friendDoc => {
          const isRequester = friendDoc.requester?._id === currentUser?.id ||
                              friendDoc.requester?._id === currentUser?._id;
          return isRequester ? friendDoc.recipient : friendDoc.requester;
        }).filter(Boolean);
        setFriends(otherUsers);
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement des amis');
      } finally {
        setLoading(false);
      }
    };

    fetchFriends();
  }, [currentUser]);

  // Recherche d'utilisateurs : appelée depuis FriendSearch quand l'utilisateur appuie Entrée
  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setSearchResults([]); // Réinitialise si la recherche est vide
      return;
    }

    try {
      const results = await friendService.searchUsers(searchTerm);
      setSearchResults(results);
    } catch (err) {
      console.error('Erreur de recherche', err);
    }
  };

  // Retire un ami : passe l'_id de l'autre utilisateur
  const handleRemove = async (userId) => {
    try {
      await friendService.removeFriend(userId);
      setFriends(prev => prev.filter(f => f._id !== userId && f.id !== userId));
    } catch (err) {
      setError(err.message || 'Erreur lors du retrait');
    }
  };

  // Bloque un utilisateur : il disparaît de la liste d'amis
  const handleBlock = async (userId) => {
    try {
      await friendService.blockUser(userId);
      setFriends(prev => prev.filter(f => f._id !== userId && f.id !== userId));
    } catch (err) {
      setError(err.message || 'Erreur lors du blocage');
    }
  };

  // Ajoute un ami depuis les résultats de recherche
  const handleAddFriend = async (userId) => {
    try {
      await friendService.addFriend(userId);
      setSearchResults(prev => prev.filter(u => u._id !== userId && u.id !== userId));
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'ajout');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Mes amis</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Rechercher des amis</h2>
        <FriendSearch onSearch={handleSearch} />

        {searchResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {searchResults.map(user => (
              <div key={user._id || user.id} className="bg-white border rounded-lg p-4 flex justify-between items-center">
                <span>@{user.username}</span>
                <button
                  onClick={() => handleAddFriend(user._id || user.id)}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  Ajouter
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <h2 className="text-xl font-semibold mb-4">Liste d'amis</h2>
      <FriendList friends={friends} onRemove={handleRemove} onBlock={handleBlock} />
    </div>
  );
}

export default FriendsPage;
