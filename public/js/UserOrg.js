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
async function acceptUser(UserId,button){
    const response = await fetch('/user/org/request/JoinOrg/Accept', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({UserId})  
      });
      if(response.ok){
        const row = button.closest('tr');
    row.remove();
        showAlert(`✅ The request Has been approved `, "fas fa-check-circle");
      }else{
        const data=await response.json();
        showAlert(`❌ ${data.message}`, "fas fa-times-circle");
      }

}
async function DeleteUserOrg(UserId,button){
    const response = await fetch('/user/org/delete/OrgUser', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({UserId})  
      });
      if(response.ok){
        const row = button.closest('tr');
        row.remove();
        showAlert(`✅ The User Has Been Deleted `, "fas fa-check-circle");
      }else{
        const data=await response.json();
        showAlert(`❌ ${data.message}`, "fas fa-times-circle");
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
  
  
  async function rejectUser(UserId,button) {
    const response = await fetch('/user/org/request/JoinOrg/Decline', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({UserId})  
      });
      if(response.ok){
        const row = button.closest('tr');
    row.remove();
        showAlert(`✅ The request Has been rejected `, "fas fa-check-circle");
      }else{
        const data=await response.json();
        showAlert(`❌ ${data.message}`, "fas fa-times-circle");
      }
     
  }
function openModal(text) {
    document.getElementById('joinModal').style.display = 'flex';
    document.getElementById('modalOrgName').textContent = text;
}