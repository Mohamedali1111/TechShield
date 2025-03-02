
const SimulationSchema=require ("../../Models/SqlSimulation")
const pool = require ("../../Databases/Mysql")
const path = require('path');
const fs = require('fs');
const Simulation = require("../../Models/SqlSimulation");

async function CreateSimulation(req,res){
    try{
    //create the new 
    //create the new object with the data 
    const Simulation =new SimulationSchema({userId:req.session.user.id,date:Date.now(),duration:1800,flag:null,level:"easy",passed:false,score:0});
    await Simulation.save();
    //create the database 
    await CreateNewDatabase(req);
    //save the current simulation id in the session 
    req.session.SqlSimulation={
        id:Simulation._id,
        level:"easy",
       
    }
    
    //response with the Registeration Page  
    res.redirect("/sqlsimulation/EasyLevel/register");

    }catch(error){
        console.log(`An error Happened : ${error.message}`);
        res.satus(500).message({message :"Internal Server Error "});
    }



}

async function CreateNewDatabase(req){
    const dbName = `user_${req.session.user.id}`;
 try{
    const db = await pool.getConnection();
    //delete the existing one 
    await db.query(`DROP DATABASE IF EXISTS \`${dbName}\``);
    //create new one 
    await db.query(`CREATE DATABASE \`${dbName}\``);

     // Select the new database
     await db.query(`USE \`${dbName}\``);
         // Create the users table
         await db.query(`
         CREATE TABLE users (
             id INT AUTO_INCREMENT PRIMARY KEY,
             username VARCHAR(255),
             email VARCHAR(255),
             password VARCHAR(255),
             address TEXT
         )
     `);

     console.log(`Created users table in ${dbName}`);

     setTimeout(() => {
        DeleteDb(dbName);
     }, 1800000);

     // Release the connection back to the pool
     db.release();
 }catch(error){
    console.log(`An error Happened in function CreateNewDatabase : ${error.message}`);
 }
   



}


async function DeleteDb(dbName){
  try{
    console.log(`Database ${dbName} has been deleted `)
    const db = await pool.getConnection();
    await db.query(`DROP DATABASE IF EXISTS \`${dbName}\``);
    db.release();
  }catch(error){
    console.log(`An error happened while deleting the database : ${error.message}`)
  }

}


async function checkDatabaseExists(dbName) {
    try {
        const db = await pool.getConnection();
        const [rows] = await db.query(`SHOW DATABASES LIKE ?`, [dbName]);
    
        return rows.length > 0; // Returns true if database exists, false otherwise
       
    } catch (error) {
        console.error('Error checking database:', error);
        db.release();
        return false;
    }
}

 async function PushSignupData(req,res){
    try {
        const { UserName, Email, Password, Address } = req.body;
        const dbName = `user_${req.session.user.id}`;
    
        if (!await checkDatabaseExists(dbName)) {
            return res.status(404).json({ message: "Database for the current simulation not found" });
        }
    
        const db = await pool.getConnection();
        await db.query(`USE \`${dbName}\``);
    
        // Use a parameterized query to prevent SQL injection in this part 
        const sql = `INSERT INTO users (username, password, email, address) VALUES (?, ?, ?, ?)`;
        const values = [UserName, Password, Email, Address];
    
        await db.query(sql, values);
    
        res.status(200).json({ message: "User has been inserted successfully" });
    
    } catch (error) {
        console.error(`An error happened during adding a new user: ${error.message}`);
        res.status(500).json({ message: "Internal Server Error" });
    }
    



}

function CheckQuerySafety(query){
  

    const dangerousKeywords = ['DROP', 'DELETE'];
    return !dangerousKeywords.some(keyword => query.toUpperCase().includes(keyword));


}


async function Signin(req,res){
    try{
        const currentSimulation=await Simulation.findById(req.session.SqlSimulation.id);
        const {UserName,Password} =req.body;
        const db = await pool.getConnection();
        const dbName = `user_${req.session.user.id}`;
        if(!CheckQuerySafety(UserName)||!CheckQuerySafety(Password)){
            res.status(400).json({message:"Bad Request , User Trying to perform Dangerous Actions on Database "});
            return ;
        }
        if(!await checkDatabaseExists(dbName)){
            res.status(404).json({message : "Database For The current simulation not founded "});
            return ; 
        }
      
        await db.query(`USE \`${dbName}\``);
       
     
    
    
        const [rows] = await db.query(`SELECT * FROM users WHERE username='${UserName}' AND password = '${Password}'`);
        if(rows.length>0){
            const duration =getDurationInSeconds(currentSimulation.date);
             await Simulation.findByIdAndUpdate(req.session.SqlSimulation.id,{passed:true,duration:duration} ,{ new: false });
            
        }
        res.status(200).json({data:rows})
    }catch(error){
        console.log(`An error happened during the retrieval : ${error.message}`);
        res.status(500).json({message:"Interal Sever Error "});

    }

  


}

function isWithinLast30Minutes(targetDate) {
    const now = new Date();
    const diffInMs = now - targetDate; 
    const diffInMinutes = diffInMs / (1000 * 60); 

    return diffInMinutes >= 0 && diffInMinutes <= 30;
}

async function CheckSimulationTime(req,res,next){
   
    if(!req.session||!req.session.SqlSimulation){
        res.status(400).json({message:"Bad Request No Simulation Are founded "});
        return ;
    }
    const CurrentSimulation= await Simulation.findById(req.session.SqlSimulation.id);
    const isWithinLimit = isWithinLast30Minutes(CurrentSimulation.date);
    if(isWithinLimit){
        return next();
    }else{
        res.status(400).json({message:"The Simulation Time Has Ended "});
        return ;
    }
}

function checkIfSimulation(req,res,next){
    if(!req.session||!req.session.SqlSimulation||req.session.SqlSimulation.level!=="easy"){
        res.redirect("/sqlsimulation/instructions");
        return;
    }
    return next();

}
function getDurationInSeconds(targetDate) {
    const now = new Date();
    const target = new Date(targetDate);
    const differenceInSeconds = Math.floor((now - target) / 1000);
    return differenceInSeconds;
}


module.exports={
    CreateSimulation,
    PushSignupData,
    Signin,
    CheckSimulationTime,
    checkIfSimulation,
    DeleteDb,
    CheckQuerySafety,
    checkDatabaseExists,
    getDurationInSeconds
}