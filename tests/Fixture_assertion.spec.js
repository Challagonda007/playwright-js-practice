
/* section_3 concepts are as follows
    
    browser,page fixture,getting the page title and its assertion, navigating to (website)
*/

// practise of browser,page fixture,getting the page title and its assertion, navigating to (website)

import {expect, test} from '@playwright/test'

test('browser_fixture',async({browser})=>
    {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/");
        const title = await page.title();
        console.log(title)
    }
),


/* Here we have used the page fixture so the playwright does this steps for us like
   invoking browser and create context & page and we just need to access it */

test('page_fixture',async({page})=>
    {
        // const context = await browser.newContext();
        // const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/");
        const title = await page.title();                   // to get the title of the tab/page name
        console.log(title)
       
        // assertion to check the web page title/tab title
        await expect(page).toHaveTitle("SDET, QA Automation & AI Testing Courses | Rahul Shetty Academy");
    }
)