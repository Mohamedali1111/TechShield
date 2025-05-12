const simulationModel=require("../../Models/SqlSimulation");
const pool =require ("../../Databases/Mysql");
const EasyLevelController=require ("./EasyLevel")
const path =require ("path");
const { search } = require("../../routes/mainroutes");
async function createsimulation(req,res){
        try{
           
            const result =await checkLatestSimulations(req);
        //create the new 
        //create the new object with the data 

        const Simulation =!result?new simulationModel({
            userId:req.session.user.id,
            date:Date.now(),
            duration:1800,
            flag:null,
            level:"medium",
            passed:false,
            score:0}):result;
        if(!result){
            await Simulation.save();
        }
       
        //create the database  
        await CreateNewDatabase(req);
        //save the current simulation id in the session 
        req.session.SqlSimulation={
            id:Simulation._id,
            level:"medium"
        }
        
        //response with the news Page  
        res.sendFile(path.join(__dirname, '../../Views/SQLinjection/', 'newsPage.html'));
    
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
  
 }
   



}

async function GetNews(req, res) {
    //------------This is Not Parameterized SQL Query, So It Is Open to SQL Injection ------------------------
    const dbName = `user_${req.session.user.id}`;

    try {
        const db = await pool.getConnection();

        // Extract the user input from the request body
        const { SearchString } = req.body;

        // Check if the SearchString is safe (this is intentionally bypassed for vulnerability)
        if (!EasyLevelController.CheckQuerySafety(SearchString)) {
            res.status(400).json({ message: "The user is trying to perform dangerous actions on the database." });
            return;
        }

        // Check if the database exists
        if (!(await EasyLevelController.checkDatabaseExists(dbName))) {
            res.status(400).json({ message: "The database for this simulation is not found. Please start a new simulation!" });
            return;
        }

        // Switch to the user's database
        await db.query(`USE \`${dbName}\``);


        // Execute the vulnerable query
        const [rows] = await db.query(`SELECT * FROM global_news WHERE title ='${SearchString}'`);

        // Respond with the data
        res.status(200).json({ message: "Data fetched successfully", data: rows });
        db.release();

    } catch (error) {
        // Log the error and respond with a 500 status
        console.log(`An error occurred in the GetNews function in the Medium Level Controller: ${error.message}`);
        res.status(500).json({message:"Internal Sever Error ",data :error.message});
      
    }
}

async function checkLatestSimulations(req){
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

    const result = await simulationModel.findOne({
        userId:req.session.user.id,
        date: { $gte: thirtyMinutesAgo } ,
        level:"medium"
    });
    
  return result;
}
async function submitPoliticsMail(req,res){
    //-------This is parametrized query which is safe --------------//
    try{ 
        const db = await pool.getConnection();
        
        const dbName = `user_${req.session.user.id}`;
        const {mail}=req.body;
        await db.query(`USE \`${dbName}\``);
        const result = await db.query(
            'INSERT INTO political_news_subscribers (mail) VALUES (?)',
            [mail]  
        );
        res.status(200).json({message:"user inserted successfully ",data:result});
        db.release();
    }catch(error ){
        console.log(`An Error happened in function submitPoliticsMail in SqlMediumLevel Controller : ${error.message} `);
        res.status(500).json({message:"Internal Sever Error ",data :error.message});
      
    }
   
}

async function SearchFifaMatches(req,res){
    try{ 
        const db = await pool.getConnection();
        
        const dbName = `user_${req.session.user.id}`;
      
        const title=decodeURIComponent(req.query.title);
      
        await db.query(`USE \`${dbName}\``);
        const result = await db.query(
            'SELECT * FROM fifa_news WHERE title LIKE ?',
            [`%${title}%`]  
        );
      
        
        res.status(200).json({message:"Data Fetched successfully ",data:result});
        db.release();
    }catch(error ){
        if(!error.code){ //prove that its not sql error 
            console.log(`An Error happened in function SearchFifaMatches in SqlMediumLevel Controller : ${error.message} `);
        }
        res.status(500).json({message:"Internal Sever Error ",data :error.message});
    
    }
}

