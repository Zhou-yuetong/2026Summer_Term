import { test, expect } from '@playwright/test';

test('dashboard page should load and display key sections', async ({ page }) => {
  await page.goto('http://localhost:4173');
  await expect(page).toHaveTitle(/Day3 Practice/);
  await expect(page.locator('.screen-title')).toHaveText('Day3 Practice');
  await expect(page.locator('.metric-card')).toHaveCount(1);
  await expect(page.locator('.chart-container')).toHaveCount(4);
});
