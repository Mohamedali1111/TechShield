const simulationModel=require ("../../Models/SqlSimulation")
const pool = require ("../../Databases/Mysql")
const EasyLevelController =require("../../Controllers/SqlInjectionControllers/EasyLevel");
const { db } = require("../../Models/SqlSimulation");

//fetch the products from the database to use in rendering the web page 
async function FetchAndFill(req){
   try{
    const dbName = `user_${req.session.user.id}`;
    const db = await pool.getConnection();
    await db.query(`USE \`${dbName}\``);
    const result = await db.query("SELECT * FROM Products");
    
    return result[0];

   }catch(error){
    console.log(`An Error happened in function FetchAndFill in sql simulation hard level : ${error.stack}`)
   }

}
async function createsimulation(req,res){
    try{
        //continue the last simulation attempt 
        const result =await checkLatestSimulations(req);

    //create the new object with the data 
    const Simulation =!result?new simulationModel({
        userId:req.session.user.id,
        date:Date.now(),
        duration:1800,
        flag:generateRandomString(),
        level:"hard",
        passed:false,
        score:0
    }):result;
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
    const products=await FetchAndFill(req);
    
    
    //response with the news Page  
    // res.sendFile(path.join(__dirname, '../../Views/SQLinjection/', 'newsPage.html'));
    // res.status(200).json({message:"the simulation has been created successfully ",simulation:Simulation});
    res.render("SQLinjection/shoppingPage",{products});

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
await db.query(`
    INSERT INTO Products (Name, Price, Imagepath) VALUES 
    ('Laptop', 1200.99, '/images/laptop.png'),
    ('Smartphone', 699.49, '/images/smartphone.png'),
    ('Wireless Headphones', 199.99, '/images/headphones.png'),
    ('Gaming Mouse', 49.99, '/images/gaming-mouse.png'),
    ('Mechanical Keyboard', 129.99, '/images/keyboard.png'),
    ('Smartwatch', 299.99, '/images/smart-watch.png'),
    ('4K Monitor', 449.99, '/images/monitor.png'),
    ('External SSD', 89.99, '/images/ssd.png'),
    ('USB-C Hub', 39.99, '/images/usb-hub.png'),
    ('Bluetooth Speaker', 79.99, '/images/speaker.png');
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

async function Getproduct(req,res){
    try{

        //---- parametrized query doesn't accept sql injection -------
  
        
        const db = await pool.getConnection();
        const productname=decodeURIComponent(req.query.name);
        const dbName = `user_${req.session.user.id}`;
        await db.query(`USE \`${dbName}\``);
        const result = await db.query(`SELECT * FROM Products WHERE Name LIKE ?`,[`%${productname}%`]);
        res.status(200).json({message:"data fetched successfully ",data:result});
        db.release();

    }catch(error){
        console.log(`An Error happened in function Getproduct in sql injection hard level controller ${error.message}`);
        res.status(500).json({message:"Internal Server Error "});
    }
  
}

//get products by filtered prices min and max 
async function GetProductsByPrice(req,res){
    try{
    const db = await pool.getConnection();
     const max=decodeURIComponent(req.query.max);
     const min=decodeURIComponent(req.query.min);
     const dbName = `user_${req.session.user.id}`;
     await db.query(`USE \`${dbName}\``);
     const result =await db.query(`SELECT * FROM Products WHERE Price BETWEEN ${min} AND ${max}`);
     res.status(200).json({message:"data fetched successfully ",data:result});
     db.release()

    }catch(error){
if(!error.code){
    console.log(`An error happened in function GetProductsByPrice ${error.message}`);
    res.status(500).json({message:"Internal Server Error"});
}else{
    res.status(500).json({message:"Internal Server Error",data:error.message});
}
        
    }

}

//create order function 
async function createOrder(req,res){
    try{
       
     const db = await pool.getConnection();
     const{OrderDetails,OrderItems}=req.body;
     const dbName = `user_${req.session.user.id}`;
     await db.query(`USE \`${dbName}\``);
     const currentflag=await simulationModel.findById(req.session.SqlSimulation.id).select('flag');
     const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];
     const [result] =await db.query(`INSERT INTO Orders (Date,Shipping_address,Billing_address,Discount_code,Special_instructions) 
     VALUES (?,?,?,?,?)`,[formattedDate,
        OrderDetails.shipping,
        OrderDetails.billing,
        OrderDetails.discount,
        OrderDetails.instructions ]);
      

        for (let i =0;i<OrderItems.length;i++){
            let currentitem=OrderItems[i];
            await db.query(`INSERT INTO Order_products (Order_id,Product_id,Quantity,Flag) VALUES (?,?,?,?)`,
            [result.insertId,currentitem.id,currentitem.quantity,currentflag.flag]);
        }
        res.status(200).json({message:"The order has been created successfully ",data : result });
        db.release();

    }catch(error){
        if(!error.code){
            console.log(`An Error Happened in function createOrder in sql injection hard level controller ${error.stack}`);
            res.status(500).json({message:"Internal Server Error",data:"Internal Server Error "});
        }else{
            res.status(500).json({message:"Internal Server Error",data:error.message});
        }
    }
}
async function SubmitAnswer(req,res){
    try{
        const currentSimulation=await simulationModel.findById(req.session.SqlSimulation.id);
        const db = await pool.getConnection();
        const dbName = `user_${req.session.user.id}`;
        await db.query(`USE \`${dbName}\``);
        const {Answer}=req.body;
        const currentflag=await simulationModel.findById(req.session.SqlSimulation.id).select('flag');
        const duration =EasyLevelController.getDurationInSeconds(currentSimulation.date);

           //update the status according to the submitted answer 
            const Updatedstatus={passed:currentflag.flag===Answer,duration:duration};
            if(Updatedstatus.passed){
                Updatedstatus.score=100;
            }
      
            await simulationModel.findByIdAndUpdate(req.session.SqlSimulation.id,Updatedstatus,{new:false});
            res.redirect("/user/scores");
            delete req.session.SqlSimulation;
        

    }catch(error){
        if(!error.code){
            console.log(`An error happened in function SubmitAnswer in sql injection hard level controller ${error.message}`);
            res.status(500).json({message:"Internal Server Error ",data :"Internal Server Error "});

        }else{
            res.status(500).json({message:"Internal Server Error ",data :error.message});
        }
    }
}
function checkCurrentLevel(req,res,next){
    if(!req.session||!req.session.SqlSimulation||!req.session.SqlSimulation.level==="hard"){
        res.redirect('/sqlsimulation/instructions');
        return;
    }
    return next();
}

module.exports={
    createsimulation,
    Getproduct,
    GetProductsByPrice,
    createOrder,
    SubmitAnswer,
    checkCurrentLevel
}
