import { POManager } from '../pageobjects/POManger'
import { customtest as test,expect } from '../fixture/testfixture'

 test('register test', async ({ page ,testdataForregistration}) => {

        const pomanager = new POManager(page)
        const homepage = pomanager.getHomePage()
        await homepage.goTo()
    
         const loginpage=pomanager.getLoginPage()
        loginpage.loginToApplication(
            testdataForregistration.username,
            testdataForregistration.password
        )
    

        

        await page.waitForTimeout(2000)
    })
