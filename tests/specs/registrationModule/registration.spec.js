import { test, expect } from '@playwright/test';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import RegistrationPage from '../../../tests/pageObjects/registrationPage/registration.page';
import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
test.describe('Registration Functionality', () => {
    test.beforeEach(async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.hitUrl();
    });
    test('TC_04 - Validate registration of new user to the application', async ({ page }) => {
        const registrationPageObject = new RegistrationPage(page);
        await registrationPageObject.registerNewUser();
        const myProductsPageObject = new MyProductsPage(page);
        await expect(myProductsPageObject.addProductBtn).toBeVisible();
    });
});