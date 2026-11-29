import { test, expect } from '@playwright/test';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import AccountSettingsPage from '../../../tests/pageObjects/accountSettingsPage/accountSettings.page';
test.describe('Account Settings Functionality', () => {
    test.beforeEach(async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.hitUrl();
    });
    test('TC_05 - Validate updating account settings informations', async ({ page }) => {
        const accountSettingsPageObject = new AccountSettingsPage(page);
        const actual = await accountSettingsPageObject.updateAccountSettings();
        expect(actual).toBe(true);
    });
});