import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();

  const links = [
    { to: '/', label: 'Tableau de bord' },
    { to: '/friends', label: 'Amis' },
    { to: '/profile', label: 'Profil' },
  ];

  return (
    <aside className="w-64 bg-white shadow-sm min-h-screen p-4">
      <nav className="space-y-2">
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`block px-4 py-2 rounded-lg transition-colors ${
              location.pathname === link.to
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
