
/* section 6 end to end is modified with the special locators 
- getByLabel, getByRole, getByText, getByPlaceholder
*/

import {expect, test} from '@playwright/test'

test('End2End flow', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");  
    
    await page.getByPlaceholder("email@example.com").fill('chvr@gmail.com');
    await page.getByPlaceholder('enter your passsword').fill('Abc@12345');

    await page.getByRole("button",{name:'Login'}).click();

    // using this as we waitfor later next lines using count which does not have autowait inbuilt 

    await page.locator("div.card-body").first().waitFor(); 
    const card_info =  page.locator("div.card-body");
    
    const count =   await card_info.count();
    console.log(count); //3
    
    await card_info.filter({hasText:'iphone 13 pro'}).getByRole('button',{name:' Add To Cart'}).click();
    
    await page.getByRole("listitem").getByRole("button",{name:'Cart'}).click();

    await page.locator("li.items").first().waitFor();
    
    await expect(page.getByText("iphone 13 pro")).toBeVisible();

    
 
//    await page.pause();

    await page.getByRole("button",{name:"Checkout"}).click();

    await page.locator("div input.text-validated").nth(0).fill("2345 5678 3456");

    await page.locator("select.input").first().selectOption("11");
    await page.locator("select.input").last().selectOption("17");

    await page.locator("div input[type=text]").nth(2).fill("Vineeth");

    await page.locator("[name=coupon]").fill("rahulshettyacademy");
    
    await page.getByText("Apply Coupon").nth(1).click();

    await expect(page.locator("[style*=green]")).toBeVisible();
    await page.getByPlaceholder("Select Country").pressSequentially("ind");

    await page.getByText("India ").nth(1).click();   

    await page.getByText("Place Order").click();

    await expect(page.getByText("Thankyou for the order.")).toBeVisible();

    const OrderID = await page.locator(".em-spacer-1 [class*=ng]").textContent();

    console.log(OrderID);

    const OrderID1 = OrderID.split(" ")[2];
    console.log(OrderID1);
    await page.getByRole("button",{name:"ORDERS"}).click();

    await page.locator("tr.ng-star-inserted").first().waitFor();

    await page.locator("tr.ng-star-inserted").filter({hasText:OrderID1}).getByRole("button",{name:'View'}).click();

    
//    console.log(OrderID);
//    await page.pause();

})


