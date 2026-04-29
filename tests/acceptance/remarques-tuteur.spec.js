// tests/remarques-tuteur.spec.js
// EA-13: [Tests] Playwright – 5 tests E2E pour les critères d'acceptation de EA-6

import { test, expect } from '@playwright/test';

// ─────────────────────────────────────────────────────────────────────────────
// SETUP : connexion avant chaque test
// ─────────────────────────────────────────────────────────────────────────────
test.describe('EA-6 – En tant qu\'étudiant, je reçois les remarques du tuteur', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'etudiant@test.com');
    await page.fill('[name="password"]', 'Test1234!');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
  });

  // ───────────────────────────────────────────────────────────────────────────
  // CA1 — L'étudiant reçoit une notification quand le tuteur ajoute une remarque
  // ───────────────────────────────────────────────────────────────────────────
  test('CA1 – badge de notification visible après ajout d\'une remarque', async ({ page }) => {
    await page.goto('/propositions/prop-test-id');

    // Le badge notification doit être visible
    const badge = page.locator('.notification-badge');
    await expect(badge).toBeVisible();

    // Le badge doit afficher un nombre > 0
    const badgeText = await badge.textContent();
    expect(parseInt(badgeText)).toBeGreaterThan(0);
  });

  // ───────────────────────────────────────────────────────────────────────────
  // CA2 — Les remarques sont affichées clairement
  // ───────────────────────────────────────────────────────────────────────────
  test('CA2 – les remarques affichent auteur, contenu et date', async ({ page }) => {
    await page.goto('/propositions/prop-test-id');

    // Le conteneur principal est visible
    await expect(page.locator('.remarques-container')).toBeVisible();

    // Au moins une remarque existe
    const remarques = page.locator('.remarque');
    await expect(remarques).not.toHaveCount(0);

    // La première remarque a un auteur, un contenu et une date
    const premiere = remarques.first();
    await expect(premiere.locator('.auteur')).toBeVisible();
    await expect(premiere.locator('.contenu')).not.toBeEmpty();
    await expect(premiere.locator('.date')).toBeVisible();
  });

  // ───────────────────────────────────────────────────────────────────────────
  // CA3 — L'étudiant peut modifier et resoumettre sa proposition
  // ───────────────────────────────────────────────────────────────────────────
  test('CA3 – l\'étudiant peut modifier et resoumettre sa proposition', async ({ page }) => {
    await page.goto('/propositions/prop-test-id');

    // Cliquer sur "Modifier ma proposition"
    await page.click('button:has-text("Modifier ma proposition")');

    // Le formulaire d'édition est visible
    await expect(page.locator('form.edition-proposition')).toBeVisible();

    // Remplir la nouvelle description
    await page.fill(
      'textarea[name="description"]',
      'Proposition révisée suite aux remarques du tuteur — version 2'
    );

    // Soumettre
    await page.click('button:has-text("Resoumettre")');

    // Le statut doit changer
    await expect(page.locator('.statut-badge')).toContainText('Modifié');
  });

  // ───────────────────────────────────────────────────────────────────────────
  // CA4 — Un historique des remarques est conservé
  // ───────────────────────────────────────────────────────────────────────────
  test('CA4 – l\'historique des remarques passées est conservé', async ({ page }) => {
    await page.goto('/propositions/prop-test-id');

    // Toutes les remarques précédentes sont toujours visibles
    const count = await page.locator('.remarque').count();
    expect(count).toBeGreaterThanOrEqual(1);

    // Les remarques lues restent visibles (classe "lue")
    await expect(page.locator('.remarque.lue').first()).toBeVisible();
  });

  // ───────────────────────────────────────────────────────────────────────────
  // CA5 — Le statut de la proposition passe à "Modifié" après resoumission
  // ───────────────────────────────────────────────────────────────────────────
  test('CA5 – le statut passe exactement à "Modifié" après resoumission', async ({ page }) => {
    await page.goto('/propositions/prop-test-id');

    // Vérifier statut initial
    await expect(page.locator('.statut-badge')).toBeVisible();

    // Déclencher la modification
    await page.click('button:has-text("Modifier ma proposition")');
    await page.fill('textarea[name="description"]', 'Version finale après corrections');
    await page.click('button:has-text("Resoumettre")');

    // Le statut doit être EXACTEMENT "Modifié"
    await expect(page.locator('.statut-badge')).toHaveText('Modifié');
  });

});
