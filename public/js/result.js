async function fetchQuizSummary() {
  try {
    // Detect Quiz Type from URL or sessionStorage
    const urlParams = new URLSearchParams(window.location.search);
    const quizType = urlParams.get("quizType") || sessionStorage.getItem("quizType") || "phishing";
    sessionStorage.setItem("quizType", quizType); // Ensure it is stored

    //  Define API Endpoint for the Selected Quiz
    const quizEndpoints = {
      sqlinjection: "/sqlinjection/assessment/sqlinjectionquiz/getsummary",
      phishing: "/SimulatePhishing/phishquiz/getsummary",
      malware: "/SimulateMalware/malwarequiz/getsummary"
    };

    if (!quizEndpoints[quizType]) {
      console.error("Invalid quiz type:", quizType);
      return;
    }

    // Fetch Only the Assigned Quiz
    const response = await fetch(quizEndpoints[quizType], {
      method: "GET",
      credentials: "include"
    });

    if (!response.ok) {
      console.error(`Failed to fetch ${quizType} quiz summary:`, await response.text());
      return;
    }

    const data = await response.json();
    console.log(`Fetched ${quizType} quiz data:`, data); // Debugging

    // Update Overall Score
    const totalScore = data.TotalScore ?? data.overallAccuracy ?? 0;
    document.getElementById("score-number").textContent = totalScore;

    //  Determine Grade & Description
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

    //  Display Quiz Summary
    displayQuizSummary(quizType, data);

  } catch (error) {
    console.error("Error fetching quiz summary:", error);
  }
}

//  Function to Display Quiz Summary
function displayQuizSummary(quizName, data) {
  if (!data || (!data.Report && !data.categoriesAccuracy && !data.targetedCategory)) {
    console.error(`Invalid summary format for ${quizName}:`, data);
    return;
  }

  const summaryContainer = document.getElementById("summary__category");
  summaryContainer.innerHTML = ""; // Clear previous results

  const categoryDiv = document.createElement("div");
  categoryDiv.classList.add("summary__item");

  //  Extract Data Based on API Structure
  const categories = data.Report || data.categoriesAccuracy || [data.targetedCategory];

  categoryDiv.innerHTML = `<h3>${quizName} Assessment</h3>`;

  categories.forEach(category => {
    const categoryName = category.principle || category.category || category.targetedCategory || "Unknown";
    const score = category.score || category.accuracy || 0;
    const progressWidth = Math.max(score, 10);

    categoryDiv.innerHTML += `
      <h4 class="category-name">${categoryName}</h4>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progressWidth}%;"></div>
      </div>
      <p class="category-score">${score} / 100</p>
    `;
  });

  summaryContainer.appendChild(categoryDiv);
}

// document.addEventListener("DOMContentLoaded", fetchQuizSummary);

function showFullFeedback(quizType) {
  let url = '';

  if (quizType === 'malware') {
    url = '/SimulateMalware/result?quizType=' + quizType;
  } else if (quizType === 'phishing') {
    url = '/home/result?quizType=' + quizType;
  } else {
    url = '/' + quizType + '/result?quizType=' + quizType;
  }

  window.location.href = url;
}
