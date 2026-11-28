class MyProducts {
    constructor(page) {
        this.page = page;
        this.myProductsTab = page.locator('//a[normalize-space()="My Products"]');
        this.addProductBtn = page.getByRole('button', { name: 'Add Product' });
    }
}
export default MyProducts;