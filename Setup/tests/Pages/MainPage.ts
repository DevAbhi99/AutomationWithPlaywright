import { MainpageLocators } from "../Locators/MainpageLocators";
import {type Page, type Locator} from '@playwright/test';
import { LoginPage } from "./LoginPage";


export class MainPage{

readonly page:Page;
readonly adminTabElement:Locator;
readonly jobsTabElement:Locator;
readonly jobsTitleElement:Locator;
//readonly jobsTabElement:Locator;

constructor(page:Page){
    this.page=page;
    this.adminTabElement=this.page.locator(MainpageLocators.Admin_xpath);
    this.jobsTabElement=this.page.locator(MainpageLocators.Job_xpath);
    this.jobsTitleElement=this.page.locator(MainpageLocators.Jobtitles_xpath);
}


//Given the user is already logged in
async login(){
    const loginpage=new LoginPage(this.page);


   loginpage.goToLoginPage();

    await loginpage.validUsername();

    await loginpage.validPassword();

    await loginpage.loginBtn();
}


//When the user clicks on the Admins tab and then the Job dropdown

async adminAndJobs(){

  await this.adminTabElement.click();
  await this.jobsTabElement.click();
}


//When the user clicks on the Job titles option

async jobTitles(){
  await  this.jobsTitleElement.click();
}

//then the user scrolls down and take screenshot

async screenshot(){

     await this.page.evaluate(()=>window.scrollBy(0,500))

     await this.page.screenshot({path:"../Setup/screenshot/Jobtitle.png", fullPage:true});
}

}