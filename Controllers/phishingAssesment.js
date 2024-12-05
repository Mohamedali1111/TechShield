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
  async function createQuiz() {
    try {
 
      const randomQuestions = await getRandomQuestionsForPrinciples();
  
console.log("start");
     const accuracyByPrinciple=await createphishingacc();
     console.log("end"+accuracyByPrinciple);
     console.log("start in creating");
      const quizData = {
        date: new Date(), 
        userId: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'), 
        principlesAccuracy:  accuracyByPrinciple,
        overallAccuracy: 0, 
        questions: randomQuestions.map((question, index) => ({
          questionId: question._id, 
          num: index + 1, 
          answer: "", 
        })),
      };
      console.log("end in creating");
     
      const newQuiz = new quizModel(quizData);
  
 
      await newQuiz.save();
  
      console.log('New phishing quiz saved successfully:', newQuiz);
    } catch (error) {
      console.error('Error creating new phishing quiz:', error);
    }
  }
  




    module.exports={

    };