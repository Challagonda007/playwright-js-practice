const {test,expect,request} = require('@playwright/test')

let token;
const apiPayload = {userEmail: "chvr@gmail.com", userPassword: "Abc@12345"}; 
test.beforeAll(async()=>
{
    const apiContext  = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:apiPayload})

    expect(loginResponse.ok()).toBeTruthy();

    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);
}),

test('test_function',async({page})=>
{
    page.addInitScript(value=>
    {
        window.localStorage.setItem('token',value);
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    
    
    
}

)