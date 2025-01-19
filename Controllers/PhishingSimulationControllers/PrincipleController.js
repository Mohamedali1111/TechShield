const Principle = require('../../Models/Principle');

exports.getPrinciples = async (req, res) => {
    try {
        const principles = await Principle.find();
        // console.log('Principles:', principles);
        res.render('principles-information', {principles});
    } catch (error) {
        res.status(500).send('Error fetching principles');
    }
};