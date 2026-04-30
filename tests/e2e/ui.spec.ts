import { test, expect } from '@playwright/test';

test.describe('UI States and Interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
  });

  test('should show page header with title', async ({ page }) => {
    await expect(page.locator('h1:has-text("Fetch")')).toBeVisible();
    await expect(page.locator('text=Rick & Morty Character Explorer')).toBeVisible();
  });

  test('should show idle state on initial load', async ({ page }) => {
    await expect(page.locator('text=Wubba Lubba Dub Dub!')).toBeVisible();
  });

  test('should show loading state while fetching', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');

    // Intercept the request to slow it down so loading state is visible
    await page.route('**/api/character/**', async (route) => {
      await new Promise((r) => setTimeout(r, 500));
      await route.continue();
    });

    const searchButton = page.locator('button:has-text("Search")');
    await searchButton.click();

    await expect(page.locator('text=Traversing the Multiverse')).toBeVisible({ timeout: 2000 });

    // Wait for load to complete
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });
  });

  test('should display search section with correct labels', async ({ page }) => {
    await expect(page.locator('text=Search by Character ID')).toBeVisible();
    await expect(page.locator('input[placeholder*="character ID"]')).toBeVisible();
    await expect(page.locator('button:has-text("Search")')).toBeVisible();
    await expect(page.locator('h3:has-text("Cached Characters")')).toBeVisible();
  });

  test('should be keyboard accessible via Enter key', async ({ page }) => {
    const input = page.locator('input[placeholder*="character ID"]');
    await input.fill('1');
    await input.press('Enter');

    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });
    await expect(page.locator('h2:has-text("Rick Sanchez")')).toBeVisible();
  });

  test('should show character details after successful search', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await expect(page.locator('h2:has-text("Rick Sanchez")')).toBeVisible();
    await expect(page.locator('text=Human').first()).toBeVisible();
    await expect(page.locator('text=Alive').first()).toBeVisible();
    await expect(page.locator('text=Origin').first()).toBeVisible();
    await expect(page.locator('text=Location').first()).toBeVisible();
    await expect(page.locator('text=Episodes').first()).toBeVisible();
  });

  test('should have correct button states based on input and cache', async ({ page }) => {
    const searchButton = page.locator('button:has-text("Search")');
    const clearAllButton = page.locator('button:has-text("Clear All")');

    // Empty input → search disabled
    await expect(searchButton).toBeDisabled();
    // Empty cache → clear all disabled
    await expect(clearAllButton).toBeDisabled();

    // Enter ID → search enabled
    await page.fill('input[placeholder*="character ID"]', '1');
    await expect(searchButton).toBeEnabled();

    // After fetching → clear all enabled
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });
    await expect(clearAllButton).toBeEnabled();
  });

  test('should display character origin and location', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await expect(page.locator('text=Earth (C-137)')).toBeVisible();
    await expect(page.locator('text=Citadel of Ricks')).toBeVisible();
  });

  test('should show cache hint after caching characters', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    // The search section should now show a cache hint
    await expect(page.locator('text=character cached').first()).toBeVisible();
  });

  test('should render responsively on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.reload({ waitUntil: 'networkidle' });

    await expect(page.locator('text=Search by Character ID')).toBeVisible();
    await expect(page.locator('h3:has-text("Cached Characters")')).toBeVisible();

    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });
    await expect(page.locator('h2:has-text("Rick Sanchez")')).toBeVisible();
  });
});
