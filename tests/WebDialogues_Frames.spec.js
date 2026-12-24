
// assertion - toBeVisible and toBeHidden and handling java based alert 

const {test, expect} = require('@playwright/test')

test('toBeVisible_toBeHidden', async({page})=>
{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await page.pause();

    await expect(page.locator('#displayed-text')).toBeVisible();

    await page.locator('#hide-textbox').click();

    await expect(page.locator('#displayed-text')).toBeHidden();

    page.on('dialog',dialogue=>dialogue.accept());

    await page.locator('#confirmbtn').click();

//    await page.pause();

})


test.only('framesConcept', async({page})=>

{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    const frame = page.frameLocator('[name="iframe-name"]');

    await frame.locator('li [href*="lifetime-access"]:visible').click();

    const text = await frame.locator('div.text h2').textContent();
    console.log(text.split(" ")[1]);
   


})