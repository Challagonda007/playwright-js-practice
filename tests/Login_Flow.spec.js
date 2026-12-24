/* section 4 concepts are covered as below 
    
    1.CSS Selector - 3 ways - 1. by id 2. by class 3. by attributes - Done
    2.fill input fields - fill - Done
    3. click buttons - click - Done
    4. capture content/text - textcontent - if based on CSS Selector 
       getting/highlighting multiple elements - use textcontent.first()/last() or nth(index) - Done
    5. assertion on capture content/text - Done
    6. capturing multiple/all text contents based on locator - alltextcontents - Done
    7 waits for alltextcontents as playwright not having built-in autowait for the alltextcontents - Done
    
*/

import {expect, test} from '@playwright/test'

test('login_fail_capture_errortext', async({browser})=>

{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    await page.locator("#username").fill("rahul");                 // 1. CSS using id fill input field
    await page.locator("[name='password']").fill("12345678");      // 2. CSS using attribute fill input field
    await page.locator(".btn-md").click();                         // 3. CSS using class and buton click

    const errorText = await page.locator("[style*='block']").textContent();
    console.log(errorText);

    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
}),

test.only('all_text_contents_indexing', async({browser})=>

{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    await page.locator("#username").fill("rahulshettyacademy");           
    await page.locator("[name='password']").fill("Learning@830$3mK2");      
    await page.locator(".btn-md").click();                         

//    console.log(await page.locator(".card-body a").first().textContent());
//    console.log(await page.locator(".card-body a").nth(1).textContent());

    await page.locator(".card-body a").first().waitFor();
    console.log(await page.locator(".card-body a").allTextContents());

   
})




