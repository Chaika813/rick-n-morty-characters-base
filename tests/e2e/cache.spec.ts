import { test, expect } from '@playwright/test';

test.describe('Cache Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
  });

  test('should show empty cache state on first load', async ({ page }) => {
    await expect(page.locator('text=No cached characters yet')).toBeVisible();
    await expect(page.locator('text=Cached Characters (0)')).toBeVisible();
  });

  test('should add character to cache after successful search', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await expect(page.locator('text=Cached Characters (1)')).toBeVisible();
  });

  test('should display multiple cached characters in the cache list', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Morty Smith")', { timeout: 10000 });

    await expect(page.locator('text=Cached Characters (2)')).toBeVisible();
    // Both thumbnails should appear in the cache list
    await expect(page.locator('img[alt="Rick Sanchez"]')).toBeVisible();
    await expect(page.locator('img[alt="Morty Smith"]').first()).toBeVisible();
  });

  test('should remove individual character from cache via X button', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Morty Smith")', { timeout: 10000 });

    await expect(page.locator('text=Cached Characters (2)')).toBeVisible();

    // Hover over Rick's cache item to reveal the remove button, then click it
    const removeButton = page.locator('button[aria-label*="Remove Rick Sanchez"]');
    await removeButton.click();

    await expect(page.locator('text=Cached Characters (1)')).toBeVisible();
    await expect(page.locator('img[alt="Rick Sanchez"]')).not.toBeVisible();
  });

  test('should clear all cached characters with Clear All button', async ({ page }) => {
    for (const id of ['1', '2', '3']) {
      await page.fill('input[placeholder*="character ID"]', id);
      await page.click('button:has-text("Search")');
      await page.waitForTimeout(1500);
    }

    await expect(page.locator('text=Cached Characters')).toBeVisible();

    await page.click('button:has-text("Clear All")');

    await expect(page.locator('text=No cached characters yet')).toBeVisible();
    await expect(page.locator('text=Cached Characters (0)')).toBeVisible();
  });

  test('should display character when clicking a cache list item', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Morty Smith")', { timeout: 10000 });

    // Click Rick in the cache list (the thumbnail in the right panel)
    await page.locator('img[alt="Rick Sanchez"]').click();

    // Main display should now show Rick
    await expect(page.locator('h2:has-text("Rick Sanchez")')).toBeVisible();
    await expect(page.locator('text=Earth (C-137)')).toBeVisible();
  });

  test('should update input value when selecting from cache list', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Morty Smith")', { timeout: 10000 });

    // Click Rick in cache list
    await page.locator('img[alt="Rick Sanchez"]').click();

    // Input should update to show Rick's ID
    const input = page.locator('input[placeholder*="character ID"]');
    await expect(input).toHaveValue('1');
  });

  test('should persist cache across page reload', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    // Reload without clearing localStorage — Zustand persist should restore state
    await page.reload({ waitUntil: 'networkidle' });

    await expect(page.locator('text=Cached Characters (1)')).toBeVisible();
    await expect(page.locator('img[alt="Rick Sanchez"]')).toBeVisible();
  });

  test('should show "Clear All" button disabled when cache is empty', async ({ page }) => {
    const clearAll = page.locator('button:has-text("Clear All")');
    await expect(clearAll).toBeDisabled();

    // Add a character
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await expect(clearAll).toBeEnabled();
  });
});
