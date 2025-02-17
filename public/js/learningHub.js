document.getElementById("back-button").addEventListener("click", () => {
    window.history.back();
});
document.addEventListener("DOMContentLoaded", function () {
let currentXP = 20;  // Example user XP
let maxXP = 100;      // XP required for next level
let level = 1;        // Current Level

const xpFill = document.getElementById("xp-progress");
const levelNumber = document.getElementById("level-number");
const xpNext = document.getElementById("xp-next");
const xpTooltip = document.querySelector(".xp-tooltip");

const levelButtons = document.querySelectorAll(".level-btn");
const sections = document.querySelectorAll(".lesson-section"); // Select all lesson sections

// Function to switch between levels
levelButtons.forEach((button) => {
    button.addEventListener("click", function () {
        // Remove active state from all buttons
        levelButtons.forEach((btn) => btn.classList.remove("active"));
        this.classList.add("active");

        // Get level from clicked button
        let selectedLevel = this.getAttribute("data-level");

        // Hide all sections
        sections.forEach((section) => {
            section.style.display = "none";
        });

        // Show only the selected level
        document.getElementById(selectedLevel).style.display = "block";
    });
});

// Function to update XP bar
function updateXPBar() {
    let percentage = (currentXP / maxXP) * 100;
    xpFill.style.width = percentage + "%";
    xpTooltip.textContent = `${currentXP} XP / ${maxXP} XP`;

    if (percentage >= 100) {
        level++;
        currentXP = 0;
        maxXP += 50; // Each level requires more XP
        levelNumber.textContent = level;
        xpNext.textContent = maxXP + " XP";
        xpFill.style.width = "0%";
    }
}

updateXPBar();

// Initially show Beginner section and hide others
document.getElementById("beginner").style.display = "block";
document.getElementById("intermediate").style.display = "none";
document.getElementById("advanced").style.display = "none";
});
// Function to store lesson URL when opening a lesson
function openLesson(url) {
    localStorage.setItem("lastLesson", url); // Store last visited lesson
    window.location.href = url; // Navigate to lesson page
}