const express = require('express');
const router = express.Router();
const SimulationController = require('../Controllers/PhishingSimulationControllers/PhishingSimulation');
const principleController = require('../Controllers/PhishingSimulationControllers/PrincipleController');
const PhishingAssesmentController = require('../Controllers/AssessmentController/phishingAssesment');
const AuthenticationController = require('../Controllers/AuthenticationControllers/AuthController');
const MainController =require ('../Controllers/MainController')
const ChatController=require("../Controllers/PhishingSimulationControllers/ChatSimulationController")


router.use((req, res, next) => {
  if (req.path === '/principles') {
    return next(); 
  }
  AuthenticationController.checkSignIn(req, res, next);
});


router.get('/principles', principleController.getPrinciples);

router.get('/EasyLevel', (req, res) => {
  SimulationController.generateLevel(req, res, 'easy');
});

router.get('/MediumLevel', (req, res) => {
  SimulationController.generateLevel(req, res, 'medium');
});

router.get('/HardLevel', (req, res) => {
  SimulationController.generateLevel(req, res, 'hard');
});
router.get('/mailBody', MainController.LoadMailBody);

router.post('/submit', SimulationController.checkSimulationTime,SimulationController.SaveResponse);

router.get('/highScores/:type', async (req, res) => {
  try {
    const type =req.params.type;
    if(type!=="chat"&&type!=="mails"){
      res.redirect("/home");
      return;
    }
    const scoresData =  type==="mails"? await SimulationController.getTopScoresByLevel(req): await ChatController.getTopScoresByLevel(req);

    const unlockedLevels = scoresData.resultsWithNullLevels
      .filter(score => score.topScore !== null)
      .map(score => score.simulationLevel);
    const lastUnlockedLevel = unlockedLevels[unlockedLevels.length - 1] || null;
    delete req.session.phishing;

    res.render('phishing-instructions', {
      topScores: scoresData.resultsWithNullLevels,
      lastUnlockedLevel: lastUnlockedLevel,
      level1:`${type!=="chat"?"/SimulatePhishing/EasyLevel":"/SimulatePhishing/chats/EasyLevel"}`,
      level2:`${type!=="chat"?"/SimulatePhishing/MediumLevel":"/SimulatePhishing/chats/MediumLevel"}`,
      level3:`${type!=="chat"?"/SimulatePhishing/HardLevel":"/SimulatePhishing/chats/HardLevel"}`


    });
  } catch (error) {
    console.error('Error loading instructions page:', error);
    res.status(500).send('Error loading instructions page');
  }
});

router.post('/submitResponse',SimulationController.checkSimulationTime, async (req, res) => {
  try {
    const { Mailid, answers } = req.body;
    const response = await SimulationController.SaveResponse(req, res);
    res.status(response.status || 200).json(response);
  } catch (error) {
    res.status(500).json({ error: 'Error submitting response' });
  }
});

//--------------------------------- Assesment Routes --------------------------------------------------------

router.get('/startquiz', PhishingAssesmentController.createQuiz,MainController.LoadQuiz);
router.get('/phishquiz/questions',PhishingAssesmentController.checkQuizTime, PhishingAssesmentController.GetQuizQuestion);
router.post('/phishquiz/submit',PhishingAssesmentController.checkQuizTime,PhishingAssesmentController.submitQuizAnswer);
router.get('/phishquiz/getsummary',PhishingAssesmentController.getQuizSummary);
router.get('/testquestion', async (req, res) => {
  try {
    // Replace with your specific question ID
    const question = await questionModel.findById("6750abce56644c1dce79017d");
    if (!question) {
      return res.status(404).send("Question not found");
    }
    // Render an EJS view called 'testquestion' and pass the question data
    res.render("testquestion", { question });
  } catch (error) {
    console.error("Error fetching the test question:", error);
    res.status(500).send("Internal Server Error");
  }
});
router.get('/quiz-page', (req, res) => {
  res.render('quiz', {
    quizTitle: "Phishing Awareness Quiz",
    quizType: "phishing",
    quizScript: "/js/quiz.js"
  });
});




//----------------------------------Chat Simulation Routes -------------------------
router.get('/chats/EasyLevel',(req,res)=>{
ChatController.GenerateLevel(req,res,"easy");
})

router.get('/chats/MediumLevel',(req,res)=>{
  ChatController.GenerateLevel(req,res,"medium");
  })

  router.get('/chats/HardLevel',(req,res)=>{
    ChatController.GenerateLevel(req,res,"hard");
    })
    router.post('/chats/submitanswer',ChatController.SaveResponse);

module.exports = router;
