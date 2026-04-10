// Contexte de thème : permet de basculer entre mode clair et mode sombre
import { createContext, useState, useEffect } from 'react';

// Création du contexte thème
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false); // false = mode clair par défaut

  // Au démarrage : on lit le thème sauvegardé dans le localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
    }
  }, []); // [] = une seule fois au montage

  // Bascule entre clair et sombre, et sauvegarde le choix dans le localStorage
  const toggleTheme = () => {
    setIsDark(!isDark);
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  };

  // Valeurs partagées avec tous les composants enfants
  const value = {
    isDark,      // true si mode sombre activé
    toggleTheme  // fonction pour changer le thème
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
