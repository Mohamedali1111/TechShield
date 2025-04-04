const questionModel=require('../../Models/principleQuestions');
const mongoose=require('mongoose');
const quizModel= require('../../Models/PhishingQuiz')
require('dotenv').config(); 

async function getRandomQuestionsForPrinciples() {
    try {
     
      const principles = [
        "Impersonation of Trusted Sources",
        "Sense of Urgency",
        "Requests for Sensitive Information",
        "Suspicious Links and URL Spoofing",
        "Unexpected Attachments or Links",
        "Poor Grammar and Spelling",
        "Unusual Sender Address",
        "Generic Greetings and Lack of Personalization"
      ];
  
    
      const allQuestions = [];
  
 
      for (const principle of principles) {
       
        const questions = await questionModel.find({
          targetedPrinciple: principle,
          hintImage: { $exists: true, $ne: null } // Ensures `hintpath` exists and is not null
        });
  
        
        if (questions.length < 3) {
          console.log(`Not enough questions found for the principle: ${principle}`);
         
        } else {
     
          const shuffledQuestions = questions.sort(() => Math.random() - 0.5).slice(0, 3);
          allQuestions.push(...shuffledQuestions); 
        }
      }
  
  
      return allQuestions;
  
    } catch (error) {
      console.error('Error fetching random questions:', error);
     
    }
  }
