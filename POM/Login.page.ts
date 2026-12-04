import {Locator, Page} from "@playwright/test";

class Login{

    page:Page
  txtUsername:Locator
  txtPassword:Locator
  BtnLogin:Locator

  constructor(page:Page){

this.page=page
this.txtUsername=page.getByPlaceholder("Username",{exact:true})
this.txtPassword=page.locator('//input[@placeholder="Password"]')
this.BtnLogin=page.locator('//button[@type="submit"]')

  }
   async loginMehthod(url:string,username:string,password:string){
    await this.page.goto(url);
    await this.txtUsername.fill(username);
    await this.txtPassword.fill(password);
    await this.BtnLogin.click();
  }

}

export default Login