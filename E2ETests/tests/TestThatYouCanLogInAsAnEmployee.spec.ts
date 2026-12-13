import { test, expect } from '@playwright/test';

test('Test if login page is accessed', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    await expect(page.locator('body')).toBeVisible();
    
    await page.getByLabel('Username').fill('testuser');
    
    await page.getByLabel('Password').fill('mypassword');
    
    await page.getByRole('button', {name: 'Log in'}).click();
    
    await expect(page).toHaveURL('http://localhost:3000/requestholiday');
});
 