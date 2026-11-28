import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import BasicUtils from '../../../tests/utils/basic.utils';
class Registration {
    constructor(page) {
        this.page = page;
        this.userFirstNameField = page.locator('input[name="firstName"]');
        this.userLastNameField = page.locator('input[name="lastName"]');
        this.userAddressField = page.locator('input[name="address"]');
        this.userPhoneNumberField = page.locator('input[name="phoneNumber"]');
        this.userPasswordField = page.locator('input[name="password"]');
        this.userConfirmPasswordField = page.locator('input[name="confirmPassword"]');
        this.signInLink = page.getByRole('link', { name: 'Sign In' });
        this.signUpButton = page.locator('button[type="submit"]');
    }
    async registerNewUser() {
        const loginPageObject = new LoginPage(this.page);
        await loginPageObject.signUpLink.click();
        const basicUtilsObject = new BasicUtils();
        const randomFirstName = await basicUtilsObject.nameGenerator();
        await this.userFirstNameField.fill(randomFirstName);
        const randomLastName = await basicUtilsObject.nameGenerator();
        await this.userLastNameField.fill(randomLastName);
        const randomAddress = await basicUtilsObject.addressGenerator();
        await this.userAddressField.fill(randomAddress);
        const randomEmail = await basicUtilsObject.emailGenerator();
        await loginPageObject.userEmailField.fill(randomEmail);
        const randomPhoneNumber = await basicUtilsObject.numberGenerator();
        await this.userPhoneNumberField.fill(randomPhoneNumber);
        const randomPassword = await basicUtilsObject.numberGenerator();
        await this.userPasswordField.fill(randomPassword);
        await this.userConfirmPasswordField.fill(randomPassword);
        await this.signUpButton.click();
        await this.page.waitForTimeout(5000);
        await this.signInLink.click();
        await loginPageObject.userEmailField.fill(randomEmail);
        await loginPageObject.userPasswordField.fill(randomPassword);
        await loginPageObject.signInButton.click();
    }
}
export default Registration;