// Composant de mise en page : structure commune à toutes les pages protégées
// Header en haut, contenu au milieu, Footer en bas
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Outlet est remplacé par la page active selon la route (ex: DashboardPage, FriendsPage...) */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
