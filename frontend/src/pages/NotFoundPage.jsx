// Page 404 : affichée quand l'URL ne correspond à aucune route définie dans App.jsx
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Page non trouvée</h2>
      <p className="text-gray-500 mb-6">La page que vous recherchez n'existe pas.</p>
      {/* Link redirige vers l'accueil sans recharger la page */}
      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default NotFoundPage;
