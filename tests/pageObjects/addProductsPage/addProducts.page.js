import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import LoginData from '../../../tests/data/loginData/login.data.json' assert { type: 'json' };
import MyProductsData from '../../../tests/data/myProductsData/myProducts.data.json' assert { type: 'json' };
class AddProducts {
    constructor(page) {
        this.page = page;
        this.titleBox = page.locator('input[name="title"]');
        this.categoriesBox = page.locator('div[name="categories"]');
        this.sportingGoodsCategories = page.locator('//span[normalize-space()="Sporting Goods"]');
        this.descriptionBox = page.locator('textarea[name="description"]');
        this.priceBox = page.locator('input[name="purchase_price"]');
        this.rentBox = page.locator('input[name="rent_price"]');
        this.frequencyBox = page.locator('div[name="rent_duration_type"]');
        this.hourlyFrequencyOption = page.locator('//span[normalize-space()="Hourly"]');
        this.addProductBtn = page.locator('button[type="submit"]');
        this.detailsPageFrequencyText = page.locator('div[role="alert"]');
        this.detailsPageCategoriesText = page.locator('a[value="Sporting Goods"]');
        this.crossBtn = page.locator('.delete.icon');
        this.electronicsCategories = page.locator('//span[normalize-space()="Electronics"]');
        this.weeklyFrequencyOption = page.locator('//span[normalize-space()="Weekly"]');
        this.emptyDescriptionErrorMessage = page.locator('//div[normalize-space()="Description cannot be empty"]');
    }
    async addProduct(title, description, price, rent) {
        const loginPageObject = new LoginPage(this.page);
        await loginPageObject.login(LoginData.valid_email, LoginData.valid_password);
        const myProductsPageObject = new MyProductsPage(this.page);
        await myProductsPageObject.addProductBtn.click();
        await this.titleBox.fill(title);
        await this.categoriesBox.click();
        await this.sportingGoodsCategories.click();
        await this.titleBox.click();
        await this.descriptionBox.fill(description);
        await this.priceBox.fill(price);
        await this.rentBox.fill(rent);
        await this.frequencyBox.click();
        await this.hourlyFrequencyOption.click();
        await this.addProductBtn.click();
    }
    async productInformationDetailsPage() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const myProductsPageObject = new MyProductsPage(this.page);
        await myProductsPageObject.createdProductTitle.click();
        const titleText = await this.titleBox.inputValue();
        console.log('titleText', titleText);
        const categoriesText = await this.detailsPageCategoriesText.textContent();
        console.log('categoriesText', categoriesText);
        const descriptionText = await this.descriptionBox.inputValue();
        console.log('descriptionText', descriptionText);
        const priceText = await this.priceBox.inputValue();
        console.log('priceText', priceText);
        const rentText = await this.rentBox.inputValue();
        console.log('rentText', rentText);
        await this.page.waitForTimeout(5000);
        const frequencyText = await this.detailsPageFrequencyText.textContent();
        console.log('frequencyText', frequencyText);
        if ((titleText === MyProductsData.title) && (categoriesText === MyProductsData.categories) && (descriptionText === MyProductsData.description) && (priceText === MyProductsData.price) && (rentText === MyProductsData.rent) && (frequencyText === MyProductsData.frequency_details)) {
            return true;
        }
        else {
            return false;
        }
    }
    async updateProductInformation(title, description, price, rent) {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const myProductsPageObject = new MyProductsPage(this.page);
        await myProductsPageObject.createdProductTitle.click();
        await this.titleBox.fill(title);
        await this.crossBtn.click();
        await this.categoriesBox.click();
        await this.electronicsCategories.click();
        await this.titleBox.click();
        await this.descriptionBox.fill(description);
        await this.priceBox.fill(price);
        await this.rentBox.fill(rent);
        await this.frequencyBox.click();
        await this.weeklyFrequencyOption.click();
        await this.addProductBtn.click();
    }
    async emptyFieldsValidation() {
        const loginPageObject = new LoginPage(this.page);
        await loginPageObject.login(LoginData.valid_email, LoginData.valid_password);
        const myProductsPageObject = new MyProductsPage(this.page);
        await myProductsPageObject.addProductBtn.click();
        await this.addProductBtn.click();
    }
}
export default AddProducts;