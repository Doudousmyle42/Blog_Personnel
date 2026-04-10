// Hook personnalisé pour la gestion des formulaires
// Évite de réécrire la même logique (handleChange, handleSubmit, erreurs) dans chaque formulaire
import { useState } from 'react';

export function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues); // Valeurs actuelles des champs
  const [errors, setErrors] = useState({});            // Erreurs de validation par champ
  const [isSubmitting, setIsSubmitting] = useState(false); // true pendant l'envoi

  // Mise à jour d'un champ quand l'utilisateur tape
  // [name] = syntaxe ES6 pour utiliser la valeur de 'name' comme clé d'objet
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev, // On garde les autres champs intacts
      [name]: type === 'checkbox' ? checked : value // checkbox utilise 'checked', les autres 'value'
    }));

    // On efface l'erreur du champ dès que l'utilisateur recommence à taper
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Soumission du formulaire : appelle la fonction onSubmit passée en paramètre
  const handleSubmit = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page (comportement HTML par défaut)
    setIsSubmitting(true);

    try {
      await onSubmit(values); // Exécute la logique métier (ex: appel API)
    } catch (err) {
      setErrors({ submit: err.message }); // Affiche l'erreur serveur sous le formulaire
    } finally {
      setIsSubmitting(false); // Toujours réactiver le bouton à la fin
    }
  };

  // Remet le formulaire à son état initial (après soumission réussie par exemple)
  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  // On retourne tout ce dont un composant formulaire a besoin
  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    reset,
    setValues,
    setErrors
  };
}

export default useForm;
