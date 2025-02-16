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
    // await CreateNewDatabase(req);
    //save the current simulation id in the session 
    // req.session.SqlSimulation={
    //     id:Simulation._id,
    //     level:"medium"
    // }
    
    //response with the news Page  
    // res.sendFile(path.join(__dirname, '../../Views/SQLinjection/', 'newsPage.html'));
    res.status(200).json({message:"the simulation has been created successfullt ",simulation:Simulation});

    }catch(error){
        console.log(`An error Happened : ${error.message}`);
        res.status(500).message({message :"Internal Server Error "});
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
     CREATE TABLE global_news (
         id INT AUTO_INCREMENT PRIMARY KEY,
         title VARCHAR(255),
         description VARCHAR(255),
         date DATE
         
     );
     CREATE TABLE political_news (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255),
        description VARCHAR(255),
        date DATE
        
    );
    CREATE TABLE political_news_subscribers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        mail VARCHAR(255)
        
    );
    CREATE TABLE fifa_news (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255),
        description VARCHAR(255),
        date DATE,
        first_team VARCHAR(255),
        second_team VARCHAR(255), 
        first_team_result INT ,
        second_team_result INT 
        
    );
    CREATE TABLE AiMedicalReports (
        id INT AUTO_INCREMENT PRIMARY KEY,
        patientname VARCHAR(255),
        description VARCHAR(255),
        date DATE
        
    );
    CREATE TABLE EntertainmentNews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        filmname VARCHAR(255),
        actor VARCHAR(255),
        date DATE,
        rate INT 
        
    );


    CREATE TABLE DailyNews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255),
        description VARCHAR(255),
        date DATE
        
    );
    CREATE TABLE DailyNewsSubscribers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        mail VARCHAR(255)
        
    );


 `);

       // Insert into global_news
       await db.query(`
       INSERT INTO global_news (title, description, date) VALUES
       ('UN Climate Summit 2024', 'World leaders gather to discuss climate change policies.', '2024-01-15'),
       ('New COVID-19 Variant Discovered', 'Scientists have identified a new strain of COVID-19 in Europe.', '2024-02-10'),
       ('Stock Market Crash', 'Global stock markets saw a sharp decline due to economic instability.', '2024-03-05'),
       ('AI Breakthrough in Medicine', 'Researchers develop AI that predicts diseases before symptoms appear.', '2024-04-20'),
       ('Mars Rover Discovers Water', 'NASA confirms traces of water on Mars from latest rover findings.', '2024-05-08');
   `);

   // Insert into political_news
   await db.query(`
       INSERT INTO political_news (title, description, date) VALUES
       ('US Presidential Elections', 'The race for the White House heats up as candidates debate policies.', '2024-06-15'),
       ('EU Imposes Sanctions on Russia', 'New economic sanctions placed due to geopolitical tensions.', '2024-07-02'),
       ('UK Prime Minister Resigns', 'Unexpected resignation due to party conflicts.', '2024-08-22'),
       ('Middle East Peace Talks Begin', 'Diplomatic talks resume in an effort to stabilize the region.', '2024-09-12'),
       ('China Expands Space Program', 'China announces a mission to establish a moon base by 2030.', '2024-10-05');
   `);

   // Insert into fifa_news
   await db.query(`
       INSERT INTO fifa_news (title, description, date, first_team, second_team, first_team_result, second_team_result) VALUES
       ('World Cup Final 2024', 'Argentina faces France in a thrilling final.', '2024-07-15', 'Argentina', 'France', 3, 2),
       ('Champions League Final', 'Real Madrid takes on Manchester City in a battle for the title.', '2024-05-28', 'Real Madrid', 'Manchester City', 2, 1),
       ('El Clásico Showdown', 'Barcelona and Real Madrid meet in a highly anticipated match.', '2024-04-10', 'Barcelona', 'Real Madrid', 1, 3),
       ('Liverpool vs Manchester United', 'Historic rivalry match with a dramatic finish.', '2024-03-20', 'Liverpool', 'Manchester United', 2, 2),
       ('Bayern vs PSG', 'European giants face off in the knockout stage.', '2024-02-15', 'Bayern Munich', 'PSG', 1, 0);
   `);

   // Insert into ai_medical_reports
   await db.query(`
       INSERT INTO AiMedicalReports (patientname, description, date) VALUES
       ('John Doe', 'AI predicts high risk of diabetes based on medical history.', '2024-06-10'),
       ('Jane Smith', 'AI-assisted diagnosis detects early-stage lung cancer.', '2024-05-25'),
       ('Michael Brown', 'AI identifies heart disease risk from ECG patterns.', '2024-04-15'),
       ('Emily Davis', 'AI-assisted MRI scan reveals early signs of Alzheimer’s.', '2024-03-05'),
       ('Daniel White', 'AI suggests personalized diet plan to combat obesity.', '2024-02-28');
   `);

   // Insert into entertainment_news
   await db.query(`
       INSERT INTO EntertainmentNews (FilmName, Actor, date, Rate) VALUES
       ('Oppenheimer', 'Cillian Murphy', '2024-07-21', 9),
       ('Dune: Part Two', 'Timothée Chalamet', '2024-03-01', 8),
       ('Barbie', 'Margot Robbie', '2024-04-15', 7),
       ('The Batman 2', 'Robert Pattinson', '2024-06-05', 9),
       ('Avatar 3', 'Sam Worthington', '2024-12-19', 10);
   `);

   // Insert into daily_news
   await db.query(`
       INSERT INTO DailyNews (title, description, date) VALUES
       ('Severe Heatwave Hits Europe', 'Temperatures reach record highs across southern Europe.', '2024-07-12'),
       ('Tech Giants Announce AI Partnership', 'Google and OpenAI collaborate on new AI-powered search engines.', '2024-06-10'),
       ('Stock Market Recovers After Sharp Drop', 'Wall Street rebounds following economic policy announcements.', '2024-05-02'),
       ('New Electric Vehicle Launched', 'Tesla unveils its latest self-driving model.', '2024-04-18'),
       ('NASA Schedules Moon Mission', 'The next Artemis mission is set for November.', '2024-03-25');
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
