# ============================================
# DEPLOIEMENT BIBLEQUIZ AI SUR GITHUB PAGES
# ============================================

# ETAPE 1: Preparation du depot local
# -----------------------------------
cd /workspace/biblequiz-ai
git init
git add .
git commit -m "BibleQuiz AI - Application de quiz biblique intelligent avec Gemini AI"

# ETAPE 2: Creation du depot sur GitHub
# --------------------------------------
# 1. Aller sur https://github.com/new
# 2. Nom du depot: biblequiz-ai
# 3. Cocher: Public
# 4. Ne pas cocher les options (pas de README, .gitignore, licence)
# 5. Cliquer sur "Create repository"

# ETAPE 3: Lier et pousser vers GitHub
# -------------------------------------
# Remplacer VOTRE_NOM_UTILISATEUR par votre vrai nom d'utilisateur GitHub

git remote add origin https://github.com/VOTRE_NOM_UTILISATEUR/biblequiz-ai.git
git branch -M main
git push -u origin main

# ETAPE 4: Configurer GitHub Pages
# ---------------------------------
# 1. Aller sur https://github.com/VOTRE_NOM_UTILISATEUR/biblequiz-ai/settings/pages
# 2. Sous "Build and deployment":
#    - Source: "Deploy from a branch"
#    - Branch: "gh-pages" / "(root)"
#    - Cliquer sur "Save"
# 3. Attendre 1-2 minutes pour le premier déploiement

# ETAPE 5: Ajouter le secret API Gemini
# -------------------------------------
# 1. Aller sur https://github.com/VOTRE_NOM_UTILISATEUR/biblequiz-ai/settings/secrets/actions
# 2. Cliquer sur "New repository secret"
# 3. Nom: GEMINI_API_KEY
# 4. Valeur: Votre clé API Google Gemini (de https://aistudio.google.com/app/apikey)
# 5. Cliquer sur "Add secret"

# ETAPE 6: Verifier le deploiement
# ---------------------------------
# L'application sera accessible sur:
# https://VOTRE_NOM_UTILISATEUR.github.io/biblequiz-ai/

# ============================================
# COMMANDES UTILES
# ============================================

# Voir les modifications non committees
git status

# Ajouter des modifications
git add .
git commit -m "Description des modifications"
git push origin main

# Obtenir la cle API (si pas encore faite)
# https://aistudio.google.com/app/apikey
