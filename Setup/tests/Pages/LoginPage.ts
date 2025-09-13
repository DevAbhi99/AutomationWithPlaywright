import { LoginLocators } from "../Locators/LoginLocators";
import { LoginData } from "../Data/LoginData";
import {type Page, type Locator} from '@playwright/test';



export class LoginPage{
    readonly page:Page;
    readonly usernameElement:Locator;
    readonly passwordElement:Locator;
    readonly loginElement:Locator;

    constructor(page:Page){
        this.page=page;
        this.usernameElement=this.page.locator(LoginLocators.username_xpath);
        this.passwordElement=this.page.locator(LoginLocators.password_xpath);
        this.loginElement=this.page.locator(LoginLocators.loginbtn_xpath)
    }

    url=LoginData.loginUrl;

    //Given the user is on the login page
     async goToLoginPage(){
   await this.page.goto(this.url);
    }

    //When the user puts valid username 
    async validUsername(){
      await this.usernameElement.click();

        await this.usernameElement.fill("Admin");


    }

    //When the user puts valid password
    async validPassword(){
         await this.passwordElement.click();

        await this.passwordElement.fill("admin123");
    }

    //When the user clicjs on login button

    async loginBtn(){
        await this.loginElement.click();

        console.log('The login flow is working as expected');
    }

}