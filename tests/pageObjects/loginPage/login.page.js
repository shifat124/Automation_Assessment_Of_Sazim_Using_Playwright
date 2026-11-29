import TestConfig from '../../../testConfig';
import LoginData from '../../../tests/data/loginData/login.data.json' assert { type: 'json' };
class LoginPage {
    constructor(page) {
        this.page = page;
        this.userEmailField = page.locator('input[name="email"]');
        this.userPasswordField = page.locator('input[name="password"]');
        this.signInButton = page.locator('button[type="submit"]');
        this.emptyFieldEmailErrorMessage = page.locator('body > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > form:nth-child(1) > div:nth-child(1) > div:nth-child(3)');
        this.emptyFieldPasswordErrorMessage = page.locator('body > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > form:nth-child(1) > div:nth-child(2) > div:nth-child(3)');
        this.signUpLink = page.getByRole('link', { name: 'Sign Up' });
    }
    async hitUrl() {
        const testConfigPageObject = new TestConfig();
        await this.page.goto(testConfigPageObject.baseUrl);
    }
    async login(useremail, password) {
        await this.userEmailField.fill(useremail);
        await this.userPasswordField.fill(password);
        await this.signInButton.click();
    }
    async emptyFieldErrorMessageValidation() {
        await this.signInButton.waitFor({ state: 'visible' });
        await this.signInButton.click();
        const emailErrorMessageVisible = await this.emptyFieldEmailErrorMessage.isVisible();
        const passwordErrorMessageVisible = await this.emptyFieldPasswordErrorMessage.isVisible();
        if (emailErrorMessageVisible === true && passwordErrorMessageVisible === true) {
            return true;
        }
        else {
            return false;
        }
    }
    async invalidEmailValidation(useremail) {
        await this.userEmailField.fill(useremail);
        await this.signInButton.click();
        const invalidEmailMessageText = await this.emptyFieldEmailErrorMessage.textContent();
        console.log('invalidEmailMessageText', invalidEmailMessageText);
        if (invalidEmailMessageText === LoginData.invalid_email_error_message) {
            return true;
        }
        else {
            return false;
        }
    }
}
export default LoginPage;