import {Locator, Page} from "@playwright/test";
import path from "path";

class EmpCreation{

    page:Page
    PIMBtn:Locator
    AddEmp:Locator
    FName:Locator
    MName:Locator
    LName:Locator
    SaveBtn:Locator

    constructor(page:Page){

        this.page=page
        this.PIMBtn=page.locator('//span[contains(@class,"oxd-text oxd-text--span oxd-main-menu-item--name") and contains(.,"PIM")]')
        this.AddEmp=page.locator('//a[contains(@class,"oxd-topbar-body-nav-tab-item") and contains(.,"Add Employee")]')
        this.FName=page.locator('//input[contains(@class,"oxd-input oxd-input--active orangehrm-firstname") and contains(@name,"firstName")]')
        this.MName=page.locator('//input[contains(@class,"oxd-input oxd-input--active orangehrm-middlename") and contains(@name,"middleName")]')
        this.LName=page.locator('//input[contains(@class,"oxd-input oxd-input--active orangehrm-lastname") and contains(@name,"lastName")]')
        this.SaveBtn=page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space"]')
    }

    async Employeecreation(FirstName:string,MiddleName:string,LastName:string){

        await this.PIMBtn.click()
        await this.AddEmp.click()
        await this.FName.fill(FirstName)
        await this.MName.fill(MiddleName)
        await this.LName.fill(LastName)
        await this.SaveBtn.click()



}
}

export default EmpCreation