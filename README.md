# BibleQuiz AI

Une application de quiz biblique interactive et intelligente qui utilise l'IA pour générer des questions personnalisées et fournir des explications approfondies sur les Écritures.

## Fonctionnalités

- **Quiz Intelligent** : Questions générées par Gemini AI basées sur différents thèmes bibliques
- **Mode Hors-ligne** : Base de données de questions et de versets accessible sans connexion
- **Bible Intégrée** : Lecture hors-ligne de passages bibliques sélectionnés
- **Design Élégant** : Interface moderne avec support mode sombre/clair
- **PWA** : Application installable sur mobile avec service worker

## Déploiement sur GitHub Pages

### Prérequis

1. Un compte GitHub
2. Une clé API Google Gemini (gratuit sur [Google AI Studio](https://aistudio.google.com/app/apikey))

### Installation

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/VOTRE_NOM_UTILISATEUR/biblequiz-ai.git
   cd biblequiz-ai
   ```

2. **Configurer la clé API**
   ```bash
   cp .env.local.example .env.local
   ```
   Éditez `.env.local` et ajoutez votre clé API:
   ```
   GEMINI_API_KEY=votre_clé_api_ici
   ```

3. **Configurer GitHub Pages**
   - Allez dans Settings > Pages
   - Source: "Deploy from a branch"
   - Branch: "gh-pages" / "(root)"
   - Sauvegardez

4. **Ajouter le secret API**
   - Allez dans Settings > Secrets and variables > Actions
   - Nouveau repository secret:
     - Name: `GEMINI_API_KEY`
     - Value: Votre clé API

5. **Premier déploiement**
   ```bash
   npm install
   npm run build
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```
   Le déploiement sera automatique à chaque push sur main.

## Installation locale

```bash
npm install
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## Technologies

- **React 19** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Google Gemini AI** - Génération de questions
- **PWA** - Service Worker pour hors-ligne

## Licence

MIT
