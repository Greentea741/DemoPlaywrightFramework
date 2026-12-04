// import   

// export async function readExcel(
//   filepath : String ,
//   sheetName : String
// ):Promise<any[][]>
//   {
//     let book = new ;
//     await book.xlsx.readFile(filepath);
//     let sheet = await book.getWorksheet(sheetName);

//     // Now read the data
//     let data:any[][] = [];

//     sheet?.eachRow((row)=>{
//       let rowData:any[] = [];
//       row.eachCell((cell)=>{
//         rowData.push(cell.value);
//       })
//       data.push(rowData);

//     })

//     return data ;

// //   }