
// section 6 - content covered 

import {expect, test} from '@playwright/test'

test('End2End flow', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");  
    
    await page.locator("#userEmail").fill('chvr@gmail.com');
    await page.locator('[type=password]').fill('Abc@12345');

    await page.locator(".btn-block").click();

    // using this as we waitfor later next lines using count which does not have autowait inbuilt 

    await page.locator("div.card-body").first().waitFor(); 
    const card_info =  page.locator("div.card-body");
    const count =   await card_info.count();
    console.log(count); //3
    
    for(let i=0;i<count;i++)
    {   
        const text = await card_info.nth(i).locator("b").textContent();
        if(text == 'iphone 13 pro')
        {
            await card_info.nth(i).locator("text = ADD TO CART").click();
            break;
        }

           
    }

    await page.locator("li button.btn").nth(2).click();

    await page.locator("li.items").first().waitFor();
    
    const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();

    expect(bool).toBeTruthy();
 
//    await page.pause();

    await page.locator("[type='button']").nth(1).click();

    await page.locator("div input.text-validated").nth(0).fill("2345 5678 3456");

    await page.locator("select.input").first().selectOption("11");
    await page.locator("select.input").last().selectOption("17");

    await page.locator("div input[type=text]").nth(2).fill("Vineeth");

    await page.locator("[name=coupon]").fill("rahulshettyacademy");
    
    await page.locator("[type=submit]").click();

    await page.locator("[style*=green]").waitFor();

    await page.locator("[placeholder*= Country]").pressSequentially("ind");

    await page.locator("button.ta-item").first().waitFor();

    const droplist =  page.locator("button.ta-item");
    const dropcount = await droplist.count();

    console.log(dropcount); //3


    for(let j=0;j<dropcount;j++)
    {
        const droptext = await droplist.nth(j).textContent();

        if(droptext==' India')
        {
            await droplist.nth(j).click();
            break;
        }
    }

    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    const OrderID = await page.locator(".em-spacer-1 [class*=ng]").textContent();

    console.log(OrderID);

    const OrderID1 = OrderID.split(" ")[2];
    console.log(OrderID1);
    await page.locator("button[routerlink*=myorders]").click();

    await page.locator("tr.ng-star-inserted").first().waitFor();

    const eachrow = page.locator("tr.ng-star-inserted");

    const rowcount = await eachrow.count();

    for(let k=0;k<rowcount;k++)
    {
        const OID = await eachrow.nth(k).locator("th").textContent();
        
        if(OID == OrderID1)
        {
            await eachrow.nth(k).locator(".btn").first().click();
            break;
        }
    }
//    console.log(OrderID);
//    await page.pause();

})


