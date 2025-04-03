
let questions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let hintCount = 5;
let viewedHints = new Set();

// UI Elements
const questionCountElement = document.querySelector(".question-count");
const questionElement = document.querySelector(".question");
const optionsContainer = document.querySelector(".options");
const prevButton = document.querySelector(".prev-btn");
const nextButton = document.querySelector(".next-btn");
const progressBar = document.querySelector(".progress-bar");
const quizSummary = document.querySelector(".quiz-summary");
const scoreElement = document.querySelector("#score");
const feedbackSection = document.getElementById("feedback-section");
const hintsButton = document.getElementById("hints-btn");
const hintContainer = document.getElementById("hint-container");
const hintImage = document.getElementById("hint-image");

// Fetch SQL Injection quiz questions from the SQL injection endpoint
async function fetchQuestions() {
  try {
    console.log("Starting to fetch questions...");
    const response = await fetch('/sqlinjection/assessment/quiz');
    if (response.ok) {
      const data = await response.json();
      console.log("Received data:", data);
      questions = data.questions; // Ensure questions are populated
      if (questions.length === 0) {
        console.error("No questions found.");
        alert("No questions available.");
        return;
      }
      populateSidebar();
      loadQuestion();
    } else {
      console.error("Failed to fetch questions:", response.statusText);
    }
  } catch (error) {
    console.error("Error fetching SQL Injection questions:", error);
  }
}


// Populate the sidebar with question numbers
function populateSidebar() {
  const sidebar = document.getElementById("question-list");
  sidebar.innerHTML = "";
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
  updateSidebar();
}

// Load the current question and its options
function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionCountElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionElement.textContent = currentQuestion.questionBody;
  optionsContainer.innerHTML = "";
  currentQuestion.choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.dataset.correct = choice === currentQuestion.rightChoice;
    button.addEventListener("click", selectOption);
    optionsContainer.appendChild(button);
    if (userAnswers[currentQuestionIndex] === choice) {
      button.classList.add("selected");
    }
  });
  prevButton.style.display = currentQuestionIndex > 0 ? "inline-block" : "none";
  // Always show the Next button (it will be hidden/modified if needed)
  nextButton.style.display = "inline-block";
  nextButton.textContent = currentQuestionIndex === questions.length - 1 ? "Submit" : "Next";
  hintContainer.style.display = "none";
  Array.from(optionsContainer.children).forEach(button => {
    button.disabled = false;
    button.classList.remove("success", "wrong");
  });
}

// Handle option selection
async function selectOption(e) {
  const selectedButton = e.target;
  const selectedAnswer = selectedButton.textContent;
  const questionID = questions[currentQuestionIndex]._id;
  userAnswers[currentQuestionIndex] = selectedAnswer;
  
  // Remove previous selection and re-enable all buttons
  Array.from(optionsContainer.children).forEach(button => {
    button.classList.remove("selected");
    button.disabled = false;
  });
  selectedButton.classList.add("selected");

  nextButton.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Loading...`;
  nextButton.disabled = true;

  try {
    const response = await fetch('/sqlinjection/assessment/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionID, Answer: selectedAnswer })
    });
    if (response.ok) {
      const data = await response.json();
      console.log('Answer submitted successfully:', data.message);
      selectedButton.classList.add("success");
      nextButton.innerHTML = currentQuestionIndex === questions.length - 1 ? "Submit" : "Next";
      nextButton.disabled = false;
      nextButton.style.display = "inline-block";
    } else {
      console.error('Failed to submit answer');
      window.location.href = "/home";
    }
  } catch (error) {
    console.error('Error submitting answer:', error);
  }
}

// Next question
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

// Previous question
function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    loadQuestion();
    updateSidebar();
  }
}

// Update sidebar highlighting
function updateSidebar() {
  const sidebarItems = document.querySelectorAll("#question-list li");
  sidebarItems.forEach((item, index) => {
    item.classList.toggle("active", index === currentQuestionIndex);
  });
}

// Show summary of the quiz
function showSummary() {
  document.getElementById("quiz-content").style.display = "none";
  quizSummary.style.display = "block";
  let correctAnswers = 0;
  let wrongAnswers = 0;
  userAnswers.forEach((answer, index) => {
    const question = questions[index];
    if (answer === question.rightChoice) {
      correctAnswers++;
    } else {
      wrongAnswers++;
    }
  });
  scoreElement.textContent = `You answered ${correctAnswers} questions correctly and ${wrongAnswers} incorrectly.`;
  document.getElementById("feedback-section").style.display = "none";
  
  // Get report from backend
  fetch('/sqlinjection/assessment/sqlinjectionquiz/getsummary')
    .then(response => response.json())
    .then(data => {
      console.log('Quiz summary:', data);
    })
    .catch(error => {
      console.error('Error fetching quiz summary:', error);
    });
}

// Hint functionality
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

// Display hint image
function displayHint() {
  const currentQuestion = questions[currentQuestionIndex];
  hintImage.src = currentQuestion.hintImage || "";
  hintContainer.style.display = "block";
}

// Close hint container
function closeHint() {
  hintContainer.style.display = "none";
}

// Toggle sidebar visibility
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

// Attach event listeners to navigation buttons
prevButton.addEventListener("click", prevQuestion);
nextButton.addEventListener("click", nextQuestion);

// Timer setup
let totalTime = 60 * 60; // 1 hour in seconds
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

// First ensure that a quiz session exists before fetching questions
async function initializeQuiz() {
  try {
    // Try to start/resume a quiz session first
    const response = await fetch('/sqlinjection/assessment/start');
    if (response.ok) {
      // Now fetch the questions
      await fetchQuestions();
      startTimer();
    } else {
      console.error("Failed to initialize quiz session");
      alert("Failed to start quiz. Please try again later.");
    }
  } catch (error) {
    console.error("Error initializing quiz:", error);
  }
}

// Start the quiz initialization process
initializeQuiz();