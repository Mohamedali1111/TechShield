async function submitRequest(OrgName){
    const response = await fetch('/user/org/request/JoinOrg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ OrgName})  // ✅ send proper JSON
      });
      const data =await response.json();
      openModal(data.message);
      

}
function openModal(text) {
    document.getElementById('joinModal').style.display = 'flex';
    document.getElementById('modalOrgName').textContent = text;
}