// Barre de navigation en haut de toutes les pages protégées
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

function Header() {
  // useNavigate permet de changer de page de façon programmatique (dans le code)
  const navigate = useNavigate();
  // On récupère l'utilisateur connecté, la fonction logout et le statut de connexion
  const { user, logout, isAuthenticated } = useAuth();

  // Déconnexion : vide les tokens et redirige vers la page de connexion
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo / lien vers l'accueil */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Blog Personnel
        </Link>

        {/* Le menu n'est affiché que si l'utilisateur est connecté (rendu conditionnel) */}
        {isAuthenticated && (
          <div className="flex gap-6 items-center">
            <Link to="/" className="hover:text-blue-600">Tableau de bord</Link>
            <Link to="/friends" className="hover:text-blue-600">Amis</Link>
            <Link to="/profile" className="hover:text-blue-600">Profil</Link>
            {/* Affiche le nom complet ou le username si fullName absent */}
            <span className="text-gray-600">{user?.fullName || user?.username}</span>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Déconnexion
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
