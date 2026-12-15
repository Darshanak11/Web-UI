const{test, expect}=require('@playwright/test');

test('Login Automation', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    console.log('login page opened');
    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('SuperSecretPassword!');
    console.log('password filled');
    await page.locator('button[type="submit"]').click();
    console.log('login button clicked');
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    console.log('success message verified');
    await expect(page.locator('a[href="/logout"]')).toBeVisible();
    console.log('logout button verified');
    console.log('Login Automation Test Completed');
});

//  npx.cmd playwright test tests/loginpage/test.spec.js --project=chromium --headed
