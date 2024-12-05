const express = require('express');
const router = express.Router();
const MainController = require('../Controllers/MainController');
const principleController = require('../Controllers/PrincipleController');

router.get('/principles', principleController.getPrinciples);

// GET route for sign-up
router.get('/signup', MainController.LoadSignUp);

router.get('/signin', MainController.LoadSignIn);

router.get('/', MainController.LoadHome);

// router.get('/mail', MainController.LoadMailPhishing);

router.get('/mailPhishing', MainController.loadMailPhishing);

router.get('/mailBody', MainController.LoadMailBody);

router.get('/instructions', MainController.LoadInstrucions);

// router.get('/principles', MainController.LoadPrinciples);

router.get('/profile', MainController.LoadProfile);

router.get('/quiz', MainController.LoadQuiz);

router.get('/result', MainController.LoadResult);


module.exports = router;