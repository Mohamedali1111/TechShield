document.getElementById("search-bar").addEventListener('keydown',(event)=>{
    if(event.key==="Enter"){
        searchproducts()
    }

})
const cart=new Map();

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

async function searchproducts(){
    
    const input = document.getElementById("search-bar").value;
    if(input.trim()!==""){
        const result=await fetch(`/sqlsimulation/HardLevel/productsearch?name=${input}`);
        console.log(result)
        const obj=await result.json();
        showResponsePopup(obj.message,JSON.stringify(obj.data,null,2));
    }
}

async function getProductsbyprice(){
    if(!min||!max){
        return;
    }
    const min =document.getElementById("min-price").value;
    const max = document.getElementById("max-price").value;
    const result=await fetch(`/sqlsimulation/HardLevel/productfilter?min=${min}&max=${max}`)
    const obj=await result.json();
    showResponsePopup(obj.message,JSON.stringify(obj.data,null,2));

}

function appendCart(id,quantity){
    if (cart.has(id)) {
        
        let item = cart.get(id);
        item.quantity += quantity;
        cart.set(id, item);
    } else {
        
        cart.set(id, { id, quantity });
    }
  

}
async function CreateOrder(){
    const instructions = document.getElementById("order-notes").value;
    const discount = document.getElementById("discount-code").value;
    const shipping = document.getElementById("shipping-address").value;
    const billing = document.getElementById("billing-address").value;
    if(!cart.size<=0){
        const result=await fetch("/sqlsimulation/HardLevel/createorder",{
            method:"post",
            body:JSON.stringify({
                "OrderDetails":{
                    "shipping":shipping,
                    "billing":billing,
                    "discount":discount,
                    "instructions":instructions
            
                },
                "OrderItems":Array.from(cart.values())
            }),
            headers: {
                "Content-Type": "application/json"  // Important: Tells server it's JSON

            }
        });
        const obj=await result.json();
    showResponsePopup(obj.message,JSON.stringify(obj.data,null,2));

    }
}
async function submitflag(){
    
    const text =document.getElementById("flag-name").value;
    const result=await fetch("/sqlsimulation/HardLevel/submitflag",{
        method:"post",
        body:JSON.stringify({
           "Answer":text
        }),
        headers: {
            "Content-Type": "application/json"  // Important: Tells server it's JSON

        }
    });
    
    if(result.redirected){
        window.location.href="/home"
    }


}
function closeServerResponsePopup() {
    console.log("inclose")
    document.getElementById("serverResponseModal").style.display = "none";
}
