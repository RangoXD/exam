// script/seed.js
// Sous-tâche a : Créer la collection Firestore "etudiants" avec un document de test
// Exécuter : node script/seed.js

import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import * as dotenv from 'dotenv';
dotenv.config();

const firebaseConfig = {
  apiKey:            process.env.VITE_FIREBASE_API_KEY,
  authDomain:        process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

// ── Document de test ──────────────────────────────────────────────────────────
const etudiantTest = {
  nom:       'Dupont',
  prenom:    'Alice',
  email:     'alice.dupont@test.com',
  uid:       'uid-test-001',           // simulé pour les tests
  createdAt: serverTimestamp(),
};

async function seed() {
  console.log('🔥 Connexion Firestore — projet :', process.env.VITE_FIREBASE_PROJECT_ID);

  // CREATE
  console.log('\n[CREATE] Ajout du document de test...');
  const ref = await addDoc(collection(db, 'etudiants'), etudiantTest);
  console.log('  ✅ Document créé, id =', ref.id);

  // READ
  console.log('\n[READ] Lecture de la collection "etudiants"...');
  const snapshot = await getDocs(collection(db, 'etudiants'));
  snapshot.docs.forEach((d) => {
    console.log('  →', d.id, JSON.stringify(d.data()));
  });

  console.log('\n✅ Seed terminé — collection "etudiants" initialisée.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Erreur seed :', err);
  process.exit(1);
});
