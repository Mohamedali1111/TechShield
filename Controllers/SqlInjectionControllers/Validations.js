const simulationModel=require("../../Models/SqlSimulation");

function checkSimulationExistance(req){
    if(!req.session.SqlSimulation){
       return false;
    }else{
        return true;
    }
}

async function CheckSimulationTime(req){
    const currentSimulation =await simulationModel.findById(req.session.SqlSimulation.id);
    return isWithin30Minutes(currentSimulation.date);

}
const isWithin30Minutes = (date) => {
    const now = new Date(); 
    const diffInMinutes = Math.abs((now - date) / (1000 * 60)); 
    return diffInMinutes <= 30;
  };

  //the main function checks id there are simulation active and check for the simulation time if founded 
  async function ValidateSqlMainRoutes  (req, res, next)  {
        if(req.path==="/MediumLevel"||req.path==="/EasyLevel"||req.path==="/HardLevel"||req.path==="/instructions"){
            return next();
        }else{
            if(!checkSimulationExistance(req)){
                return res.redirect("/sqlsimulation/instructions");
            }else{
                const Iswithintime=await CheckSimulationTime(req);
                if(!Iswithintime){
                    return res.redirect("/sqlsimulation/instructions");
                }else{
                    return next();
                }
            }

        }
 
    
};
  

module.exports={
    ValidateSqlMainRoutes
}