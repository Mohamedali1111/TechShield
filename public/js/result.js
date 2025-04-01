async function fetchQuizSummary() {
  try {
    // Determine quiz type from URL first, then session storage
    const urlParams = new URLSearchParams(window.location.search);
    const quizType = urlParams.get("quizType") || sessionStorage.getItem("quizType") || "phishing";
    
    // Ensure session storage is updated with the correct quiz type
    sessionStorage.setItem("quizType", quizType);

    let apiEndpoint = "";
    if (quizType === "phishing") {
      apiEndpoint = "/SimulatePhishing/phishquiz/getsummary";
    } else if (quizType === "malware") {
      apiEndpoint = "/SimulateMalware/malwarequiz/getsummary";
    } else {
      console.error("Invalid quiz type:", quizType);
      return;
    }

    const response = await fetch(apiEndpoint, { method: "GET", credentials: "include" });
    const data = await response.json();

    console.log(`Fetched ${quizType} quiz data:`, data); // Debugging log

    if (!response.ok) {
      console.error(`Failed to fetch ${quizType} quiz summary:`, data.message);
      return;
    }

    // Handle different API structures for phishing and malware quizzes
    const totalScore = data.TotalScore ?? data.overallAccuracy; // Handles undefined cases
    const reportData = data.Report ?? data.categoriesAccuracy;

    if (totalScore === undefined || reportData === undefined) {
      console.error("Unexpected API response format:", data);
      return;
    }

    // Update total score
    document.getElementById("score-number").textContent = totalScore;

    // Update grade text and description
    let gradeText = "";
    let gradeDescription = "";
    if (totalScore >= 80) {
      gradeText = "Excellent";
      gradeDescription = `Great job! You have a strong understanding of ${quizType} threats.`;
    } else if (totalScore >= 60) {
      gradeText = "Good";
      gradeDescription = `You're doing well, but there's room for improvement in recognizing ${quizType} attacks.`;
    } else if (totalScore >= 40) {
      gradeText = "Average";
      gradeDescription = `You need more practice identifying ${quizType} threats.`;
    } else {
      gradeText = "Needs Improvement";
      gradeDescription = `Be careful! Review ${quizType} tactics and stay vigilant.`;
    }
    document.getElementById("grade-text").textContent = gradeText;
    document.getElementById("grade-description").textContent = gradeDescription;

    // Populate summary section
    const summaryContainer = document.getElementById("summary__category");
    summaryContainer.innerHTML = ""; // Clear existing content

    reportData.forEach(category => {
      const categoryDiv = document.createElement("div");
      categoryDiv.classList.add("summary__item");

      // Adapt key names based on the quiz type
      const categoryName = category.principle ?? category.category ?? "Unknown";
      const score = category.score ?? category.accuracy ?? 0;
      const progressWidth = Math.max(score, 10);

      categoryDiv.innerHTML = `
        <h4 class="category-name">${categoryName}</h4>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progressWidth}%;"></div>
        </div>
        <p class="category-score">${score} / 100</p>
      `;

      summaryContainer.appendChild(categoryDiv);
    });

  } catch (error) {
    console.error("Error fetching quiz summary:", error);
  }
}

document.addEventListener("DOMContentLoaded", async function () {
  // Detect quiz type properly from URL, fallback to sessionStorage
  const urlParams = new URLSearchParams(window.location.search);
  const quizType = urlParams.get("quizType") || sessionStorage.getItem("quizType") || "phishing";
  sessionStorage.setItem("quizType", quizType); // Ensure consistency

  document.getElementById("score-number").textContent = "Loading...";
  document.getElementById("grade-text").textContent = "Loading...";
  document.getElementById("grade-description").textContent = "Please wait while we calculate your performance.";

  await fetchQuizSummary();
});
