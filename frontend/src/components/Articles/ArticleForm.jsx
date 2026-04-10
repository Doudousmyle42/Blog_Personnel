// Formulaire de création ET de modification d'article (un seul composant pour les deux cas)
// Si la prop 'article' est fournie → mode modification, sinon → mode création
import { useState } from 'react';
import Button from '../Common/Button.jsx';
import Input from '../Common/Input.jsx';
import articleService from '../../services/articleService';

function ArticleForm({ article, onSuccess, onCancel }) {
  // Initialisation des champs : si un article existant est passé, on prérempli ses valeurs
  // Utilise les noms de champs du backend (English) : title, content, isPublic, allowComments
  const [formData, setFormData] = useState({
    title: article?.title || '',
    content: article?.content || '',
    isPublic: article?.isPublic ?? true,
    allowComments: article?.allowComments ?? true,
  });

  const [errors, setErrors] = useState({});     // Erreurs de validation
  const [isLoading, setIsLoading] = useState(false); // État du bouton pendant l'envoi

  // Mise à jour du state à chaque modification d'un champ
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // On efface l'erreur du champ dès que l'utilisateur le modifie
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validation locale avant d'envoyer les données au serveur
  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Le titre est requis';
    else if (formData.title.trim().length < 5) newErrors.title = 'Le titre doit contenir au moins 5 caractères';
    if (!formData.content.trim()) newErrors.content = 'Le contenu est requis';
    else if (formData.content.trim().length < 10) newErrors.content = 'Le contenu doit contenir au moins 10 caractères';
    setErrors(newErrors);
    // Retourne true si aucune erreur (l'objet est vide)
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return; // On arrête si la validation échoue

    setIsLoading(true);
    try {
      // Si article._id existe → modification (PUT), sinon → création (POST)
      if (article?._id) {
        await articleService.updateArticle(article._id, formData);
      } else {
        await articleService.createArticle(formData);
      }
      // Appelle la fonction parent pour signaler le succès (ex: fermer le formulaire)
      if (onSuccess) onSuccess();
    } catch (err) {
      setErrors({ submit: err.message || 'Une erreur est survenue' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 mb-6 space-y-4">
      <h2 className="text-xl font-bold">
        {article ? 'Modifier l\'article' : 'Nouvel article'}
      </h2>

      <Input
        label="Titre"
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
        required
      />

      <div className="flex flex-col">
        <label className="font-medium text-gray-700 mb-2">
          Contenu <span className="text-red-600">*</span>
        </label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows={6}
          className={`px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.content ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
        {errors.content && <span className="text-red-600 text-sm mt-1">{errors.content}</span>}
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="isPublic"
            checked={formData.isPublic}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <span>Article public</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="allowComments"
            checked={formData.allowComments}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <span>Accepter les commentaires</span>
        </label>
      </div>

      {errors.submit && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {errors.submit}
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Annuler
          </Button>
        )}
      </div>
    </form>
  );
}

export default ArticleForm;
