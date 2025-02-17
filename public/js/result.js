async function fetchQuizSummary() {
    try {
      const response = await fetch("/SimulatePhishing/phishquiz/getsummary", { method: "GET", credentials: "include" });
      const data = await response.json();

      console.log("Fetched data:", data);// Debugging log

  

      if (response.ok) {
        // Validate response structure
        if (!data || data.TotalScore===undefined||data.TotalScore===null || !data.Report) {
          console.error("Unexpected API response format:", data);
          return;
        }

        // Update total score
        document.getElementById("score-number").textContent = data.TotalScore;

        // Update grade text and description
        let gradeText = "";
        let gradeDescription = "";
        if (data.TotalScore >= 80) {
          gradeText = "Excellent";
          gradeDescription = "Great job! You have a strong understanding of phishing threats.";
        } else if (data.TotalScore >= 60) {
          gradeText = "Good";
          gradeDescription = "You're doing well, but there's room for improvement.";
        } else if (data.TotalScore >= 40) {
          gradeText = "Average";
          gradeDescription = "You need more practice recognizing phishing attempts.";
        } else {
          gradeText = "Needs Improvement";
          gradeDescription = "Be careful! Review phishing tactics and stay vigilant.";
        }
        document.getElementById("grade-text").textContent = gradeText;
        document.getElementById("grade-description").textContent = gradeDescription;

   // Populate summary section
const summaryContainer = document.getElementById("summary__category");
summaryContainer.innerHTML = ""; // Clear existing content

data.Report.forEach(category => {
  const categoryDiv = document.createElement("div");
  categoryDiv.classList.add("summary__item");

  // Add category information
  const score = category.score || 0;
  const progressWidth = Math.max(score, 10); 

  categoryDiv.innerHTML = `
    <h4 class="category-name">${category.principle || "Unknown"}</h4>
    <div class="progress-bar">
      <div class="progress-fill" style="width: ${progressWidth}%;"></div>
    </div>
    <p class="category-score">${score} / 100</p>
  `;

  summaryContainer.appendChild(categoryDiv);
});

      } else {
        console.error("Failed to fetch quiz summary:", data.message);
      }
    } catch (error) {
      console.error("Error fetching quiz summary:", error);
    }
  }

  document.addEventListener("DOMContentLoaded", async function () {
  document.getElementById("score-number").textContent = "Loading...";
  document.getElementById("grade-text").textContent = "Loading...";
  document.getElementById("grade-description").textContent = "Please wait while we calculate your performance.";

  await fetchQuizSummary();
});