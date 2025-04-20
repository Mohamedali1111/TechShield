const questionModel = require('../../Models/sqlinjectionQuestions');
const quizModel = require('../../Models/SQLInjectionQuiz');
const badgeController = require('../badgeController');
require('dotenv').config();

// Fetch 4 random questions for SQL Injection category
async function getRandomQuestionsForSQLInjection() {
  try {
    const categories = [
      "Basic SQL Injection", 
      "Union-Based Injection", 
      "Blind SQL Injection", 
      "Error-Based Injection", 
      "Second-Order SQL Injection"
    ];
    const allQuestions = [];
    
    for (let category of categories) {
      const questions = await questionModel.find({ targetedCategory: category });

      if (questions.length >= 4) {
        const shuffledQuestions = questions.sort(() => Math.random() - 0.5).slice(0, 4);
        allQuestions.push(...shuffledQuestions);
      }
    }

    return allQuestions;
  } catch (error) {
    console.error('Error fetching random SQL Injection questions:', error);
  }
}

// Create initial accuracy object for SQL Injection category
async function createSQLInjectionAcc() {
  const categories = [
    "Basic SQL Injection", 
    "Union-Based Injection", 
    "Blind SQL Injection", 
    "Error-Based Injection", 
    "Second-Order SQL Injection"
  ];
  return categories.map(category => ({
    category: category,
    accuracy: 0,
  }));
}

// Create a new SQL Injection quiz or resume an existing one
async function createQuiz(req, res, next) {
  try {
    // Ensure user session exists
    if (!req.session.user) {
      return res.status(401).json({ message: "Unauthorized: Please log in" });
    }

    const quizExist = await checkCurrentQuiz(req);
    if (quizExist.status) {
      req.session.SQLInjectionQuiz = { id: quizExist.id };
      return next();
    }

    const randomQuestions = await getRandomQuestionsForSQLInjection();
    const accuracyByCategory = await createSQLInjectionAcc();
    
    const quizData = {
      date: new Date(),
      userId: req.session.user.id,
      categoriesAccuracy: accuracyByCategory,
      overallAccuracy: 0,
      questions: randomQuestions.map((question, index) => ({
        questionId: question._id,
        num: index + 1,
        answer: "",
      })),
    };

    const newQuiz = new quizModel(quizData);
    await newQuiz.save();
    req.session.SQLInjectionQuiz = { id: newQuiz._id };
    return next();
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// Check if a current SQL Injection quiz exists, is within time limit, and not finished 
async function checkCurrentQuiz(req) {
  if (req.session.SQLInjectionQuiz) {
    const quiz = await quizModel.findById(req.session.SQLInjectionQuiz.id);
    if (quiz) {
      const allAnswered = quiz.questions.every(q => q.answer && q.answer.trim() !== "");
      if (allAnswered) return { status: false };

      const currentTime = new Date();
      const startTime = quiz.date;
      const timeLimitInMillis = 30 * 60 * 1000;
      const timeElapsed = currentTime - startTime;

      if (timeElapsed > timeLimitInMillis) return { status: false };
      return { status: true, id: req.session.SQLInjectionQuiz.id };
    }
  }
  return { status: false };
}

// Retrieve quiz questions for the SQL Injection quiz
async function GetQuizQuestion(req, res) {
  try {
    if (!req.session || !req.session.SQLInjectionQuiz) {
      return res.status(400).json({ message: "No active quiz. Please start a quiz first." });
    }
    const quizId = req.session.SQLInjectionQuiz.id;
    const quiz = await quizModel.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    const questionIds = quiz.questions.map(q => q.questionId);
    const questions = await questionModel.find({ _id: { $in: questionIds } });
    res.status(200).json({ questions });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// Submit an answer and recalculate the quiz score for SQL Injection
async function submitQuizAnswer(req, res) {
  try {
    const { questionID, Answer } = req.body;
    if (!questionID || !Answer) {
      return res.status(400).json({ message: "Bad Request: incorrect parameters" });
    }

    const question = await questionModel.findById(questionID);
    const currentQuiz = await quizModel.findById(req.session.SQLInjectionQuiz.id);
    const idExists = currentQuiz.questions.some(q => q.questionId.equals(question._id));

    if (!idExists) {
      return res.status(400).json({ message: "Bad Request: Incorrect question id" });
    }

    let questionInQuiz = currentQuiz.questions.find(q => q.questionId.equals(question._id));
    questionInQuiz.answer = Answer;
    await currentQuiz.save();
    await calculateAccuracy(currentQuiz, question);
    res.status(200).json({ message: "The Answer has been saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// Calculate accuracy for the answered category and update overall score for SQL Injection
async function calculateAccuracy(quiz, answeredQuestion) {
  let accuracy = 0;
  const category = answeredQuestion.targetedCategory;
  const questionIds = quiz.questions.map(q => q.questionId);
  const questions = await questionModel.find({ _id: { $in: questionIds } });

  const questionsMap = questions.reduce((map, q) => {
    map[q._id.toString()] = q;
    return map;
  }, {});

  let count = 0;
  for (let q of quiz.questions) {
    const qObj = questionsMap[q.questionId.toString()];
    if (qObj.targetedCategory === category) {
      count++;
      if (q.answer === qObj.rightChoice) {
        accuracy += 25;
      }
    }
    if (count >= 4) break;
  }

  let overallScore = 0;
  for (const catObj of quiz.categoriesAccuracy) {
    if (catObj.category === category) {
      catObj.accuracy = accuracy;
    }
    overallScore += catObj.accuracy;
  }

  const numCategories = quiz.categoriesAccuracy.length;
  quiz.overallAccuracy = Math.round(overallScore / numCategories);
  await quiz.save();
}

// Generate a summary report for the quiz
async function getQuizSummary(req, res) {
  try {
    if (!req.session || !req.session.SQLInjectionQuiz) {
      return res.status(400).json({ message: "Error: Bad Request, Invalid Quiz" });
    }

    const quiz = await quizModel.findById(req.session.SQLInjectionQuiz.id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const quizReport = quiz.categoriesAccuracy.map(cat => ({
      category: cat.category,
      score: Math.round(cat.accuracy)
    }));

    // Award badges based on the quiz score
    if (req.session.user && req.session.user.id) {
      await badgeController.checkAndAwardBadges(req.session.user.id, 'sql_injection', quiz.overallAccuracy);
    }

    res.status(200).json({ Report: quizReport, TotalScore: quiz.overallAccuracy });
  } catch (error) {
    console.error("Error in getQuizSummary:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}


// Middleware: Check if the quiz time (30 minutes) has expired
const checkQuizTime = async (req, res, next) => {
  if (!req.session || !req.session.SQLInjectionQuiz) return next();

  const quiz = await quizModel.findById(req.session.SQLInjectionQuiz.id);
  if (quiz) {
    const currentTime = new Date();
    const startTime = quiz.date;
    const timeLimitInMillis = 30 * 60 * 1000;
    const timeElapsed = currentTime - startTime;

    if (timeElapsed > timeLimitInMillis) {
      delete req.session.SQLInjectionQuiz;
      return res.status(400).json({ warning: 'Time limit has expired..' });
    } else {
      return next();
    }
  } else {
    return next();
  }
};

module.exports = {
  createQuiz,
  GetQuizQuestion,
  submitQuizAnswer,
  getQuizSummary,
  checkQuizTime
};
