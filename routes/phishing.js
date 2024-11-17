const express = require('express');
const router = express.Router();
const SimulationController = require('../controllers/PhishingSimulation');

router.get("/EasyLevel",(req,res)=>{
    SimulationController.generateLevel(req,res,"easy");
})

router.get("/MediumLevel",(req,res)=>{
    SimulationController.generateLevel(req,res,"medium");
})

router.get("/HardLevel",(req,res)=>{
    SimulationController.generateLevel(req,res,"hard");
})

router.post("/submit",SimulationController.SaveResponse);

router.get("/highScores",SimulationController.getTopScoresByLevel);

router.post('/submitResponse', async (req, res) => {
    try {
      const { Mailid, answers } = req.body;
      const response = await SimulationController.SaveResponse(req, res);
      res.status(response.status || 200).json(response);
    } catch (error) {
      res.status(500).json({ error: 'Error submitting response' });
    }
  });
  

  

module.exports = router;