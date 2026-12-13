import { test, expect } from '@playwright/test';

test('Test that you can make a holiday request', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    await expect(page.locator('body')).toBeVisible();

    await page.getByLabel('Username').fill('testuser');

    await page.getByLabel('Password').fill('mypassword');

    await page.getByRole('button', {name: 'Log in'}).click();

    await expect(page).toHaveURL('http://localhost:3000/requestholiday');



    await page.getByLabel('Holiday start date').fill('2027-03-05');
    await page.getByLabel('Holiday End date').fill('2027-03-04');

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('End date must come after start date');
        await dialog.accept();
    });
    
    
    await page.getByRole('button', {name: 'Submit'}).click();
    
});

 