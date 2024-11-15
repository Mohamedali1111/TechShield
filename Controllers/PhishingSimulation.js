const FakeMail = require('../models/FakeMail'); // Adjust the path to your model




// Controller function to generate an level set of emails
async function generateLevel(req, res,level) {
  try {
    
    const fakeEasyEmails = await FakeMail.aggregate([
      { $match: { level: level , fake: true } },
      { $sample: { size: 4 } }, 
    ]);

    
    if (fakeEasyEmails.length < 4) {
      return res.status(400).json({ message: 'Not enough fake easy emails in the database' });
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
    req.session.phishing.id=createdSimulation._id;
   
    return res.status(200).json(emailSet);
  } catch (error) {
    console.error('Error generating easy level emails:', error);
    res.status(500).json({ message: 'Error generating easy level emails' });
  }
}

async function SaveResponse (req,res){
    const { Mailid, answers } = req.body;
    const userid= req.session.user.id;
    const simulationid =req.session.phishing.id;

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
