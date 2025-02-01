
const SimulationSchema=require ("../../Models/SqlSimulation")
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

async function CreateSimulation(req,res){
    try{
    //create the new 
    //create the new object with the data 
    const Simulation =new SimulationSchema({userId:req.session.user.id,date:Date.now(),duration:1800,flag:null,level:"easy"});
    await Simulation.save();
    //create the database 
    CreateNewDatabase(req);
    //save the current simulation id in the session 
    req.session.SqlSimulation={
        id:Simulation._id
    }
    
    //response with the page or success message 
    res.status(200).json({message:`the sql injection simulation has been created successfully with the id : ${req.session.SqlSimulation.id} `});
    }catch(error){
        console.log(`An error Happened : ${error.message}`);
        res.satus(500).message({message :"Internal Server Error "});
    }



}

function CreateNewDatabase(req){
    const dbPath = path.join(__dirname, '../../Databases', `${req.session.user.id}.db`);
 
    const db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
            console.error('Error creating database:', err.message);
           return;
        }
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT ,
            email TEXT ,
            password TEXT ,
            address TEXT
        )`);
        //delete the database automatically after 30 minutes 
        setTimeout(()=>{DeleteDb(dbPath)},1800000);
       
        db.close();
        
    });
}


function DeleteDb(DbPath){
    if(fs.existsSync(DbPath)){
        fs.unlinkSync(DbPath);
    }

}

async function PushSignupData(req,res){
    const {UserName,Email,Password,Address}=req.body;
    const dbPath = path.join(__dirname, '../../Databases', `${req.session.user.id}.db`);
    if(!fs.existsSync(dbPath)){
        res.status(404).json({message : "Database For The current simulation not founded "});
    }
    const db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
            console.error('Error opening database:', err.message);
           return;
        }
        const query = `INSERT INTO users (username, email,password,address) VALUES (?, ?,?,?)`;
        db.run(query, [UserName, Email,Password,Address], function (err) {
            if (err) {
                console.error('Insert Error:', err.message);
                return res.status(500).json({ error: 'Failed to insert data', details: err.message });
            }
    
        
            res.json({ message: 'User inserted successfully'});
    
            db.close();
        });
        
    });


}



module.exports={
    CreateSimulation,
    PushSignupData
}