import { expect } from "@playwright/test";
import test from "@playwright/test";
test("To test the multiple windows",async({page,context})=>{
await  page.goto("https://www.amazon.in/");
await  page.getByRole("searchbox",{name:"Search Amazon.in"}).fill("Mobiles");
await page.locator("#nav-search-submit-button").click();
const newP=context.waitForEvent("page");
await page.locator("[class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']").first().click();
const newWindow=await newP;
await newWindow.waitForLoadState();
await newWindow.getByRole("link",{name:'Laptops & Accessories'}).click();
await expect(newWindow).toHaveTitle("Shop Electronics: Massive 70% Discounts on Top Brands | Amazon.in");
await page.bringToFront();
await  page.getByRole("searchbox",{name:"Search Amazon.in"}).fill("Home Appliances");
await page.locator("#nav-search-submit-button").click();
await expect(page).toHaveTitle("Amazon.in : Home Appliances");
await page.waitForTimeout(5000);

})