// Formulaire de connexion avec validation des champs avant envoi
import { useState } from 'react';
import Button from '../Common/Button.jsx';
import Input from '../Common/Input.jsx';

// onSubmit est une fonction passée depuis le composant parent (LoginPage)
function LoginForm({ onSubmit }) {
  // State qui stocke les valeurs des champs du formulaire
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const [errors, setErrors] = useState({});     // Erreurs par champ
  const [isLoading, setIsLoading] = useState(false); // Désactive le bouton pendant l'envoi

  // Mise à jour d'un champ : [name] = clé dynamique basée sur le name de l'input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState, // Garde les autres champs intacts
      [name]: value
    }));

    // Efface l'erreur du champ dès que l'utilisateur recommence à taper
    if (errors[name]) {
      setErrors(prevState => ({
        ...prevState,
        [name]: ''
      }));
    }
  };

  // Validation avant soumission : vérifie que les champs sont corrects
  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Le nom d'utilisateur est requis";
    }

    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    setErrors(newErrors);
    // Object.keys().length === 0 → pas d'erreurs → formulaire valide
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();       // Empêche le rechargement de la page
    if (!validateForm()) return; // Stop si la validation échoue

    setIsLoading(true);
    try {
      await onSubmit(formData); // Délègue la connexion au composant parent
    } catch (error) {
      setErrors({ submit: error.message }); // Affiche l'erreur du serveur
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        {/* Composant Input réutilisable : gère label + champ + message d'erreur */}
        <Input
          label="Nom d'utilisateur"
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
        />
      </div>

      <div>
        <Input
          label="Mot de passe"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
      </div>

      {/* Erreur globale (ex: identifiants incorrects) affichée sous les champs */}
      {errors.submit && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {errors.submit}
        </div>
      )}

      <Button type="submit" disabled={isLoading} variant="primary">
        {isLoading ? 'Connexion...' : 'Se connecter'}
      </Button>
    </form>
  );
}

export default LoginForm;
