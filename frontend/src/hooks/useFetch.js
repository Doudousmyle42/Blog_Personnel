// Hook personnalisé pour les appels API avec fetch natif
// Gère automatiquement les états loading, data et error pour n'importe quelle URL
import { useState, useEffect } from 'react';

export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);       // Données reçues du serveur
  const [loading, setLoading] = useState(true); // true pendant le chargement
  const [error, setError] = useState(null);     // Message d'erreur si problème

  // useEffect déclenche l'appel API chaque fois que l'URL change
  useEffect(() => {
    if (!url) return; // Si pas d'URL, on ne fait rien

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url, {
          headers: {
            // Ajout automatique du token JWT pour sécuriser la requête
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json',
            ...options.headers // On fusionne les headers supplémentaires si fournis
          },
          ...options // On fusionne les autres options (method, body...)
        });

        // Si le serveur renvoie une erreur HTTP (404, 500...), on lève une exception
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const result = await response.json(); // Conversion de la réponse en objet JS
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // Toujours arrêter le loading à la fin
      }
    };

    fetchData();
  }, [url]); // Se relance si l'URL change

  // Retourne les 3 états : le composant choisit ce qu'il veut afficher
  return { data, loading, error };
}

export default useFetch;
