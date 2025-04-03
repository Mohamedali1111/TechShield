const express = require('express');
const router = express.Router();
const sqlInjectionController = require('../Controllers/AssessmentController/SQLInjectionAssessmentController');

// Apply quiz time check middleware for assessment routes
router.use('/assessment', sqlInjectionController.checkQuizTime);

// Start or resume a SQL injection quiz
router.get('/assessment/start', sqlInjectionController.createQuiz, (req, res) => {
  res.redirect('/sqlinjection/assessment/quiz-page');
});

// Quiz-related routes
router.get('/assessment/quiz-page', (req, res) => {
  res.render('quiz', {
    quizTitle: "SQL Injection Quiz",
    quizType: "sqlinjection",
    quizScript: "/js/Sql_injection.js"
  });
});


router.get('/assessment/quiz', sqlInjectionController.GetQuizQuestion);
router.post('/assessment/submit', sqlInjectionController.submitQuizAnswer);
router.get('/assessment/sqlinjectionquiz/getsummary', sqlInjectionController.getQuizSummary);
router.get('/result', (req, res) => {
  res.render('resultpage', { quizType: "sqlinjection" });
});

module.exports = router;
