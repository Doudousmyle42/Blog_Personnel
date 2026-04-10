// Point d'entrée de l'application React
// C'est le premier fichier exécuté au démarrage
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'

// On sélectionne la div#root dans index.html et on y monte l'application
// React.StrictMode active des avertissements supplémentaires en développement
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
