import { test, expect } from '@playwright/test';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
import LoginData from '../../../tests/data/loginData/login.data.json' assert { type: 'json' };
test.describe('Login Functionality', () => {
    test.beforeEach(async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.hitUrl();
    });
    test('TC_01 - Validate login to the application using valid email & password', async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.login(LoginData.valid_email, LoginData.valid_password);
        const myProductsPageObject = new MyProductsPage(page);
        await expect(myProductsPageObject.addProductBtn).toBeVisible();
    });
});