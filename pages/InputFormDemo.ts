import {Page, expect, Locator} from '@playwright/test'   
import { user } from '../test-data/user'

export class InputFormDemo{
    readonly page: Page
    readonly locateInput: Locator
    readonly nameField: Locator
    readonly emailField: Locator
    readonly passField: Locator
    readonly companyField: Locator
    readonly webField: Locator
    readonly countryField: Locator
    readonly cityField: Locator
    readonly addOneField: Locator
    readonly addTwoField: Locator
    readonly stateField: Locator
    readonly zipField: Locator
    readonly submitButton: Locator
    readonly successMessage: Locator;
    constructor(page: Page){
        this.page = page
        this.locateInput = page.getByRole('link', {name: 'Input Form Submit'})
        this.nameField = page.locator('#name')
        this.emailField = page.locator('#inputEmail4')
        this.passField = page.locator('#inputPassword4')
        this.companyField = page.locator('#company')
        this.webField = page.locator('#websitename')
        this.countryField = page.locator('select[name="country"]');
        this.cityField = page.locator('#inputCity')
        this.addOneField = page.locator('#inputAddress1')
        this.addTwoField = page.locator('#inputAddress2')
        this.stateField = page.locator('#inputState')
        this.zipField = page.locator('#inputZip')
        this.submitButton = page.getByRole('button', {name: 'Submit'})
        this.successMessage = page.getByText(
            "Thanks for contacting us, we will get back to you shortly."
        );

    }

    async open(){
        await this.page.goto('https://www.lambdatest.com/selenium-playground/')
        await this.locateInput.click()
        await this.page.waitForLoadState('load')
        await this.page.waitForTimeout(1000)
    }
    async fillForm(data: typeof user){
    
        await this.nameField.fill(data.Name);
        await this.emailField.fill(data.Email);
        await this.passField.fill(data.Password);
        await this.companyField.fill(data.Company);
        await this.webField.fill(data.Website);
        await this.countryField.selectOption({ label: data.Country });
        await this.cityField.fill(data.City);
        await this.addOneField.fill(data.Address_1);
        await this.addTwoField.fill(data.Address_2);
        await this.stateField.fill(data.State);
        await this.zipField.fill(data.Zip_Code);    
    }

    async submitForm(){
        await this.submitButton.click()
    }

    async expectValidation() {
        const validationMessage = await this.nameField.evaluate(
            (element: HTMLInputElement) => element.validationMessage
        );
        expect(validationMessage.toLowerCase().includes("fill")).toBeTruthy();
    }

    async expectSuccessMessage() {
        await expect(this.successMessage).toBeVisible();
    }

}