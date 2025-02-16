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