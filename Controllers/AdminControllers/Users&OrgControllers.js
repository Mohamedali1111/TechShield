//import organization model 
const OrgModel=require("../../Models/Organization")
const path=require("path")
const fs= require ("fs")

async function CreateNewOrg(req,res){
try{


    const { name, description, industry } = req.body;
    if(await CheckOrgExistance(name)){
        res.status(400).json({"message":"this organization name already defined before"});
        fs.unlinkSync(req.file.path)
        return;
    }
   
    const imageExt = path.extname(req.file.originalname); 
    const cleanName = name.replace(/\s+/g, '_');
    const imagePath = `/images/organizations/${cleanName}${imageExt}`;

    const newOrg = new OrgModel({
      name,
      description,
      industry,
      imgPath: imagePath,
      moderator: null,
      members: []
    });

    await newOrg.save();

    if (req.file) {
      const finalPath = path.join(__dirname, '../../public', imagePath);
      fs.mkdirSync(path.dirname(finalPath), { recursive: true });
      fs.renameSync(req.file.path, finalPath);
    }

    res.status(201).json({
      message: 'Organization created'
    });

}catch(error){
    console.log(`An error happened in the function CreateNewOrg in Users&OrgController in admin controllers : ${error.stack}`)
    res.status(500).json({"message":"internal server error"});
}
}
async function CheckOrgExistance(name){
    try {
        const existingOrg = await OrgModel.findOne({ name: name });
        return !!existingOrg; 
      } catch (error) {
       console.log(`An error happened in the function CheckOrgExistance in Users&OrgController in admin controllers : ${error.messsage}`)
      }
}

module.exports={
    CreateNewOrg
}