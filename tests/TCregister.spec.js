//import { test, expect } from '@playwright/test'
import { POManager } from '../pageobjects/POManger'
//import testData from '../utils/testfile.json' assert {type: 'json'}
import { customtest as test,expect } from '../fixture/testfixture'

/*test('register test', async ({ page }) => {

    const pomanager = new POManager(page)
    const homepage = pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerpage = pomanager.getRegistrationPage()
    await registerpage.registerUser(
        'peter', 'sam', 'france', 'meti', 'checil', '1111111', '44112233', '1234', 'pet01', 'asdf', 'asdf'
    )

    await registerpage.registerbuttonClick()
})

test('register test', async ({ page }) => {

    const pomanager = new POManager(page)
    const homepage = pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerpage = pomanager.getRegistrationPage()
    await registerpage.registerUser(
        'peter', 'sam', 'france', 'meti', 'checil', '1111111', '44112233', '1234', 'pet01', 'asdf', 'asdf'
    )

    await registerpage.registerbuttonClick()
})
    

for (const data of testData) {
    test(`register test ${data.username}`, async ({ page }) => {

        const pomanager = new POManager(page)
        const homepage = pomanager.getHomePage()
        await homepage.goTo()
        await homepage.clickOnRegisterLink()

        const registerpage = pomanager.getRegistrationPage()
        await registerpage.registerUser(
            data.firstname,
            data.lastname,
            data.address,
            data.city,
            data.state,
            data.zipcode,
            data.phonenumber,
            data.ssn,
            data.username,
            data.password,
            data.confirmpassword
        )

        await registerpage.registerbuttonClick()
        await page.waitForTimeout(2000)
    })
}
    */


    test('register test', async ({ page ,testdataForregistration}) => {

        const pomanager = new POManager(page)
        const homepage = pomanager.getHomePage()
        await homepage.goTo()
        await homepage.clickOnRegisterLink()

        const registerpage = pomanager.getRegistrationPage()
        await registerpage.registerUser(
            testdataForregistration.firstname,
            testdataForregistration.lastname,
            testdataForregistration.address,
            testdataForregistration.city,
            testdataForregistration.state,
            testdataForregistration.zipcode,
            testdataForregistration.phonenumber,
            testdataForregistration.ssn,
            testdataForregistration.username,
            testdataForregistration.password,
            testdataForregistration.confirmpassword
        )

        await registerpage.registerbuttonClick()
        await page.waitForTimeout(2000)
    })



