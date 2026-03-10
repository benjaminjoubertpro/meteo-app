# 🌤️ Application Météo - Portfolio Développeur Junior

Une application météo moderne et responsive permettant de rechercher la météo actuelle de n'importe quelle ville dans le monde.

## 📋 Fonctionnalités

- ✅ Recherche de ville par nom
- ✅ Affichage de la météo actuelle (température, description, icône)
- ✅ Informations détaillées (humidité, vitesse du vent, température ressentie)
- ✅ Gestion des erreurs (ville introuvable, problèmes API)
- ✅ Sauvegarde de la dernière ville recherchée (localStorage)
- ✅ Fond dynamique selon les conditions météo
- ✅ Animations fluides et interface moderne
- ✅ Design responsive (mobile, tablette, desktop)

## 🛠️ Technologies Utilisées

- **HTML5** - Structure sémantique
- **SCSS** - Styles avec variables et design moderne
- **JavaScript Vanilla** - Logique et manipulation DOM
- **OpenWeatherMap API** - Données météo en temps réel

## 📁 Structure du Projet

```
/weather-app
  /css
    style.css          # CSS compilé depuis SCSS
  /scss
    style.scss         # Fichier SCSS source avec variables
  /js
    app.js             # Logique JavaScript
  index.html           # Page principale
  README.md            # Documentation
```

## 🚀 Installation et Configuration

### 1. Cloner ou télécharger le projet

### 2. Obtenir une clé API OpenWeatherMap

1. Créez un compte gratuit sur [OpenWeatherMap](https://openweathermap.org/api)
2. Générez une clé API gratuite
3. Copiez votre clé API

### 3. Configurer la clé API

Ouvrez le fichier `js/app.js` et remplacez `VOTRE_CLE_API_ICI` par votre clé API :

```javascript
const API_KEY = 'votre_cle_api_openweathermap';
```

### 4. Compiler le SCSS (optionnel)

Si vous modifiez le fichier SCSS, recompilez-le :

```bash
sass scss/style.scss css/style.css
```

Ou utilisez le mode watch pour la compilation automatique :

```bash
sass --watch scss/style.scss:css/style.css
```

### 5. Lancer l'application

Ouvrez simplement `index.html` dans votre navigateur ou utilisez un serveur local :

```bash
# Avec Python
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server
```

## 💡 Utilisation

1. Entrez le nom d'une ville dans le champ de recherche
2. Cliquez sur "Rechercher" ou appuyez sur Entrée
3. Consultez les informations météo affichées
4. Le fond d'écran change selon les conditions météo
5. La dernière ville recherchée est sauvegardée automatiquement

## 🎨 Fonctionnalités Bonus Implémentées

### 1. Sauvegarde localStorage
La dernière ville recherchée est automatiquement sauvegardée et rechargée au prochain chargement de la page.

### 2. Animations
- Animation de rebond sur l'icône météo
- Animation d'apparition des cartes
- Animation de secousse sur les messages d'erreur
- Transitions fluides sur les interactions

### 3. Fond dynamique
Le fond d'écran change automatiquement selon les conditions météo :
- ☀️ Ciel dégagé : Bleu clair
- ☁️ Nuageux : Gris
- 🌧️ Pluie : Bleu foncé
- ⛈️ Orage : Noir
- ❄️ Neige : Blanc/Gris
- 🌫️ Brouillard : Gris sombre

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte à tous les écrans :
- 📱 Mobile (< 768px)
- 📱 Tablette (768px - 1024px)
- 💻 Desktop (> 1024px)

## 🎯 Points Forts pour Portfolio

- ✅ Code propre et bien organisé
- ✅ Commentaires clairs (si nécessaire)
- ✅ Architecture modulaire
- ✅ Gestion d'erreurs robuste
- ✅ UX/UI moderne et intuitive
- ✅ Utilisation d'API externe
- ✅ Manipulation DOM avancée
- ✅ SCSS avec variables et architecture
- ✅ Animations CSS fluides
- ✅ localStorage pour la persistance

## 🔧 Améliorations Possibles

- Ajouter des prévisions sur plusieurs jours
- Géolocalisation automatique
- Graphiques de température
- Mode sombre/clair
- Support multilingue
- PWA (Progressive Web App)
- Historique des recherches

## 📝 Notes Techniques

### Variables SCSS
Le fichier SCSS utilise des variables pour faciliter la personnalisation :
- Couleurs principales et secondaires
- Breakpoints responsive
- Ombres et bordures
- Transitions

### Gestion des Erreurs
L'application gère plusieurs types d'erreurs :
- Ville non trouvée (404)
- Clé API invalide (401)
- Problèmes de connexion
- Champ de recherche vide

### API OpenWeatherMap
- Unités métriques (Celsius, km/h)
- Langue française
- Icônes haute résolution (4x)

## 📄 Licence

Projet libre d'utilisation pour portfolio personnel.

## 👨‍💻 Auteur

Développé avec ❤️ pour mon portfolio de développeur junior.

---

**Note importante** : N'oubliez pas de remplacer `VOTRE_CLE_API_ICI` dans `js/app.js` par votre vraie clé API OpenWeatherMap avant de lancer l'application !
