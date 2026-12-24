
// section 9 - assignment 1

import {expect, test} from '@playwright/test'

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const userName = 'chvr@gmail.com';
const password = 'Abc@12345';

async function login(page) {
    await page.goto(`${BASE_URL}/login`);
    await page.getByLabel("email").fill(userName);
    await page.getByLabel('password').fill(password);
    await page.getByRole("button",{name:'Sign In'}).click();

    await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible({timeout:5000});

    

}

test('Event Creation flow', async({page})=>
{

// step 1:
    await login(page);

// step 2: event creation by form filling
    await page.goto(`${BASE_URL}/admin/events`);    

    const event_title = `Test ${Date.now()}`;

    await page.locator('#event-title-input').fill(event_title);

    await page.locator('#admin-event-form textarea').fill('This is the upcoming event of QA where we will discuss on the latest QA Trends right now going on');    

    await page.locator('#category').selectOption('Sports');

    await page.getByLabel('city').fill('Hyderabad');

    await page.getByLabel('venue').fill('lal bahadur stadium');

    await page.getByLabel('Event Date & Time').fill('2026-12-31T04:00');

    await page.getByLabel('Price ($)').fill('100');

    await page.getByLabel('Total Seats').fill('100');

    await page.getByRole('button',{name:'+ Add Event'}).click();

    await expect(page.getByText('Event created!')).toBeVisible();

    console.log(`Event created :${event_title}`);


    // capturing seats count before before booking event

    await page.goto(`${BASE_URL}/events`);  

    const event_card =  page.getByTestId('event-card');
    await expect (event_card.first()).toBeVisible({timeout:5000});

    const filtered_card = event_card.filter({hasText:event_title}).first();
    await expect(filtered_card).toBeVisible({timeout:5000});

    const countBeforeBooking =  parseInt(await filtered_card.getByText('seat').first().innerText());

    console.log(`Before booking count : ${countBeforeBooking}`);

    await filtered_card.getByTestId('book-now-btn').click();

    // Booking event by selecting the event - filling the form.

    const has_one = page.locator('#ticket-count');

    await expect(has_one).toHaveText('1');

    await page.getByLabel('Full Name').fill('Ramu');

    await page.locator('#customer-email').fill("Ramu@gmail.com");

    await page.getByPlaceholder('+91 98765 43210').fill('9034562345');

    await page.locator('[type="submit"]').click();

    const bookingref =  page.locator('.booking-ref');

    await expect(bookingref).toBeVisible();

    const bookingRef = (await bookingref.innerText()).trim();

    // verify my bookings

    await page.getByRole('button',{name:'View My Bookings'}).click();

    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    const Mybooking = page.locator('#booking-card');

    await expect(Mybooking.first()).toBeVisible();

    const filtered = Mybooking.filter({has:page.locator('.booking-ref',{hasText:bookingRef})});

    await expect(filtered).toBeVisible();
    await expect(filtered).toContainText(event_title);

    // verify total seats count after booking event 
   
    await page.goto(`${BASE_URL}/events`);

    await expect(event_card.first()).toBeVisible();

    const filterlast = event_card.filter({hasText:event_title});

    await expect(filterlast).toBeVisible();

    const CountAfterBooking = parseInt(await filterlast.getByText('seat').first().innerText());

    console.log(CountAfterBooking);

    
    expect(CountAfterBooking).toBe(countBeforeBooking-1);
})