async function createphishingacc(){
    const principles = [
        "Impersonation of Trusted Sources",
        "Sense of Urgency",
        "Requests for Sensitive Information",
        "Suspicious Links and URL Spoofing",
        "Unexpected Attachments or Links",
        "Poor Grammar and Spelling",
        "Unusual Sender Address",
        "Generic Greetings and Lack of Personalization"
      ];

      const accuracyByPrinciple = 
        principles.map( (principle) => {
          return {
            principle: principle,
            accuracy: 0, 
          };
        })
      
      
    return accuracyByPrinciple;
}
  async function createQuiz(req,res,next) {

    try {
     const QuizExist= await checkCurrentQuiz(req);
     if(QuizExist.status){ //ensures that the user will resume his last attempt 
      req.session.PhishQuiz={
        id:QuizExist.id
      }
      return next();
     }

     const randomQuestions = await getRandomQuestionsForPrinciples();

     const accuracyByPrinciple=await createphishingacc();

   
      const quizData = {
        date: new Date(), 
        userId:req.session.user.id, 
        principlesAccuracy:  accuracyByPrinciple,
        overallAccuracy: 0, 
        questions: randomQuestions.map((question, index) => ({
          questionId: question._id, 
          num: index + 1, 
          answer: "", 
        })),
      };
     
     
      const newQuiz = new quizModel(quizData);
  
 
      await newQuiz.save();
  
      req.session.PhishQuiz={
        id:newQuiz._id
      }
      console.log("the create quiz has been ended and now the quiz will start ")
      return next();
      // res.status(200).json({"message":`the quiz has been created successfully for the user ${req.session.user.email} And quiz : 
      // ${newQuiz._id}`});
    } catch (error) {
      console.error('Error creating new phishing quiz:', error);
    }
  }



  async function GetQuizQuestion(req, res) {
    try {
      console.log("in get questions function ")
        // Find the quiz by its ID
        const quizId = req.session.PhishQuiz.id; 
        const quiz = await quizModel.findById(quizId);

        if (!quiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }

        // Fetch questions using their IDs from the database
        const questionIds = quiz.questions.map((q) => q.questionId);
        const questions = await questionModel.find({ _id: { $in: questionIds } });
      


        // Return the questions as a response
        res.status(200).json({ questions });
    } catch (error) {
        console.error("Error fetching quiz questions:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

async function checkCurrentQuiz(req){
  if(req.session.PhishQuiz){
    const Quiz =await quizModel.findById(req.session.PhishQuiz.id);
    const currentTime = new Date(); 
    const startTime = Quiz.date;
    const timeLimitInMillis = 30 * 60 * 1000; //time limit is half hour for every simulation 
  
    const timeElapsed = currentTime - startTime;
    if(timeElapsed>timeLimitInMillis){
      return {status :false };
    }else{
      return {status :true , id:req.session.PhishQuiz.id};
    }

  }else{
    return {status:false};
  }
}
async function submitQuizAnswer(req,res){
  try{

  const {questionID,Answer}=req.body;
  if(!questionID||!Answer){
    res.status(400).json({message:"Bad Request incorrect parameters "});
    return ; 
  }
  //first fetch the question from the question model
  const question = await questionModel.findById(questionID); 
  //check if the question is in the quiz or not 
  const currentquiz= await quizModel.findById(req.session.PhishQuiz.id);

  const idExists = currentquiz.questions.some(obj => {
   
    return obj.questionId.equals(question._id)});

  if(!idExists){
    res.status(400).json({message:"Bad Request Incorrect question id "});
    return;
  }
  //save the new answer in the question 

  let questionInQuiz =currentquiz.questions.find(item=> item.questionId.equals(question._id));
  questionInQuiz.answer=Answer;
  //save the answer to the question firstly 
    await currentquiz.save();
    //calculate the new overall score and the principle score 
    await calaculateAccuracy(currentquiz,question)
    res.status(200).json({message:"The Answer has been saved successfully "});
  
  }catch (error){
    res.status(500).json({message : "Internal Server Error "});
    console.log(`An error happened during the submission of the answer for the phishing assesment ${error.stack}`);
  }


}

async function calaculateAccuracy(quiz,Sendedquestion){
let accuracy=0 ; 

  //get the current question principle 
  const principle=Sendedquestion.targetedPrinciple;
  const questionIds = quiz.questions.map(question => question.questionId);
  const questions = await questionModel.find({ _id: { $in: questionIds } });
  const questionsMap = questions.reduce((map, question) => {
    map[question._id.toString()] = question; // Use `toString()` to ensure the key is a string
    return map;
  }, {});
  //get All the principle questions 
  //compare between the quiz answers and the rest of the answers
  let count=0; 
  for(let ques of quiz.questions){
const Question =questionsMap[ques.questionId.toString()];

if(Question.targetedPrinciple===principle){
 count++;
  if(ques.answer===Question.rightChoice){
accuracy+=4.16
  }
}

if(count >=3){
  
  break;
}

  }
  //iterate over every question and compare the save answer with the right answer if true +4.16 else +0 
  //save the total accuracy again for the principle by summing up all the questions scores
   //calculate the main accuracy by iterate over the 8 principles again and summing all the accuracies then use Math.round()
  let overall_score=0; 
  for(const CurrentPrinciple of quiz.principlesAccuracy){
    
    if(CurrentPrinciple.principle===principle){
      CurrentPrinciple.accuracy=accuracy;
      
     
    }
    overall_score+=CurrentPrinciple.accuracy;
  }
  overall_score=Math.round(overall_score);
 
  quiz.overallAccuracy=overall_score;

  //save the new updates 
  await quiz.save();
 
}

async function getQuizSummary(req,res){
  try{
    if(!req.session||!req.session.PhishQuiz){
      res.status(400).json({message:"Error Bad Request Unvalid Quiz "});
      return;
    }
    const quiz = await quizModel.findById(req.session.PhishQuiz.id);
      //get all the principles scores in the format of 100 
    //get the overall accuracy in terms of 100 
    let QuizReport= quiz.principlesAccuracy.map(handleQuizPrinciples);
    console.log("in get quiz summary and the quiz will be deleted ")
    delete req.session.PhishQuiz;
    res.status(200).json({Report:QuizReport,TotalScore:quiz.overallAccuracy});
    return ;
  
  }catch (error ){
    console.log(`An Error happened During Fetch the quiz summary : ${error.stack}`);
    res.status(500).json({message:"Internal Server Error "});
  }
 
}

function handleQuizPrinciples(principle){
  let obj={"principle":principle.principle,
  "score":Math.round(principle.accuracy*8)
};

  return obj;
}


const checkQuizTime = async (req,res,next) => {
  console.log("in check quiz time ")
  const currentQuiz =await quizModel.findById(req.session.PhishQuiz.id);
  const currentTime = new Date(); 
  const startTime = currentQuiz.date;
  const timeLimitInMillis = 30 * 60 * 1000; //time limit is half hour for every simulation 

  const timeElapsed = currentTime - startTime;

  if (timeElapsed > timeLimitInMillis) {
    console.log("the time passed and the quiz will be deleted ")
    delete req.session.PhishQuiz; //remove the current quiz from the session as it ended 
    return res.status(400).json({ 
      warning: 'Time limit has expired..' 
    });
   
  } else {

   
  return next();
  }
};

function EndQuiz(req,res){
  delete req.session.PhishQuiz;
  res.redirect()
}


  


    module.exports={
createQuiz,
GetQuizQuestion,
submitQuizAnswer,
getQuizSummary,
checkQuizTime
    };