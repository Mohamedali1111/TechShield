async function deleteFB(id){
const response = await fetch("/admin/feedbacks/delete", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id:id})
});
if(response.ok){
    location.reload();
}
}

async function updateFB(id ,status){
    const response = await fetch("/admin/feedbacks/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id:id , status:status})
    });
    if(response.ok){
        location.reload();
    }
}