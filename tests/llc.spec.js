import { test, expect } from '@playwright/test';

test('Playwright Special locators', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
   
    // 5 seconds default timeout for expect assertions - {timeout:10000} Step level
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10_000});
    await page.getByRole("link",{name: "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
});

test('Playwright Test level timeout', async ({page}) => {

    test.setTimeout(60000); //test level - total runtime wait, default=30s
    const slowExpect = expect.configure({timeout: 9000}); //Test Level assertion timeout, default=5s
    page.setDefaultTimeout(10000); // Test Level - Action Timeout, default =0s
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
   
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    await page.getByRole("link",{name: "Shop"}).click({timeout:15000});
    await slowExpect(page.locator(".my-4").first()).toContainText("Shop");

    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
});
