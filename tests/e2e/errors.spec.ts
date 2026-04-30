import { test, expect } from '@playwright/test';

test.describe('Error Handling', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
  });

  test('should show error for ID below valid range (0)', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '0');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=Oh geez, Rick!')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('text=valid character ID')).toBeVisible();
  });

  test('should show error for ID above valid range (827)', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '827');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=Oh geez, Rick!')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('text=valid character ID')).toBeVisible();
  });

  test('should show error for non-numeric input', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', 'abc');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=Oh geez, Rick!')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('text=valid character ID')).toBeVisible();
  });

  test('should show error for out-of-range character ID (99999)', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '99999');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=Oh geez, Rick!')).toBeVisible({ timeout: 5000 });
  });

  test('should clear error after a successful search', async ({ page }) => {
    // Trigger error
    await page.fill('input[placeholder*="character ID"]', '0');
    await page.click('button:has-text("Search")');
    await expect(page.locator('text=Oh geez, Rick!')).toBeVisible({ timeout: 5000 });

    // Search a valid character
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await expect(page.locator('text=Oh geez, Rick!')).not.toBeVisible();
  });

  test('should show 404 error message for non-existent character', async ({ page }) => {
    // Mock the API to return 404
    await page.route('**/api/character/826', async (route) => {
      await route.fulfill({ status: 404, body: JSON.stringify({ error: 'Character not found.' }) });
    });

    await page.fill('input[placeholder*="character ID"]', '826');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=Oh geez, Rick!')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('text=Character with ID 826 not found')).toBeVisible();
  });

  test('should keep search button disabled for empty input', async ({ page }) => {
    const searchButton = page.locator('button:has-text("Search")');
    await expect(searchButton).toBeDisabled();
  });

  test('should keep search button disabled for whitespace-only input', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '   ');
    const searchButton = page.locator('button:has-text("Search")');
    await expect(searchButton).toBeDisabled();
  });

  test('should show error message text clearly', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', 'abc');
    await page.click('button:has-text("Search")');

    const errorBox = page.locator('text=Oh geez, Rick!');
    await expect(errorBox).toBeVisible({ timeout: 5000 });

    // Error detail should mention valid ID range
    await expect(page.locator('text=/1-826/i')).toBeVisible();
  });
});
