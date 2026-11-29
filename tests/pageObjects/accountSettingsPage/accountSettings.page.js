import MyProductsPage from '../../../tests/pageObjects/myProductsPage/myProducts.page';
import LoginPage from '../../../tests/pageObjects/loginPage/login.page';
import LoginData from '../../../tests/data/loginData/login.data.json' assert { type: 'json' };
import AccountSettingsData from '../../../tests/data/accountSettingsData/accountSettings.data.json' assert { type: 'json' };
import BasicUtils from '../../../tests/utils/basic.utils';
class AccountSettings {
    constructor(page) {
        this.page = page;
        this.accountSettingsTab = page.locator('//a[normalize-space()="Account Settings"]');
        this.firstNameField = page.locator('input[name="first_name"]');
        this.lastNameField = page.locator('input[name="last_name"]');
        this.addressField = page.locator('input[name="address"]');
        this.emailField = page.locator('input[name="email"]');
        this.phoneField = page.locator('input[name="phone_number"]');
        this.updateButton = page.locator('button[type="submit"]');
        this.invalidEmailErrorMessage = page.locator('.ui.pointing.prompt.label');
        this.invalidPhoneNumberErrorMessage = page.locator('.ui.pointing.prompt.label');
    }
    async updateAccountSettings() {
        const loginPageObject = new LoginPage(this.page);
        await loginPageObject.login(LoginData.valid_email, LoginData.valid_password);
        await this.accountSettingsTab.click();
        const basicUtilsObject = new BasicUtils();
        const randomFirstName = await basicUtilsObject.nameGenerator();
        await this.firstNameField.fill(randomFirstName);
        const randomLastName = await basicUtilsObject.nameGenerator();
        await this.lastNameField.fill(randomLastName);
        const randomAddress = await basicUtilsObject.addressGenerator();
        await this.addressField.fill(randomAddress);
        const randomEmail = await basicUtilsObject.emailGenerator();
        await this.emailField.fill(randomEmail);
        const randomPhoneNumber = await basicUtilsObject.numberGenerator();
        await this.phoneField.fill(randomPhoneNumber);
        await this.updateButton.click();
        const myProductsPageObject = new MyProductsPage(this.page);
        await myProductsPageObject.myProductsTab.click();
        await this.accountSettingsTab.click();
        const updatedFirstName = await this.firstNameField.inputValue();
        const updatedLastName = await this.lastNameField.inputValue();
        const updatedAddress = await this.addressField.inputValue();
        const updatedEmail = await this.emailField.inputValue();
        const updatedPhoneNumber = await this.phoneField.inputValue();
        if ((updatedFirstName === randomFirstName) && (updatedLastName === randomLastName) && (updatedAddress === randomAddress) && (updatedEmail === randomEmail) && (updatedPhoneNumber === randomPhoneNumber)) {
            return true;
        }
        else {
            return false;
        }
    }
    async invalidEmailValidation(useremail) {
        const loginPageObject = new LoginPage(this.page);
        await loginPageObject.login(LoginData.valid_email, LoginData.valid_password);
        await this.accountSettingsTab.click();
        await this.emailField.fill(useremail);
        await this.updateButton.click();
        const invalidEmailMessageText = await this.invalidEmailErrorMessage.textContent();
        console.log('invalidEmailMessageText', invalidEmailMessageText);
        if (invalidEmailMessageText === LoginData.invalid_email_error_message) {
            return true;
        }
        else {
            return false;
        }
    }
    async invalidPhoneNumberValidation() {
        const loginPageObject = new LoginPage(this.page);
        await loginPageObject.login(LoginData.valid_email, LoginData.valid_password);
        await this.accountSettingsTab.click();
        await this.phoneField.fill(AccountSettingsData.invalid_phone_number);
        await this.updateButton.click();
        const invalidPhoneNumberMessageText = await this.invalidPhoneNumberErrorMessage.isVisible();
        if (invalidPhoneNumberMessageText === true) {
            return true;
        }
        else {
            return false;
        }
    }
}
export default AccountSettings;