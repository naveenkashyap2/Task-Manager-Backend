

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "data", "task.json");

// -------------------- Read Tasks --------------------
export const readTasks = () => {
  try {
    ensureFileExists();

    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data || "[]");
  } catch (error) {
    console.error("Error reading tasks:", error);
    return [];
  }
};

// -------------------- Write Tasks --------------------
export const writeTasks = (tasks) => {
  try {
    ensureFileExists();

    fs.writeFileSync(
      filePath,
      JSON.stringify(tasks, null, 2),
      "utf-8"
    );
  } catch (error) {
    console.error("Error writing tasks:", error);
  }
};

// -------------------- Ensure File Exists --------------------
const ensureFileExists = () => {
  try {
    if (!fs.existsSync(filePath)) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, "[]", "utf-8");
    }
  } catch (error) {
    console.error("Error ensuring file exists:", error);
  }
};




































































































// import fs from 'fs'
// import path from 'path'
// import { fileURLToPath } from 'url'

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const filePath = path.join(__dirname, "data", "task.json");


// export const readTask = ()=>{
//  try{
//   ensureFileExists();
//   const data = fs.readFileSync(filePath, "utf-8");
//   return JSON.parse(data || "[]");

//  }catch(error){
//   console.error("Error rading tasks: " error);
//   return [];
//  }
// };


// export const writeTask = () =>{
//     try{
    
      
//         fs.writeFileSync(filePath,JSON.stringify(tasks,null,2), "utf-8");
    
//     }catch(){
//      console.error("Error writing tasks: " error);
//     }
// };



// const ensureFileExists =() =>{
//     try{
//         if(!fs.existsSync(filePath)){
//             fs.mkdirSync(path.dirname(filePath), {recursive: true});
//             fs.writeFileSync(filePath, "[]", "utf-8");
//         }
//     }catch(error){
//         console.error("Error ensuring file exists : " error);
//     }
// };