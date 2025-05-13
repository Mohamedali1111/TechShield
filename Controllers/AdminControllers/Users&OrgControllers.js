//import organization model 
const OrgModel=require("../../Models/Organization")
const UserModel=require("../../Models/UserModel")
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
      members: [],
      requests:[]
    });

    await newOrg.save();

    if (req.file) {
      const finalPath = path.join(__dirname, '../../public', imagePath);
      fs.mkdirSync(path.dirname(finalPath), { recursive: true });
      fs.renameSync(req.file.path, finalPath);
    }

    res.status(201).json({
      message: 'Organization created',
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

  async function assignModerator(req, res)  {
    const { organizationId, moderatorEmail } = req.body;
  
    try {
      // 1. Check if user exists
      const user = await UserModel.findOne({ email: moderatorEmail });
      if (!user) {
        return res.status(404).json({ message: 'Moderator user not found' });
      }

      // 2. Update user to be a moderator
      await UserModel.findByIdAndUpdate(
        user._id,
        { isModerator: true },
        { new: true }
      );
  
      // 3. Update organization with moderator ID
      const updatedOrg = await OrgModel.findByIdAndUpdate(
        organizationId,
        { moderator: user._id },
        { new: true }
      );
  
      if (!updatedOrg) {
        // If org not found, revert user moderator status
        await UserModel.findByIdAndUpdate(user._id, { isModerator: false });
        return res.status(404).json({ message: 'Organization not found' });
      }

      // 4. Update session if this user is currently logged in
      if (req.session && req.session.user && req.session.user.id === user._id.toString()) {
        req.session.user.isModerator = true;
      }
  
      res.status(200).json({
        message: 'Moderator assigned successfully'
      });
  
    } catch (error) {
      console.error('Assign moderator error:', error.stack);
      res.status(500).json({ message: 'Something went wrong while assigning the moderator' });
    }
  };

  async function DeleteModerator(req,res){
    try{
      //get the Organization Id 
      const {OrgId}=req.body;
      
      // First get the organization to find the moderator's ID
      const org = await OrgModel.findById(OrgId);
      if(!org){
        res.status(400).json({"Message":"No Organization founded with this id "})
        return;
      }

      // Get the moderator's ID before setting it to null
      const moderatorId = org.moderator;

      //Set the moderator to Null 
      const updatedOrg = await OrgModel.findByIdAndUpdate(
        OrgId,
        { moderator: null },
        { new: true }
      );

      // Update the user's isModerator status to false
      if(moderatorId) {
        await UserModel.findByIdAndUpdate(
          moderatorId,
          { isModerator: false },
          { new: true }
        );

        // Update session if this user is currently logged in
        if (req.session && req.session.user && req.session.user.id === moderatorId.toString()) {
          req.session.user.isModerator = false;
        }
      }

      //response with 200 ok 
      res.status(200).json({"message":"The Moderator Has been Removed Successfully "})

    }catch(error){
      console.log(`An error happened in the function Delete Moderator in Users&Org Controllers ${error.stack}`)
      res.status(500).json({"message":"Internal Server Error "});
    }
  }

  async function GetAllOrganizations(){
    const data =await OrgModel.find({}).populate({
      path: 'moderator',
      select: 'name' 
    });
    return data;
  }
  async function DeleteOrg(req,res){
    try{
      const {OrgId}=req.body;

      const deletedOrg=await OrgModel.findByIdAndDelete(OrgId);
      const filePath = path.join(__dirname, '..', '..', 'public', deletedOrg.imgPath);
      fs.unlink(filePath, (err) => {
        if (err) {
          console.error('Error deleting file:', err);
        } 
      });

        
      if(deletedOrg){
       
        res.status(200).json({"message":"The Organization Has been deleted successfully "});
      }else{
        
        res.status(400).json({"message":"No Organization Founded with this id "});
      }
     
    }catch(error){
      console.log(`An error happened in DeleteOrg Function in the Users&Org Controller : ${error.stack}`);
      res.status(500).json({"message":"Internal Server Error "});
    }
   

  }
  async function GetAllOrganizationsResponse(req,res){
    const data=await GetAllOrganizations();
    res.status(200).json(data);
  }
  
  async function GetUserById(req, res) {
    try {
        const user = await UserModel.findById(req.params.id, 'name email role isModerator');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
  }

  async function DeleteUser(req, res) {
    try {
        const user = await UserModel.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        // Don't allow deleting admin users
        if (user.role === 'Admin') {
            return res.status(403).json({ message: 'Cannot delete admin users' });
        }
        
        await UserModel.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
  }

async function BulkDeleteUsers(req, res) {
    try {
        const { userIds } = req.body;

        if (!Array.isArray(userIds) || userIds.length === 0) {
            return res.status(400).json({ message: 'No users selected for deletion' });
        }

        // First check if any of the selected users is an admin
        const users = await UserModel.find({ _id: { $in: userIds } });
        const hasAdmin = users.some(user => user.role === 'Admin');

        if (hasAdmin) {
            return res.status(403).json({ message: 'Cannot delete admin users' });
        }

        // Delete all selected non-admin users
        const result = await UserModel.deleteMany({
            _id: { $in: userIds },
            role: { $ne: 'Admin' }
        });

        res.json({
            message: `Successfully deleted ${result.deletedCount} users`
        });
    } catch (error) {
        console.error('Error in bulk delete users:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports={
    CreateNewOrg,
    assignModerator,
    DeleteModerator,
    GetAllOrganizations,
    DeleteOrg,
    GetAllOrganizationsResponse,
    GetUserById,
    DeleteUser,
    BulkDeleteUsers
}