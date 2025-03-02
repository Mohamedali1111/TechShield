const simulationModel=require("../../Models/SqlSimulation");

function checkSimulationExistance(req,res,next){
    if(!req.session||req.session.SqlSimulation){
       return res.redirect("/sqlsimulation/instructions");
    }else{
        return next();
    }
}

async function CheckSimulationTime(req,res){
    const currentSimulation =await simulationModel.findById(req.session.SqlSimulation.id);
    return isWithin30Minutes(currentSimulation.date);

}
const isWithin30Minutes = (date) => {
    const now = new Date(); 
    const diffInMinutes = Math.abs((now - date) / (1000 * 60)); 
    return diffInMinutes <= 30;
  };
  

moudle.exports={
    checkSimulationExistance
}