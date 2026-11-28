import { test, expect } from '@playwright/test';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
import AccountSettingsPage from '../../../tests/pageObjects/accountSettingsPage/accountSettings.page';
import LoginData from '../../../tests/data/loginData/login.data.json';
test.describe('Validation Elements Functionality', () => {
    test.beforeEach(async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.hitUrl();
    });
    test('TC_02 - Validate login to the application using empty email & password', async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        const actual = await loginPageObject.emptyFieldErrorMessageValidation();
        expect(actual).toBe(true);
    });
    test('TC_03 - Validate login to the application using invalid email', async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        const actual = await loginPageObject.invalidEmailValidation(LoginData.invalid_email);
        expect(actual).toBe(true);
    });
    test('TC_06 - Validate updating account settings using invalid email', async ({ page }) => {
        const accountSettingsPageObject = new AccountSettingsPage(page);
        const actual = await accountSettingsPageObject.invalidEmailValidation(LoginData.invalid_email);
        expect(actual).toBe(true);
    });
    test('TC_07 - Validate updating account settings using invalid phone number', async ({ page }) => {
        const accountSettingsPageObject = new AccountSettingsPage(page);
        const actual = await accountSettingsPageObject.invalidPhoneNumberValidation();
        expect(actual).toBe(true);
    });
});