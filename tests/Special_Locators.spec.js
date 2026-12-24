// section 7

import {test} from '@playwright/test'
import { link } from 'node:fs';

test("special_locators", async({page})=>
{
   await page.goto("https://rahulshettyacademy.com/angularpractice/");
   await page.getByPlaceholder("Password").fill("Abc@12345");
   await page.getByLabel("Check me out if you Love IceCreams!").check();
   await page.getByLabel("Gender").selectOption("Female");
   await page.getByLabel("Student").click();

   await page.getByRole("button",{name:'Submit'}).click();
   await page.getByText(" The Form has been submitted successfully!.").click();

   await page.getByRole("link",{name:'Shop'}).click();

   await page.locator("div.card").filter({hasText:'Blackberry'}).getByRole("button").click();
}



)