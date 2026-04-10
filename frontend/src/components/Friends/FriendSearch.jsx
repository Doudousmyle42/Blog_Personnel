// Barre de recherche d'amis : déclenche la recherche sur Entrée, efface sur Échap
import { useState } from 'react';

function FriendSearch({ onSearch }) {
  // State local pour la valeur du champ de recherche
  const [searchTerm, setSearchTerm] = useState('');

  // Gestion des événements clavier
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch(searchTerm); // Lance la recherche API avec le terme saisi
    } else if (e.key === 'Escape') {
      setSearchTerm('');   // Vide le champ
      onSearch('');         // Réinitialise les résultats dans le parent
    }
  };

  // Met à jour le state à chaque frappe (input contrôlé)
  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="mb-6">
      {/* Input contrôlé : sa valeur est toujours synchronisée avec le state */}
      <input
        type="text"
        placeholder="Rechercher un ami par nom d'utilisateur..."
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <p className="text-sm text-gray-600 mt-2">
        Appuyez sur Entrée pour rechercher ou Échap pour effacer
      </p>
    </div>
  );
}

export default FriendSearch;
