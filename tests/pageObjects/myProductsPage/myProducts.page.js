import MyProductsData from '../../../tests/data/myProductsData/myProducts.data.json' assert { type: 'json' };
class MyProducts {
    constructor(page) {
        this.page = page;
        this.myProductsTab = page.locator('//a[normalize-space()="My Products"]');
        this.addProductBtn = page.getByRole('button', { name: 'Add Product' });
        this.createdProductTitle = page.locator('div:nth-child(4) div:nth-child(1) div:nth-child(1) div:nth-child(1) div:nth-child(1) div:nth-child(1)');
        this.createdProductCategories = page.locator('body > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)');
        this.createdProductPrice = page.locator('body > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1)');
        this.createdProductRentAndFrequency = page.locator('body > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(2)');
        this.createdProductDescription = page.locator('body > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4)');
        this.deleteBtn = page.locator('body > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > button:nth-child(2) > i:nth-child(1)');
        this.confirmDeleteBtn = page.locator('div[class="actions"] button[class="ui blue button"]');
    }
    async productTitleValidation() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const createdProductTitleText = await this.createdProductTitle.textContent();
        console.log('createdProductTitleText', createdProductTitleText);
        return createdProductTitleText;
    }
    async productInformationValidation() {
        const titleText = await this.productTitleValidation();
        const categoriesText = await this.createdProductCategories.textContent();
        console.log('categoriesText', categoriesText);
        const priceText = await this.createdProductPrice.textContent();
        console.log('priceText', priceText);
        const rentAndFrequencyText = await this.createdProductRentAndFrequency.textContent();
        console.log('rentAndFrequencyText', rentAndFrequencyText);
        const descriptionText = await this.createdProductDescription.textContent();
        console.log('descriptionText', descriptionText);
        if ((titleText === MyProductsData.title) && (categoriesText.includes(MyProductsData.categories) === true) && (priceText.includes(MyProductsData.price) === true) && (rentAndFrequencyText.includes(MyProductsData.rent) === true) && (rentAndFrequencyText.includes(MyProductsData.frequency_list) === true) && (descriptionText.includes(MyProductsData.description) === true)) {
            return true;
        }
        else {
            return false;
        }
    }
    async updatedProductInformationValidation() {
        await this.myProductsTab.click();
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const titleText = await this.productTitleValidation();
        const categoriesText = await this.createdProductCategories.textContent();
        console.log('categoriesText', categoriesText);
        const priceText = await this.createdProductPrice.textContent();
        console.log('priceText', priceText);
        const rentAndFrequencyText = await this.createdProductRentAndFrequency.textContent();
        console.log('rentAndFrequencyText', rentAndFrequencyText);
        const descriptionText = await this.createdProductDescription.textContent();
        console.log('descriptionText', descriptionText);
        if ((titleText === MyProductsData.updated_title) && (categoriesText.includes(MyProductsData.updated_categories) === true) && (priceText.includes(MyProductsData.updated_price) === true) && (rentAndFrequencyText.includes(MyProductsData.updated_rent) === true) && (rentAndFrequencyText.includes(MyProductsData.updated_frequency_list) === true) && (descriptionText.includes(MyProductsData.updated_description) === true)) {
            return true;
        }
        else {
            return false;
        }
    }
    async deleteProduct() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await this.deleteBtn.click();
        await this.confirmDeleteBtn.click();
    }
}
export default MyProducts;