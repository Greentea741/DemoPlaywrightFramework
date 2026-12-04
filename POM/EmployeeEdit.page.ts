import {Locator, Page} from "@playwright/test";
import path from "path";

class EmpEditandsave{

     page:Page
     SearchPage:Locator
     EmpSearch:Locator
     SearchBtn:Locator
     EditBtn:Locator
     GenderRadioBtn:Locator
     DLNumber:Locator
     SaveEditDetails:Locator


    constructor(page:Page){

        this.page=page
        this.SearchPage=page.locator("(//a[@class='oxd-topbar-body-nav-tab-item'])[1]")
        this.EmpSearch=page.locator("(//input[@placeholder='Type for hints...'])[1]")
        this.SearchBtn=page.locator("//button[@type='submit']")
        this.EditBtn=page.locator("(//div[@class='oxd-table-row oxd-table-row--with-border oxd-table-row--clickable'])[1]/div[9]/div[1]/button[@class='oxd-icon-button oxd-table-cell-action-space'][1]")
        this.GenderRadioBtn=page.locator("(//span[@class='oxd-radio-input oxd-radio-input--active --label-right oxd-radio-input'])[2]")
        this.DLNumber=page.locator("(//input[@class='oxd-input oxd-input--active'])[4]")
        this.SaveEditDetails=page.locator("(//button[@class='oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space'])[2]")


    }
    async EditDetailsMethod(EmployeeName:string,DLNumber:string){

await this.SearchPage.click()
await this.EmpSearch.fill(EmployeeName)
await this.SearchBtn.click()
await this.EditBtn.click()
await this.DLNumber.fill(DLNumber)
await this.GenderRadioBtn.click()
await this.SaveEditDetails.click()

    }
  }

  export default EmpEditandsave