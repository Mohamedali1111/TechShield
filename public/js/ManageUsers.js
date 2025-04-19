const descriptions=new Map();
function AddDescription(name,text,key){
descriptions.set(name,{text,key});
}

function ShowDescription(name){
    document.getElementById("ModalDetails").innerHTML="Organization Details ";
    document.getElementById("userName").innerText = `${descriptions.get(name).text}`;
    document.getElementById("userModal").classList.add("active");
}

async function deleteOrg(name){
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
    alert(`✅ organization added successfully!`);
}else{
    const data=await response.json();
    closeAddOrgModal();
    alert(`${data.message}`);
}
  
}