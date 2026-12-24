
// section 9 - assignment 2

import {expect, test} from '@playwright/test'
import { timeout } from '../playwright.config';


// testData
const BASE_URL ='https://eventhub.rahulshettyacademy.com'; 
const userName = 'chvr@gmail.com';
const password = 'Abc@12345';


//helper function
async function loginAndGoToBooking(page) {
    
    await page.goto(`${BASE_URL}/login`);
    await page.locator('#email').fill(userName);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button',{name:'Sign In'}).click();

    await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();

}


test('Book first event with 1 ticket(default)',async({page})=>
{
    // login
    await loginAndGoToBooking(page);

    await page.goto(`${BASE_URL}/events`);

    const first_card = page.getByTestId('event-card').first();
    
    await expect(first_card).toBeVisible();
    
    await first_card.getByTestId('book-now-btn').click();

    await page.getByLabel('Full Name').fill('Nandu');

    await page.getByPlaceholder('you@email.com').fill(userName);

    await page.locator('[name=phone]').fill('9012563478');  

    await page.getByRole('button',{name:'Confirm Booking'}).click();

    // verify booking 

    await page.getByRole('button',{name:'View My Bookings'}).click();

    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    const card = page.getByTestId('booking-card');

    await card.first().getByText('View Details').click();

    await expect (page.getByText('Booking Information')).toBeVisible();

    const bookingRef = await page.locator('div.items-center span.font-mono').innerText();
    
    const eventTitle = await page.locator('.space-y-3').getByText('Dilli').innerText();
    console.log(bookingRef);
    console.log(eventTitle);

    expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

    await page.getByTestId('check-refund-btn').click();

    await expect(page.locator('#refund-spinner')).toBeVisible({timeout:8000});
    await expect(page.locator('#refund-spinner')).not.toBeVisible({timeout:6000});

    const refund = page.getByTestId('refund-result');
    
    await expect(refund).toContainText('Eligible for refund.');

    await expect(refund).toContainText(' Single-ticket bookings qualify for a full refund.');

}



)

test('Group ticket booking is NOT eligible for refund',async({page})=>
{
    // login
    await loginAndGoToBooking(page);

    await page.goto(`${BASE_URL}/events`);

    const first_card = page.getByTestId('event-card').first();
    
    await expect(first_card).toBeVisible();
    
    await first_card.getByTestId('book-now-btn').click();

    await page.getByRole('button',{name:'+'}).click();

    await page.getByRole('button',{name:'+'}).click();

    await expect(page.locator('#ticket-count')).toHaveText('3');

    await page.getByLabel('Full Name').fill('Nandu');

    await page.getByPlaceholder('you@email.com').fill(userName);

    await page.locator('[name=phone]').fill('9012563478');  

    await page.getByRole('button',{name:'Confirm Booking'}).click();

    // verify booking 

    await page.getByRole('button',{name:'View My Bookings'}).click();

    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    const card = page.getByTestId('booking-card');

    await card.first().getByText('View Details').click();

    await expect (page.getByText('Booking Information')).toBeVisible();

    const bookingRef = await page.locator('div.items-center span.font-mono').innerText();
    
    const eventTitle = await page.locator('.space-y-3').getByText('Dilli').innerText();
    console.log(bookingRef);
    console.log(eventTitle);

    expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

    await page.getByTestId('check-refund-btn').click();

    await expect(page.locator('#refund-spinner')).toBeVisible({timeout:8000});
    await expect(page.locator('#refund-spinner')).not.toBeVisible({timeout:6000});

    const refund = page.getByTestId('refund-result');
    
    await expect(refund).toContainText('Not eligible for refund.');

    await expect(refund).toContainText(' Group bookings (3 tickets) are non-refundable.');

}



)