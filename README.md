# exam-si2-pf — Plateforme de Gestion de Projets de Fin d'Études

## 📋 Description
Application web permettant aux étudiants de soumettre leurs propositions de PFE, de recevoir les remarques des tuteurs et de suivre l'avancement de leurs projets.

## 🏗️ Stack Technique
- **Frontend** : React 18 + Vite
- **Backend** : Firebase (Firestore, Auth, Cloud Functions)
- **Tests** : Playwright (E2E automatisés)

## 🎯 Jira Project
- Projet : **exam (EA)**
- URL : https://dhibrayen01.atlassian.net/jira/software/projects/EA

## 📁 Structure du Projet
```
exam-si2-pf/
├── src/
│   ├── components/
│   │   └── RemarquesTuteur.jsx    # EA-11 — Composant remarques
│   ├── pages/
│   │   ├── Login.jsx              # EA-16 — Page login
│   │   └── Proposition.jsx        # EA-6  — Page proposition
│   └── firebase/
│       └── index.js               # EA-17 — Config Firebase
├── functions/
│   └── index.js                   # EA-12 — Cloud Functions
├── tests/
│   └── remarques-tuteur.spec.js   # EA-13 — Tests Playwright
├── firestore.rules                # EA-12 — Règles Firestore
├── playwright.config.js           # EA-13 — Config Playwright
├── .gitignore
└── package.json
```

## 🚀 Installation & Lancement

```bash
# 1. Cloner le repo
git clone https://github.com/TON_USERNAME/exam-si2-pf.git
cd exam-si2-pf

# 2. Installer les dépendances
npm install

# 3. Configurer Firebase (copier et remplir)
cp .env.example .env

# 4. Lancer en développement
npm run dev
```

## 🧪 Lancer les Tests Playwright

```bash
npx playwright install
npx playwright test
```

## 🌿 Convention des Branches Git

| Branche | Ticket | Description |
|---------|--------|-------------|
| `main` | — | Production stable |
| `feature/EA-6-frontend-remarques` | EA-11 | Composant React remarques |
| `feature/EA-6-backend-firebase` | EA-12 | Firestore + Cloud Functions |
| `test/EA-6-playwright-remarques` | EA-13 | Tests E2E Playwright |
| `chore/EA-6-github-jira-integration` | EA-14 | DevOps Jira↔GitHub |

## 📌 Convention des Commits

```
EA-{numéro}: description courte en français

Exemples :
EA-11: add RemarquesTuteur component with real-time Firestore
EA-12: add Firestore security rules and Cloud Function
EA-13: add Playwright E2E tests for acceptance criteria
```
