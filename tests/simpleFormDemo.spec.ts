import { test } from "../lambdatest-setup";
import { SimpleFormDemo } from "../pages/SimpleFormDemo";

test('Simple Form demo test scenario', async({page}) => {
  const simpleForm = new SimpleFormDemo(page)
  const message = "Welcome to TestMu AI assessment by Shrinivas";
  
  await simpleForm.open()
  await simpleForm.expectOnPage()
  await simpleForm.enterMessage(message)
  await simpleForm.submitMessage()
  await simpleForm.expectMessage(message)
})