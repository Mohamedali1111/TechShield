//chatmessages before url 
const ChatMessagesbu = new Map();
//chatmessaged url 
const ChatMessagesu =new Map();
//chatmessages after url 
const ChatMessagesau =new Map();
let selectedPrinciples=[];

let CurrentChat=null;

function sendMessage() {
    let message = document.getElementById("messageInput").value;
    if (message.trim() === "") return;

    let chatBox = document.getElementById("chat-messages");
    chatBox.innerHTML += `<div class="message sent"><p>${message}</p><span class="timestamp">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span></div>`;
    document.getElementById("messageInput").value = "";

    setTimeout(() => {
        chatBox.innerHTML += `<div class="message received"><p>Hey, check this out: <a href="#">http://scam-site.com</a></p><span class="timestamp">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span></div>`;
    }, 1000);
}

function navigateBack() {
    window.history.back();
}

function openReportPopup(emailId) {
    document.getElementById("reportPopup").style.display = "flex";
}

function closeReportPopup() {
    document.getElementById("reportPopup").style.display = "none";
}

function endSimulation() {
    alert("Simulation Ended.");
    window.location.href = "/home";
}

async function submitReport(empty) {
    if(CurrentChat!==null){

    
    // Example API endpoint
const apiUrl = '/SimulatePhishing/chats/submitanswer';

   // Send the POST request
   const response = await fetch(apiUrl, {
    method: 'POST', 
    headers: {
      'Content-Type': 'application/json' 
    },
    body: JSON.stringify({MessageId:CurrentChat,Answers:empty?[]:selectedPrinciples}) 
  });

  // Check if the response is OK (status code 200-299)
  if (!response.ok) {

    displaySuccessMessage("An Error Happened ","red");
  }else{
    closeReportPopup();
    displaySuccessMessage("Submitted Successfully ","#4CAF50");
    
  }
    }else{
        displaySuccessMessage("Please select chat ","red");
    }

    
}

function displaySuccessMessage(text,color) {
    const successMessage = document.createElement("div");
    successMessage.textContent = text;
    successMessage.style.position = "fixed";
    successMessage.style.bottom = "20px";
    successMessage.style.left = "50%";
    successMessage.style.transform = "translateX(-50%)";
    successMessage.style.backgroundColor = color;
    successMessage.style.color = "white";
    successMessage.style.padding = "10px 20px";
    successMessage.style.borderRadius = "5px";
    successMessage.style.boxShadow = "0px 4px 6px rgba(0, 0, 0, 0.1)";
    successMessage.style.zIndex = "1000";
    document.body.appendChild(successMessage);

    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

function limitSelection() {
const checkboxes = document.querySelectorAll('input[name="reason"]');
const checkedCheckboxes = Array.from(checkboxes).filter(checkbox => checkbox.checked);


if(checkedCheckboxes.length<=4){
    selectedPrinciples=[];
    
    for (let i =0;i<checkedCheckboxes.length;i++){
        
     selectedPrinciples.push(checkedCheckboxes[i].value);
       
    }
    
}
   


const submitButton = document.getElementById("submitReportBtn");
const statusMessage = document.getElementById("selectionStatus");

if (checkedCheckboxes.length > 4) {
statusMessage.textContent = "You can select a maximum of 4 reasons.";
submitButton.disabled = true;
} else {
statusMessage.textContent = `Selected ${checkedCheckboxes.length} of 4 reasons.`;
submitButton.disabled = checkedCheckboxes.length === 0; 
}
}

function goBack() {
    window.history.back();
}

function loadChat(user,sender) {
   
    const chatTitle = document.getElementById("chat-title");
    const chatMessages = document.getElementById("chat-messages");
    chatTitle.textContent = sender;
    CurrentChat=user;

   
    chatMessages.innerHTML = '';
    
        chatMessages.innerHTML = `
            <div class="message received">
                <p>${ChatMessagesbu.get(user)} <a href="javascript:void(0)" class="phishing-link">${ChatMessagesu.get(user)} </a> <span>${ChatMessagesau.get(user)} </span> </p>
               
            </div>
         
        `;
    
    

   
    document.querySelectorAll('.chat-item').forEach(item => item.classList.remove('active'));
    document.querySelector(`.chat-item[onclick="loadChat('${user}','${sender}')"]`).classList.add('active');
}

function addToMap(index,a,b,c){
    
    ChatMessagesbu.set(index,a);
    ChatMessagesu.set(index,b);
    ChatMessagesau.set(index,c);
}

















document.getElementById("back-button").addEventListener("click", () => {
    window.history.back();
});
















function initializePage() {
    const latestAttemptText = document.getElementById("latest-attempt-text");
    const beginnerBtn = document.getElementById("beginner-btn");
    const intermediateBtn = document.getElementById("intermediate-btn");
    const advancedBtn = document.getElementById("advanced-btn");

    // Parse data from hidden inputs
    const topScores = JSON.parse(document.getElementById("topScores").value);
    const lastUnlockedLevel = document.getElementById("lastUnlockedLevel").value;

    const levelMapping = {
        easy: beginnerBtn,
        medium: intermediateBtn,
        hard: advancedBtn,
    };

    let message = "You have not attempted any levels yet. Start from Beginner.";
    let levelsUnlocked = 0;
    beginnerBtn.disabled = false;

    // Process top scores
    topScores.forEach((level) => {
        const { simulationLevel, topScore } = level;
        if (topScore !== null) {
            levelsUnlocked++;
            levelMapping[simulationLevel].disabled = false;
        }
    });

    // Handle the last unlocked level
    if (lastUnlockedLevel) {
        if (lastUnlockedLevel === "easy") {
            intermediateBtn.disabled = false;
            message = "You completed Beginner. Proceed to Intermediate!";
        } else if (lastUnlockedLevel === "medium") {
            advancedBtn.disabled = false;
            message = "You completed Intermediate. Proceed to Advanced!";
        } else if (lastUnlockedLevel === "hard") {
            message = "You completed all levels! Feel free to revisit any level.";
        }
    }

    // Update message and enable buttons
    latestAttemptText.innerText = message;
    Object.values(levelMapping).forEach((btn) => {
        if (!btn.disabled) {
            btn.onclick = () => alert(`You selected the ${btn.innerText} level. Starting the exercise...`);
        }
    });
}

window.onload = initializePage;
