
/* section 5 concepts are covered as below 
    
    1. Radio buttons and assertions - Done
    2. checkboxes and assertions    - Done
    3. static dropdown              - Done
    4. blinktext feature presence   - Done
    5. ChildTab Handle              - Done
*/



import {expect, test} from '@playwright/test'

test('dropdown_radio_buttons', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    await page.locator("#username").fill("rahulshettyacademy");           
    await page.locator("[name='password']").fill("Learning@830$3mK2"); 
    

    // 1. radio buttons - click and assertions
    await page.locator(".checkmark").nth(1).click();                     // radio button clicking
    console.log(await page.locator(".checkmark").nth(1).isChecked());    // printing the status of raio button check/click
    await expect(page.locator(".checkmark").nth(1)).toBeChecked();       // checks automatically and fails the test if not checked as expecting here to be checked   
    await page.locator("#okayBtn").click();   
    
    // 2. check boxes - click/unclick/uncheck and assertions

    await page.locator("[name='terms']").click();
    await expect(page.locator("[name='terms']")).toBeChecked();
    console.log(await page.locator("[name='terms']").isChecked());
    await page.locator("[name='terms']").uncheck();
    expect(await page.locator("[name='terms']").isChecked()).toBeFalsy(); 
    console.log(await page.locator("[name='terms']").isChecked());

    // 3. dropdown selection
    await page.locator('select.form-control').selectOption("teach");


    // 4. blinking text presence feature
    await expect(page.locator("[href*=documents]")).toHaveAttribute('class','blinkingText');

    const [page1] = await Promise.all(
    [ context.waitForEvent('page'),
      page.locator("[href*=documents]").click()])
//    await page.pause();



    // 5.grab the text by trimming 

    const text = await page1.locator("p.red").textContent();
    console.log(text);

    const splitext = text.split("@")[1].split(" ")[0];
    console.log(splitext);

    await page.locator("#username").fill(splitext);

//    await page.pause();

//    await page.locator(".btn-md").click();       
})