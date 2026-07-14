import { test } from "../lambdatest-setup";
import { InputFormDemo } from "../pages/InputFormDemo";
import { user } from "../test-data/user";

test.describe("Input Form Submit", () => {

    test("Should display validation when submitting an empty form", async ({ page }) => {
        const inputForm = new InputFormDemo(page);
        await inputForm.open();
        await inputForm.submitForm();
        await inputForm.expectValidation();
    });

    test("Should submit the form successfully", async ({ page }) => {
        const inputForm = new InputFormDemo(page);
        await inputForm.open();
        await inputForm.fillForm(user);
        await inputForm.submitForm();
        await inputForm.expectSuccessMessage();
    });

});