// functions/index.js
// EA-12: [Backend] Firebase – Firestore, règles sécurité et Cloud Function notification

const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();

/**
 * EA-12 — Déclenché à chaque nouvelle remarque du tuteur.
 * Envoie une notification FCM à l'étudiant concerné.
 */
exports.onRemarqueCreated = functions.firestore
  .document('remarques/{remarqueId}')
  .onCreate(async (snap, context) => {
    const remarque = snap.data();
    const { etudiantId, contenu, tuteur } = remarque;

    if (!etudiantId) {
      console.warn('onRemarqueCreated: etudiantId manquant');
      return null;
    }

    try {
      // Récupérer le token FCM de l'étudiant
      const etudiantDoc = await db.collection('users').doc(etudiantId).get();
      if (!etudiantDoc.exists) {
        console.warn(`Étudiant ${etudiantId} introuvable`);
        return null;
      }

      const fcmToken = etudiantDoc.data()?.fcmToken;
      if (!fcmToken) {
        console.info(`Pas de token FCM pour ${etudiantId}`);
        return null;
      }

      // Envoyer la notification push
      await admin.messaging().send({
        token: fcmToken,
        notification: {
          title: `Nouvelle remarque de ${tuteur || 'votre tuteur'}`,
          body: contenu ? contenu.substring(0, 100) : 'Vous avez reçu une remarque.',
        },
        data: {
          propositionId: remarque.propositionId || '',
          type: 'nouvelle_remarque',
        },
      });

      console.log(`Notification envoyée à ${etudiantId}`);
      return null;
    } catch (error) {
      console.error('Erreur envoi notification :', error);
      return null;
    }
  });

/**
 * EA-12 — Déclenché lors de la resoumission d'une proposition.
 * Met à jour le statut et notifie le tuteur.
 */
exports.onPropositionModified = functions.firestore
  .document('propositions/{propositionId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    // Détecter le passage en statut "Modifié"
    if (before.statut !== 'Modifié' && after.statut === 'Modifié') {
      const tuteurId = after.tuteurId;
      if (!tuteurId) return null;

      try {
        const tuteurDoc = await db.collection('users').doc(tuteurId).get();
        const fcmToken = tuteurDoc.data()?.fcmToken;

        if (fcmToken) {
          await admin.messaging().send({
            token: fcmToken,
            notification: {
              title: 'Proposition modifiée',
              body: `L'étudiant a resoumis sa proposition : ${after.titre || ''}`,
            },
          });
        }
      } catch (error) {
        console.error('Erreur notification tuteur :', error);
      }
    }
    return null;
  });
