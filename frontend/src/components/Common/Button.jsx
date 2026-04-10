// Composant bouton réutilisable avec 3 variantes visuelles
// Centralise le style des boutons pour tout le projet
function Button({ children, onClick, variant = "primary", disabled = false, type = "button" }) {
  // Classes CSS communes à tous les boutons
  const baseClasses = "px-4 py-2 rounded font-medium transition-colors";

  // Chaque variante a ses propres couleurs
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",   // Bouton bleu (action principale)
    secondary: "bg-gray-300 text-gray-900 hover:bg-gray-400", // Bouton gris (annuler)
    danger: "bg-red-600 text-white hover:bg-red-700"        // Bouton rouge (supprimer)
  };

  // Quand le bouton est désactivé, on le rend semi-transparent et non cliquable
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      type={type}
      // On assemble toutes les classes CSS avec les template literals
      className={`${baseClasses} ${variantClasses[variant]} ${disabledClasses}`}
      onClick={onClick}
      disabled={disabled}
    >
      {/* children = le texte ou contenu mis entre les balises <Button>...</Button> */}
      {children}
    </button>
  );
}

export default Button;
