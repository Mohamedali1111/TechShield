const simulationModel=require ("../../Models/SqlSimulation")
const pool = require ("../../Databases/Mysql")
const EasyLevelController =require("../../Controllers/SqlInjectionControllers/EasyLevel")

async function createsimulation(req,res){
    try{
        const result =await checkLatestSimulations(req);

    //create the new object with the data 
    const Simulation =!result?new simulationModel({
        userId:req.session.user.id,
        date:Date.now(),
        duration:1800,
        flag:generateRandomString(),
        level:"hard",
        passed:false}):result;
    if(!result){
        await Simulation.save();
    }
   
    //create the database  
    await CreateNewDatabase(req);
    //save the current simulation id in the session 
    req.session.SqlSimulation={
        id:Simulation._id,
        level:"hard"
    }
    
    //response with the news Page  
    // res.sendFile(path.join(__dirname, '../../Views/SQLinjection/', 'newsPage.html'));
    res.status(200).json({message:"the simulation has been created successfully ",simulation:Simulation});

    }catch(error){
        console.log(`An error Happened : ${error}`);
        res.status(500).json({message :"Internal Server Error "});
    }


}
function generateRandomString() {
    const length = Math.floor(Math.random() * (14 - 10 + 1)) + 10; // Random length between 10 and 14
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}
async function checkLatestSimulations(req){
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

    const result = await simulationModel.findOne({
        userId:req.session.user.id,
        date: { $gte: thirtyMinutesAgo } ,
        level:"hard"
    });
    
  return result;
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
     // Create the datbase tables
     await db.query(`
    CREATE TABLE Products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        Name VARCHAR(255) NOT NULL,
        Price DECIMAL(10,2) NOT NULL,
        Imagepath VARCHAR(255)
    );

    CREATE TABLE Orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        Date DATE NOT NULL,
        Special_instructions TEXT,
        Discount_code VARCHAR(50),
        Shipping_address TEXT NOT NULL,
        Billing_address TEXT NOT NULL
    );

    CREATE TABLE Order_products (
        Order_id INT,
        Product_id INT,
        Quantity INT NOT NULL,
        Flag VARCHAR(25) NOT NULL
    );
`);


 setTimeout(() => {
    EasyLevelController.DeleteDb(dbName);
 }, 1800000); //delete the database after 30 minutes automatically 

 // Release the connection back to the pool
 db.release();
}catch(error){
console.log(`An error Happened in function CreateNewDatabase : ${error.message}`);
db.release();
}
}

module.exports={
    createsimulation
}
