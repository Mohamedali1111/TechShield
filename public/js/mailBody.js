

function openReportPopup(emailId) {
    // Save the emailId for later use in the dataset
    const popup = document.getElementById('reportPopup');
    popup.dataset.emailId = emailId;

    // Add the "active" class to display and center the popup
    popup.classList.add('active');
}

function closeReportPopup() {
    // Remove the "active" class to hide the popup
    const popup = document.getElementById('reportPopup');
    popup.classList.remove('active');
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

function submitReport(emailId = null, isPhishing = true) {
    if (!emailId) {
        emailId = document.getElementById('reportPopup').dataset.emailId;
    }

    // Collect reasons if the user is reporting phishing
    const selectedReasons = isPhishing
        ? Array.from(document.querySelectorAll('input[name="reason"]:checked')).map(input => input.value)
        : [];

    fetch('/SimulatePhishing/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ Mailid: emailId, answers: selectedReasons }),
    })
    .then(response => {
        if(!response.ok){
            displaySuccessMessage("Simulation time has expired","red");
            setTimeout(() => {
                window.location.href="/SimulatePhishing/highScores";
            }, 3000);
           
        }else{
            displaySuccessMessage("Submitted successfully!","#4CAF50");
        }
    })
  
    .catch(error => {
        console.error('Error during submission:', error);
    });

    closeReportPopup();
}
console.log(`the time at start is ${localStorage.getItem("totalTime")}`);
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



function navigateBack() {
    window.history.back();
}


function endSimulation() {
    window.location.href = '/home/'; 
}

function navigateBack() {
    window.location.href = "/SimulatePhishing/EasyLevel"; 
}




    // Timer logic
    let totalTime = localStorage.getItem('totalTime') || 60 * 60; 
    const timerElement = document.getElementById("time-remaining");

    function startTimer() {
        function updateTimer() {
            const minutes = Math.floor(totalTime / 60);
            const seconds = totalTime % 60;
            timerElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
            
            if (totalTime <= 0) {
                clearInterval(timerInterval);
                alert("Time's up! Ending simulation.");
                window.location.href = "/home";
            } else {
                totalTime--;
                localStorage.setItem('totalTime', totalTime);
            }
        }
        updateTimer(); 
        const timerInterval = setInterval(updateTimer, 1000);
    }

    startTimer();