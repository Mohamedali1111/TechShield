const FakeMail = require('../models/Mails'); 
const PhishingSimulation = require('../Models/PhishingSimulation')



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
   console.log(req.session)
    return res.status(200).json(emailSet);
  } catch (error) {
    console.error('Error generating easy level emails:', error);
    res.status(500).json({ message: 'Error generating easy level emails' });
  }
}

const PhishingSimulation = require('path/to/phishingSimulationModel'); // Import your phishing simulation model

async function SaveResponse(req, res) {
  try {
    const { Mailid, answers } = req.body;
    const userid = req.session.user.id;
    const simulationid = req.session.phishing.id;

    // Find the PhishingSimulation document using simulationid
    const phishingSimulation = await PhishingSimulation.findOne({ _id: simulationid, 'user.id': userid });

    if (!phishingSimulation) {
      return res.status(404).json({ message: 'Phishing simulation not found for this user' });
    }

    // Check if the mail with Mailid already exists in the mails array
    const existingMail = phishingSimulation.mails.find(mail => mail.mailId.toString() === Mailid);

    if (existingMail) {
      // If mail exists, update the answers (or other fields as necessary)
      existingMail.answers = answers;
    } else {
      // If mail does not exist, push new mail data into the mails array
      phishingSimulation.mails.push({
        mailId: Mailid,
        answers: answers,
      });
    }

    // Save the updated phishingSimulation document
    await phishingSimulation.save();

    return res.status(200).json({ message: 'Response saved successfully' });
  } catch (error) {
    console.error('Error saving response:', error);
    return res.status(500).json({ message: 'Error saving response' });
  }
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
  

module.exports = {
  generateLevel,
};
