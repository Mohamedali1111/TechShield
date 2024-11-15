const FakeMail = require('../models/FakeMail'); // Adjust the path to your model




// Controller function to generate an easy level set of emails
async function generateLevel(req, res,level) {
  try {
    // Step 1: Get four unique emails with level 'easy' and fake: true
    const fakeEasyEmails = await FakeMail.aggregate([
      { $match: { level: level , fake: true } },
      { $sample: { size: 4 } }, // Select 4 random fake emails
    ]);

    // Check if there are at least 4 fake 'easy' emails available
    if (fakeEasyEmails.length < 4) {
      return res.status(400).json({ message: 'Not enough fake easy emails in the database' });
    }

    // Step 2: Get one random email with fake: false
    const realEmail = await FakeMail.aggregate([
      { $match: { fake: false } },
      { $sample: { size: 1 } }, // Select 1 random real email
    ]);

    // Check if there is at least one real email available
    if (realEmail.length === 0) {
      return res.status(400).json({ message: 'No real emails available in the database' });
    }

    // Step 3: Combine the fake and real emails
    const emailSet = [...fakeEasyEmails, ...realEmail];

    // Send the combined set of emails as the response
    return res.status(200).json(emailSet);
  } catch (error) {
    console.error('Error generating easy level emails:', error);
    res.status(500).json({ message: 'Error generating easy level emails' });
  }
}

module.exports = {
  generateLevel,
};
