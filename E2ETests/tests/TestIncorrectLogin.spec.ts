import { test, expect } from '@playwright/test';

test('Test incorrect login', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    await expect(page.locator('body')).toBeVisible();

    await page.getByLabel('Username').fill('myname');

    await page.getByLabel('Password').fill('mypasswordjswddsd');

    await page.getByRole('button', {name: 'Log in'}).click();

    await expect(page).toHaveURL('http://localhost:3000/login');
});
 