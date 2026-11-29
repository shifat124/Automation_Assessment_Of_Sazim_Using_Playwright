import { test, expect } from '@playwright/test';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import AddProductsPage from '../../../tests/pageObjects/addProductsPage/addProducts.page';
import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
import LoginData from '../../../tests/data/loginData/login.data.json' assert { type: 'json' };
import MyProductsData from '../../../tests/data/myProductsData/myProducts.data.json' assert { type: 'json' };
test.describe('My Products Functionality', () => {
    test.beforeEach(async ({ page }) => {
        const loginPageObject = new LoginPage(page);
        await loginPageObject.hitUrl();
    });
    test('TC_08 - Validate creating new product', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.price, MyProductsData.rent);
        const myProductsPageObject = new MyProductsPage(page);
        const actual = await myProductsPageObject.productTitleValidation();
        expect(actual).toBe(MyProductsData.title);
    });
    test('TC_09 - Validate created product details in My Products page', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.price, MyProductsData.rent);
        const myProductsPageObject = new MyProductsPage(page);
        const actual = await myProductsPageObject.productInformationValidation();
        expect(actual).toBe(true);
    });
    test('TC_10 - Validate created product details in product details page', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.price, MyProductsData.rent);
        const actual = await addProductsPageObject.productInformationDetailsPage();
        expect(actual).toBe(true);
    });
    test('TC_11 - Validate updating the product informations', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.price, MyProductsData.rent);
        await addProductsPageObject.updateProductInformation(MyProductsData.updated_title, MyProductsData.updated_description, MyProductsData.updated_price, MyProductsData.updated_rent);
        const myProductsPageObject = new MyProductsPage(page);
        const actual = await myProductsPageObject.updatedProductInformationValidation();
        expect(actual).toBe(true);
    });
    test('TC_12 - Validate deleting the product', async ({ page }) => {
        const addProductsPageObject = new AddProductsPage(page);
        await addProductsPageObject.addProduct(MyProductsData.title, MyProductsData.description, MyProductsData.price, MyProductsData.rent);
        const myProductsPageObject = new MyProductsPage(page);
        const actual = await myProductsPageObject.deleteProduct();
        await expect(myProductsPageObject.createdProductTitle).not.toBeVisible();
    });
});