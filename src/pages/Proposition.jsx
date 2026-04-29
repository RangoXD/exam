// src/pages/Proposition.jsx
// EA-6: User Story — Étudiant reçoit les remarques du tuteur

import { useParams } from 'react-router-dom';
import { useAuthState } from '../hooks/useAuthState.js';
import RemarquesTuteur from '../components/RemarquesTuteur.jsx';

export default function Proposition() {
  const { propositionId } = useParams();
  const { user } = useAuthState();

  if (!user) return <p>Chargement...</p>;

  return (
    <div className="proposition-page">
      <h1>Ma Proposition de PFE</h1>
      <p>
        <strong>ID :</strong> {propositionId}
      </p>

      {/* EA-11 — Composant remarques intégré */}
      <RemarquesTuteur
        propositionId={propositionId}
        etudiantId={user.uid}
      />
    </div>
  );
}
