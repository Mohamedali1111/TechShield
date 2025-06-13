const MalwareQuestion = require('../../Models/malwareQuestions');
const SQLInjectionQuestion = require('../../Models/sqlinjectionQuestions');
const PhishingQuestion = require('../../Models/principleQuestions');

const MalwareQuiz = require('../../Models/MalwareQuiz');
const PhishingQuiz = require('../../Models/PhishingQuiz');
const SQLInjectionQuiz = require('../../Models/SQLInjectionQuiz');

const getLessonsAndQuizzes = async (req, res) => {
  try {
    const [malwareCount, phishingCount, sqlInjectionCount] = await Promise.all([
      MalwareQuestion.countDocuments(),
      PhishingQuestion.countDocuments(),
      SQLInjectionQuestion.countDocuments()
    ]);

    const quizzes = [
      { title: 'Malware Quizzes', numQuestions: malwareCount, time: 60, path: '/admin/quiz-management/malware' },
      { title: 'Phishing Quizzes', numQuestions: phishingCount, time: 60, path: '/admin/quiz-management/phishing' },
      { title: 'SQL Injection Quizzes', numQuestions: sqlInjectionCount, time: 60, path: '/admin/quiz-management/sql' }
    ];

    res.render('dashboard/lessonsAndquizzes', { quizzes });
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to load quizzes');
  }
};

const models = {
  phishing: {
    Quiz: PhishingQuiz,
    Question: PhishingQuestion,
    title: 'Phishing Awareness',
  },
  malware: {
    Quiz: MalwareQuiz,
    Question: MalwareQuestion,
    title: 'Malware Awareness',
  },
  sql: {
    Quiz: SQLInjectionQuiz,
    Question: SQLInjectionQuestion,
    title: 'SQL Injection Awareness',
  },
};

const renderQuizManagementPage = async (req, res) => {
  const { type } = req.params;
  const config = models[type];

  if (!config) return res.status(404).send('Quiz type not found.');

  try {
    const [submissions, questions] = await Promise.all([
      config.Quiz.find().populate('userId').sort({ date: -1 }),
      config.Question.find(),
    ]);

    const scores = submissions.map(s => s.overallAccuracy || 0);
    const totalUsers = scores.length;
    const averageScore = totalUsers
      ? (scores.reduce((sum, s) => sum + s, 0) / totalUsers).toFixed(2)
      : 0;
    const highestScore = scores.length ? Math.max(...scores) : 0;

    res.render('dashboard/quizManagement', {
      quizTitle: config.title,
      type,
      submissions,
      questions,
      stats: {
        totalUsers,
        averageScore,
        highestScore,
      },
    });
  } catch (err) {
    console.error('Error loading quiz management:', err);
    res.status(500).send('Server error');
  }
};

const addQuestion = async (req, res) => {
  const { quizTitle, questionBody, answers, rightChoice, targetedCategory } = req.body;
  const hintImage = req.file ? `/images/${req.file.filename}` : undefined;

  let QuestionModel;

  try {
    switch (quizTitle) {
      case 'Malware Awareness':
        QuestionModel = MalwareQuestion;
        break;
      case 'SQL Injection Awareness':
        QuestionModel = SQLInjectionQuestion;
        break;
      case 'Phishing Awareness':
        QuestionModel = PrinciplesQuestion;
        break;
      default:
        console.log(quizTitle);
        return res.status(400).send('Invalid quiz title');
    }

    const question = new QuestionModel({
      questionBody,
      choices: Array.isArray(answers) ? answers : [answers],
      rightChoice,
      hintImage,
      targetedCategory: targetedCategory,
      targetedPrinciple: targetedCategory 
    });

    await question.save();
    res.redirect(req.get('Referrer') || '/quiz-management/:type');
  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to add question');
  }
};

const deleteQuestion = async (req, res) => {
  const { quizTitle, questionId } = req.params;

  let QuestionModel;

  switch (quizTitle) {
    case 'Malware Awareness':
      QuestionModel = MalwareQuestion;
      break;
    case 'SQL Injection Awareness':
      QuestionModel = SQLInjectionQuestion;
      break;
    case 'Phishing Awareness':
      QuestionModel = PrinciplesQuestion;
      break;
    default:
      return res.status(400).send('Invalid quiz title');
  }

  try {
    await QuestionModel.findByIdAndDelete(questionId);
    res.redirect(req.get('Referrer') || '/quiz-management/:type');
  } catch (err) {
    console.error('Error deleting question:', err);
    res.status(500).send('Failed to delete question');
  }
};

module.exports = {
  getLessonsAndQuizzes,
  renderQuizManagementPage,
  addQuestion,
  deleteQuestion
};