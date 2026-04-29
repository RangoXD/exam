// src/components/RemarquesTuteur.jsx
// EA-11: [Frontend] Composant React – Affichage temps réel des remarques du tuteur

import { useEffect, useState } from 'react';
import { db } from '../firebase/index.js';
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
  doc,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

export default function RemarquesTuteur({ propositionId, etudiantId }) {
  const [remarques, setRemarques] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [newDescription, setNewDescription] = useState('');
  const [statut, setStatut] = useState('En attente');
  const [saving, setSaving] = useState(false);
  const [nonLues, setNonLues] = useState(0);

  // Écoute Firestore en temps réel — CA1, CA2, CA4
  useEffect(() => {
    const q = query(
      collection(db, 'remarques'),
      where('propositionId', '==', propositionId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setRemarques(data);

      // Comptage badge notification — CA1
      const nonLuesCount = data.filter((r) => !r.lu).length;
      setNonLues(nonLuesCount);

      // Marquer comme lues automatiquement après affichage
      snapshot.docs.forEach((d) => {
        if (!d.data().lu) {
          updateDoc(doc(db, 'remarques', d.id), { lu: true });
        }
      });
    });

    return () => unsubscribe();
  }, [propositionId]);

  // Écoute statut de la proposition
  useEffect(() => {
    const q = query(
      collection(db, 'propositions'),
      where('__name__', '==', propositionId)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        setStatut(snapshot.docs[0].data().statut || 'En attente');
      }
    });
    return () => unsubscribe();
  }, [propositionId]);

  // Resoumettre la proposition — CA3, CA5
  const handleResoumettre = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateDoc(doc(db, 'propositions', propositionId), {
        description: newDescription,
        statut: 'Modifié',
        updatedAt: serverTimestamp(),
      });
      setStatut('Modifié');
      setEditMode(false);
      setNewDescription('');
    } catch (err) {
      console.error('Erreur resoumission :', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="remarques-wrapper">
      {/* Badge notification — CA1 */}
      {nonLues > 0 && (
        <span className="notification-badge" aria-label={`${nonLues} remarques non lues`}>
          {nonLues}
        </span>
      )}

      {/* Statut proposition — CA5 */}
      <div className="statut-section">
        <span className="statut-badge" data-statut={statut}>
          {statut}
        </span>
      </div>

      {/* Liste des remarques — CA2, CA4 */}
      <div className="remarques-container">
        <h2>Remarques du tuteur</h2>

        {remarques.length === 0 ? (
          <p className="aucune-remarque">Aucune remarque pour le moment.</p>
        ) : (
          remarques.map((r) => (
            <div key={r.id} className={`remarque ${r.lu ? 'lue' : 'non-lue'}`}>
              <div className="remarque-header">
                <span className="auteur">{r.tuteur}</span>
                <small className="date">
                  {r.createdAt?.toDate
                    ? r.createdAt.toDate().toLocaleDateString('fr-FR')
                    : '—'}
                </small>
              </div>
              <p className="contenu">{r.contenu}</p>
            </div>
          ))
        )}
      </div>

      {/* Bouton modifier — CA3 */}
      {remarques.length > 0 && !editMode && (
        <button
          className="btn-modifier"
          onClick={() => setEditMode(true)}
        >
          Modifier ma proposition
        </button>
      )}

      {/* Formulaire édition — CA3 */}
      {editMode && (
        <form className="edition-proposition" onSubmit={handleResoumettre}>
          <h3>Modifier ma proposition</h3>
          <textarea
            name="description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            placeholder="Décrivez les modifications apportées suite aux remarques du tuteur..."
            rows={6}
            required
          />
          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving ? 'Envoi...' : 'Resoumettre'}
            </button>
            <button type="button" onClick={() => setEditMode(false)}>
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
