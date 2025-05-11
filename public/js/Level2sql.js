document.getElementById("latest_news_input").addEventListener("keydown",function (event){
    if(event.key==="Enter"){
        searchLatestNews();
    }
})


async function searchLatestNews(){
    //get the string 
    const SearchString =document.getElementById("latest_news_input").value;
    //send the request 
    const result=await fetch("/sqlsimulation/MediumLevel/getnews",{
        method:"post",
        body:JSON.stringify({SearchString:SearchString}),
        headers: {
            "Content-Type": "application/json"  // Important: Tells server it's JSON
        }
    });
const obj=await result.json();


    
    //display the response 
    showResponsePopup(obj.message,!result.ok?obj.data:JSON.stringify(obj.data,null,2));
   
}



async function submitPoliticalMail(){
    const mail =document.getElementById("politics_mail").value;
    const result=await fetch("/sqlsimulation/MediumLevel/submitmail",{
        method:"post",
        body:JSON.stringify({mail:mail}),
        headers: {
            "Content-Type": "application/json"  // Important: Tells server it's JSON
        }
    });
const obj=await result.json();
showResponsePopup(obj.message,JSON.stringify(obj.data,null,2));
 

} 

async function SearchFifaMatches(){
    const title =document.getElementById("fifa_title").value;

    const result=await fetch(`/sqlsimulation/MediumLevel/fifaupdates?title=${title}`,{
        method:"get"
    });
const obj=await result.json();
showResponsePopup(obj.message,obj.data.length>0?JSON.stringify(obj.data[0],null,2):"Empty");
}


async function SearchMedical(){
    
    const name =document.getElementById("ai_input").value;
    const result=await fetch(`/sqlsimulation/MediumLevel/ai-medical-report?name=${name}`,{
        method:"get"
    });
    const obj=await result.json();
    showResponsePopup(obj.message,obj.data.length>0?JSON.stringify( result.ok?obj.data[0]:obj.data,null,2):"Empty");
}

async function SearchMovie(){
    const name =document.getElementById("Movie_name").value;
    const result=await fetch(`/sqlsimulation/MediumLevel/SearchMovie?name=${name}`,{
        method:"get"
    });
    const obj=await result.json();
showResponsePopup(obj.message,obj.data.length>0?JSON.stringify( result.ok?obj.data[0]:obj.data,null,2):"Empty");
    
    
    
}
async function submitDailyNewsMail(){
    const mail =document.getElementById("daily_mail").value+" ";
    
    const result=await fetch("/sqlsimulation/MediumLevel/subscribe-daily-news",{
        method:"post",
        body:JSON.stringify({mail:mail}),
        headers: {
            "Content-Type": "application/json"  // Important: Tells server it's JSON
        }
    });
const obj=await result.json();
showResponsePopup(obj.message,JSON.stringify(obj.data,null,2));
 

} 

async function Submit(){
    const nameInputs = document.querySelectorAll(".name-input");
    let names = [];
    
    nameInputs.forEach(input => {
        if (input.value.trim() !== "") {
            names.push(input.value.trim());
        }
    });
    if(names.length<=0){
        alert("Enter at Least one name");
        return;
    }
    const result=await fetch("/sqlsimulation/MediumLevel/submit",{
        method:"post",
        body:JSON.stringify({Answers:names}),
        headers: {
            "Content-Type": "application/json"  // Important: Tells server it's JSON
        }
    });
    if(!result.ok){
        
        alert(`Submission Failed : ${await result.json().message}`);
    }else{
        window.location.href="/user/scores";
    }

}




function showResponsePopup(message,data) {


    // Set the response message
    document.getElementById("response-message").innerHTML = `Message: ${message}`;

    // Format JSON data properly
    // let formattedData = response.data.length > 0 ? JSON.stringify(response.data[0], null, 2) : "No Data Available";

    // Insert formatted JSON into the response box
    document.getElementById("serverResponseBox").innerHTML = `<pre>${data}</pre>`;

    // Show the modal
    document.getElementById("serverResponseModal").style.display = "block";
}

// Close Modal Function
function closeServerResponsePopup() {
    document.getElementById("serverResponseModal").style.display = "none";
}
