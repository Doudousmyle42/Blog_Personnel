// Page profil : affiche les informations de l'utilisateur et permet de les modifier
import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import Button from '../components/Common/Button';
import Input from '../components/Common/Input';
import userService from '../services/userService';

function ProfilePage() {
  // On récupère l'utilisateur connecté depuis le contexte
  const { user } = useAuth();

  // Préremplissage du formulaire avec les données actuelles de l'utilisateur
  // Le backend utilise fullName (pas nom/prenom séparés)
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    username: user?.username || '',
  });

  const [isEditing, setIsEditing] = useState(false); // Bascule entre vue et édition
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(''); // Message de succès après sauvegarde

  // Met à jour un champ du formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Sauvegarde du profil : appelle l'API de mise à jour
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      await userService.updateProfile(formData);
      setSuccess('Profil mis à jour avec succès'); // Feedback positif
      setIsEditing(false); // Retour en mode lecture
    } catch (err) {
      setError(err.message || 'Erreur lors de la mise à jour');
    } finally {
      setIsLoading(false);
    }
  };

  // Première lettre du nom pour l'avatar
  const avatarLetter = (user?.fullName || user?.username || '?').charAt(0).toUpperCase();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Mon profil</h1>

      <div className="bg-white rounded-lg p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-2xl font-bold">
            {avatarLetter}
          </div>
          <div>
            <p className="text-xl font-semibold">{user?.fullName || user?.username}</p>
            <p className="text-gray-500">@{user?.username}</p>
            {user?.email && <p className="text-gray-400 text-sm">{user.email}</p>}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nom complet"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <Input
              label="Nom d'utilisateur"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            <div className="flex gap-3">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Enregistrement...' : 'Enregistrer'}
              </Button>
              <Button type="button" variant="secondary" onClick={() => setIsEditing(false)}>
                Annuler
              </Button>
            </div>
          </form>
        ) : (
          <Button onClick={() => setIsEditing(true)}>
            Modifier le profil
          </Button>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
