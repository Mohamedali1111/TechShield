document.getElementById("signupForm").addEventListener("submit", async (event) => {
    event.preventDefault(); // Prevent the default form submission

    // Get form values
    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const phoneNumber = document.getElementById("phoneNumber").value;
    const birthDate = document.getElementById("birthDate").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // Prepare data to send to the server
    const userData = { name, email, phoneNumber, birthDate, password };

    try {
        const response = await fetch("http://localhost:3000/auth/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData),
        });

        const result = await response.json();
        if (response.ok) {
            alert(result.message); 
            window.location.href = "/home/signin";
        } else {
            alert(result.message); 
        }
    } catch (error) {
        console.error("Error during signup:", error);
        alert("An error occurred. Please try again.");
    }
});



document.addEventListener("DOMContentLoaded", () => {
    const formSteps = document.querySelectorAll(".form-step");
    const nextBtn = document.querySelector(".next-btn");
    const prevBtn = document.querySelector(".prev-btn");
    let currentStep = 0;

    function updateSteps() {
        formSteps.forEach((formStep, index) => {
            formStep.classList.toggle("active", index === currentStep);
        });
    }

    nextBtn.addEventListener("click", () => {
        if (currentStep < formSteps.length - 1) {
            currentStep++;
            updateSteps();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentStep > 0) {
            currentStep--;
            updateSteps();
        }
    });
});