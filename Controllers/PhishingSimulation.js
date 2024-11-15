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

   
    return res.status(200).json(emailSet);
  } catch (error) {
    console.error('Error generating easy level emails:', error);
    res.status(500).json({ message: 'Error generating easy level emails' });
  }
}

module.exports = {
  generateLevel,
};
