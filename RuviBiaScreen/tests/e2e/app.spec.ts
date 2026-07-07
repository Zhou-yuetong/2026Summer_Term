import { test, expect } from '@playwright/test'

test('renders dashboard homepage', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173')
  await page.waitForLoadState('networkidle')
  await page.waitForSelector('.metric-card')
  await page.waitForSelector('.chart-container')
  await expect(page).toHaveTitle(/如意数据大屏/i)
  await expect(page.locator('.metric-card').first()).toBeVisible()
  await expect(page.locator('.chart-container').first()).toBeVisible()
  await page.screenshot({ path: 'evidence.png', fullPage: true })
})
