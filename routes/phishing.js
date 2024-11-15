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

module.exports = router;