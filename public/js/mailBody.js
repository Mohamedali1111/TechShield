function openReportPopup() {
    document.getElementById("reportPopup").style.display = "flex";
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

function submitReport() {
    const checkedReasons = Array.from(document.querySelectorAll('input[name="reason"]:checked')).map(checkbox => checkbox.value);
    console.log("Report submitted with reasons:", checkedReasons);

  
    closeReportPopup();
}

