


  

async function Login(){
    const username= document.getElementById("username").value;
    const password = document.getElementById("password").value;

   const response=await fetch('/sqlsimulation/EasyLevel/signin',{
        method:"POST",
        headers: {
            'Content-Type': 'application/json', // You can change this to 'application/x-www-form-urlencoded' or 'multipart/form-data' if needed
          }, 
           body: JSON.stringify({
            UserName: username,
            Password: password,
            
          })
    });
    const data=await response.json();
console.log(data)
    if(!response.ok){
        showHint(` Server Reponses : ${data.message}`);
    }else{
        showHint(` Server Reponses : ${data.data.length===0?"No users Found ":JSON.stringify( data.data)}`)
    }


}

async function signup(){
    const username=document.getElementById("username").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    const address=document.getElementById("address").value;

    const response=await fetch('/sqlsimulation/EasyLevel/Submit',{
        method:"POST",
        headers: {
            'Content-Type': 'application/json', // You can change this to 'application/x-www-form-urlencoded' or 'multipart/form-data' if needed
          }, 
           body: JSON.stringify({
            UserName: username,
            Password: password,
            Email:email,
            Address: address
            
          })
    });
console.log(response)
    if(response.redirected){
        window.location.href=response.url;
        return;
    }
    const data=await response.json();
    showHint(`Server Replies with : ${data.message}`)


}

