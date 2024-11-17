function openReportPopup(emailId) {
    // Save the emailId for later use
    document.getElementById('reportPopup').dataset.emailId = emailId;
    document.getElementById('reportPopup').style.display = 'block';
}

function closeReportPopup() {
    document.getElementById('reportPopup').style.display = 'none';
}



function closeReportPopup() {
    document.getElementById("reportPopup").style.display = "none";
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

    fetch('/SimulatePhishing/submitResponse', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ Mailid: emailId, answers: selectedReasons }),
    })
        .then(response => response.json())
        .then(data => {
            console.log(data);
        })
        .catch(error => {
            console.error('Error:', error);
        });

    closeReportPopup();
}
