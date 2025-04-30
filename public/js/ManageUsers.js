const descriptions=new Map();
function AddDescription(name,text,key){
descriptions.set(name,{text,key});
}

function ShowDescription(name){
    document.getElementById("ModalDetails").innerHTML="Organization Details ";
    document.getElementById("userName").innerText = `${descriptions.get(name).text}`;
    document.getElementById("userModal").classList.add("active");
}

async function deleteOrg(name,button){
    const key =descriptions.get(name).key;
    const response = await fetch('/admin/delete/Org', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ OrgId: key })  // ✅ send proper JSON
      });
      const data=await response.json();
      alert(`${data.message}`);
      button.closest("tr").remove();

}
async function addOrganization(e) {
    e.preventDefault();
const Form=document.getElementById("AddOrgForm")
const data= new FormData(Form)
const response = await fetch('/admin/create/Org', {
    method: 'POST',
    body: data,
  });
if(response.ok){
    closeAddOrgModal();
    LoadOrganizations();
    alert(`✅ organization added successfully!`);
}else{
    const data=await response.json();
    closeAddOrgModal();
    alert(`${data.message}`);
   
}
  
}

let CurrentOrg=null;
 function openAssignModal(organizationId) {
    CurrentOrg=organizationId;
    document.getElementById('assignModal').classList.add('active');
    document.getElementById('modEmail').value = '';

}

async function AssignModerator(){
    if(!CurrentOrg){
        alert("No Organization Is Selected ");
        return;
    }
    const moderatorEmail=document.getElementById('modEmail').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(moderatorEmail)){
        alert("Please Enter Valid Email ");
        return;
    }
    const response = await fetch('/admin/update/OrgMod', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ organizationId:CurrentOrg
            ,moderatorEmail:moderatorEmail })  // ✅ send proper JSON
      });

      const data =response.json();
      alert(`${data.message}`);
      LoadOrganizations();


}
async function LoadOrganizations(){
    let OrgList=document.getElementById("orgList");
    const response = await fetch('/admin/GetOrganizations', {
        method: 'GET',
      });
      const Data=await response.json();
    
      OrgList.innerHTML="";
      Data.forEach(org => {
        AddDescription(`${org.name}`,`${org.description}`,`${org._id}`)
        OrgList.innerHTML+=`
        <tr>
        <td> ${org.name} </td>
        <td> ${org.industry} </td>
        <td> ${org.members.length} </td>
        <td> ${org.moderator?org.moderator.name:"Not Assigned"} </td>
        <td class="action-buttons">
           
            <button class="delete-btn" onclick="deleteOrg('${org.name}',this)">🗑️ Delete</button>
           
            <button class="details-btn" onclick="ShowDescription('${org.name}')">ℹ️ Details</button>
            <button class="assign-btn" onclick="openAssignModal('${org._id}')">👤 Assign</button>
        </td> 
    </tr>
        `
        
      });
   
}

