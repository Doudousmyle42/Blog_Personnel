# Cours Complet React.js du développement au déploiement

## Programme du cours

0. [Prérequis JavaScript](#0-prérequis-javascript)
1. [Introduction à React](#1-introduction-à-react)
2. [Installation et Configuration avec Vite](#2-installation-et-configuration-avec-vite)
3. [JSX - JavaScript XML](#3-jsx---javascript-xml)
4. [Les Composants](#4-les-composants)
5. [Les Props](#5-les-props)
6. [Le State (État)](#6-le-state-état)
7. [Les Hooks React](#7-les-hooks-react)
8. [Gestion des Événements](#8-gestion-des-événements)
9. [Les Formulaires](#9-les-formulaires)
10. [Cycle de Vie des Composants](#10-cycle-de-vie-des-composants)
11. [Récupération de Données (Data Fetching)](#11-récupération-de-données-data-fetching)
12. [Listes et Clés](#12-listes-et-clés)
13. [Rendu Conditionnel](#13-rendu-conditionnel)
14. [React Router](#14-react-router)
15. [Context API](#15-context-api)
16. [Gestion d'État avec Zustand](#16-gestion-détat-avec-zustand)
17. [Optimisation des Performances](#17-optimisation-des-performances)
18. [Bonnes Pratiques](#18-bonnes-pratiques)
19. [Composants Serveurs React (RSC)](#19-composants-serveurs-react-rsc)
20. [Guide de Déploiement](#20-guide-de-déploiement)

---

## 0. Prérequis JavaScript

Avant de plonger dans React, il est essentiel de maîtriser certains concepts JavaScript modernes. Cette section couvre les fonctionnalités ES6+ indispensables pour React.

### 0.1. Variables et Portée

#### let, const et var

```javascript
// var - Portée de fonction, peut être redéclarée
var nom = 'Awa';
var nom = 'Fatimata'; // OK

// let - Portée de bloc, peut être réassignée
let age = 25;
age = 26; // OK
// let age = 27; // Erreur !

// const - Portée de bloc, ne peut pas être réassignée
const ville = 'Dakar';
// ville = 'Thiès'; // Erreur !

// Mais les objets et tableaux peuvent être modifiés
const utilisateur = { nom: 'Issa' };
utilisateur.nom = 'Moussa'; // OK
utilisateur.age = 30; // OK
```

#### Portée de bloc

```javascript
function exemplePortee() {
  if (true) {
    var a = 1; // Portée de fonction
    let b = 2; // Portée de bloc
    const c = 3; // Portée de bloc
  }
  
  console.log(a); // 1 - accessible
  // console.log(b); // Erreur !
  // console.log(c); // Erreur !
}
```

### 0.2. Fonctions Fléchées (Arrow Functions)

```javascript
// Fonction traditionnelle
function saluer(nom) {
  return `Bonjour ${nom}`;
}

// Fonction fléchée
const saluer = (nom) => {
  return `Bonjour ${nom}`;
};

// Fonction fléchée courte
const saluer = nom => `Bonjour ${nom}`;

// Plusieurs paramètres
const additionner = (a, b) => a + b;

// Sans paramètres
const direBonjour = () => 'Bonjour !';

// Retour d'objet (attention aux parenthèses)
const creerUtilisateur = (nom, age) => ({
  nom: nom,
  age: age
});
```

#### Différences importantes avec les fonctions traditionnelles

```javascript
// 'this' dans les fonctions traditionnelles
const objet1 = {
  nom: 'Awa',
  saluer: function() {
    console.log(`Bonjour, je suis ${this.nom}`);
  }
};

// 'this' dans les fonctions fléchées (hérite du contexte parent)
const objet2 = {
  nom: 'Fatimata',
  saluer: () => {
    console.log(`Bonjour, je suis ${this.nom}`); // undefined !
  }
};
```

### 0.3. Destructuration

#### Destructuration d'objets

```javascript
const utilisateur = {
  nom: 'Issa',
  age: 28,
  ville: 'Dakar',
  profession: 'Développeur'
};

// Destructuration basique
const { nom, age } = utilisateur;
console.log(nom); // 'Issa'
console.log(age); // 28

// Renommage
const { nom: nomUtilisateur, age: ageUtilisateur } = utilisateur;

// Valeurs par défaut
const { nom, pays = 'Sénégal' } = utilisateur;

// Destructuration imbriquée
const utilisateurComplet = {
  nom: 'Aminata',
  adresse: {
    ville: 'Thiès',
    quartier: 'Médina'
  }
};

const { adresse: { ville, quartier } } = utilisateurComplet;
```

#### Destructuration de tableaux

```javascript
const fruits = ['mangue', 'banane', 'orange', 'papaye'];

// Destructuration basique
const [premier, deuxieme] = fruits;
console.log(premier); // 'mangue'
console.log(deuxieme); // 'banane'

// Ignorer des éléments
const [premier, , troisieme] = fruits;

// Rest operator
const [premier, ...autres] = fruits;
console.log(autres); // ['banane', 'orange', 'papaye']

// Échange de variables
let a = 1, b = 2;
[a, b] = [b, a]; // a = 2, b = 1
```

### 0.4. Template Literals

```javascript
const nom = 'Moussa';
const age = 32;

// Concaténation traditionnelle
const message1 = 'Bonjour, je suis ' + nom + ' et j\'ai ' + age + ' ans.';

// Template literals
const message2 = `Bonjour, je suis ${nom} et j'ai ${age} ans.`;

// Multilignes
const messageMultiligne = `
  Bonjour ${nom},
  
  Nous espérons que vous allez bien.
  Vous avez ${age} ans.
  
  Cordialement,
  L'équipe
`;

// Expressions dans les template literals
const prix = 1500;
const message3 = `Le prix avec TVA est de ${prix * 1.18} FCFA`;
```

### 0.5. Opérateurs de Propagation (Spread) et Rest

#### Spread Operator (...)

```javascript
// Avec les tableaux
const fruits1 = ['mangue', 'banane'];
const fruits2 = ['orange', 'papaye'];
const tousFruits = [...fruits1, ...fruits2];
// ['mangue', 'banane', 'orange', 'papaye']

// Copie de tableau
const copie = [...fruits1];

// Avec les objets
const utilisateur = { nom: 'Awa', age: 25 };
const utilisateurComplet = {
  ...utilisateur,
  ville: 'Dakar',
  profession: 'Designer'
};

// Passer des arguments à une fonction
const nombres = [1, 2, 3, 4, 5];
const max = Math.max(...nombres);
```

#### Rest Operator (Utiliser pour faire une copie)

```javascript
// Dans les paramètres de fonction
function somme(...nombres) {
  return nombres.reduce((total, num) => total + num, 0);
}

somme(1, 2, 3, 4); // 10

// Avec la destructuration
const [premier, ...autres] = [1, 2, 3, 4, 5];
const { nom, ...autresProps } = { nom: 'Issa', age: 30, ville: 'Dakar' };
```

### 0.6. Méthodes de Tableaux Essentielles

#### map() - Transformation

```javascript
const nombres = [1, 2, 3, 4, 5];
const doubles = nombres.map(num => num * 2);
// [2, 4, 6, 8, 10]

const utilisateurs = [
  { nom: 'Awa', age: 25 },
  { nom: 'Issa', age: 30 },
  { nom: 'Fatimata', age: 28 }
];

const noms = utilisateurs.map(user => user.nom);
// ['Awa', 'Issa', 'Fatimata']
```

#### filter() - Filtrage

```javascript
const nombres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pairs = nombres.filter(num => num % 2 === 0);
// [2, 4, 6, 8, 10]

const utilisateursAdultes = utilisateurs.filter(user => user.age >= 18);
```

#### find() - Recherche

```javascript
const utilisateur = utilisateurs.find(user => user.nom === 'Issa');
// { nom: 'Issa', age: 30 }

const utilisateurIntrouvable = utilisateurs.find(user => user.nom === 'Inconnu');
// undefined
```

#### reduce() - Réduction

```javascript
const nombres = [1, 2, 3, 4, 5];
const somme = nombres.reduce((total, num) => total + num, 0);
// 15

const ageTotal = utilisateurs.reduce((total, user) => total + user.age, 0);

// Grouper par propriété
const groupeParAge = utilisateurs.reduce((acc, user) => {
  const age = user.age;
  if (!acc[age]) {
    acc[age] = [];
  }
  acc[age].push(user);
  return acc;
}, {});
```

#### forEach() - Itération

```javascript
const fruits = ['mangue', 'banane', 'orange'];

fruits.forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});
```

### 0.7. Programmation Asynchrone

#### Promises

```javascript
// Création d'une Promise
const promesse = new Promise((resolve, reject) => {
  const succes = true;
  
  setTimeout(() => {
    if (succes) {
      resolve('Opération réussie !');
    } else {
      reject('Erreur dans l\'opération');
    }
  }, 1000);
});

// Utilisation avec .then() et .catch()
promesse
  .then(resultat => console.log(resultat))
  .catch(erreur => console.error(erreur));
```

#### Async/Await

```javascript
// Fonction asynchrone
async function obtenirDonnees() {
  try {
    const response = await fetch('https://api.example.com/users');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur:', error);
    throw error;
  }
}

// Utilisation
async function main() {
  try {
    const donnees = await obtenirDonnees();
    console.log(donnees);
  } catch (error) {
    console.log('Erreur dans main:', error);
  }
}
```

#### Fetch API

```javascript
// GET request
async function obtenirUtilisateurs() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const utilisateurs = await response.json();
  return utilisateurs;
}

// POST request
async function creerUtilisateur(utilisateur) {
  const response = await fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(utilisateur)
  });
  
  const nouvelUtilisateur = await response.json();
  return nouvelUtilisateur;
}
```

### 0.8. Modules ES6

#### Export

```javascript
// math.js - Export nommé
export const PI = 3.14159;
export function additionner(a, b) {
  return a + b;
}

export const multiplier = (a, b) => a * b;

// Export par défaut
export default function soustraire(a, b) {
  return a - b;
}

// Ou export tout à la fin
const diviser = (a, b) => a / b;
export { diviser };
```

#### Import

```javascript
// Import par défaut
import soustraire from './math.js';

// Import nommé
import { PI, additionner, multiplier } from './math.js';

// Import avec renommage
import { additionner as add } from './math.js';

// Import tout
import * as Math from './math.js';

// Import mixte
import soustraire, { PI, additionner } from './math.js';
```

### 0.9. Classes ES6

```javascript
class Utilisateur {
  constructor(nom, age) {
    this.nom = nom;
    this.age = age;
  }
  
  // Méthode
  saluer() {
    return `Bonjour, je suis ${this.nom}`;
  }
  
  // Getter
  get info() {
    return `${this.nom} (${this.age} ans)`;
  }
  
  // Setter
  set nouveauNom(nom) {
    this.nom = nom;
  }
  
  // Méthode statique
  static creerAdulte(nom) {
    return new Utilisateur(nom, 18);
  }
}

// Héritage
class Developpeur extends Utilisateur {
  constructor(nom, age, langage) {
    super(nom, age);
    this.langage = langage;
  }
  
  coder() {
    return `${this.nom} code en ${this.langage}`;
  }
}

// Utilisation
const awa = new Utilisateur('Awa', 25);
const issa = new Developpeur('Issa', 30, 'JavaScript');
```


### 0.11. Exercices Pratiques

#### Exercice 1: Manipulation de données

```javascript
const etudiants = [
  { nom: 'Awa', notes: [15, 18, 16], age: 20 },
  { nom: 'Issa', notes: [12, 14, 13], age: 22 },
  { nom: 'Fatimata', notes: [17, 19, 18], age: 21 },
  { nom: 'Moussa', notes: [10, 12, 11], age: 23 }
];

// 1. Calculer la moyenne de chaque étudiant
const etudiantsAvecMoyenne = etudiants.map(etudiant => ({
  ...etudiant,
  moyenne: etudiant.notes.reduce((sum, note) => sum + note, 0) / etudiant.notes.length
}));

// 2. Filtrer les étudiants avec une moyenne >= 15
const etudiantsReussis = etudiantsAvecMoyenne.filter(etudiant => etudiant.moyenne >= 15);

// 3. Trouver l'étudiant le plus jeune
const plusJeune = etudiants.reduce((min, etudiant) => 
  etudiant.age < min.age ? etudiant : min
);
```

#### Exercice 2: API et Async/Await

```javascript
// Simuler un appel API
async function obtenirUtilisateur(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!response.ok) {
    throw new Error('Utilisateur non trouvé');
  }
  return response.json();
}

// Obtenir plusieurs utilisateurs
async function obtenirPlusieursUtilisateurs(ids) {
  try {
    const promesses = ids.map(id => obtenirUtilisateur(id));
    const utilisateurs = await Promise.all(promesses);
    return utilisateurs;
  } catch (error) {
    console.error('Erreur lors de la récupération:', error);
    return [];
  }
}

// Utilisation
obtenirPlusieursUtilisateurs([1, 2, 3])
  .then(utilisateurs => console.log(utilisateurs));
```

Ces concepts JavaScript sont essentiels pour comprendre et maîtriser React. Assurez-vous de bien les comprendre avant de passer aux sections React suivantes.

---

## 1. Introduction à React

React est une bibliothèque JavaScript développée par Facebook pour créer des interfaces utilisateur interactives. Elle utilise une approche basée sur les composants et un DOM virtuel pour optimiser les performances.

### Pourquoi React ?

- **Composants réutilisables** : Code modulaire et maintenable
- **DOM virtuel** : Performances optimisées
- **Écosystème riche** : Nombreuses bibliothèques et outils
- **Communauté active** : Support et ressources abondantes

### Concepts clés

- **Composants** : Blocs de construction de l'interface
- **Props** : Données passées aux composants
- **State** : État interne des composants
- **JSX** : Syntaxe pour décrire l'interface

---

## 2. Installation et Configuration avec Vite

### Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn

### Création d'un nouveau projet avec Vite

```bash
# Avec Vite (recommandé)
npm create vite@latest mon-app-react -- --template react
cd mon-app-react
npm install
npm run dev
```

### Pourquoi Vite ?

- **Démarrage ultra-rapide** : Serveur de développement instantané
- **Hot Module Replacement (HMR)** : Mise à jour en temps réel
- **Build optimisé** : Utilise Rollup pour la production
- **Configuration minimale** : Prêt à l'emploi
### Structure du projet Vite

```
mon-app-react/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### Configuration Vite (vite.config.js)

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
```

### Fichier principal (main.jsx)

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Point d'entrée de l'application React
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### Fichier App de base (App.jsx)

```jsx
import './App.css'

// Composant principal de l'application (nous verrons les composants en détail dans la section suivante)
function App() {
  return (
    <div className="App">
      <h1>Mon App React avec Vite</h1>
      <p>Bienvenue dans votre première application React !</p>
    </div>
  )
}

export default App
```

### Commandes de développement

```bash
# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build de production
npm run preview
```

---

## 3. JSX - JavaScript XML

JSX est une extension de syntaxe JavaScript qui permet d'écrire du HTML dans du JavaScript. C'est ce que vous avez vu dans le fichier App.jsx de la section précédente.

### Syntaxe de base

```jsx
const element = <h1>Bonjour, monde !</h1>;
```

### Expressions JavaScript dans JSX

```jsx
const nom = 'Awa';
const element = <h1>Bonjour, {nom} !</h1>;

const utilisateur = {
  prenom: 'Issa',
  nom: 'Diop'
};

const element2 = (
  <h1>
    Bonjour, {utilisateur.prenom} {utilisateur.nom} !
  </h1>
);
```

### Attributs JSX

```jsx
// Attributs avec des chaînes
const element = <div className="container">Contenu</div>;

// Attributs avec des expressions
const imageUrl = 'https://example.com/image.jpg';
const element2 = <img src={imageUrl} alt="Description" />;
```

### Règles importantes

- Un seul élément parent (ou Fragment)
- `className` au lieu de `class`
- `htmlFor` au lieu de `for`
- Fermeture obligatoire des balises auto-fermantes

```jsx
// Correct
const element = (
  <div>
    <h1>Titre</h1>
    <p>Paragraphe</p>
    <img src="image.jpg" alt="Image" />
  </div>
);

// Avec Fragment
const element2 = (
  <>
    <h1>Titre</h1>
    <p>Paragraphe</p>
  </>
);
```

---

## 4. Les Composants

Les composants sont les blocs de construction de React. Dans la section précédente, vous avez déjà vu un composant : la fonction `App` dans le fichier App.jsx. Maintenant, approfondissons ce concept.

Un composant React est simplement une fonction JavaScript qui retourne du JSX. Avec Vite, nous utilisons principalement des fichiers .jsx pour nos composants.

### Composants fonctionnels (.jsx)

```jsx
// components/Bienvenue.jsx
function Bienvenue() {
  return <h1>Bienvenue sur notre site !</h1>;
}

export default Bienvenue;
```

```jsx
// components/Salutation.jsx
function Salutation(props) {
  return <h1>Bonjour, {props.nom} !</h1>;
}

export default Salutation;
```

```jsx
// components/Bouton.jsx
const Bouton = () => {
  return <button>Cliquez-moi</button>;
};

export default Bouton;
```

### Utilisation des composants

```jsx
// App.jsx
import Bienvenue from './components/Bienvenue.jsx'
import Salutation from './components/Salutation.jsx'
import Bouton from './components/Bouton.jsx'

function App() {
  return (
    <div>
      <Bienvenue />
      <Salutation nom="Awa" />
      <Salutation nom="Moussa" />
      <Bouton />
    </div>
  );
}

export default App;
```

### Structure recommandée pour les composants

```
src/
├── components/
│   ├── Bienvenue/
│   │   ├── Bienvenue.jsx
│   │   ├── Bienvenue.css
│   │   └── index.js
│   └── Salutation/
│       ├── Salutation.jsx
│       └── Salutation.css
└── App.jsx
```

---

## 5. Les Props

Les props (propriétés) permettent de passer des données d'un composant parent vers un composant enfant.

### Passage de props

```jsx
// components/ProfilUtilisateur.jsx
function ProfilUtilisateur(props) {
  return (
    <div className="profil">
      <img src={props.avatar} alt="Avatar" />
      <h2>{props.nom}</h2>
      <p>{props.email}</p>
      <p>Âge: {props.age} ans</p>
    </div>
  );
}

export default ProfilUtilisateur;
```

```jsx
// App.jsx
import ProfilUtilisateur from './components/ProfilUtilisateur.jsx'

function App() {
  return (
    <ProfilUtilisateur 
      nom="Fatou Sarr"
      email="fatimata@example.com"
      age={28}
      avatar="https://example.com/avatar.jpg"
    />
  );
}

export default App;
```
### Destructuration des props

```jsx
// components/ProfilUtilisateur.jsx
// Destructuration dans les paramètres
function ProfilUtilisateur({ nom, email, age, avatar }) {
  return (
    <div className="profil">
      <img src={avatar} alt="Avatar" />
      <h2>{nom}</h2>
      <p>{email}</p>
      <p>Âge: {age} ans</p>
    </div>
  );
}

export default ProfilUtilisateur;
```

### Props par défaut

```jsx
// components/Bouton.jsx
function Bouton({ texte = "Cliquer", couleur = "blue" }) {
  return (
    <button style={{ backgroundColor: couleur }}>
      {texte}
    </button>
  );
}

export default Bouton;

// Utilisation
// <Bouton /> // Affiche "Cliquer" en bleu
// <Bouton texte="Valider" couleur="green" />
```

### Validation des props avec PropTypes

```jsx
// components/ProfilUtilisateur.jsx
import PropTypes from 'prop-types';

function ProfilUtilisateur({ nom, email, age, avatar }) {
  return (
    <div className="profil">
      <img src={avatar} alt="Avatar" />
      <h2>{nom}</h2>
      <p>{email}</p>
      <p>Âge: {age} ans</p>
    </div>
  );
}

ProfilUtilisateur.propTypes = {
  nom: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  age: PropTypes.number,
  avatar: PropTypes.string
};

ProfilUtilisateur.defaultProps = {
  age: 0,
  avatar: '/default-avatar.png'
};

export default ProfilUtilisateur;
```

---

## 6. Le State (État)

Le state représente l'état interne d'un composant qui peut changer au fil du temps.

### useState Hook

```jsx
// components/Compteur.jsx
import { useState } from 'react';

function Compteur() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Vous avez cliqué {count} fois</p>
      <button onClick={() => setCount(count + 1)}>
        Cliquer
      </button>
    </div>
  );
}

export default Compteur;
```

### State avec objets

```jsx
// components/FormulaireUtilisateur.jsx
import { useState } from 'react';

function FormulaireUtilisateur() {
  const [utilisateur, setUtilisateur] = useState({
    nom: '',
    email: '',
    age: 0
  });

  const mettreAJourNom = (nouveauNom) => {
    setUtilisateur({
      ...utilisateur,
      nom: nouveauNom
    });
  };

  return (
    <div>
      <input 
        value={utilisateur.nom}
        onChange={(e) => mettreAJourNom(e.target.value)}
        placeholder="Nom"
      />
      <p>Nom: {utilisateur.nom}</p>
    </div>
  );
}

export default FormulaireUtilisateur;
```

### State avec tableaux

```jsx
// components/ListeTaches.jsx
import { useState } from 'react';

function ListeTaches() {
  const [taches, setTaches] = useState([]);
  const [nouvelleTache, setNouvelleTache] = useState('');

  const ajouterTache = () => {
    if (nouvelleTache.trim()) {
      setTaches([...taches, {
        id: Date.now(),
        texte: nouvelleTache,
        terminee: false
      }]);
      setNouvelleTache('');
    }
  };

  const supprimerTache = (id) => {
    setTaches(taches.filter(tache => tache.id !== id));
  };

  return (
    <div>
      <input 
        value={nouvelleTache}
        onChange={(e) => setNouvelleTache(e.target.value)}
        placeholder="Nouvelle tâche"
      />
      <button onClick={ajouterTache}>Ajouter</button>
      
      <ul>
        {taches.map(tache => (
          <li key={tache.id}>
            {tache.texte}
            <button onClick={() => supprimerTache(tache.id)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListeTaches;
```

---

## 7. Les Hooks React

Les Hooks permettent d'utiliser le state et d'autres fonctionnalités React dans les composants fonctionnels.

### useState

```jsx
// components/ExempleUseState.jsx
import { useState } from 'react';

function ExempleUseState() {
  const [nom, setNom] = useState('');
  const [age, setAge] = useState(0);

  return (
    <div>
      <input 
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Votre nom"
      />
      <input 
        type="number"
        value={age}
        onChange={(e) => setAge(parseInt(e.target.value))}
        placeholder="Votre âge"
      />
      <p>Bonjour {nom}, vous avez {age} ans</p>
    </div>
  );
}

export default ExempleUseState;
```

### useEffect

```jsx
// components/ExempleUseEffect.jsx
import { useState, useEffect } from 'react';

function ExempleUseEffect() {
  const [count, setCount] = useState(0);
  const [utilisateur, setUtilisateur] = useState(null);

  // Effect qui s'exécute après chaque rendu
  useEffect(() => {
    document.title = `Compteur: ${count}`;
  });

  // Effect qui s'exécute seulement au montage
  useEffect(() => {
    console.log('Composant monté');
    
    // Cleanup function
    return () => {
      console.log('Composant démonté');
    };
  }, []); // Tableau de dépendances vide

  // Effect avec dépendances
  useEffect(() => {
    if (count > 0) {
      console.log(`Le compteur a changé: ${count}`);
    }
  }, [count]); // S'exécute quand count change

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
    </div>
  );
}

export default ExempleUseEffect;
```

### useContext

```jsx
// context/ThemeContext.jsx
import { createContext, useContext, useState } from 'react';

// Création du contexte
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('clair');

  const toggleTheme = () => {
    setTheme(theme === 'clair' ? 'sombre' : 'clair');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
```

```jsx
// components/BoutonTheme.jsx
import { useTheme } from '../context/ThemeContext.jsx';

function BoutonTheme() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === 'clair' ? '#fff' : '#333',
        color: theme === 'clair' ? '#333' : '#fff'
      }}
    >
      Thème: {theme}
    </button>
  );
}

export default BoutonTheme;
```
### useReducer

```jsx
// components/CompteurAvecReducer.jsx
import { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error();
  }
}

function CompteurAvecReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      Count: {state.count}
      <button onClick={() => dispatch({ type: 'increment' })}>
        +
      </button>
      <button onClick={() => dispatch({ type: 'decrement' })}>
        -
      </button>
      <button onClick={() => dispatch({ type: 'reset' })}>
        Reset
      </button>
    </div>
  );
}

export default CompteurAvecReducer;
```

### Hooks personnalisés

```jsx
// hooks/useLocalStorage.js
import { useState, useEffect } from 'react';

// Hook personnalisé pour gérer le localStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
```

```jsx
// App.jsx - Utilisation du hook personnalisé
import useLocalStorage from './hooks/useLocalStorage.js';

function App() {
  const [nom, setNom] = useLocalStorage('nom', '');

  return (
    <div>
      <input 
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Votre nom"
      />
      <p>Bonjour {nom}</p>
    </div>
  );
}

export default App;
```

---

## 8. Gestion des Événements

React utilise un système d'événements synthétiques qui normalise les événements entre les différents navigateurs.

### Événements de base

```jsx
// components/GestionEvenements.jsx
function GestionEvenements() {
  const handleClick = (e) => {
    e.preventDefault();
    console.log('Bouton cliqué!');
  };

  const handleChange = (e) => {
    console.log('Valeur:', e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire soumis');
  };

  return (
    <div>
      <button onClick={handleClick}>
        Cliquer
      </button>
      
      <input 
        type="text"
        onChange={handleChange}
        placeholder="Tapez quelque chose"
      />
      
      <form onSubmit={handleSubmit}>
        <input type="text" />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

export default GestionEvenements;
```

### Passage de paramètres aux gestionnaires d'événements

```jsx
// components/ListeElements.jsx
function ListeElements() {
  const elements = ['Pomme', 'Banane', 'Orange'];

  const handleClick = (element, index) => {
    console.log(`Cliqué sur ${element} à l'index ${index}`);
  };

  return (
    <ul>
      {elements.map((element, index) => (
        <li key={index}>
          {element}
          <button onClick={() => handleClick(element, index)}>
            Sélectionner
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ListeElements;
```

### Événements de clavier

```jsx
// components/GestionClavier.jsx
import { useState } from 'react';

function GestionClavier() {
  const [texte, setTexte] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      console.log('Entrée pressée');
    } else if (e.key === 'Escape') {
      setTexte('');
    }
  };

  return (
    <input 
      type="text"
      value={texte}
      onChange={(e) => setTexte(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="Tapez et pressez Entrée ou Échap"
    />
  );
}

export default GestionClavier;
```

---

## 10. Les Formulaires

React propose deux approches pour gérer les formulaires : les composants contrôlés et non contrôlés.

### Composants contrôlés

```jsx
// components/FormulaireControle.jsx
import { useState } from 'react';

function FormulaireControle() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    age: '',
    genre: '',
    accepteConditions: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Données du formulaire:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Nom:
          <input 
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Email:
          <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Âge:
          <input 
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
        </label>
      </div>

      <div>
        <label>
          Genre:
          <select name="genre" value={formData.genre} onChange={handleChange}>
            <option value="">Sélectionner</option>
            <option value="homme">Homme</option>
            <option value="femme">Femme</option>
            <option value="autre">Autre</option>
          </select>
        </label>
      </div>

      <div>
        <label>
          <input 
            type="checkbox"
            name="accepteConditions"
            checked={formData.accepteConditions}
            onChange={handleChange}
          />
          J'accepte les conditions
        </label>
      </div>

      <button type="submit" disabled={!formData.accepteConditions}>
        Envoyer
      </button>
    </form>
  );
}

export default FormulaireControle;
```
### Validation de formulaire

```jsx
// components/FormulaireAvecValidation.jsx
import { useState } from 'react';

function FormulaireAvecValidation() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    motDePasse: ''
  });

  const [erreurs, setErreurs] = useState({});

  const validerFormulaire = () => {
    const nouvellesErreurs = {};

    if (!formData.nom.trim()) {
      nouvellesErreurs.nom = 'Le nom est requis';
    }

    if (!formData.email.trim()) {
      nouvellesErreurs.email = 'L\'email est requis';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nouvellesErreurs.email = 'L\'email n\'est pas valide';
    }

    if (!formData.motDePasse) {
      nouvellesErreurs.motDePasse = 'Le mot de passe est requis';
    } else if (formData.motDePasse.length < 6) {
      nouvellesErreurs.motDePasse = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Effacer l'erreur quand l'utilisateur commence à taper
    if (erreurs[name]) {
      setErreurs(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validerFormulaire()) {
      console.log('Formulaire valide:', formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Nom:
          <input 
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
          />
          {erreurs.nom && <span style={{color: 'red'}}>{erreurs.nom}</span>}
        </label>
      </div>

      <div>
        <label>
          Email:
          <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {erreurs.email && <span style={{color: 'red'}}>{erreurs.email}</span>}
        </label>
      </div>

      <div>
        <label>
          Mot de passe:
          <input 
            type="password"
            name="motDePasse"
            value={formData.motDePasse}
            onChange={handleChange}
          />
          {erreurs.motDePasse && <span style={{color: 'red'}}>{erreurs.motDePasse}</span>}
        </label>
      </div>

      <button type="submit">S'inscrire</button>
    </form>
  );
}

export default FormulaireAvecValidation;
```

### Composants non contrôlés avec useRef

```jsx
// components/FormulaireNonControle.jsx
import { useRef } from 'react';

function FormulaireNonControle() {
  const nomRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Nom:', nomRef.current.value);
    console.log('Email:', emailRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Nom:
          <input type="text" ref={nomRef} />
        </label>
      </div>

      <div>
        <label>
          Email:
          <input type="email" ref={emailRef} />
        </label>
      </div>

      <button type="submit">Envoyer</button>
    </form>
  );
}

export default FormulaireNonControle;
```

---

## 11. Récupération de Données (Data Fetching)

La récupération de données depuis des APIs est une partie essentielle des applications React modernes. Maintenant que vous maîtrisez les formulaires, voyons comment récupérer et afficher des données depuis des serveurs.

### 11.1. Avec useEffect et fetch (Approche native)

```jsx
// components/ListeUtilisateursBasique.jsx
import { useState, useEffect } from 'react';

function ListeUtilisateursBasique() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const fetchUtilisateurs = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        setUtilisateurs(data);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUtilisateurs();
  }, []); // Tableau vide = exécution une seule fois

  if (loading) return <div>Chargement...</div>;
  if (erreur) return <div>Erreur: {erreur}</div>;

  return (
    <div>
      <h2>Liste des utilisateurs</h2>
      <ul>
        {utilisateurs.map(utilisateur => (
          <li key={utilisateur.id}>
            <strong>{utilisateur.name}</strong> - {utilisateur.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListeUtilisateursBasique;
```

### 11.2. Avec useEffect et Axios

Axios offre une API plus riche et une meilleure gestion des erreurs que fetch.

Installation :

```bash
npm install axios
```

```jsx
// components/ListeUtilisateursAxios.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

function ListeUtilisateursAxios() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const fetchUtilisateurs = async () => {
      try {
        setLoading(true);
        setErreur(null);
        
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUtilisateurs(response.data);
      } catch (error) {
        setErreur(error.response?.data?.message || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUtilisateurs();
  }, []);

  const supprimerUtilisateur = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
      setUtilisateurs(utilisateurs.filter(user => user.id !== id));
    } catch (error) {
      setErreur('Erreur lors de la suppression');
    }
  };

  if (loading) return <div className="loading">Chargement...</div>;
  if (erreur) return <div className="error">Erreur: {erreur}</div>;

  return (
    <div>
      <h2>Liste des utilisateurs (Axios)</h2>
      <div className="users-grid">
        {utilisateurs.map(utilisateur => (
          <div key={utilisateur.id} className="user-card">
            <h3>{utilisateur.name}</h3>
            <p>Email: {utilisateur.email}</p>
            <p>Téléphone: {utilisateur.phone}</p>
            <p>Site web: {utilisateur.website}</p>
            <button 
              onClick={() => supprimerUtilisateur(utilisateur.id)}
              className="delete-btn"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListeUtilisateursAxios;
```

### 11.3. Configuration Axios globale

Pour les projets plus importants, il est recommandé de configurer Axios globalement :

```jsx
// services/api.js
import axios from 'axios';

// Configuration de base d'Axios
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Intercepteur pour les requêtes
api.interceptors.request.use(
  (config) => {
    // Ajouter un token d'authentification si disponible
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Rediriger vers la page de connexion
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Services API organisés
export const utilisateursAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`)
};

export const postsAPI = {
  getAll: () => api.get('/posts'),
  getByUserId: (userId) => api.get(`/posts?userId=${userId}`),
  create: (data) => api.post('/posts', data),
  update: (id, data) => api.put(`/posts/${id}`, data),
  delete: (id) => api.delete(`/posts/${id}`)
};

export default api;
```

### 11.4. Avec React Query (TanStack Query)

React Query révolutionne la gestion des données asynchrones avec son système de cache intelligent.

Installation :

```bash
npm install @tanstack/react-query
```

Configuration du QueryClient :

```jsx
// App.jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ListeUtilisateursQuery from './components/ListeUtilisateursQuery.jsx';

// Création du client Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <h1>Mon App avec React Query</h1>
        <ListeUtilisateursQuery />
      </div>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
```

Utilisation de React Query :

```jsx
// components/ListeUtilisateursQuery.jsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { utilisateursAPI } from '../services/api.js';

function ListeUtilisateursQuery() {
  const queryClient = useQueryClient();

  // Query pour récupérer les utilisateurs
  const {
    data: utilisateurs = [],
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['utilisateurs'],
    queryFn: async () => {
      const response = await utilisateursAPI.getAll();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // Les données restent fraîches pendant 5 minutes
  });

  // Mutation pour supprimer un utilisateur
  const suppressionMutation = useMutation({
    mutationFn: (id) => utilisateursAPI.delete(id),
    onSuccess: () => {
      // Invalider et refetch la liste des utilisateurs
      queryClient.invalidateQueries({ queryKey: ['utilisateurs'] });
    },
    onError: (error) => {
      console.error('Erreur lors de la suppression:', error);
    }
  });

  // Mutation pour ajouter un utilisateur
  const ajoutMutation = useMutation({
    mutationFn: (nouvelUtilisateur) => utilisateursAPI.create(nouvelUtilisateur),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['utilisateurs'] });
    }
  });

  const handleSuppression = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      suppressionMutation.mutate(id);
    }
  };

  const handleAjout = () => {
    const nouvelUtilisateur = {
      name: 'Awa Diop',
      email: 'awa.diop@example.com',
      phone: '77 123 45 67',
      website: 'awa-diop.com'
    };
    ajoutMutation.mutate(nouvelUtilisateur);
  };

  if (isLoading) return <div className="loading">Chargement...</div>;
  if (isError) return <div className="error">Erreur: {error.message}</div>;

  return (
    <div>
      <div className="header">
        <h2>Liste des utilisateurs (React Query)</h2>
        <div className="actions">
          <button onClick={refetch} disabled={isLoading}>
            Actualiser
          </button>
          <button 
            onClick={handleAjout} 
            disabled={ajoutMutation.isPending}
          >
            {ajoutMutation.isPending ? 'Ajout...' : 'Ajouter utilisateur'}
          </button>
        </div>
      </div>

      <div className="users-grid">
        {utilisateurs.map(utilisateur => (
          <div key={utilisateur.id} className="user-card">
            <h3>{utilisateur.name}</h3>
            <p>Email: {utilisateur.email}</p>
            <p>Téléphone: {utilisateur.phone}</p>
            <p>Site web: {utilisateur.website}</p>
            <button 
              onClick={() => handleSuppression(utilisateur.id)}
              disabled={suppressionMutation.isPending}
              className="delete-btn"
            >
              {suppressionMutation.isPending ? 'Suppression...' : 'Supprimer'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListeUtilisateursQuery;
```

### 11.5. Hooks personnalisés pour les données

```jsx
// hooks/useUtilisateurs.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { utilisateursAPI } from '../services/api.js';

export function useUtilisateurs() {
  return useQuery({
    queryKey: ['utilisateurs'],
    queryFn: async () => {
      const response = await utilisateursAPI.getAll();
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useUtilisateur(id) {
  return useQuery({
    queryKey: ['utilisateur', id],
    queryFn: async () => {
      const response = await utilisateursAPI.getById(id);
      return response.data;
    },
    enabled: !!id, // Ne lance la query que si id existe
  });
}

export function useCreerUtilisateur() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (nouvelUtilisateur) => utilisateursAPI.create(nouvelUtilisateur),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['utilisateurs'] });
    }
  });
}

export function useSupprimerUtilisateur() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => utilisateursAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['utilisateurs'] });
    }
  });
}
```

### 11.6. Comparaison des approches

| Approche | Avantages | Inconvénients | Cas d'usage |
|----------|-----------|---------------|-------------|
| **fetch + useEffect** | - Natif, pas de dépendance<br>- Simple pour des cas basiques | - Beaucoup de code boilerplate<br>- Pas de cache<br>- Gestion manuelle des états | Projets simples, prototypes |
| **Axios + useEffect** | - Meilleure API que fetch<br>- Intercepteurs<br>- Gestion d'erreurs améliorée | - Dépendance externe<br>- Toujours du boilerplate<br>- Pas de cache automatique | Projets moyens avec APIs REST |
| **React Query + Axios** | - Cache automatique<br>- Synchronisation<br>- États optimistes<br>- DevTools | - Courbe d'apprentissage<br>- Dépendance supplémentaire | Applications complexes avec beaucoup de données |

---

## 12. Cycle de Vie des Composants

Le cycle de vie des composants décrit les différentes phases par lesquelles passe un composant.

### Avec les Hooks (Approche moderne)

```jsx
// components/ComposantAvecCycleDeVie.jsx
import { useState, useEffect } from 'react';

function ComposantAvecCycleDeVie() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);

  // Équivalent à componentDidMount
  useEffect(() => {
    console.log('Composant monté');
    
    // Simulation d'un appel API
    fetch('/api/data')
      .then(response => response.json())
      .then(data => setData(data))
      .catch(error => console.error('Erreur:', error));

    // Équivalent à componentWillUnmount
    return () => {
      console.log('Composant va être démonté');
    };
  }, []); // Tableau vide = exécution une seule fois

  // Équivalent à componentDidUpdate
  useEffect(() => {
    console.log('Count a été mis à jour:', count);
    document.title = `Count: ${count}`;
  }, [count]); // S'exécute quand count change

  // Effect de nettoyage
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Timer tick');
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
      {data && <p>Données: {JSON.stringify(data)}</p>}
    </div>
  );
}

export default ComposantAvecCycleDeVie;
```

---

## 12. Listes et Clés

React nécessite des clés uniques pour optimiser le rendu des listes.

### Rendu de listes simples

```jsx
// components/ListeSimple.jsx
function ListeSimple() {
  const fruits = ['Pomme', 'Banane', 'Orange', 'Fraise'];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

export default ListeSimple;
```

### Listes avec objets

```jsx
// components/ListeUtilisateurs.jsx
function ListeUtilisateurs() {
  const utilisateurs = [
    { id: 1, nom: 'Awa', email: 'awa@example.com' },
    { id: 2, nom: 'Moussa', email: 'moussa@example.com' },
    { id: 3, nom: 'Aminata', email: 'aminata@example.com' }
  ];

  return (
    <div>
      {utilisateurs.map(utilisateur => (
        <div key={utilisateur.id} className="carte-utilisateur">
          <h3>{utilisateur.nom}</h3>
          <p>{utilisateur.email}</p>
        </div>
      ))}
    </div>
  );
}

export default ListeUtilisateurs;
```

### Liste interactive avec suppression

```jsx
// components/ListeTaches.jsx
import { useState } from 'react';

function ListeTaches() {
  const [taches, setTaches] = useState([
    { id: 1, texte: 'Apprendre React', terminee: false },
    { id: 2, texte: 'Faire les courses', terminee: true },
    { id: 3, texte: 'Lire un livre', terminee: false }
  ]);

  const supprimerTache = (id) => {
    setTaches(taches.filter(tache => tache.id !== id));
  };

  const basculerTache = (id) => {
    setTaches(taches.map(tache => 
      tache.id === id 
        ? { ...tache, terminee: !tache.terminee }
        : tache
    ));
  };

  return (
    <div>
      <h2>Ma liste de tâches</h2>
      {taches.map(tache => (
        <div key={tache.id} className="tache">
          <input 
            type="checkbox"
            checked={tache.terminee}
            onChange={() => basculerTache(tache.id)}
          />
          <span 
            style={{ 
              textDecoration: tache.terminee ? 'line-through' : 'none' 
            }}
          >
            {tache.texte}
          </span>
          <button onClick={() => supprimerTache(tache.id)}>
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
}

export default ListeTaches;
```
### Importance des clés

```jsx
//    Mauvais - utilisation de l'index
function MauvaiseListe({ elements }) {
  return (
    <ul>
      {elements.map((element, index) => (
        <li key={index}>{element.nom}</li>
      ))}
    </ul>
  );
}

//   Bon - utilisation d'un ID unique
function BonneListe({ elements }) {
  return (
    <ul>
      {elements.map(element => (
        <li key={element.id}>{element.nom}</li>
      ))}
    </ul>
  );
}
```

---

## 13. Rendu Conditionnel

React permet d'afficher des éléments conditionnellement selon l'état de l'application.

### Opérateur ternaire

```jsx
// components/MessageConnexion.jsx
function MessageConnexion({ estConnecte, nomUtilisateur }) {
  return (
    <div>
      {estConnecte ? (
        <h1>Bienvenue, {nomUtilisateur}!</h1>
      ) : (
        <h1>Veuillez vous connecter</h1>
      )}
    </div>
  );
}

export default MessageConnexion;
```

### Opérateur logique &&

```jsx
// components/Notifications.jsx
function Notifications({ notifications }) {
  return (
    <div>
      <h1>Tableau de bord</h1>
      {notifications.length > 0 && (
        <div className="notifications">
          <h2>Notifications ({notifications.length})</h2>
          <ul>
            {notifications.map(notif => (
              <li key={notif.id}>{notif.message}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Notifications;
```

### Rendu conditionnel avec variables

```jsx
// components/ProfilUtilisateur.jsx
function ProfilUtilisateur({ utilisateur, estAdmin }) {
  let contenu;

  if (!utilisateur) {
    contenu = <p>Chargement...</p>;
  } else if (estAdmin) {
    contenu = (
      <div>
        <h1>Panneau d'administration</h1>
        <p>Bienvenue, {utilisateur.nom}</p>
        <button>Gérer les utilisateurs</button>
      </div>
    );
  } else {
    contenu = (
      <div>
        <h1>Profil utilisateur</h1>
        <p>Bienvenue, {utilisateur.nom}</p>
        <button>Modifier le profil</button>
      </div>
    );
  }

  return <div>{contenu}</div>;
}

export default ProfilUtilisateur;
```

### Rendu conditionnel avec switch

```jsx
// components/AffichageStatut.jsx
function AffichageStatut({ statut }) {
  const renderStatut = () => {
    switch (statut) {
      case 'chargement':
        return <div className="spinner">Chargement...</div>;
      case 'succes':
        return <div className="succes">Opération réussie!</div>;
      case 'erreur':
        return <div className="erreur">Une erreur s'est produite</div>;
      default:
        return <div>Statut inconnu</div>;
    }
  };

  return (
    <div>
      <h2>Statut de l'opération</h2>
      {renderStatut()}
    </div>
  );
}

export default AffichageStatut;
```

---

## 14. React Router

React Router permet de créer des applications à page unique (SPA) avec navigation.

### Installation

```bash
npm install react-router-dom
```

### Configuration de base

```jsx
// App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Accueil from './pages/Accueil.jsx';
import APropos from './pages/APropos.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/apropos">À propos</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/apropos" element={<APropos />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
```

### Composants de page

```jsx
// pages/Accueil.jsx
function Accueil() {
  return <h1>Page d'accueil</h1>;
}

export default Accueil;
```

```jsx
// pages/APropos.jsx
function APropos() {
  return <h1>À propos de nous</h1>;
}

export default APropos;
```

```jsx
// pages/Contact.jsx
function Contact() {
  return <h1>Contactez-nous</h1>;
}

export default Contact;
```

### Routes avec paramètres

```jsx
// pages/ProfilUtilisateur.jsx
import { useParams, useNavigate } from 'react-router-dom';

function ProfilUtilisateur() {
  const { id } = useParams();
  const navigate = useNavigate();

  const retourAccueil = () => {
    navigate('/');
  };

  return (
    <div>
      <h1>Profil de l'utilisateur {id}</h1>
      <button onClick={retourAccueil}>
        Retour à l'accueil
      </button>
    </div>
  );
}

export default ProfilUtilisateur;
```

```jsx
// App.jsx - Ajout de la route avec paramètre
<Routes>
  <Route path="/" element={<Accueil />} />
  <Route path="/utilisateur/:id" element={<ProfilUtilisateur />} />
</Routes>
```

---

## 15. Context API

Le Context API permet de partager des données entre composants sans passer par les props.

### Création d'un contexte

```jsx
// context/AuthContext.jsx
import { createContext, useContext, useReducer } from 'react';

// Création du contexte
const AuthContext = createContext();

// Reducer pour gérer l'état d'authentification
const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null
      };
    default:
      return state;
  }
};

// Provider du contexte
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    user: null
  });

  const login = (userData) => {
    dispatch({ type: 'LOGIN', payload: userData });
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const value = {
    ...state,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personnalisé pour utiliser le contexte
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}
```

### Utilisation du contexte

```jsx
// App.jsx
import { AuthProvider } from './context/AuthContext.jsx';
import Header from './components/Header.jsx';
import MainContent from './components/MainContent.jsx';

function App() {
  return (
    <AuthProvider>
      <div>
        <Header />
        <MainContent />
      </div>
    </AuthProvider>
  );
}

export default App;
```

```jsx
// components/Header.jsx
import { useAuth } from '../context/AuthContext.jsx';
import LoginForm from './LoginForm.jsx';

function Header() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header>
      {isAuthenticated ? (
        <div>
          <span>Bienvenue, {user.name}</span>
          <button onClick={logout}>Déconnexion</button>
        </div>
      ) : (
        <LoginForm />
      )}
    </header>
  );
}

export default Header;
```

```jsx
// components/LoginForm.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulation de connexion
    login({ name: 'Issa Diop', email });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input 
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
      />
      <button type="submit">Se connecter</button>
    </form>
  );
}

export default LoginForm;
```

### Contexte multiple

```jsx
function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
            </Routes>
          </Router>
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
```

---

## 16. Gestion d'État avec Zustand

Zustand est une bibliothèque de gestion d'état légère et moderne pour React. Elle offre une alternative simple au Context API et à Redux pour gérer l'état global de votre application.

### 16.1. Installation et concepts de base

```bash
npm install zustand
```

### 16.2. Création d'un store simple

```jsx
// stores/counterStore.js
import { create } from 'zustand';

const useCounterStore = create((set) => ({
  // État initial
  count: 0,
  
  // Actions
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setCount: (value) => set({ count: value }),
}));

export default useCounterStore;
```

### 16.3. Utilisation du store dans les composants

```jsx
// components/Compteur.jsx
import useCounterStore from '../stores/counterStore.js';

function Compteur() {
  // Sélection des données et actions nécessaires
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div>
      <h2>Compteur: {count}</h2>
      <div>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default Compteur;
```

### 16.4. Store pour l'authentification

```jsx
// stores/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // État
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      // Actions
      login: async (credentials) => {
        set({ loading: true, error: null });
        
        try {
          // Simulation d'un appel API
          const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
          });

          if (!response.ok) {
            throw new Error('Échec de la connexion');
          }

          const userData = await response.json();
          
          set({
            user: userData,
            isAuthenticated: true,
            loading: false,
            error: null,
          });

          // Stocker le token
          localStorage.setItem('token', userData.token);
        } catch (error) {
          set({
            error: error.message,
            loading: false,
            isAuthenticated: false,
            user: null,
          });
        }
      },

      logout: () => {
        localStorage.removeItem('token');
        set({
          user: null,
          isAuthenticated: false,
          error: null,
        });
      },

      clearError: () => set({ error: null }),

      // Vérifier l'authentification au démarrage
      checkAuth: () => {
        const token = localStorage.getItem('token');
        if (token) {
          // Vérifier la validité du token
          // Pour cet exemple, on suppose qu'il est valide
          set({
            isAuthenticated: true,
            user: { name: 'Issa Diallo', email: 'issa@example.com' },
          });
        }
      },
    }),
    {
      name: 'auth-storage', // Nom pour le localStorage
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }), // Ne persister que certaines parties du state
    }
  )
);

export default useAuthStore;
```

### 16.5. Composants d'authentification avec Zustand

```jsx
// components/LoginFormZustand.jsx
import { useState } from 'react';
import useAuthStore from '../stores/authStore.js';

function LoginFormZustand() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const { login, loading, error, clearError } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    await login({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Connexion avec Zustand</h2>
      
      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
      </div>

      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mot de passe"
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Connexion...' : 'Se connecter'}
      </button>
    </form>
  );
}

export default LoginFormZustand;
```

```jsx
// components/UserProfile.jsx
import useAuthStore from '../stores/authStore.js';

function UserProfile() {
  const { user, isAuthenticated, logout } = useAuthStore();

  if (!isAuthenticated) {
    return <div>Vous devez être connecté pour voir cette page.</div>;
  }

  return (
    <div className="user-profile">
      <h2>Profil utilisateur</h2>
      <p><strong>Nom:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <button onClick={logout}>Se déconnecter</button>
    </div>
  );
}

export default UserProfile;
```

### 16.6. Store pour un panier d'achat

```jsx
// stores/cartStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      // État
      items: [],
      total: 0,

      // Actions
      addItem: (product) => {
        const { items } = get();
        const existingItem = items.find(item => item.id === product.id);

        if (existingItem) {
          // Augmenter la quantité si le produit existe déjà
          set({
            items: items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          // Ajouter un nouveau produit
          set({
            items: [...items, { ...product, quantity: 1 }]
          });
        }

        // Recalculer le total
        get().calculateTotal();
      },

      removeItem: (productId) => {
        const { items } = get();
        set({
          items: items.filter(item => item.id !== productId)
        });
        get().calculateTotal();
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const { items } = get();
        set({
          items: items.map(item =>
            item.id === productId
              ? { ...item, quantity }
              : item
          )
        });
        get().calculateTotal();
      },

      clearCart: () => {
        set({ items: [], total: 0 });
      },

      calculateTotal: () => {
        const { items } = get();
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        set({ total });
      },

      // Getters
      getItemCount: () => {
        const { items } = get();
        return items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

export default useCartStore;
```

### 16.7. Composant panier d'achat

```jsx
// components/ShoppingCart.jsx
import useCartStore from '../stores/cartStore.js';

function ShoppingCart() {
  const { 
    items, 
    total, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getItemCount 
  } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="cart">
        <h2>Panier</h2>
        <p>Votre panier est vide</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Panier ({getItemCount()} articles)</h2>
      
      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <h4>{item.name}</h4>
            <p>Prix: {item.price} FCFA</p>
            
            <div className="quantity-controls">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span>Quantité: {item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            
            <p>Sous-total: {item.price * item.quantity} FCFA</p>
            
            <button 
              onClick={() => removeItem(item.id)}
              className="remove-btn"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: {total} FCFA</h3>
        <button onClick={clearCart} className="clear-btn">
          Vider le panier
        </button>
        <button className="checkout-btn">
          Passer commande
        </button>
      </div>
    </div>
  );
}

export default ShoppingCart;
```

### 16.8. Sélecteurs pour optimiser les performances

```jsx
// Sélection spécifique pour éviter les re-rendus inutiles
function CartBadge() {
  // Ne se re-rend que si le nombre d'articles change
  const itemCount = useCartStore((state) => 
    state.items.reduce((count, item) => count + item.quantity, 0)
  );

  return (
    <div className="cart-badge">
      🛒 {itemCount}
    </div>
  );
}

// Sélection multiple avec shallow comparison
import { shallow } from 'zustand/shallow';

function ProductActions({ product }) {
  const { addItem, items } = useCartStore(
    (state) => ({ 
      addItem: state.addItem, 
      items: state.items 
    }),
    shallow // Comparaison superficielle pour éviter les re-rendus
  );

  const isInCart = items.some(item => item.id === product.id);

  return (
    <button 
      onClick={() => addItem(product)}
      disabled={isInCart}
    >
      {isInCart ? 'Déjà dans le panier' : 'Ajouter au panier'}
    </button>
  );
}
```

### 16.9. Middleware et DevTools

```jsx
// stores/todosStore.js
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

const useTodosStore = create(
  devtools(
    persist(
      (set, get) => ({
        // État
        todos: [],
        filter: 'all', // 'all', 'active', 'completed'

        // Actions
        addTodo: (text) => {
          const newTodo = {
            id: Date.now(),
            text,
            completed: false,
            createdAt: new Date().toISOString(),
          };
          
          set(
            (state) => ({ todos: [...state.todos, newTodo] }),
            false, // Ne pas remplacer l'état, mais le merger
            'addTodo' // Nom de l'action pour les DevTools
          );
        },

        toggleTodo: (id) => set(
          (state) => ({
            todos: state.todos.map(todo =>
              todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
          }),
          false,
          'toggleTodo'
        ),

        deleteTodo: (id) => set(
          (state) => ({ todos: state.todos.filter(todo => todo.id !== id) }),
          false,
          'deleteTodo'
        ),

        setFilter: (filter) => set({ filter }, false, 'setFilter'),

        // Getters
        getFilteredTodos: () => {
          const { todos, filter } = get();
          switch (filter) {
            case 'active':
              return todos.filter(todo => !todo.completed);
            case 'completed':
              return todos.filter(todo => todo.completed);
            default:
              return todos;
          }
        },
      }),
      {
        name: 'todos-storage',
      }
    ),
    {
      name: 'todos-store', // Nom pour les DevTools
    }
  )
);

export default useTodosStore;
```

### 16.10. Comparaison Zustand vs Context API vs Redux

| Aspect | Zustand | Context API | Redux |
|--------|---------|-------------|-------|
| **Taille du bundle** | ~2.5kb | Natif React | ~10kb+ |
| **Boilerplate** | Minimal | Moyen | Beaucoup |
| **Courbe d'apprentissage** | Facile | Moyen | Difficile |
| **Performance** | Excellente | Bonne* | Excellente |
| **DevTools** | Oui | Non | Oui |
| **Middleware** | Oui | Non | Oui |
| **TypeScript** | Excellent | Bon | Excellent |
| **Cas d'usage** | Petits à moyens projets | État simple partagé | Applications complexes |

*Le Context API peut causer des re-rendus inutiles sans optimisation

### 16.11. Bonnes pratiques avec Zustand

```jsx
// 1. Séparer les stores par domaine
// stores/index.js
export { default as useAuthStore } from './authStore.js';
export { default as useCartStore } from './cartStore.js';
export { default as useUIStore } from './uiStore.js';

// 2. Utiliser des sélecteurs pour optimiser
const userName = useAuthStore((state) => state.user?.name);

// 3. Créer des hooks personnalisés
// hooks/useAuth.js
import useAuthStore from '../stores/authStore.js';

export function useAuth() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);

  return { isAuthenticated, user, login, logout };
}

// 4. Actions asynchrones avec gestion d'erreur
const fetchUserProfile = async (userId) => {
  set({ loading: true, error: null });
  
  try {
    const response = await api.get(`/users/${userId}`);
    set({ user: response.data, loading: false });
  } catch (error) {
    set({ 
      error: error.message, 
      loading: false,
      user: null 
    });
  }
};
```

---

## 17. Optimisation des Performances

React offre plusieurs techniques pour optimiser les performances de vos applications.

### React.memo

```jsx
// components/ComposantOptimise.jsx
import { memo } from 'react';

// Composant optimisé avec memo
const ComposantOptimise = memo(function ComposantOptimise({ nom, age }) {
  console.log('Rendu du composant optimisé');
  return (
    <div>
      <h3>{nom}</h3>
      <p>Âge: {age}</p>
    </div>
  );
});

export default ComposantOptimise;
```

```jsx
// components/ComposantAvecComparaison.jsx
import { memo } from 'react';

// Composant avec comparaison personnalisée
const ComposantAvecComparaison = memo(function ComposantAvecComparaison({ utilisateur }) {
  return (
    <div>
      <h3>{utilisateur.nom}</h3>
      <p>{utilisateur.email}</p>
    </div>
  );
}, (prevProps, nextProps) => {
  // Retourne true si les props sont égales (pas de re-rendu)
  return prevProps.utilisateur.id === nextProps.utilisateur.id;
});

export default ComposantAvecComparaison;
```

### useMemo

```jsx
// components/ComposantAvecCalculCouteux.jsx
import { useMemo, useState } from 'react';

function ComposantAvecCalculCouteux() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  // Calcul coûteux mémorisé
  const calculCouteux = useMemo(() => {
    console.log('Calcul coûteux exécuté');
    return items.reduce((sum, item) => sum + item.value, 0);
  }, [items]); // Recalculé seulement si items change

  // Filtrage mémorisé
  const itemsFiltres = useMemo(() => {
    return items.filter(item => item.value > 10);
  }, [items]);

  return (
    <div>
      <p>Count: {count}</p>
      <p>Somme: {calculCouteux}</p>
      <p>Items filtrés: {itemsFiltres.length}</p>
      
      <button onClick={() => setCount(count + 1)}>
        Incrémenter count
      </button>
      
      <button onClick={() => setItems([...items, { value: Math.random() * 20 }])}>
        Ajouter item
      </button>
    </div>
  );
}

export default ComposantAvecCalculCouteux;
```

### useCallback

```jsx
// components/AppOptimisee.jsx
import { useCallback, useState, memo } from 'react';

const BoutonOptimise = memo(function BoutonOptimise({ onClick, children }) {
  console.log('Rendu du bouton');
  return <button onClick={onClick}>{children}</button>;
});

function AppOptimisee() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Fonction mémorisée
  const handleIncrement = useCallback(() => {
    setCount(prevCount => prevCount + 1);
  }, []); // Pas de dépendances, la fonction ne change jamais

  // Fonction avec dépendances
  const handleReset = useCallback(() => {
    setCount(0);
    console.log(`Reset par ${name}`);
  }, [name]); // Recréée seulement si name change

  return (
    <div>
      <p>Count: {count}</p>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Votre nom"
      />
      
      <BoutonOptimise onClick={handleIncrement}>
        Incrémenter
      </BoutonOptimise>
      
      <BoutonOptimise onClick={handleReset}>
        Reset
      </BoutonOptimise>
    </div>
  );
}

export default AppOptimisee;
```

### Lazy Loading et Suspense

```jsx
// App.jsx
import { Suspense, lazy, useState } from 'react';

// Chargement paresseux des composants
const ComposantLourd = lazy(() => import('./components/ComposantLourd.jsx'));
const AutreComposant = lazy(() => import('./components/AutreComposant.jsx'));

function App() {
  const [showComponent, setShowComponent] = useState(false);

  return (
    <div>
      <h1>Mon App</h1>
      
      <button onClick={() => setShowComponent(!showComponent)}>
        {showComponent ? 'Masquer' : 'Afficher'} le composant
      </button>

      {showComponent && (
        <Suspense fallback={<div>Chargement...</div>}>
          <ComposantLourd />
        </Suspense>
      )}

      <Suspense fallback={<div>Chargement de l'autre composant...</div>}>
        <AutreComposant />
      </Suspense>
    </div>
  );
}

export default App;
```

---

## 18. Bonnes Pratiques

### Structure des fichiers avec Vite

```
src/
├── components/
│   ├── common/
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   ├── Button.module.css
│   │   │   └── index.js
│   │   └── Modal/
│   │       ├── Modal.jsx
│   │       └── Modal.module.css
│   └── pages/
│       ├── Home/
│       │   ├── Home.jsx
│       │   └── Home.css
│       └── Profile/
│           ├── Profile.jsx
│           └── Profile.css
├── hooks/
│   ├── useAuth.js
│   └── useLocalStorage.js
├── context/
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── services/
│   ├── api.js
│   └── auth.js
├── utils/
│   ├── helpers.js
│   └── constants.js
├── styles/
│   ├── globals.css
│   └── variables.css
├── App.jsx
└── main.jsx
```

### Conventions de nommage

```jsx
// Composants : PascalCase avec extension .jsx
// MonComposant.jsx

// Hooks personnalisés : camelCase avec préfixe "use"
function useMonHook() {}

// Variables et fonctions : camelCase
const maVariable = 'valeur';
const maFonction = () => {};

// Constantes : UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// Fichiers de composants : PascalCase.jsx
// Button.jsx, UserProfile.jsx
```

### Gestion des erreurs

```jsx
// components/ErrorBoundary.jsx
import { Component } from 'react';

// Error Boundary
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Erreur capturée:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Quelque chose s'est mal passé</h2>
          <p>{this.state.error?.message}</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

```jsx
// App.jsx - Utilisation
import ErrorBoundary from './components/ErrorBoundary.jsx';
import MonComposant from './components/MonComposant.jsx';

function App() {
  return (
    <ErrorBoundary>
      <MonComposant />
    </ErrorBoundary>
  );
}

export default App;
```

### Hooks personnalisés

```jsx
// hooks/useApi.js
import { useState, useEffect } from 'react';

// Hook pour les appels API
function useApi(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Erreur réseau');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

export default useApi;
```

### Configuration ESLint pour JSX

```json
// .eslintrc.json
{
  "extends": [
    "eslint:recommended",
    "@vitejs/eslint-config-react"
  ],
  "rules": {
    "react/jsx-uses-react": "off",
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "warn"
  },
  "settings": {
    "react": {
      "version": "detect"
    }
  }
}
```

### Tests avec React Testing Library

```jsx
// __tests__/Compteur.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Compteur from '../components/Compteur.jsx';

describe('Compteur', () => {
  test('affiche la valeur initiale', () => {
    render(<Compteur />);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  test('incrémente le compteur', () => {
    render(<Compteur />);
    const button = screen.getByText('Incrémenter');
    fireEvent.click(button);
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });
});
```

### Optimisation des performances

```jsx
//    Mauvais - fonctions inline dans le rendu
function App() {
  const [items, setItems] = useState([]);
  
  return (
    <div>
      {items.map(item => (
        <Item 
          key={item.id} 
          item={item}
          onClick={() => handleClick(item.id)} // Nouvelle fonction à chaque rendu
        />
      ))}
    </div>
  );
}

//   Bon - avec useCallback
function App() {
  const [items, setItems] = useState([]);
  
  const handleClick = useCallback((id) => {
    // Logique de clic
  }, []);
  
  return (
    <div>
      {items.map(item => (
        <Item 
          key={item.id} 
          item={item}
          onClick={handleClick}
        />
      ))}
    </div>
  );
}
```

---

## Conclusion

Ce cours couvre les aspects essentiels de React.js avec Vite et l'utilisation de fichiers .jsx. Pour approfondir vos connaissances :

1. **Pratiquez** en créant des projets avec Vite
2. **Explorez** l'écosystème React (Next.js, Remix, etc.)
3. **Lisez** la documentation officielle
4. **Participez** à la communauté React

### Ressources utiles

- [Documentation officielle React](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

### Commandes Vite utiles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview

# Linting
npm run lint
```

---

## 19. Composants Serveurs React (RSC)

Les React Server Components (RSC) sont une nouvelle fonctionnalité qui permet d'exécuter des composants côté serveur, offrant de meilleures performances et une expérience utilisateur améliorée.

### 19.1. Qu'est-ce que les composants serveurs ?

Les composants serveurs s'exécutent sur le serveur pendant le build ou à la demande, permettant :

- **Accès direct aux données** : Base de données, système de fichiers, APIs internes
- **Réduction du bundle JavaScript** : Le code serveur n'est pas envoyé au client
- **Rendu côté serveur** : HTML généré sur le serveur pour un chargement plus rapide
- **Sécurité renforcée** : Logique sensible reste sur le serveur

### 19.2. Différences entre composants serveurs et clients

```jsx
// Composant Serveur (par défaut dans Next.js 13+)
// S'exécute sur le serveur, peut accéder aux APIs internes
async function ListeUtilisateursServeur() {
  // Accès direct à la base de données (côté serveur uniquement)
  const utilisateurs = await db.utilisateurs.findMany();

  return (
    <div>
      <h2>Utilisateurs (Composant Serveur)</h2>
      {utilisateurs.map(utilisateur => (
        <div key={utilisateur.id}>
          <h3>{utilisateur.nom}</h3>
          <p>{utilisateur.email}</p>
        </div>
      ))}
    </div>
  );
}

// Composant Client (avec directive 'use client')
// S'exécute dans le navigateur, peut utiliser les hooks et événements
'use client';

import { useState } from 'react';

function CompteurClient() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Compteur (Composant Client)</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
    </div>
  );
}
```

### 19.3. Cas d'usage des composants serveurs

#### Récupération de données

```jsx
// components/ArticleDetail.jsx (Composant Serveur)
async function ArticleDetail({ id }) {
  // Appel API côté serveur - plus rapide et sécurisé
  const article = await fetch(`${process.env.API_URL}/articles/${id}`, {
    headers: {
      'Authorization': `Bearer ${process.env.API_SECRET}` // Token secret côté serveur
    }
  }).then(res => res.json());

  const commentaires = await fetch(`${process.env.API_URL}/articles/${id}/commentaires`)
    .then(res => res.json());

  return (
    <article>
      <h1>{article.titre}</h1>
      <p>Par {article.auteur} - {new Date(article.datePublication).toLocaleDateString()}</p>
      <div dangerouslySetInnerHTML={{ __html: article.contenu }} />
      
      <section>
        <h3>Commentaires ({commentaires.length})</h3>
        {commentaires.map(commentaire => (
          <div key={commentaire.id} className="commentaire">
            <strong>{commentaire.auteur}</strong>
            <p>{commentaire.texte}</p>
          </div>
        ))}
      </section>
    </article>
  );
}
```

#### Composition serveur + client

```jsx
// app/dashboard/page.jsx (Composant Serveur)
import { Suspense } from 'react';
import StatistiquesServeur from './StatistiquesServeur.jsx';
import GraphiqueInteractif from './GraphiqueInteractif.jsx'; // Composant client

async function Dashboard() {
  // Données récupérées côté serveur
  const statistiques = await getStatistiques();

  return (
    <div className="dashboard">
      <h1>Tableau de bord</h1>
      
      {/* Composant serveur pour les données statiques */}
      <Suspense fallback={<div>Chargement des statistiques...</div>}>
        <StatistiquesServeur data={statistiques} />
      </Suspense>

      {/* Composant client pour l'interactivité */}
      <GraphiqueInteractif initialData={statistiques} />
    </div>
  );
}

export default Dashboard;
```

```jsx
// components/GraphiqueInteractif.jsx (Composant Client)
'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

function GraphiqueInteractif({ initialData }) {
  const [periode, setPeriode] = useState('7j');
  const [data, setData] = useState(initialData);

  const changerPeriode = async (nouvellePeriode) => {
    setPeriode(nouvellePeriode);
    // Appel API côté client pour mettre à jour les données
    const nouvellesData = await fetch(`/api/statistiques?periode=${nouvellePeriode}`)
      .then(res => res.json());
    setData(nouvellesData);
  };

  return (
    <div>
      <div className="controls">
        <button 
          onClick={() => changerPeriode('7j')}
          className={periode === '7j' ? 'active' : ''}
        >
          7 jours
        </button>
        <button 
          onClick={() => changerPeriode('30j')}
          className={periode === '30j' ? 'active' : ''}
        >
          30 jours
        </button>
      </div>

      <LineChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="ventes" stroke="#8884d8" />
      </LineChart>
    </div>
  );
}

export default GraphiqueInteractif;
```

### 19.4. Streaming et Suspense

```jsx
// app/produits/page.jsx
import { Suspense } from 'react';

async function ListeProduits() {
  // Simulation d'un appel lent
  await new Promise(resolve => setTimeout(resolve, 2000));
  const produits = await getProduits();

  return (
    <div className="produits-grid">
      {produits.map(produit => (
        <div key={produit.id} className="produit-card">
          <h3>{produit.nom}</h3>
          <p>{produit.prix} FCFA</p>
        </div>
      ))}
    </div>
  );
}

async function ProduitsPopulaires() {
  const produits = await getProduitsPopulaires();
  
  return (
    <aside>
      <h3>Produits populaires</h3>
      {produits.map(produit => (
        <div key={produit.id}>{produit.nom}</div>
      ))}
    </aside>
  );
}

function ProduitsPage() {
  return (
    <div>
      <h1>Nos Produits</h1>
      
      {/* Chargement en streaming - chaque Suspense se charge indépendamment */}
      <Suspense fallback={<div>Chargement des produits...</div>}>
        <ListeProduits />
      </Suspense>

      <Suspense fallback={<div>Chargement des suggestions...</div>}>
        <ProduitsPopulaires />
      </Suspense>
    </div>
  );
}

export default ProduitsPage;
```

### 19.5. Limitations et règles

#### Ce que vous NE POUVEZ PAS faire dans les composants serveurs :

```jsx
//    Hooks React
function ComposantServeur() {
  const [state, setState] = useState(0); // Erreur !
  useEffect(() => {}, []); // Erreur !
  
  return <div>Contenu</div>;
}

//    Gestionnaires d'événements
function ComposantServeur() {
  const handleClick = () => {}; // Erreur !
  
  return <button onClick={handleClick}>Cliquer</button>; // Erreur !
}

//    APIs du navigateur
function ComposantServeur() {
  const data = localStorage.getItem('data'); // Erreur !
  return <div>{data}</div>;
}
```

#### Ce que vous POUVEZ faire :

```jsx
//   Appels API côté serveur
async function ComposantServeur() {
  const data = await fetch('https://api.example.com/data');
  return <div>{data.title}</div>;
}

//   Accès au système de fichiers
import fs from 'fs';

async function ComposantServeur() {
  const content = fs.readFileSync('data.txt', 'utf8');
  return <div>{content}</div>;
}

//   Variables d'environnement serveur
function ComposantServeur() {
  const apiUrl = process.env.API_URL; // Accessible côté serveur
  return <div>API: {apiUrl}</div>;
}
```

### 19.6. Frameworks supportant les RSC

#### Next.js 13+ (App Router)

```jsx
// app/layout.jsx
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

// app/page.jsx (Composant Serveur par défaut)
async function HomePage() {
  const posts = await getPosts();
  
  return (
    <main>
      <h1>Accueil</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </main>
  );
}

export default HomePage;
```

### 19.7. Avantages et inconvénients

#### Avantages :
- **Performance** : Moins de JavaScript côté client
- **SEO** : Contenu pré-rendu pour les moteurs de recherche
- **Sécurité** : Code sensible reste sur le serveur
- **Expérience utilisateur** : Chargement plus rapide du contenu initial

#### Inconvénients :
- **Complexité** : Nouvelle architecture à apprendre
- **Limitations** : Pas d'interactivité directe
- **Infrastructure** : Nécessite un serveur Node.js
- **Debugging** : Plus complexe à déboguer

### 19.8. Quand utiliser les composants serveurs ?

```jsx
//   Bon usage : Affichage de données
async function ListeArticles() {
  const articles = await getArticles();
  return (
    <div>
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

//   Bon usage : Composition avec composants clients
function PageProduit({ id }) {
  return (
    <div>
      <ProduitInfo id={id} /> {/* Composant serveur */}
      <AjouterAuPanier id={id} /> {/* Composant client */}
    </div>
  );
}

//    Mauvais usage : Interactivité complexe
function FormulaireComplexe() {
  // Utilisez un composant client à la place
  return <form>...</form>;
}
```

---

## 20. Guide de Déploiement

Une fois votre application React développée, il est temps de la déployer pour la rendre accessible au public. Voici les principales options de déploiement.

### 20.1. Préparation pour le déploiement

#### Build de production

```bash
# Créer le build de production
npm run build

# Le dossier 'dist' contient les fichiers optimisés
ls dist/
# index.html  assets/  vite.svg
```

#### Vérification du build

```bash
# Prévisualiser le build localement
npm run preview

# Ou avec un serveur HTTP simple
npx serve dist
```

#### Variables d'environnement

```bash
# .env.production
VITE_API_URL=https://api.monsite.com
VITE_APP_NAME=Mon App React
```

```jsx
// Utilisation dans le code
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;
```

### 20.2. Déploiement sur Vercel (Recommandé)

Vercel est parfait pour les applications React avec Vite.

#### Méthode 1 : Via l'interface web

1. Connectez votre repository GitHub/GitLab
2. Vercel détecte automatiquement Vite
3. Déploiement automatique à chaque push

#### Méthode 2 : Via CLI

```bash
# Installation de Vercel CLI
npm i -g vercel

# Connexion à votre compte
vercel login

# Déploiement
vercel

# Déploiement en production
vercel --prod
```

#### Configuration Vercel

```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 20.3. Déploiement sur Netlify

Netlify offre un déploiement simple et gratuit.

#### Via l'interface web

1. Glissez-déposez le dossier `dist` sur netlify.com
2. Ou connectez votre repository Git

#### Via CLI

```bash
# Installation de Netlify CLI
npm install -g netlify-cli

# Connexion
netlify login

# Déploiement
netlify deploy

# Déploiement en production
netlify deploy --prod
```

#### Configuration Netlify

```toml
# netlify.toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 20.4. Déploiement sur GitHub Pages

Gratuit pour les repositories publics.

#### Configuration du workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Build
      run: npm run build

    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

#### Configuration Vite pour GitHub Pages

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/nom-de-votre-repo/', // Important pour GitHub Pages
})
```

### 20.5. Déploiement sur Firebase Hosting

Google Firebase offre un hosting rapide et fiable.

#### Installation et configuration

```bash
# Installation de Firebase CLI
npm install -g firebase-tools

# Connexion à Firebase
firebase login

# Initialisation du projet
firebase init hosting
```

#### Configuration Firebase

```json
// firebase.json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

#### Déploiement

```bash
# Build et déploiement
npm run build
firebase deploy
```

### 20.6. Déploiement sur un serveur VPS

Pour un contrôle total, déployez sur votre propre serveur.

#### Avec Nginx

```nginx
# /etc/nginx/sites-available/monapp
server {
    listen 80;
    server_name mondomaine.com;
    root /var/www/monapp/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache des assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### Script de déploiement

```bash
#!/bin/bash
# deploy.sh

echo "🚀 Déploiement en cours..."

# Pull du code
git pull origin main

# Installation des dépendances
npm ci

# Build de production
npm run build

# Copie vers le serveur web
sudo cp -r dist/* /var/www/monapp/

# Redémarrage de Nginx
sudo systemctl reload nginx

echo "✅ Déploiement terminé !"
```

### 20.7. Déploiement avec Docker

Containerisation pour un déploiement cohérent.

#### Dockerfile

```dockerfile
# Dockerfile
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Serveur de production
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Configuration Nginx pour Docker

```nginx
# nginx.conf
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    
    server {
        listen 80;
        root /usr/share/nginx/html;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }
    }
}
```

#### Build et run

```bash
# Build de l'image
docker build -t mon-app-react .

# Lancement du container
docker run -p 3000:80 mon-app-react
```

### 20.8. Optimisations pour la production

#### Configuration Vite optimisée

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Optimisations
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
        }
      }
    }
  }
})
```

#### Headers de sécurité

```js
// vercel.json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

### 20.9. Monitoring et analytics

#### Intégration Google Analytics

```jsx
// utils/analytics.js
export const GA_TRACKING_ID = 'G-XXXXXXXXXX';

export const pageview = (url) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  });
};

export const event = ({ action, category, label, value }) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
```

```jsx
// App.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageview } from './utils/analytics';

function App() {
  const location = useLocation();

  useEffect(() => {
    pageview(location.pathname + location.search);
  }, [location]);

  return (
    // Votre app
  );
}
```

### 20.10. Checklist de déploiement

#### Avant le déploiement

- [ ] Tests passent (`npm test`)
- [ ] Build réussit (`npm run build`)
- [ ] Variables d'environnement configurées
- [ ] URLs d'API mises à jour
- [ ] Favicon et métadonnées configurés
- [ ] Performance testée (`npm run preview`)

#### Après le déploiement

- [ ] Site accessible via HTTPS
- [ ] Toutes les pages se chargent correctement
- [ ] Formulaires fonctionnent
- [ ] APIs répondent correctement
- [ ] Analytics configurés
- [ ] Monitoring en place

### 20.11. Dépannage courant

#### Erreur 404 sur les routes

```nginx
# Solution Nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

```json
// Solution Vercel
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

#### Variables d'environnement non définies

```bash
# Vérifiez le préfixe VITE_
VITE_API_URL=https://api.example.com  # Correct
API_URL=https://api.example.com       # Incorrect
```

#### Build trop volumineux

```js
// Analyse du bundle
npm run build -- --analyze

// Lazy loading des composants
const LazyComponent = lazy(() => import('./LazyComponent'));
```

---

## Conclusion

Ce cours couvre les aspects essentiels de React.js avec Vite et l'utilisation de fichiers .jsx, incluant les concepts avancés comme les composants serveurs. Pour approfondir vos connaissances :

1. **Pratiquez** en créant des projets avec Vite
2. **Explorez** l'écosystème React (Next.js, Remix, TanStack etc.)
3. **Expérimentez** avec les composants serveurs dans Next.js 13+
4. **Lisez** la documentation officielle

### Ressources utiles

- [Documentation officielle React](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Next.js App Router](https://nextjs.org/docs/app)
- [React Server Components](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components)

### Commandes Vite utiles

```bash
# Création d'un projet
# Avec Vite (recommandé)
npm create vite@latest mon-app-react -- --template react

# Démarrer un serveur local de développement
npm run dev

# Effectuer u. build de production (le contenu du build se trouvera dans le dossier /dist)
npm run build

# Prévisualisation du build
npm run preview

# Linting
npm run lint
```
