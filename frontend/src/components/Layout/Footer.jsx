// Pied de page affiché en bas de toutes les pages protégées
function Footer() {
  return (
    <footer className="bg-white border-t mt-auto py-6">
      <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
        {/* new Date().getFullYear() affiche automatiquement l'année courante */}
        <p>&copy; {new Date().getFullYear()} Blog Personnel. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;
