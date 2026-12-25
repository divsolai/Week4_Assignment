import test, { expect } from "@playwright/test";

test("validate the alert",async({page})=>{
await page.goto("https://leafground.com/alert.xhtml");
await expect(page).toHaveURL("https://leafground.com/alert.xhtml");
await page.locator("//h5[text()='Sweet Alert (Simple Dialog)']/following-sibling::button").click();
const modalMessage = page.getByText("You have clicked and open a dialog that can be inspectable.");
await expect(modalMessage).toBeVisible();
const dismissButton= page.locator("//span[text()='Dismiss']");
await expect(dismissButton).toBeVisible();
await dismissButton.click();
await expect(dismissButton).toBeHidden();
await page.waitForTimeout(5000);
await page.locator("//h5[text()='Sweet Modal Dialog']/following-sibling::button").click();
await expect(page.getByText("Modal Dialog (Sweet Alert)")).toBeVisible();
const modalMessage1 = page.getByText("Unless you close this, you cannot interact with other element. But am inspectable !");
await expect(modalMessage1).toBeVisible();
await page.getByRole("button",{name:"Close"}).click();
await page.locator("//span[text()='Modal Dialog (Sweet Alert)']/following-sibling::a").click();
await expect(modalMessage).toBeHidden();
await page.waitForTimeout(5000);
await page.locator("//h5[text()='Sweet Alert (Confirmation)']/following-sibling::button").click();
const confirmMessage = page.getByText("Are you sure you want to proceed?");
await expect(confirmMessage).toBeVisible();
await page.getByRole("button", { name: "No" }).click();
await page.locator("//h5[text()='Sweet Alert (Confirmation)']/following-sibling::button").click()
await page.getByRole("button", { name: "Yes" }).click();
await page.waitForTimeout(5000);
await page.locator("//h5[text()='Minimize and Maximize']/following-sibling::button").click();
const minmaxmessage=page.getByText("I am Sweet Alert and can be maximized or minimized. By the way, am not a new window.");
expect(minmaxmessage).toBeVisible();
await page.getByRole("button",{name:"Close"}).click();
await page.waitForTimeout(5000);
})