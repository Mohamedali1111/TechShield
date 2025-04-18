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
}
  
}