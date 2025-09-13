import { LogoutLocators } from "../Locators/LogoutLocators";
import {type Page, type Locator} from '@playwright/test';
import { LoginPage } from "./LoginPage";

export class LogoutPage{

readonly page:Page;
readonly profileTabElement:Locator;
readonly logoutBtnElement:Locator;
//readonly jobsTabElement:Locator;

constructor(page:Page){
    this.page=page;
    this.profileTabElement=this.page.locator(LogoutLocators.Profiletab_xpath);
    this.logoutBtnElement=this.page.locator(LogoutLocators.Logoutbtn_xpath);
}



//Given the user is already logged in
async login(){
    const loginpage=new LoginPage(this.page);

  await loginpage.goToLoginPage();

    await loginpage.validUsername();

    await loginpage.validPassword();

    await loginpage.loginBtn();
}

//When the user clicks on profile tab 

async profileClick(){
   await this.profileTabElement.click();
}

//When the user clicks on logoutbtn

async logoutClick(){

   await  this.logoutBtnElement.click();
}


async logoutmessage(){
    console.log('The user gets logged out successfully');
}

}