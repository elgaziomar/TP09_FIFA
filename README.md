# ⚽ FIFA 26

Application web de gestion des championnats, clubs, joueurs et matchs (TP 9, React et Redux).

## Fonctionnalités

- Inscription, connexion et déconnexion
- Tableau de bord, prochain match, liste des matchs à venir et derniers résultats
- Championnats, clubs, joueurs et matchs : liste, détail, ajout, modification et suppression
- Filtres et tri sur les listes
- Récupération des championnats depuis une API
- Interface responsive (ordinateur et mobile)

## Technologies

React, React Router, Redux, Redux Thunk, Axios et CSS.

## Installation

```
npm install
npm start
```

## Architecture du projet

```
fifa/
├── public/
│   └── images/
│       ├── clubs/                 Logos des clubs
│       ├── players/               Photos des joueurs
│       └── screenshots/           Captures d'écran du README
├── src/
│   ├── index.js                   Point d'entrée : monte l'application et fournit le store Redux
│   ├── index.css                  Variables de style (couleurs, polices, rayons) et styles de base
│   ├── App.css                    Styles de tous les composants et de toutes les pages
│   ├── App.jsx                    Routeur : déclare les routes et protège les pages privées
│   │
│   ├── Component/                 Composants réutilisables
│   │   ├── Navbar.jsx             Barre de navigation (onglets en haut, barre en bas sur mobile)
│   │   ├── FilterBar.jsx          Barre de recherche et de tri des listes
│   │   ├── StatCard.jsx           Carte de statistique (titre + nombre), cliquable si un lien est donné
│   │   ├── MatchCard.jsx          Une ligne de match (date, équipes, score)
│   │   ├── MatchList.jsx          Liste de matchs regroupés par championnat
│   │   ├── Scoreboard.jsx         Grand tableau de score d'un match
│   │   ├── ClubCard.jsx           Carte d'un club
│   │   ├── PlayerCard.jsx         Carte d'un joueur
│   │   ├── PlayerAvatar.jsx       Photo du joueur (initiale si la photo ne charge pas)
│   │   ├── Crest.jsx              Logo rond d'un club (abréviation si le logo ne charge pas)
│   │   └── Icons.jsx              Icônes SVG de l'application
│   │
│   ├── Pages/                     Une page par route
│   │   ├── Login.jsx              Connexion
│   │   ├── Register.jsx           Inscription
│   │   ├── Logout.jsx             Déconnexion puis retour à la page de connexion
│   │   ├── Home.jsx               Accueil : prochain match, statistiques, matchs à venir et résultats
│   │   ├── About.jsx              Présentation du projet
│   │   ├── Leagues.jsx            Liste des championnats avec recherche et tri
│   │   ├── LeagueDetails.jsx      Détail d'un championnat : clubs et matchs
│   │   ├── LeagueForm.jsx         Formulaire d'ajout et de modification d'un championnat
│   │   ├── Clubs.jsx              Liste des clubs avec filtres (championnat, nombre de joueurs)
│   │   ├── ClubDetails.jsx        Détail d'un club : joueurs, matchs, statistiques
│   │   ├── ClubForm.jsx           Formulaire d'ajout et de modification d'un club
│   │   ├── Players.jsx            Liste des joueurs avec filtres (club, poste)
│   │   ├── PlayerDetails.jsx      Détail d'un joueur : informations, buts, matchs joués
│   │   ├── PlayerForm.jsx         Formulaire d'ajout et de modification d'un joueur
│   │   ├── Matchs.jsx             Liste des matchs avec filtres (statut, recherche)
│   │   ├── MatchDetails.jsx       Détail d'un match : score, buteurs, gagnant
│   │   └── MatchForm.jsx          Formulaire d'ajout et de modification d'un match
│   │
│   └── Redux/                     Gestion de l'état global
│       ├── Store.js               Crée le store, applique les middlewares, sauvegarde l'authentification dans le localStorage
│       ├── Actions/
│       │   ├── authActions.js     Inscription, connexion, déconnexion
│       │   ├── leagueActions.js   Récupère les championnats depuis l'API (Axios) + ajout, modification, suppression
│       │   ├── clubActions.js     Ajout, modification, suppression d'un club
│       │   ├── playerActions.js   Ajout, modification, suppression d'un joueur
│       │   └── matchActions.js    Ajout, modification, suppression d'un match
│       ├── Reducers/
│       │   ├── authReducer.js     État de l'utilisateur : liste des comptes, utilisateur connecté
│       │   ├── leagueReducer.js   État des championnats
│       │   ├── clubReducer.js     État des clubs (données initiales incluses)
│       │   ├── playerReducer.js   État des joueurs (données initiales incluses)
│       │   └── matchReducer.js    État des matchs (données initiales incluses)
│       └── Middlewares/
│           └── loggerMiddleware.js  Affiche chaque action et l'état dans la console, redirige vers /login si non connecté
├── package.json                   Dépendances et scripts (npm start, npm run build)
├── .gitignore                     Fichiers ignorés par Git
└── README.md                      Documentation du projet
```

### Fonctionnement en bref

- Les **Pages** lisent les données dans le store Redux avec `useSelector` et envoient les modifications avec `useDispatch`.
- Les **Actions** décrivent ce qui se passe (ajout, suppression...) et les **Reducers** mettent à jour l'état en conséquence.
- Les **Composants** ne contiennent pas de logique métier : ils affichent les données qu'on leur donne.
- Les couleurs et polices sont définies une seule fois dans `index.css` ; changer une variable change tout le site.

## Captures d'écran

### Connexion

![Connexion](public/images/screenshots/login.png)

### Inscription

![Inscription](public/images/screenshots/register.png)

### Accueil

![Accueil](public/images/screenshots/accueil.png)

### À propos

![À propos](public/images/screenshots/about.png)

### Championnats

![Championnats](public/images/screenshots/championnats.png)

### Détail d'un championnat

![Détail d'un championnat](public/images/screenshots/league-detail.png)

### Clubs

![Clubs](public/images/screenshots/clubs.png)

### Détail d'un club

![Détail d'un club](public/images/screenshots/club-detail.png)

### Joueurs

![Joueurs](public/images/screenshots/joueurs.png)

### Détail d'un joueur

![Détail d'un joueur](public/images/screenshots/player-detail.png)

### Matchs

![Matchs](public/images/screenshots/matchs.png)

### Formulaire d'un match

![Formulaire d'un match](public/images/screenshots/match-form.png)

### Détail d'un match

![Détail d'un match](public/images/screenshots/match-detail.png)

## Utilisation de l'IA

Projet réalisé avec l'assistance d'outils d'IA (Claude), notamment pour la refonte de l'interface (CSS) et la correction des erreurs.