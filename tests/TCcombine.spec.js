  import { POManager } from '../pageobjects/POManger'
    import { customtest as test,expect } from '../fixture/testfixture'

test.describe.parallel('test combine',()=>
{


test('registertest@sanity', async ({ page ,testdataForregistration}) => {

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


  
    
     test('logintest@sanity@regression', async ({ page ,testdataForregistration}) => {
    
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
    })