// Composant d'indicateur de chargement : affiché pendant les appels API
// Remplace le contenu d'une page pendant que les données se chargent
function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-10">
      {/* Cercle animé en CSS Tailwind : tourne grâce à animate-spin */}
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent"></div>
    </div>
  );
}

export default LoadingSpinner;
