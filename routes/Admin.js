const express = require('express');
const router = express.Router();
//import Feedback Controller 
const FeedbackController=require("../Controllers/AdminControllers/Feedbacks");
//import Authentication Controller 
const AuthController = require("../Controllers/AuthenticationControllers/AuthController")
//controller to response with pages 
const AdminMainController = require("../Controllers/AdminControllers/mainController");
//controller to handle the organozation operations 
const AdminOrgController = require("../Controllers/AdminControllers/Users&OrgControllers")
//import multer middleware to save organization images
const upload = require("../middlewares/MulterConfig")
//verify that user are signed in before any operation 
// router.use(AuthController.checkSignIn);
//verify that the current user is admin
// router.use(AdminMainController.VerifyCurrentUser);

//-------------------------------------Pages Routes ----------------------------------
//response with the dashboard page 
router.get("/dashboard", AdminMainController.LoadDashboard);
router.get('/users', AdminMainController.LoadUsers);
router.get("/GetOrganizations", AdminOrgController.GetAllOrganizationsResponse);
//---------------------------------End Pages routes ---------------------------

//---------------------------Organization operations routes -------------------------------
router.post('/create/Org', upload.single('image'), AdminOrgController.CreateNewOrg);
router.post('/update/OrgMod', AdminOrgController.assignModerator);
router.delete('/delete/OrgMod', AdminOrgController.DeleteModerator);
router.delete('/delete/Org', AdminOrgController.DeleteOrg)
//-------------------------End Organization operations routes -----------------

//---------------------------User Management Routes -------------------------------
router.get('/user/:id', AdminOrgController.GetUserById);
router.delete('/user/:id', AdminOrgController.DeleteUser);
//-------------------------End User Management Routes -----------------

//----------------------------Feedback managment routes -----------------
router.get('/feedbacks', FeedbackController.LoadFeedback);
router.put('/feedbacks/update',FeedbackController.changestatus);
router.delete('/feedbacks/delete',FeedbackController.deleteFeedback)

//--------------------------- End Feedback Management routes ----------------

//----------------------------Lessons And Quizzes managment routes -----------------
const lessonsAndquizzesController = require("../Controllers/AdminControllers/lessons&quizzesController");
const multer = require('multer');
const path = require('path');
const uploadhint = multer({
  dest: path.join(__dirname, '../public/images')
});

router.get('/lessons', lessonsAndquizzesController.getLessonsAndQuizzes);

router.get('/quiz-management/:type', lessonsAndquizzesController.renderQuizManagementPage);

router.post('/quiz-management/:type', uploadhint.single('hintImage'), lessonsAndquizzesController.addQuestion);

router.post('/quiz-management/:quizTitle/delete/:questionId', lessonsAndquizzesController.deleteQuestion);
//--------------------------- End Lessons And Quizzes managment routes ----------------



module.exports = router