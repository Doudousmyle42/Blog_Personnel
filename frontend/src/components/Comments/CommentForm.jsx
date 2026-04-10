// Formulaire pour écrire et envoyer un commentaire sur un article
import { useState } from 'react';
import Button from '../Common/Button.jsx';

function CommentForm({ onSubmit }) {
  const [text, setText] = useState('');           // Texte du commentaire en cours de rédaction
  const [isLoading, setIsLoading] = useState(false); // true pendant l'envoi
  const [error, setError] = useState('');            // Message d'erreur éventuel

  const handleSubmit = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Validation : on vérifie que le commentaire n'est pas vide
    if (!text.trim()) {
      setError('Le commentaire ne peut pas être vide');
      return; // On arrête la soumission
    }

    setIsLoading(true);
    setError('');
    try {
      // Le backend attend { text } comme champ de commentaire
      await onSubmit({ text: text.trim() });
      setText(''); // Vide le champ après succès
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'envoi');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      {/* Textarea contrôlé : valeur liée au state 'text' */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Écrire un commentaire..."
        rows={3}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
      />
      {/* Affichage de l'erreur uniquement si elle existe */}
      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Envoi...' : 'Commenter'}
      </Button>
    </form>
  );
}

export default CommentForm;
