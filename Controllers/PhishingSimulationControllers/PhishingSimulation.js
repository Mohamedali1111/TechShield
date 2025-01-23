const FakeMail = require('../../Models/Mails'); 
const PhishingSimulation = require('../../Models/PhishingSimulation')
const mongoose =require('mongoose')


// Controller function to generate an level set of emails
async function generateLevel(req, res,level) {
  try {
    
    const fakeEasyEmails = await FakeMail.aggregate([
      { $match: { level: level , fake: true } },
      { $sample: { size: 4 } }, 
    ]);

    
    if (fakeEasyEmails.length < 4) {
      return res.status(400).json({ message: 'Not enough fake emails in the database' });
    }

   
    const realEmail = await FakeMail.aggregate([
      { $match: { fake: false } },
      { $sample: { size: 1 } }, 
    ]);

    
    if (realEmail.length === 0) {
      return res.status(400).json({ message: 'No real emails available in the database' });
    }

  
    const emailSet = [...fakeEasyEmails, ...realEmail];

    const createdSimulation= await createPhishingSimulation(req,emailSet,level);

    //assign the new simulation id to the current session 
    req.session.phishing= {id:createdSimulation._id};
 
    return res.render('mailPhishing', { emails: emailSet });
  } catch (error) {
    console.error('Error generating easy level emails:', error);
    res.status(500).json({ message: 'Error generating easy level emails' });
  }
}



async function SaveResponse(req, res) {
  try {
    const { Mailid, answers = [] } = req.body; // Default to an empty array if no answers provided
    const userid = req.session.user.id;
    const simulationid = req.session.phishing.id;

    // Find the simulation for the user
    const phishingSimulation = await PhishingSimulation.findOne({ _id: simulationid, userId: userid });

    if (!phishingSimulation) {
      return res.status(404).json({ message: 'Phishing simulation not found for this user' });
    }

    // Find the email in the simulation
    const mailToUpdate = phishingSimulation.mails.find(mail => mail.mail.toString() === Mailid);

    if (!mailToUpdate) {
      return res.status(404).json({ message: 'Mail not found in simulation' });
    }

    // Calculate accuracy
    const accuracy = await calculateAccuracy(mailToUpdate, answers);
    mailToUpdate.accuracy = accuracy;

    // Update total score
    phishingSimulation.totalScore = await calculateMainAccuracy(phishingSimulation);

    // Save the updated simulation
    await phishingSimulation.save();

    return res.status(200).json({ message: 'Response saved successfully' });
  } catch (error) {
    console.error('Error saving response:', error);
    return res.status(500).json({ message: 'Error saving response' });
  }
}

async function calculateAccuracy(mailobj,answers){
    const mail=await FakeMail.findById(mailobj.mail.toString())
    if(!mail.fake&&answers.length===0){
        return 20;
    }
    const violations=mail.violatedPrinciples;
    let score=0;
    await answers.forEach(item=>{
        if(violations.includes(item)){
            score+=5;
        }
    })
    return score ;
   
}

async function calculateMainAccuracy(simulation){
    let score=0;
await simulation.mails.forEach(mail=>{
    score+=mail.accuracy;
})
return score;
}

async function createPhishingSimulation(req, mails,level) {
    try {
    
      const userId = req.session.user.id;
  
 
      if (!Array.isArray(mails) || mails.length === 0) {
        throw new Error('Invalid mails array');
      }
  
  
      const formattedMails = mails.map(mail => ({
        mail: mail._id,
        accuracy:  0 
      }));
  
  
   
      const newSimulation = new PhishingSimulation({
        
        userId: userId,
        mails: formattedMails, 
        totalScore: 0, 
        simulationLevel: level , 
        date: new Date() 
      });
  
      
      await newSimulation.save();
  
      return newSimulation ;
    } catch (error) {
      console.error('Error creating phishing simulation:', error);
      return { success: false, message: error.message };
    }
  }
  


  function formatDate(date) {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Intl.DateTimeFormat('en-GB', options).format(date);
  }
  
  
  async function getTopScoresByLevel(req) {
    try {
        const allLevels = ['easy', 'medium', 'hard'];
        const userId = req.session.user.id;

        const topScores = await PhishingSimulation.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            { $sort: { totalScore: -1, date: -1 } },
            {
                $group: {
                    _id: "$simulationLevel",
                    topScore: { $first: "$totalScore" },
                    date: { $first: "$date" },
                },
            },
            { $project: { _id: 0, simulationLevel: "$_id", topScore: 1, date: 1 } },
        ]);

        const resultsWithNullLevels = allLevels.map((level) => {
            const result = topScores.find((score) => score.simulationLevel === level);
            return result
                ? { ...result, date: formatDate(result.date) }
                : { simulationLevel: level, topScore: null, date: null };
        });

        return { success: true, resultsWithNullLevels };
    } catch (error) {
        console.error("Error fetching top scores with formatted date:", error);
        throw error;
    }
}

const checkSimulationTime = async (req,res,next) => {
  const currentSimulation =await PhishingSimulation.findById(req.session.phishing.id);
  const currentTime = new Date(); 
  const startTime = currentSimulation.date; 
  const timeLimitInMillis = 60 * 60 * 1000; //time limit is one hour for every simulation 

  const timeElapsed = currentTime - startTime;

  if (timeElapsed > timeLimitInMillis) {
    console.log(`Quiz ${req.session.phishing.id} time has expired.`);
    return res.status(400).json({ 
      warning: 'Time limit has expired..' 
    });
  } else {
    console.log(`Quiz is still within the time limit.`);
  next();
  }
};




module.exports = {
  generateLevel,
  SaveResponse,
  getTopScoresByLevel,
  checkSimulationTime
};
