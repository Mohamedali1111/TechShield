const SQLInjectionTechniques = require('../../Models/SQLInjectionTechniques');

exports.getSQLInjectionTechniques = async (req, res) => {
    try {
        const principles = await SQLInjectionTechniques.find();
        res.render('principles-information', {principles});
    } catch (error) {
        res.status(500).send('Error fetching SQL Injection Techniques');
    }
};