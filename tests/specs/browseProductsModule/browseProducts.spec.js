import { test, expect } from '@playwright/test';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import AddProductsPage from '../../../tests/pageObjects/addProductsPage/addProducts.page';
import BrowseProductsPage from '../../../tests/pageObjects/browseProductsPage/browseProducts.page';
import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
import LoginData from '../../../tests/data/loginData/login.data.json' assert { type: 'json' };
import MyProductsData from '../../../tests/data/myProductsData/myProducts.data.json' assert { type: 'json' };
test.describe('Browse Products Functionality', () => {
    test.beforeEach(async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.hitUrl();
    });
    test('TC_15 - Validate created product is synced in "Browse Products" page', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.price, MyProductsData.rent);
        const browseProductsPageObject = new BrowseProductsPage(page);
        const actual = await browseProductsPageObject.productSyncedInBrowseProductsPage();
        expect(actual).toBe(true);
    });
    test('TC_16 - Validate view increase of a product by navigating to details page', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.price, MyProductsData.rent);
        const browseProductsPageObject = new BrowseProductsPage(page);
        const actual = await browseProductsPageObject.viewIncrease();
        expect(actual).toBe(true);
    });
});