import { test, expect } from '@playwright/test';

test('Test that you can make a holiday request, approve it as an accountant and then see the updated status as an employee', async ({ page }) => {
    await page.goto('http://localhost:3000/');

    await expect(page.locator('body')).toBeVisible();

    await page.getByLabel('Username').fill('testuser');

    await page.getByLabel('Password').fill('mypassword');

    await page.getByRole('button', {name: 'Log in'}).click();

    await expect(page).toHaveURL('http://localhost:3000/requestholiday');



    await page.getByLabel('Holiday start date').fill('2027-06-07');
    await page.getByLabel('Holiday End date').fill('2027-06-13');

    const dialogPromise = page.waitForEvent('dialog');

    await page.getByRole('button', {name: 'Submit'}).click();


    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Holiday request has been created')

    await dialog.accept();

    await page.getByRole('button', { name: 'Log out'}).click();

    await expect(page).toHaveURL('http://localhost:3000/login');

    await page.getByLabel('Username').fill('Laurits');

    await page.getByLabel('Password').fill('mypassword');

    await page.getByRole('button', {name: 'Log in'}).click();

    await expect(page).toHaveURL('http://localhost:3000/managerequests');

    const matchingRequests = page.getByRole('row')
        .filter({ hasText: 'testuser' })
        .filter({ hasText: '2027-06-07 - 2027-06-13' });


    await expect(matchingRequests.first()).toBeVisible();

    await matchingRequests.first().getByRole('button', { name: 'Approve' }).click();
    
    
    await page.getByRole('button', { name: 'Log out' }).click();

    await expect(page).toHaveURL('http://localhost:3000/login');

    await page.getByLabel('Username').fill('testuser');
    await page.getByLabel('Password').fill('mypassword');



    page.once('dialog', async dialog => {
        console.log('Login dialog:', dialog.message());
        await dialog.accept();
    });
    
    
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(page).toHaveURL('http://localhost:3000/requestholiday');

    await page.getByRole('link', { name: 'My holiday requests' }).click();

    await expect(page).toHaveURL('http://localhost:3000/myholidayrequests');

    const approvedRequestRow = page.getByRole('row')
        .filter({ hasText: '2027-06-07 - 2027-06-13' })
        .filter({ has: page.getByRole('cell', { name: 'Approved' }) });

    await expect(approvedRequestRow.first()).toBeVisible();



});

 