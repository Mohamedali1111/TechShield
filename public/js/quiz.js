let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let hintCount = 5; // Initialize hint count
let viewedHints = new Set(); // Track viewed hints

// UI Elements
const questionCountElement = document.querySelector(".question-count");
const questionElement = document.querySelector(".question");
const optionsContainer = document.querySelector(".options");
const prevButton = document.querySelector(".prev-btn");
const nextButton = document.querySelector(".next-btn");
const progressBar = document.querySelector(".progress-bar");
const quizSummary = document.querySelector(".quiz-summary");
const scoreElement = document.querySelector("#score");
const starsContainer = document.querySelector(".stars");
const feedbackSection = document.getElementById("feedback-section");
const hintsButton = document.getElementById("hints-btn");
const hintContainer = document.getElementById("hint-container");
const hintImage = document.getElementById("hint-image");

// Fetch questions from the server
async function fetchQuestions() {
try {
const response = await fetch('/SimulatePhishing/phishquiz/questions');
const data = await response.json();
questions = data.questions;
populateSidebar();
loadQuestion();
} catch (error) {
console.error("Error fetching questions:", error);
}
}

// Populate the sidebar with question numbers
function populateSidebar() {
const sidebar = document.getElementById("question-list");
sidebar.innerHTML = ""; // Clear the sidebar before populating it

questions.forEach((_, index) => {
const listItem = document.createElement("li");
listItem.textContent = `Question ${index + 1}`;
listItem.dataset.index = index;
listItem.addEventListener("click", () => {
    currentQuestionIndex = index;
    loadQuestion();
    updateSidebar();
});
sidebar.appendChild(listItem);
});

updateSidebar(); // Update the sidebar's active state after it is populated
}

// Load the current question and options
function loadQuestion() {
const currentQuestion = questions[currentQuestionIndex];
questionCountElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
questionElement.textContent = currentQuestion.questionBody;

optionsContainer.innerHTML = "";
currentQuestion.choices.forEach((choice, index) => {
const button = document.createElement("button");
button.textContent = choice;
button.dataset.correct = choice === currentQuestion.rightChoice;
button.addEventListener("click", selectOption);
optionsContainer.appendChild(button);

// Check if this choice was previously selected by the user
if (userAnswers[currentQuestionIndex] === choice) {
    button.classList.add("selected");
}
});

prevButton.style.display = currentQuestionIndex > 0 ? "inline-block" : "none";
nextButton.style.display = currentQuestionIndex === questions.length - 1 ? "inline-block" : "none";
nextButton.textContent = currentQuestionIndex === questions.length - 1 ? "Submit" : "Next";
hintContainer.style.display = "none";

// Enable all buttons for the new question
Array.from(optionsContainer.children).forEach((button) => {
button.disabled = false;
button.classList.remove("success", "wrong");
});
}

// Select an option
async function selectOption(e) {
const selectedButton = e.target;
const selectedAnswer = selectedButton.textContent;
const questionID = questions[currentQuestionIndex]._id;

// Store the user's answer
userAnswers[currentQuestionIndex] = selectedAnswer;

// Remove 'selected' class from all buttons
Array.from(optionsContainer.children).forEach((button) => {
button.classList.remove("selected");
button.disabled = false; // Re-enable all buttons
});

// Add 'selected' class to the clicked button
selectedButton.classList.add("selected");

// Show a loading spinner
nextButton.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Loading...`;
nextButton.style.display = "inline-block";
nextButton.disabled = true;

// Call the backend endpoint
try {
const response = await fetch('/SimulatePhishing/phishquiz/submit', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        questionID,
        Answer: selectedAnswer
    }),
});

if (response.ok) {
    const data = await response.json();
    console.log('Answer submitted successfully:', data.message);
    selectedButton.classList.add("success");
    nextButton.innerHTML = "Next";
    nextButton.disabled = false;
} else {
    console.error('Failed to submit answer');
    window.location.href = "/home";
}
} catch (error) {
console.error('Error submitting answer:', error);
}
}

// Go to next question
function nextQuestion() {
if (currentQuestionIndex < questions.length - 1) {
currentQuestionIndex++;
loadQuestion();
updateSidebar();
} else {
showSummary();
}
progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
}

// Go to previous question
function prevQuestion() {
if (currentQuestionIndex > 0) {
currentQuestionIndex--;
loadQuestion();
updateSidebar();
}
}

// Show quiz summary and feedback
function showSummary() {
document.getElementById("quiz-content").style.display = "none";
quizSummary.style.display = "block";

let correctAnswers = 0;
let wrongAnswers = 0;

userAnswers.forEach((answer, index) => {
const question = questions[index];
const isCorrect = answer === question.rightChoice;
if (isCorrect) {
    correctAnswers++;
} else {
    wrongAnswers++;
}
});

scoreElement.textContent = `You answered ${correctAnswers} questions correctly and ${wrongAnswers} questions incorrectly.`;
feedbackSection.style.display = "none"; // Hide the feedback section
}

// Update the sidebar to show the active question
function updateSidebar() {
const sidebarItems = document.querySelectorAll("#question-list li");
sidebarItems.forEach((item, index) => {
item.classList.toggle("active", index === currentQuestionIndex);
});
}

// Event listeners for buttons
prevButton.addEventListener("click", prevQuestion);
nextButton.addEventListener("click", nextQuestion);

// Event listener for the Hints button
hintsButton.addEventListener("click", function () {
if (!viewedHints.has(currentQuestionIndex)) {
if (hintCount > 0) {
    hintCount--;
    hintsButton.textContent = `Hints (${hintCount})`;
    viewedHints.add(currentQuestionIndex);
} else {
    alert("No more hints available.");
    return;
}
}
displayHint();
});

// Load the questions on page load
fetchQuestions();

let totalTime = 60 * 60;
const timerElement = document.createElement("div");
timerElement.id = "quiz-timer";

const topInfoContainer = document.querySelector(".top-info");
timerElement.innerHTML = `<span>🕒 Time Left: <span id="time-remaining"></span></span>`;
topInfoContainer.appendChild(timerElement);

function startTimer() {
function updateTimer() {
const minutes = Math.floor(totalTime / 60);
const seconds = totalTime % 60;
document.getElementById("time-remaining").textContent =
    `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

if (totalTime <= 0) {
    clearInterval(timerInterval);
    alert("Time's up! Submitting your quiz.");
    showSummary();
} else {
    totalTime--;
}
}
updateTimer();
const timerInterval = setInterval(updateTimer, 1000);
}

fetchQuestions().then(() => startTimer());

function displayHint() {
const currentQuestion = questions[currentQuestionIndex];
hintImage.src = currentQuestion.hintImage; 
hintContainer.style.display = "block";
}

function closeHint() {
hintContainer.style.display = "none";
}

function toggleSidebar() {
const sidebar = document.querySelector('.sidebar');
sidebar.classList.toggle('open');
const toggleBtn = document.querySelector('.toggle-btn i');
if (sidebar.classList.contains('open')) {
    toggleBtn.classList.remove('fa-bars');
    toggleBtn.classList.add('fa-times');
} else {
    toggleBtn.classList.remove('fa-times');
    toggleBtn.classList.add('fa-bars');
}
}



























