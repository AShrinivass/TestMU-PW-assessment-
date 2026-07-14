import {Page, expect, Locator} from '@playwright/test'   


export class DragAndDrop{
    readonly page: Page
    readonly locateThumb: Locator
    readonly locateDragAndDrop: Locator
    readonly locateUpdatedValue: Locator
    constructor(page:Page){
        this.page = page
        this.locateDragAndDrop = page.getByRole('link', {name: 'Drag & Drop Sliders'})
        this.locateThumb = page.locator('input[type="range"]').nth(2)
        this.locateUpdatedValue = page.locator('#rangeSuccess')

    }
    async open(){
        await this.page.goto('https://www.lambdatest.com/selenium-playground/')
        await this.locateDragAndDrop.click()
        await this.page.waitForLoadState('load')
        await this.page.waitForTimeout(1000)
    }
    
    async moveSlider(targetValue: number) {
        await this.locateThumb.fill(targetValue.toString());
        await this.locateThumb.evaluate(e => e.dispatchEvent(new Event('input', { bubbles: true })));
        await this.locateThumb.evaluate(e => e.dispatchEvent(new Event('change', { bubbles: true })));
    }

    async expectSliderValue(value: string){
        await expect(this.locateThumb).toHaveValue(value)
    }
     async expectDisplayedValue(value: string) {
        await expect(this.locateUpdatedValue).toHaveText(value);
    }
}