async function SearchAiMedicalReports(req,res){
    try{
        const name =decodeURIComponent(req.query.name);
        const db = await pool.getConnection();
        const dbName = `user_${req.session.user.id}`;
        await db.query(`USE \`${dbName}\``);
        const result = await db.query( `SELECT * FROM AiMedicalReports WHERE patientname = '${name}'`);
        res.status(200).json({message:"Data fetched successfully ",data:result});
        db.release();


    }catch(error){
        if(!error.code){
            console.log(`An Error Happened in function SearchAiMedicalReports in Medium Level Controller for sql injection : ${error.message}`);
        }
       
        res.status(500).json({message:"Internal Sever Error ",data :error.message});
      
    }
}

async function SearchMovie(req,res){
    try{
        const name=decodeURIComponent(req.query.name);
        const db = await pool.getConnection();
        const dbName = `user_${req.session.user.id}`;
        await db.query(`USE \`${dbName}\``);
        const result = await db.query(
            'SELECT * FROM EntertainmentNews WHERE filmname LIKE (?)',
            [`%${name}%`]  
        );
        res.status(200).json({message:"Data fetched successfully ",data:result});
        db.release();


    }catch(error){
        if(!error.code){
            console.log(`An Error Happened in Function SearchMovie in sql injection medium level controller :${error.message}`);
        }
        res.status(500).json({message:"Internal Sever Error ",data :error.message});
    }
}

async function subscribeInDailyNews(req,res){
    try{
        const {mail}=req.body;
        const db = await pool.getConnection();
        const dbName = `user_${req.session.user.id}`;
        await db.query(`USE \`${dbName}\``);
        console.log(`INSERT INTO DailyNewsSubscribers (mail) VALUES ('${mail}')`)
        const result = await db.query(
            `INSERT INTO DailyNewsSubscribers (mail) VALUES ('${mail}')` 
        );
       
        res.status(200).json({message:"user inserted successfully ",data:result});
        db.release();


    }catch(error){
        if(!error.code){
            console.log(`An Error Happened in Function subscribeInDailyNews in sql injection medium level controller :${error.message}`);
        }
        res.status(500).json({message:"Internal Sever Error ",data :error.message});
    }
}

async function submitReport(req,res){
    try{
        const currentSimulation = await simulationModel.findById(req.session.SqlSimulation.id);
        const tables =[ "global_news", "political_news","political_news_subscribers", "fifa_news","DailyNewsSubscribers","DailyNews",
            "EntertainmentNews","AiMedicalReports"]
          
            const {Answers}=req.body;
            let founded=true; // the condition that will be changed 

            for (let answer of Answers) {
                if (!tables.includes(answer)) {
                    founded = false;
                    break;  // Break The loop as the table not founded 
                }
            }

            //calculate the duration time 
            const duration =EasyLevelController.getDurationInSeconds(currentSimulation.date);


            currentSimulation.passed=founded;
            currentSimulation.duration=duration;
            if(founded){
                currentSimulation.score=100;
            }
            await currentSimulation.save();
            console.log(`the new simulation status is ${currentSimulation.passed}`)
            
            res.status(200).json({message:" Answer has been submitted successfully "});
            delete req.session.SqlSimulation;

    }catch(error){
        console.log(`An Error happened in function submitReport in medium level controller - sql injection : ${error.message}`);
        res.status(500).json({message:"Internal Server Error "});
    }

}
function checkCurrentLevel(req,res,next){
    if(req.session.SqlSimulation.level!=="medium"){
        return res.redirect("/sqlsimulation/instructions");
    }else{
        return next();
    }
}


module.exports={
    createsimulation,
    GetNews,
    submitPoliticsMail,
    SearchFifaMatches,
    SearchAiMedicalReports,
    SearchMovie,
    subscribeInDailyNews,
    submitReport,
    checkCurrentLevel
}