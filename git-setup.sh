#!/bin/bash
# git-setup.sh
# EA-14: Script d'initialisation Git + push vers GitHub
# Usage : bash git-setup.sh VOTRE_USERNAME_GITHUB

GITHUB_USER=${1:-"TON_USERNAME"}
REPO_NAME="exam-si2-pf"

echo "========================================"
echo "  Setup Git — $REPO_NAME"
echo "========================================"

# 1. Initialiser Git
git init
git add .
git commit -m "EA-6: initial project structure — React + Firebase + Playwright"

# 2. Créer le repo GitHub (nécessite GitHub CLI installé)
# gh repo create $REPO_NAME --public --source=. --remote=origin --push
# OU manuellement :
git remote add origin https://github.com/$GITHUB_USER/$REPO_NAME.git
git branch -M main
git push -u origin main

echo ""
echo "✅ main poussé !"
echo ""

# 3. Créer et pousser les branches des tickets
echo "--- Création des branches ---"

# Branche EA-11 — Frontend
git checkout -b feature/EA-11-frontend-remarques
git push origin feature/EA-11-frontend-remarques
echo "✅ feature/EA-11-frontend-remarques"

# Branche EA-12 — Backend
git checkout main
git checkout -b feature/EA-12-backend-firebase
git push origin feature/EA-12-backend-firebase
echo "✅ feature/EA-12-backend-firebase"

# Branche EA-13 — Tests
git checkout main
git checkout -b test/EA-13-playwright-remarques
git push origin test/EA-13-playwright-remarques
echo "✅ test/EA-13-playwright-remarques"

# Branche EA-14 — DevOps
git checkout main
git checkout -b chore/EA-14-github-jira-integration
git push origin chore/EA-14-github-jira-integration
echo "✅ chore/EA-14-github-jira-integration"

git checkout main

echo ""
echo "========================================"
echo "  ✅ Toutes les branches sont prêtes !"
echo "  Repo : https://github.com/$GITHUB_USER/$REPO_NAME"
echo "========================================"
