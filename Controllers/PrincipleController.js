const Principle = require('../Models/Principle');

exports.getPrinciples = async (req, res) => {
    try {
        const principles = await Principle.find();
        res.render('principles-information', {principles});
    } catch (error) {
        res.status(500).send('Error fetching principles');
    }
};