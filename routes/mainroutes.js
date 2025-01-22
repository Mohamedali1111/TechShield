const express = require('express');
const router = express.Router();
const MainController = require('../Controllers/MainController');
const PhishingAssesmentController = require('../Controllers/PhishingAssesmentController/phishingAssesment')

// GET route for sign-up
router.get('/signup', MainController.LoadSignUp);

router.get('/signin', MainController.LoadSignIn);

router.get('/', MainController.LoadHome);

// router.get('/mail', MainController.LoadMailPhishing);

router.get('/mailPhishing', MainController.loadMailPhishing);



router.get('/instructions', MainController.LoadInstrucions);

// router.get('/principles', MainController.LoadPrinciples);

router.get('/profile', MainController.LoadProfile);

router.get('/quiz', PhishingAssesmentController.createQuiz,MainController.LoadQuiz);

router.get('/result', MainController.LoadResult);


router.get('/chat', MainController.LoadChat);
router.get('/scores', MainController.LoadScore);
router.get('/learning', MainController.LoadLearning);

module.exports = router;