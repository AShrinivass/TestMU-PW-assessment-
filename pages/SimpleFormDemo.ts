import {Page, expect, Locator} from "@playwright/test"

export class SimpleFormDemo{
    readonly page: Page
    readonly locateSimpleFormDemo: Locator
    readonly locateInput: Locator
    readonly locateGetChecked: Locator
    readonly locateYourMessage: Locator
    constructor(page: Page){
        this.page = page
        this.locateSimpleFormDemo = page.getByRole('link', {name: "Simple Form Demo"})
        this.locateInput = page.getByPlaceholder('Please enter your Message')
        this.locateGetChecked = page.getByRole('button', {name:'Get Checked Value'})
        this.locateYourMessage = page.locator('#message')
    }

    async open() {
        await this.page.goto('https://www.lambdatest.com/selenium-playground/')
        await this.locateSimpleFormDemo.click()
        await this.page.waitForLoadState('load')
        await this.page.waitForTimeout(1000)
    }

    async enterMessage(message: string) {
        await this.locateInput.fill(message)
    }

    async submitMessage() {
        await this.locateGetChecked.click()
    }

    async expectMessage(message: string) {
        await expect(this.locateYourMessage).toHaveText(message)
    }

    async expectOnPage() {
        await expect(this.page).toHaveURL(/simple-form-demo/)
    }
}