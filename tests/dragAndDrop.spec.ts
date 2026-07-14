import { test } from "../lambdatest-setup";
import { DragAndDrop } from "../pages/DragAndDrop";

test('Drag default - 15 slider and assert', async({page}) => {
    const dragSlider = new DragAndDrop(page)

    await dragSlider.open()
    await dragSlider.expectSliderValue("15")
    await dragSlider.moveSlider(95)
    await dragSlider.expectSliderValue("95")
    await dragSlider.expectDisplayedValue("95")
})  