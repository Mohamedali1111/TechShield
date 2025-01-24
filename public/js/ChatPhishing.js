
const ChatMessagesbu = new Map();
const ChatMessagesu =new Map();
const ChatMessagesau =new Map();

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

function submitReport(emailId, isPhishing = true) {
    alert(`Report submitted for Email ID: ${emailId}, Phishing: ${isPhishing}`);
    closeReportPopup();
}

function limitSelection() {
const checkboxes = document.querySelectorAll('input[name="reason"]');
const checkedCheckboxes = Array.from(checkboxes).filter(checkbox => checkbox.checked);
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

   
    chatMessages.innerHTML = '';
    
        chatMessages.innerHTML = `
            <div class="message received">
                <p>${ChatMessagesbu.get(user)} <a href="http://fake-bank.com" class="phishing-link">${ChatMessagesu.get(user)} </a> <span>${ChatMessagesau.get(user)} </span> </p>
               
            </div>
         
        `;
    
    

   
    document.querySelectorAll('.chat-item').forEach(item => item.classList.remove('active'));
    document.querySelector(`.chat-item[onclick="loadChat('${user}')"]`).classList.add('active');
}

function addToMap(index,a,b,c){
    
    ChatMessagesbu.set(index,a);
    ChatMessagesu.set(index,b);
    ChatMessagesau.set(index,c);
}
