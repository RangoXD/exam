# Backlog SCRUM — Projet SI2

---

## 🧾 User Story : Remarques du tuteur (existante)

**EA-6** — En tant qu'étudiant, je reçois les remarques du tuteur sur ma proposition.

| # | Sous-tâche | Statut |
|---|-----------|--------|
| EA-11 | [Frontend] Composant React `RemarquesTuteur` — affichage temps réel | ✅ Done |
| EA-12 | [Backend] Firebase — règles de sécurité Firestore | ✅ Done |
| EA-13 | [Tests] Playwright — 5 tests E2E (CA1→CA5) | ✅ Done |

**Critères d'acceptation :**
- CA1 : Badge notification visible après ajout d'une remarque
- CA2 : Remarques affichent auteur, contenu et date
- CA3 : L'étudiant peut modifier et resoumettre sa proposition
- CA4 : L'historique des remarques passées est conservé
- CA5 : Le statut passe à "Modifié" après resoumission

---

## 📚 User Story : Étudier ← NOUVELLE / MISE À JOUR

**En tant qu'étudiant, je peux enregistrer et consulter mes données d'étude dans Firestore.**

### Sous-tâches

| # | Sous-tâche | Fichier(s) | Statut |
|---|-----------|------------|--------|
| ST-a | Créer la collection Firestore `etudiants` avec un document de test | `script/seed.js` | ✅ Done |
| ST-b | Ajouter le code de connexion Firebase (config + helpers CRUD) | `src/firebase/index.js` | ✅ Done |
| ST-c | Implémenter l'ajout de données (`data-prop-test-id` inclus) | `src/components/Etudiants.jsx` | ✅ Done |
| ST-d | Implémenter la lecture des données | `src/components/Etudiants.jsx` | ✅ Done |
| ST-e | Tester avec Playwright que les données s'affichent correctement | `tests/acceptance/etudiants.spec.js` | ✅ Done |

### Critères d'acceptation

| CA | Description | Vérifié par |
|----|-------------|-------------|
| CA1 | La page `/etudiants` s'affiche avec formulaire et liste | test CA1 Playwright |
| CA2 | Les données sont stockées dans Firestore après soumission | test CA2 Playwright |
| CA3 | Les composants React affichent les données avec `data-prop-test-id` | test CA3 Playwright |
| CA4 | La mise à jour d'un étudiant est persistée dans Firestore | test CA4 Playwright |
| CA5 | La suppression retire le document de Firestore et de l'UI | test CA5 Playwright |

### Règles de sécurité Firestore

```
match /etudiants/{etudiantId} {
  allow read:   if request.auth != null;
  allow create: if request.auth != null;
  allow update: if request.auth != null && request.auth.uid == resource.data.uid;
  allow delete: if request.auth != null && request.auth.uid == resource.data.uid;
}
```

---

## 🚀 Instructions de déploiement

### 1. Activer Firestore (si pas encore fait)
- Firebase Console → Firestore Database → **Créer la base de données**
- Mode : **Test** (30 jours) ou **Production** avec les règles ci-dessus
- Région : `eur3 (europe-west)` (recommandée)

### 2. Initialiser la collection
```bash
node script/seed.js
```

### 3. Déployer les règles Firestore
```bash
firebase deploy --only firestore:rules
```

### 4. Lancer l'application
```bash
npm run dev
```

### 5. Exécuter les tests Playwright
```bash
npm test
# ou uniquement les tests étudiants :
npx playwright test tests/acceptance/etudiants.spec.js
```
