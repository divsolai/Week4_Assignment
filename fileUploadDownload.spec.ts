import { expect } from "@playwright/test";
import test from "@playwright/test";
import path from "path";

test("to verify the upload and download functionality",async({page})=>{
await page.goto("https://www.leafground.com/file.xhtml");

await page.getByRole("button", { name: "Choose File", includeHidden: true }).first().setInputFiles(
  path.join(__dirname, "../../Data/image_0.jpg")
);
const fileName=page.locator("//span[@class='ui-fileupload-filename']")

await expect(fileName).toContainText("image_0");

console.log("upload is successful")

const fileDownloadPromise = page.waitForEvent("download");

    // Click the Download button to trigger the file download.
await page.locator("//span[text()='Download']").click();

    // Wait for the download event and retrieve the downloaded file object.
const fileDownloadRef = await fileDownloadPromise;

    // Save the downloaded file using its suggested filename.
await fileDownloadRef.saveAs(path.join(__dirname, `../../Download/${fileDownloadRef.suggestedFilename()}`)
    );

console.log("download is successful") ;   

const fileUploadPromise = page.waitForEvent("filechooser");

    // Click the first Choose files element to trigger the file chooser.
await page.locator("//span[text()='Choose']").last().click();

    // Wait for the filechooser event and retrieve the file chooser object.
const fileUploadRef = await fileUploadPromise;

    // Select the file to upload using the file chooser object.
await fileUploadRef.setFiles(path.join(__dirname, "../../Data/tester.png")
    );
await page.locator("//span[text()='Cancel']").click();

const fileUploadPromise1 = page.waitForEvent("filechooser");

await page.locator("//span[text()='Choose']").last().click();

    // Wait for the filechooser event and retrieve the file chooser object.
const fileUploadRef1 = await fileUploadPromise1;

    // Select the file to upload using the file chooser object.
await fileUploadRef1.setFiles(path.join(__dirname, "../../Data/tester.png"));

const uploadButton=page.locator("//span[text()='Upload']").last();

await expect(uploadButton).toBeVisible();

await uploadButton.click();

await page.waitForTimeout(5000);

})