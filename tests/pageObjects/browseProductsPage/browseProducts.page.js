import AddProductsPage from '../../../tests/pageObjects/addProductsPage/addProducts.page';
import MyProductsData from '../../../tests/data/myProductsData/myProducts.data.json' assert { type: 'json' };
class BrowseProducts {
    constructor(page) {
        this.page = page;
        this.browserProductsTab = page.locator('//a[normalize-space()="Browse Products"]');
        this.clearBtn = page.locator('//button[normalize-space()="Clear"]');
        this.categoriesSelectBox = page.locator('div[name="category"]');
        this.filterBtn = page.locator('//button[normalize-space()="Filter"]');
        this.searchedItemTitle = page.locator('//div[contains(text(),"Bat")]');
        this.lastOfUsPartGameTitle = page.locator('//div[contains(text(),"Last of Us Part II PS5 game")]');
        this.lastOfUsPartGamePrevCountText = page.locator('body > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)');
    }
    async productSyncedInBrowseProductsPage() {
        await this.browserProductsTab.click();
        await this.clearBtn.click();
        await this.categoriesSelectBox.click();
        const addProductsPageObject = new AddProductsPage(this.page);
        await addProductsPageObject.sportingGoodsCategories.click();
        await this.filterBtn.click();
        const searchedItemTitleText = await this.searchedItemTitle.textContent();
        console.log('searchedItemTitleText', searchedItemTitleText);
        if (searchedItemTitleText === MyProductsData.title) {
            return true;
        }
        else {
            return false;
        }
    }
    async viewIncrease() {
        await this.browserProductsTab.click();
        const prevCountWholeText = await this.lastOfUsPartGamePrevCountText.textContent();
        const prevCountOnlyNumber = parseInt(prevCountWholeText, 10);
        console.log('prevCountOnlyNumber', prevCountOnlyNumber);
        await this.lastOfUsPartGameTitle.click();
        await this.browserProductsTab.click();
        const presentCountWholeText = await this.lastOfUsPartGamePrevCountText.textContent();
        const presentCountOnlyNumber = parseInt(presentCountWholeText, 10);
        console.log('presentCountOnlyNumber', presentCountOnlyNumber);
        if (presentCountOnlyNumber === (prevCountOnlyNumber + 1)) {
            return true;
        }
        else {
            return false;
        }
    }
}
export default BrowseProducts;