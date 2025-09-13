import { test, expect } from '@playwright/test';
import { LoginPage } from './Pages/LoginPage';
import { MainPage } from './Pages/MainPage';
import { LogoutPage } from './Pages/LogoutPage';



//Testing login as a part of smoke testing


test.skip('Testing Login functionality @smoke', async({page})=>{

const loginpage=new LoginPage(page);

await loginpage.goToLoginPage();

await loginpage.validUsername();

await loginpage.validPassword();

await loginpage.loginBtn();

})

//testing the main page

test.beforeEach(async({page})=>{

  const loginpage=new LoginPage(page);

  await loginpage.goToLoginPage();

await loginpage.validUsername();

await loginpage.validPassword();

await loginpage.loginBtn();

})


//testing the main page

test('Mainpage', async({page})=>{
  const mainpage=new MainPage(page);

  await mainpage.adminAndJobs();

  await mainpage.jobTitles();

  await mainpage.screenshot();
  
})


//testing Logout functionality

test('testing logout functionality', async({page})=>{

   const logoutpage=new LogoutPage(page);

   await logoutpage.profileClick();

   await logoutpage.logoutClick();
})



