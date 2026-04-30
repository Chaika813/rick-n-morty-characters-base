import { test, expect } from '@playwright/test';

test.describe('Character Fetch Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
  });

  test('should display search section on load', async ({ page }) => {
    await expect(page.locator('text=Search by Character ID')).toBeVisible();
    await expect(page.locator('input[placeholder*="character ID"]')).toBeVisible();
    await expect(page.locator('button:has-text("Search")')).toBeVisible();
  });

  test('should show idle state before any search', async ({ page }) => {
    await expect(page.locator('text=Wubba Lubba Dub Dub!')).toBeVisible();
  });

  test('should fetch and display character by ID', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');

    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await expect(page.locator('h2:has-text("Rick Sanchez")')).toBeVisible();
    await expect(page.locator('text=Human').first()).toBeVisible();
    await expect(page.locator('text=Alive').first()).toBeVisible();
  });

  test('should serve cached character instantly on second search', async ({ page }) => {
    // First fetch — hits the network
    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Morty Smith")', { timeout: 10000 });

    await page.fill('input[placeholder*="character ID"]', '');

    // Second fetch — should come from cache with no noticeable delay
    const start = Date.now();
    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await expect(page.locator('h2:has-text("Morty Smith")')).toBeVisible({ timeout: 1000 });

    expect(Date.now() - start).toBeLessThan(500);
  });

  test('should show "Loaded from Cache" badge for cached characters', async ({ page }) => {
    // Populate cache via first search
    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Morty Smith")', { timeout: 10000 });

    // Clear input and re-search — should serve from cache
    await page.fill('input[placeholder*="character ID"]', '');
    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=Loaded from Cache')).toBeVisible({ timeout: 2000 });
  });

  test('should support Enter key to trigger search', async ({ page }) => {
    const input = page.locator('input[placeholder*="character ID"]');
    await input.fill('4');
    await input.press('Enter');

    await page.waitForSelector('h2:has-text("Beth Smith")', { timeout: 10000 });
    await expect(page.locator('h2:has-text("Beth Smith")')).toBeVisible();
  });

  test('should replace displayed character when searching a new ID', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await page.fill('input[placeholder*="character ID"]', '2');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Morty Smith")', { timeout: 10000 });

    // Main character display should show Morty
    await expect(page.locator('h2:has-text("Morty Smith")')).toBeVisible();
    // The h2 heading in the display should NOT show Rick
    await expect(page.locator('h2:has-text("Rick Sanchez")')).not.toBeVisible();
  });

  test('should display character image', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');

    const image = page.locator('img[alt="Rick Sanchez"]').first();
    await expect(image).toBeVisible({ timeout: 10000 });
    await expect(image).toHaveAttribute('src', /rickandmortyapi/);
  });

  test('should show origin, location and episode count', async ({ page }) => {
    await page.fill('input[placeholder*="character ID"]', '1');
    await page.click('button:has-text("Search")');
    await page.waitForSelector('h2:has-text("Rick Sanchez")', { timeout: 10000 });

    await expect(page.locator('text=Origin').first()).toBeVisible();
    await expect(page.locator('text=Location').first()).toBeVisible();
    await expect(page.locator('text=Episodes').first()).toBeVisible();
  });

  test('should disable search button when input is empty', async ({ page }) => {
    const button = page.locator('button:has-text("Search")');
    // Input is empty on load
    await expect(button).toBeDisabled();

    // Entering text enables the button
    await page.fill('input[placeholder*="character ID"]', '1');
    await expect(button).toBeEnabled();
  });
});
