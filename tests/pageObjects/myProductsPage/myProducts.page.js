class MyProducts {
    constructor(page) {
        this.page = page;
        this.addProductBtn = page.getByRole('button', { name: 'Add Product' });
    }
}
export default MyProducts;