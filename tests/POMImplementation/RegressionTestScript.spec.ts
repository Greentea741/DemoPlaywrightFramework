import {expect, test} from "@playwright/test";
import Login from "../../POM/Login.page"
import EmpCreation from "../../POM/EmployeeCreation.page";
import data from "../../TestData/Login.json"
import data2 from "../../TestData/Empcreate.json"
import data3 from"../../TestData/EmpEdit.json"
import EmpEditandsave from "../../POM/EmployeeEdit.page";

test("Regression Test Scenario2",async({page})=>{
    
    for (let d of data.valid){
      let Loginpage = new Login(page);
await page.screenshot({path:"screenshots/login.png"})
    let url = d.url;
    let usname = d.Username;
    let Pass = d.Password;

    await Loginpage.loginMehthod(url,usname,Pass);

    
  }
  
    let title=await page.title()
    await expect(title).toContain("OrangeHRM")
    console.log("Title matched");
//     for (let d2 of data2.FirstEmployeeDetails){
//     let EmpCreationPage=new EmpCreation(page)
// await page.screenshot({path:"screenshots/PIM.png"})
//     console.log("clicked on PIM button");
// await page.screenshot({path:"screenshots/EmpDataEntry.png"})
//     let EmpFirstName=d2.FirstName
//     let EmpMiddleName=d2.MiddleName
//     let EmpLastName=d2.LastName
// await page.screenshot({path:"screenshots/EmpDataCreation.png"})



//   await EmpCreationPage.Employeecreation(EmpFirstName,EmpMiddleName,EmpLastName)
//   }
//     for (let d3 of data3.SearchEmployeeDetails){
//     let EmpEditingPage=new EmpEditandsave(page)
//     await page.screenshot({path:"screenshots/Editpage.png"})
//     let EmpSearch=d3.EmployeeName
//     let DLNumber=d3.DLNumber
//     await EmpEditingPage.EditDetailsMethod(EmpSearch,DLNumber)

// }
})
