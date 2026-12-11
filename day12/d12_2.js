import{test, expect} from 'playwright/test';

test('Sample test', async({page}) => {

    await page.goto("www.google.com");
    let title = page.title();
    console.log(title);

});