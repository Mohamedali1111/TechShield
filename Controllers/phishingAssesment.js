const questionModel=require('../Models/principleQuestions');
const mongoose=require('mongoose');
const quizModel= require('../Models/PhishingQuiz')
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
       
        const questions = await questionModel.find({ targetedPrinciple: principle });
  
        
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
      throw error; // Propagate the error for further handling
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
  async function createQuiz(req,res) {
    try {
 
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
      res.status(200).json({"message":`the quiz has been created successfully for the user ${req.session.user.email} And quiz : 
      ${newQuiz._id}`});
    } catch (error) {
      console.error('Error creating new phishing quiz:', error);
    }
  }

  async function GetQuizQuestion(req,res){
    //the function will use the question number sent in the parameter 
    const RequiredNum=req.query.question;
    //the function will fetch from the database the questionid by the question number and the quiz id 
     let CurrentQuiz=await quizModel.findById("67529cd99896793c02b5a48a");
     let questionid = CurrentQuiz.questions[RequiredNum].questionId;

    //after getting the question id the question model will be asked for the question with this id
    let CurrentQuestion=await questionModel.findById(questionid);
    CurrentQuestion=CurrentQuestion.toObject();
    //after getting the question the test page will be loaded again 
     delete CurrentQuestion.rightChoice;
    delete CurrentQuestion.targetedPrinciple;
    
    res.status(200).json({"question":CurrentQuestion});
    
  }

  


    module.exports={
createQuiz,
GetQuizQuestion
    };