import MyProductsData from '../../../tests/data/myProductsData/myProducts.data.json';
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
}
export default MyProducts;