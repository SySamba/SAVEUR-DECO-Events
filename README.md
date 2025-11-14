# SAVEUR & DECO Events - Version React

Ce projet est la version React du site web SAVEUR & DECO Events, transformé depuis la version HTML/CSS/JS originale.

## 🚀 Fonctionnalités

- **Design moderne et responsive** avec TailwindCSS
- **Navigation fluide** avec React Router
- **Animations** avec Framer Motion et Intersection Observer
- **Composants réutilisables** et modulaires
- **Chatbot interactif**
- **Formulaire de devis multi-étapes**
- **Galerie avec filtres**
- **SEO optimisé**

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.js       # Navigation principale
│   ├── Footer.js       # Pied de page
│   └── Chatbot.js      # Assistant virtuel
├── pages/              # Pages de l'application
│   ├── Home.js         # Page d'accueil
│   ├── About.js        # À propos
│   ├── Services.js     # Services détaillés
│   ├── Gallery.js      # Galerie de réalisations
│   ├── Contact.js      # Contact et FAQ
│   ├── Quote.js        # Formulaire de devis
│   └── Blog.js         # Blog et conseils
├── App.js              # Composant principal
├── index.js            # Point d'entrée
└── index.css           # Styles TailwindCSS
```

## 🛠️ Installation et utilisation

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation

1. **Installer Node.js** si ce n'est pas déjà fait :
   - Téléchargez depuis [nodejs.org](https://nodejs.org/)
   - Suivez les instructions d'installation

2. **Naviguer vers le dossier du projet** :
   ```bash
   cd "c:\Users\PDC\Documents\SAVEUR & DECO Events\saveur-deco-events-react"
   ```

3. **Installer les dépendances** :
   ```bash
   npm install
   ```

4. **Copier les assets** (images, vidéos) :
   - Copiez le dossier `logo.png` vers `public/logo.png`
   - Copiez les dossiers d'images vers `public/images/`
   - Copiez les vidéos vers `public/videos/`

### Démarrage du serveur de développement

```bash
npm start
```

Le site sera accessible à l'adresse : `http://localhost:3000`

### Construction pour la production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `build/`.

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `tailwind.config.js` :
- **Primary** : #CB9F5E (doré)
- **Secondary** : #FBF2ED (beige clair)

### Polices
- **Titres** : Playfair Display (serif)
- **Texte** : Inter (sans-serif)

### Images
Remplacez les images dans le dossier `public/images/` par vos propres visuels :
- `hero-video.mp4` : Vidéo de fond de la page d'accueil
- `about-image.jpg` : Image de la section "À propos"
- `gallery-*.jpg` : Images de la galerie
- `team-*.jpg` : Photos de l'équipe

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte à tous les écrans :
- **Mobile** : < 768px
- **Tablette** : 768px - 1024px
- **Desktop** : > 1024px

## 🔧 Technologies utilisées

- **React 18** - Framework JavaScript
- **React Router 6** - Navigation
- **TailwindCSS 3** - Framework CSS
- **Heroicons** - Icônes
- **React Intersection Observer** - Animations au scroll
- **Font Awesome** - Icônes supplémentaires

## 📞 Support

Pour toute question technique, contactez l'équipe de développement.

## 🚀 Déploiement

### Netlify (recommandé)
1. Connectez votre repository GitHub
2. Configurez les paramètres de build :
   - **Build command** : `npm run build`
   - **Publish directory** : `build`
3. Déployez automatiquement

### Autres plateformes
Le projet peut être déployé sur Vercel, GitHub Pages, ou tout autre service supportant les applications React.

## 📈 Améliorations futures

- [ ] Système de blog complet avec CMS
- [ ] Intégration paiement en ligne
- [ ] Espace client personnalisé
- [ ] API backend pour les formulaires
- [ ] Optimisations SEO avancées
- [ ] Tests automatisés

---

**SAVEUR & DECO Events** - Transformez vos événements en souvenirs inoubliables ✨
