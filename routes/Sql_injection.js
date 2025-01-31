const express = require('express');
const router = express.Router();
const EasyLevelController=require("../Controllers/SqlInjectionControllers/EasyLevel")

router.get("/EasyLevel",EasyLevelController.CreateSimulation);

module.exports=router