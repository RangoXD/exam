// tests/acceptance/etudiants.spec.js
// User Story "Étudier" — EA : Playwright E2E
// Sous-tâche e : Tester que les données s'affichent correctement

import { test, expect } from '@playwright/test';

// ─────────────────────────────────────────────────────────────────────────────
// SETUP : connexion avant chaque test
// ─────────────────────────────────────────────────────────────────────────────
test.describe('US-Étudier – Enregistrer et consulter les données dans Firestore', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]',    'etudiant@test.com');
    await page.fill('[name="password"]', 'Test1234!');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    // Naviguer vers la page étudiants
    await page.goto('/etudiants');
    await expect(page.locator('[data-prop-test-id="etudiants-section"]')).toBeVisible();
  });

  // ── CA1 : La section étudiants s'affiche correctement ──────────────────────
  test('CA1 – la page /etudiants s\'affiche avec le formulaire et la liste', async ({ page }) => {
    await expect(page.locator('[data-prop-test-id="etudiants-titre"]')).toBeVisible();
    await expect(page.locator('[data-prop-test-id="etudiant-form"]')).toBeVisible();
    await expect(page.locator('[data-prop-test-id="etudiants-liste"]')).toBeVisible();
  });

  // ── CA2 : Ajout d'un étudiant dans Firestore ───────────────────────────────
  test('CA2 – ajouter un étudiant et le voir apparaître dans la liste', async ({ page }) => {
    // Remplir le formulaire
    await page.fill('[data-prop-test-id="etudiant-nom"]',    'Martin');
    await page.fill('[data-prop-test-id="etudiant-prenom"]', 'Sophie');
    await page.fill('[data-prop-test-id="etudiant-email"]',  'sophie.martin@test.com');

    // Soumettre
    await page.click('[data-prop-test-id="etudiant-submit"]');

    // L'étudiant apparaît dans la liste
    await expect(
      page.locator('[data-prop-test-id="etudiant-card-nom"]', { hasText: 'Martin Sophie' })
    ).toBeVisible();

    await expect(
      page.locator('[data-prop-test-id="etudiant-card-email"]', { hasText: 'sophie.martin@test.com' })
    ).toBeVisible();
  });

  // ── CA3 : Lecture — les données s'affichent avec prop-test-id ──────────────
  test('CA3 – les données Firestore s\'affichent avec les bons data-prop-test-id', async ({ page }) => {
    // Ajouter d'abord un étudiant
    await page.fill('[data-prop-test-id="etudiant-nom"]',    'Leclerc');
    await page.fill('[data-prop-test-id="etudiant-prenom"]', 'Paul');
    await page.fill('[data-prop-test-id="etudiant-email"]',  'paul.leclerc@test.com');
    await page.click('[data-prop-test-id="etudiant-submit"]');

    // Vérifier que chaque carte possède les bons attributs
    const cards = page.locator('.etudiant-card');
    await expect(cards).not.toHaveCount(0);

    const firstCard = cards.first();
    await expect(firstCard.locator('[data-prop-test-id="etudiant-card-nom"]')).toBeVisible();
    await expect(firstCard.locator('[data-prop-test-id="etudiant-card-email"]')).toBeVisible();
    await expect(firstCard.locator('[data-prop-test-id="etudiant-btn-edit"]')).toBeVisible();
    await expect(firstCard.locator('[data-prop-test-id="etudiant-btn-delete"]')).toBeVisible();
  });

  // ── CA4 : Mise à jour d'un étudiant ────────────────────────────────────────
  test('CA4 – modifier un étudiant met à jour les données dans Firestore', async ({ page }) => {
    // S'assurer qu'il y a au moins un étudiant
    await page.fill('[data-prop-test-id="etudiant-nom"]',    'Durand');
    await page.fill('[data-prop-test-id="etudiant-prenom"]', 'Marc');
    await page.fill('[data-prop-test-id="etudiant-email"]',  'marc.durand@test.com');
    await page.click('[data-prop-test-id="etudiant-submit"]');

    // Cliquer sur Modifier
    await page.locator('[data-prop-test-id="etudiant-btn-edit"]').first().click();

    // Modifier le nom
    await page.fill('[data-prop-test-id="etudiant-nom"]', 'Durand-Modifié');
    await page.click('[data-prop-test-id="etudiant-submit"]');

    // Le nom mis à jour est visible
    await expect(
      page.locator('[data-prop-test-id="etudiant-card-nom"]', { hasText: 'Durand-Modifié' })
    ).toBeVisible();
  });

  // ── CA5 : Suppression d'un étudiant ────────────────────────────────────────
  test('CA5 – supprimer un étudiant le retire de Firestore et de la liste', async ({ page }) => {
    // Ajouter un étudiant
    await page.fill('[data-prop-test-id="etudiant-nom"]',    'Boussi');
    await page.fill('[data-prop-test-id="etudiant-prenom"]', 'Rania');
    await page.fill('[data-prop-test-id="etudiant-email"]',  'rania.boussi@test.com');
    await page.click('[data-prop-test-id="etudiant-submit"]');

    // Compter avant
    const avant = await page.locator('.etudiant-card').count();

    // Supprimer
    page.on('dialog', (dialog) => dialog.accept());
    await page.locator('[data-prop-test-id="etudiant-btn-delete"]').first().click();

    // La liste a diminué d'un élément
    await expect(page.locator('.etudiant-card')).toHaveCount(avant - 1);
  });

});
