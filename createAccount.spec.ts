import test from "@playwright/test";
import login from "../../Data/login.json"
import accountDetails from "../../Data/accountDetails.json"

import fs from "fs";

import {parse} from "csv-parse/sync"

const csvData=fs.readFileSync("Data/details.csv","utf-8")

const csvRecords:any=parse(csvData,{
    columns:true,
    skip_empty_lines:true
})

for(let i=0;i<accountDetails.length;i++)
{
  test(`to create the account ${i+1}`,async({page})=>{
//data from login.json
    await page.goto(login.url);
    await page.locator("//input[@id='username']").fill(login.username); 
    await page.getByLabel("Password").fill(login.password);
    await page.getByRole("button", { name: "Login" }).click();

    await page.getByText("CRM/SFA").click();
    await page.locator("//a[text()='Create Account']").click();

    //data from accountDetails.json
    await page.locator("//input[@id='accountName']").fill(accountDetails[i].Account);
    await page.locator("#groupNameLocal").fill(accountDetails[i]?.["Local Name"]??"");
    await page.locator("#dataSourceId").selectOption(accountDetails[i]?.["Source"]??"");

    //data from details.csv
    await page.locator("#officeSiteName").fill(csvRecords[i]?.["Site Name"] ?? "");
    await page.locator("textarea[name='description']").fill(csvRecords[i]?.["Description"] ?? "");
    await page.locator("textarea[name='importantNote']").fill(csvRecords[i]?.["Important Note"] ?? "");

    await page.getByRole("button",{name:"Create Account"}).click();
    await page.waitForTimeout(5000)
})
}
