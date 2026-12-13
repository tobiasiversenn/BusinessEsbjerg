import { test, expect } from '@playwright/test';

test('Test if login page is accessed', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  await expect(page.locator('body')).toBeVisible();

  await page.pause();

});
