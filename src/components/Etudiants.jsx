// src/components/Etudiants.jsx
// User Story "Étudier" — Enregistrer et consulter les données dans Firestore
// Sous-tâches : c. Ajout  d. Lecture  (prop-test-id inclus)

import { useEffect, useState } from 'react';
import {
  ajouterEtudiant,
  lireEtudiants,
  majEtudiant,
  supprimerEtudiant,
} from '../firebase/index.js';

const EMPTY_FORM = { nom: '', prenom: '', email: '' };

export default function Etudiants() {
  const [etudiants, setEtudiants]   = useState([]);
  const [form, setForm]             = useState(EMPTY_FORM);
  const [editId, setEditId]         = useState(null);
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [error, setError]           = useState('');

  // ── READ : charger au montage ──────────────────────────────────────────────
  useEffect(() => {
    charger();
  }, []);

  async function charger() {
    setLoading(true);
    try {
      const data = await lireEtudiants();
      setEtudiants(data);
    } catch (e) {
      setError('Erreur de lecture Firestore : ' + e.message);
    } finally {
      setLoading(false);
    }
  }

  // ── CREATE / UPDATE ────────────────────────────────────────────────────────
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nom || !form.prenom || !form.email) return;
    setSaving(true);
    setError('');
    try {
      if (editId) {
        await majEtudiant(editId, form);
      } else {
        await ajouterEtudiant(form);
      }
      setForm(EMPTY_FORM);
      setEditId(null);
      await charger();
    } catch (e) {
      setError('Erreur Firestore : ' + e.message);
    } finally {
      setSaving(false);
    }
  }

  // ── DELETE ─────────────────────────────────────────────────────────────────
  async function handleDelete(id) {
    if (!confirm('Supprimer cet étudiant ?')) return;
    try {
      await supprimerEtudiant(id);
      await charger();
    } catch (e) {
      setError('Erreur suppression : ' + e.message);
    }
  }

  // ── EDIT (pré-remplir formulaire) ──────────────────────────────────────────
  function handleEdit(etudiant) {
    setEditId(etudiant.id);
    setForm({ nom: etudiant.nom, prenom: etudiant.prenom, email: etudiant.email });
  }

  // ── RENDER ─────────────────────────────────────────────────────────────────
  return (
    <div className="etudiants-wrapper" data-prop-test-id="etudiants-section">

      <h2 data-prop-test-id="etudiants-titre">Gestion des étudiants</h2>

      {error && (
        <p className="error-msg" data-prop-test-id="etudiants-error">{error}</p>
      )}

      {/* ── Formulaire Ajout / Modification ─────────────────────────────── */}
      <form
        className="etudiant-form"
        onSubmit={handleSubmit}
        data-prop-test-id="etudiant-form"
      >
        <h3>{editId ? 'Modifier l\'étudiant' : 'Ajouter un étudiant'}</h3>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
          required
          data-prop-test-id="etudiant-nom"
        />
        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={form.prenom}
          onChange={(e) => setForm({ ...form, prenom: e.target.value })}
          required
          data-prop-test-id="etudiant-prenom"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          data-prop-test-id="etudiant-email"
        />

        <div className="form-actions">
          <button
            type="submit"
            disabled={saving}
            data-prop-test-id="etudiant-submit"
          >
            {saving ? 'Enregistrement...' : editId ? 'Mettre à jour' : 'Ajouter'}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => { setEditId(null); setForm(EMPTY_FORM); }}
              data-prop-test-id="etudiant-annuler"
            >
              Annuler
            </button>
          )}
        </div>
      </form>

      {/* ── Liste des étudiants ──────────────────────────────────────────── */}
      {loading ? (
        <p data-prop-test-id="etudiants-loading">Chargement des données...</p>
      ) : (
        <div className="etudiants-list" data-prop-test-id="etudiants-liste">
          {etudiants.length === 0 ? (
            <p data-prop-test-id="etudiants-vide">Aucun étudiant enregistré.</p>
          ) : (
            etudiants.map((etudiant) => (
              <div
                key={etudiant.id}
                className="etudiant-card"
                data-prop-test-id={`etudiant-card-${etudiant.id}`}
              >
                <div className="etudiant-info">
                  <span
                    className="etudiant-nom"
                    data-prop-test-id="etudiant-card-nom"
                  >
                    {etudiant.nom} {etudiant.prenom}
                  </span>
                  <span
                    className="etudiant-email"
                    data-prop-test-id="etudiant-card-email"
                  >
                    {etudiant.email}
                  </span>
                </div>
                <div className="etudiant-actions">
                  <button
                    onClick={() => handleEdit(etudiant)}
                    data-prop-test-id="etudiant-btn-edit"
                  >
                    Modifier
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(etudiant.id)}
                    data-prop-test-id="etudiant-btn-delete"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
