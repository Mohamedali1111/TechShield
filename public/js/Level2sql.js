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


//  async function showResponsePopup(response) {
//     console.log(response)
   
//     document.getElementById("Modal_Title").innerHTML="Server Response : ";
//     document.getElementById("Modal_Body").innerHTML=` Message : ${response.message} <br><br> Data :  ${response.data.length>0?JSON.stringify(response.data[0]):"Empty"} `;
//     document.getElementById("hintModal").style.display = "block";
// }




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
