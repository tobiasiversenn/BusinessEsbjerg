import { test, expect } from '@playwright/test';

test('Test that you can make a holiday request', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    await expect(page.locator('body')).toBeVisible();

    await page.getByLabel('Username').fill('testuser');

    await page.getByLabel('Password').fill('mypassword');

    await page.getByRole('button', {name: 'Log in'}).click();

    await expect(page).toHaveURL('http://localhost:3000/requestholiday');
    
    
    
    await page.getByLabel('Holiday start date').fill('2027-03-05');
    await page.getByLabel('Holiday End date').fill('2027-03-11');
    await page.getByRole('button', {name: 'Submit'}).click();
    
    const dialogPromise = page.waitForEvent('dialog')
    
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Holiday request has been created')
    
    await dialog.accept();
    
    await page.getByRole('link', { name: 'My holiday request'}).click();
    
    await expect(page).toHaveURL('http://localhost:3000/myholidayrequests');
    
    await expect(page.getByText('See your holiday requests')).toBeVisible();
    
    await expect(page.getByRole('cell', {name : 'testuser'}).first()).toBeVisible();
    
    await expect(page.getByText('2027-03-05 - 2027-03-11').first()).toBeVisible();
    
});

 