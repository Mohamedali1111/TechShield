const FAQ = require('../Models/faq'); 

exports.getAllFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find();
    // Render the FAQ view and pass the faqs array to it
    res.render('FAQ', { faqs });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};
