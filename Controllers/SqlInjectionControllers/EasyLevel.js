
const SimulationSchema=require ("../../Models/SqlSimulation")
async function CreateSimulation(req,res){
    //create the new object with the data 
    const Simulation =new SimulationSchema({userId:req.session.user.id,date:Date.now(),duration:1800,flag:null,level:"easy"});
    await Simulation.save();
    //save the current simulation id in the session 
    req.session.SqlSimulation={
        id:Simulation._id
    }
    //response with the page or success message 
    res.status(200).json({message:`the sql injection simulation has been created successfully with the id : ${req.session.SqlSimulation.id} `});


}

module.exports={
    CreateSimulation
}