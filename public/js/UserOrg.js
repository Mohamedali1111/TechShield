async function submitRequest(OrgName){
    const response = await fetch('/user/org/request/JoinOrg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ OrgName})  
      });
      const data =await response.json();
      openModal(data.message);
      

}
async function AcceptRequest(UserId){
    const response = await fetch('/user/org/request/JoinOrg/Accept', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({UserId})  
      });
      if(response.ok){

      }

}

function showAlert(message, icon = "fas fa-check-circle") {
    const box = document.getElementById("alertBox");
    const text = document.getElementById("alertText");
    box.querySelector("i").className = icon;
    text.textContent = message;
    box.classList.add("show");
  
    setTimeout(() => {
      box.classList.remove("show");
    }, 4000); // alert disappears after 4s
  }
  
  function acceptUser(index) {
    const user = waitingUsers[index];
    showAlert(`✅ ${user.name} accepted into ${user.organization}`, "fas fa-check-circle");
    waitingUsers.splice(index, 1);
    loadOrganizations();
  }
  
  function rejectUser(index) {
    const user = waitingUsers[index];
    if (confirm(`Are you sure you want to reject ${user.name}?`)) {
      waitingUsers.splice(index, 1);
      showAlert(`❌ ${user.name} has been rejected`, "fas fa-times-circle");
      loadOrganizations();
    }
  }
function openModal(text) {
    document.getElementById('joinModal').style.display = 'flex';
    document.getElementById('modalOrgName').textContent = text;
}