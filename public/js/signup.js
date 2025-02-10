document.getElementById("signupForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    // Get form values
    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const phoneNumber = document.getElementById("phoneNumber").value;
    const birthDate = document.getElementById("birthDate").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Get interest-related values
    const freeTimeActivity = document.querySelector('select[name="freeTimeActivity"]').value;
    const platform = document.querySelector('select[name="platform"]').value;
    const contentType = document.querySelector('select[name="contentType"]').value;

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    const userData = {
        name,
        email,
        phoneNumber,
        birthDate,
        password,
        freeTimeActivity,
        platform,
        contentType
    };

    try {
        const response = await fetch("http://localhost:3000/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData),
        });

        const result = await response.json();
        if (response.ok) {
            alert(`User registered successfully! Predicted Interest: ${result.interest}`);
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
    // Select the step(s) and the "Next" button
    const formSteps = document.querySelectorAll(".form-step");
    const nextBtn = document.querySelector(".next-btn");
    let currentStep = 0;
  
    // Function to update the visible step
    function updateSteps() {
      formSteps.forEach((step, index) => {
        if (index === currentStep) {
          step.classList.add("active");
        } else {
          step.classList.remove("active");
        }
      });
    }
  
    // Clear error messages for the active step
    function clearErrors() {
      const errorSpans = document.querySelectorAll(".form-step.active .error-message");
      errorSpans.forEach(span => span.textContent = "");
    }
  
    // Display an error message for a specific input
    function showError(inputElement, message) {
      const errorSpan = inputElement.parentElement.querySelector(".error-message");
      if (errorSpan) {
        errorSpan.textContent = message;
      }
    }
  
    // Validate all required fields in the first step
    function validateStep1() {
      clearErrors();
      let isValid = true;
  
      const username = document.getElementById("username");
      const email = document.getElementById("email");
      const phoneNumber = document.getElementById("phoneNumber");
      const birthDate = document.getElementById("birthDate");
      const password = document.getElementById("password");
      const confirmPassword = document.getElementById("confirmPassword");
  
      // Username validation
      if (username.value.trim() === "") {
        showError(username, "Username is required.");
        isValid = false;
      }
  
      // Email validation
      if (email.value.trim() === "") {
        showError(email, "Email is required.");
        isValid = false;
      } else if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
        showError(email, "Please enter a valid email.");
        isValid = false;
      }
  
      // Phone number validation (at least 10 digits)
      if (phoneNumber.value.trim() === "") {
        showError(phoneNumber, "Phone number is required.");
        isValid = false;
      } else if (!/^\d{10,}$/.test(phoneNumber.value.trim())) {
        showError(phoneNumber, "Please enter a valid phone number (at least 10 digits).");
        isValid = false;
      }
  
      // Birthdate validation
      if (birthDate.value === "") {
        showError(birthDate, "Birthdate is required.");
        isValid = false;
      }
  
      // Password validation
      if (password.value === "") {
        showError(password, "Password is required.");
        isValid = false;
      } else if (password.value.length < 6) {
        showError(password, "Password must be at least 6 characters.");
        isValid = false;
      }
  
      // Confirm password validation
      if (confirmPassword.value === "") {
        showError(confirmPassword, "Please confirm your password.");
        isValid = false;
      } else if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match.");
        isValid = false;
      }
  
      return isValid;
    }
  
    // Next button event listener: validate then move to next step if valid
    nextBtn.addEventListener("click", () => {
      if (currentStep === 0 && !validateStep1()) {
        // If validation fails, remain on the current step.
        return;
      }
      // For this demo, if there's no next step defined, you might want to log a message or submit the form.
      // Otherwise, increment the step counter and update the view.
      currentStep++;
      updateSteps();
    });
  
    // Initialize the view with the first step
    updateSteps();
  });
  function goBack() {
    window.location.href = '/home/signup'; 
}