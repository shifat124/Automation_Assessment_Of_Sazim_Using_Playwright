import { test, expect } from '@playwright/test';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
import AccountSettingsPage from '../../../tests/pageObjects/accountSettingsPage/accountSettings.page';
import AddProductsPage from '../../../tests/pageObjects/addProductsPage/addProducts.page';
import LoginData from '../../../tests/data/loginData/login.data.json' assert { type: 'json' };
import MyProductsData from '../../../tests/data/myProductsData/myProducts.data.json' assert { type: 'json' };
test.describe('Validation Elements Functionality', () => {
    test.beforeEach(async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.hitUrl();
    });
    test('TC_02 - Validate login to the application can be performed or not using empty email & password', async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        const actual = await loginPageObject.emptyFieldErrorMessageValidation();
        expect(actual).toBe(true);
    });
    test('TC_03 - Validate login to the application can be performed or not using invalid email', async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        const actual = await loginPageObject.invalidEmailValidation(LoginData.invalid_email);
        expect(actual).toBe(true);
    });
    test('TC_06 - Validate account settings can be updated or not with an invalid email', async ({ page }) => {
        const accountSettingsPageObject = new AccountSettingsPage(page);
        const actual = await accountSettingsPageObject.invalidEmailValidation(LoginData.invalid_email);
        expect(actual).toBe(true);
    });
    test('TC_07 - Validate account settings can be updated or not with an invalid phone number', async ({ page }) => {
        const accountSettingsPageObject = new AccountSettingsPage(page);
        const actual = await accountSettingsPageObject.invalidPhoneNumberValidation();
        expect(actual).toBe(true);
    });
    test('TC_13 - Validate product can be created or not with empty fields', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.emptyFieldsValidation();
        await expect(addProductsPageObject.emptyDescriptionErrorMessage).toBeVisible();
    });
    test('TC_14 - Validate negative price is rejected or not on product creation', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.negative_price, MyProductsData.negative_rent);
        const myProductsPageObject = new MyProductsPage(page);
        await expect(myProductsPageObject.createdProductTitle).not.toBeVisible();
    });
});