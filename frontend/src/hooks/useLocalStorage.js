// Hook personnalisé : synchronise un state React avec le localStorage
// Utilisation identique à useState mais les données survivent au rechargement de page
import { useState } from 'react';

function useLocalStorage(key, initialValue) {
  // Initialisation paresseuse (lazy) : la fonction est exécutée une seule fois
  // Elle lit la valeur existante dans le localStorage, sinon utilise initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      // JSON.parse pour reconvertir le texte du localStorage en objet JavaScript
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue; // En cas d'erreur, on utilise la valeur par défaut
    }
  });

  // setValue met à jour le state ET le localStorage en même temps
  const setValue = (value) => {
    try {
      setStoredValue(value);
      // JSON.stringify pour convertir l'objet en texte (le localStorage ne stocke que du texte)
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(err);
    }
  };

  // Retourne un tableau comme useState : [valeur, fonction de mise à jour]
  return [storedValue, setValue];
}

export default useLocalStorage;
