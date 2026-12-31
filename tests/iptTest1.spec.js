import {test} from '@playwright/test'

test('task1', async({page})=>{
    //task1
    // await page.goto('https://www.myntra.com/boy-tshirts')
    // const total = page.locator("//li[@class='product-base']")
    // console.log(await total.count())

    //task2
    await page.goto('https://www.myntra.com/boy-tshirts')
    const price = page.locator("//li[@class='product-base']/descendant::span[@class='product-discountedPrice']")

    const allPrice = await price.allTextContents()
    console.log(allPrice)

    var allNum = allPrice.map((val)=>{
        const value = val.replace(/Rs\.|\s|,/g,"");
        return Number(value)
    })
    console.log("All Price : ",allNum)

    const mini=Math.min(...allNum)
    console.log("minimum value in the product : ",mini)

    //task3
    //await page.goto('https://www.myntra.com/boy-tshirts')

    const title = await page.locator(`//li[@class="product-base"]//span[@class="product-discountedPrice" and
    normalize-space()="Rs. ${mini}"]/ancestor::div/h3[@class="product-brand"]`).first().textContent();
    console.log(title);
    
})


console.log("Hello everyone")
console.log("123456789")