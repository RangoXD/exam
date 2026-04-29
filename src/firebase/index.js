// src/firebase/index.js
// EA-17: Created Database and attached Security Rules (Firebase/Firestore)
// UPDATED: Ajout helpers CRUD Firestore pour la User Story "Étudier"

import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

// ─────────────────────────────────────────────────────────────────────────────
// CRUD HELPERS — collection "etudiants"
// ─────────────────────────────────────────────────────────────────────────────

/**
 * CREATE — Ajouter un étudiant dans Firestore
 * @param {{ nom: string, prenom: string, email: string }} data
 * @returns {Promise<string>} id du document créé
 */
export async function ajouterEtudiant(data) {
  const ref = await addDoc(collection(db, 'etudiants'), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/**
 * READ — Lire tous les étudiants (triés par date de création)
 * @returns {Promise<Array>}
 */
export async function lireEtudiants() {
  const q = query(collection(db, 'etudiants'), orderBy('createdAt', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * READ ONE — Lire un étudiant par son ID
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function lireEtudiant(id) {
  const snap = await getDoc(doc(db, 'etudiants', id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/**
 * UPDATE — Mettre à jour un étudiant
 * @param {string} id
 * @param {Object} data
 */
export async function majEtudiant(id, data) {
  await updateDoc(doc(db, 'etudiants', id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/**
 * DELETE — Supprimer un étudiant
 * @param {string} id
 */
export async function supprimerEtudiant(id) {
  await deleteDoc(doc(db, 'etudiants', id));
}

export default app;
