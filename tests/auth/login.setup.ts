import { expect , test as setup } from '@playwright/test';

setup('login', async ({ page }) => {
    await page.goto('https://uat.eaxy4u.com/login');
    await page.getByRole('textbox', { name: 'Select' }).click();
    await page.getByRole('option', { name: 'TYI' }).click();
    await page.getByRole('textbox', { name: 'Email *' }).click();
    await page.getByRole('textbox', { name: 'Email *' }).fill('admin@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.context().storageState({ path: '.auth/user.json' });
});