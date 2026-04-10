// Composant champ de formulaire réutilisable
// Gère le label, l'input et l'affichage des erreurs en un seul composant
function Input({
  label,        // Texte affiché au-dessus du champ
  name,         // Identifiant du champ (utilisé aussi pour htmlFor/id)
  type = "text", // Type HTML : text, password, email...
  value,        // Valeur contrôlée par le state du composant parent
  onChange,     // Fonction appelée à chaque frappe clavier
  onFocus,      // Fonction appelée quand l'input prend le focus
  onBlur,       // Fonction appelée quand l'input perd le focus
  error,        // Message d'erreur à afficher sous le champ (vide = pas d'erreur)
  required = false, // Indique si le champ est obligatoire (affiche un * rouge)
  placeholder   // Texte grisé affiché quand le champ est vide
}) {
  return (
    <div className="flex flex-col">
      {/* On n'affiche le label que s'il est fourni (rendu conditionnel avec &&) */}
      {label && (
        // htmlFor lie le label à l'input via l'attribut id — clic sur label = focus input
        <label htmlFor={name} className="font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        // Si erreur : bordure rouge, sinon bordure grise standard
        className={`
          px-3 py-2 border rounded-lg focus:outline-none focus:ring-2
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
        `}
        required={required}
      />

      {/* Message d'erreur affiché uniquement si 'error' contient du texte */}
      {error && <span className="text-red-600 text-sm mt-1">{error}</span>}
    </div>
  );
}

export default Input;
