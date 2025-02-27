function openScoresPage(category) {
    window.location.href = `/home/scores`;
}
const menuItems = document.querySelectorAll('.sidebar ul li');
const sections = document.querySelectorAll('.section');

menuItems.forEach((item) => {
item.addEventListener('click', () => {
    menuItems.forEach((menuItem) => menuItem.classList.remove('active'));
    sections.forEach((section) => section.classList.remove('active'));
    item.classList.add('active');
    const targetSection = item.getAttribute('data-target');
    document.getElementById(targetSection).classList.add('active');
});
});
function enableEdit(fieldId) {
const inputField = document.getElementById(fieldId);
inputField.disabled = false;
inputField.focus();
}

function saveChanges() {
const fields = ['username', 'email', 'phone', 'birthdate'];
let userData = {};

fields.forEach((field) => {
    const inputField = document.getElementById(field);
    userData[field] = inputField.value;
    inputField.disabled = true;
});

console.log('User data saved:', userData);
alert('Your changes have been saved!');
}


document.addEventListener("DOMContentLoaded", () => {
const avatarElement = document.getElementById("avatar-initials");
const username = "Mohamed Ali"; // Replace with dynamic data as needed
const initials = username
    .split(" ")
    .map((name) => name.charAt(0))
    .join("")
    .toUpperCase();
avatarElement.textContent = initials; // Set the initials
});













document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const leaderboards = document.querySelectorAll('.leaderboard');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const target = button.getAttribute('data-target');
            leaderboards.forEach(board => {
                if (board.id === target) {
                    board.classList.add('active');
                } else {
                    board.classList.remove('active');
                }
            });
        });
    });
});





function goBack() {
    window.history.back();
}

document.addEventListener("DOMContentLoaded", () => {
    // Score Progress Chart Data
    const ctx = document.getElementById('scoreChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
            datasets: [{
                label: 'Score Progress',
                data: [80, 85, 90, 87, 92, 95, 96],
                borderColor: '#00c7a9',
                backgroundColor: 'rgba(0, 199, 169, 0.2)',
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
});























document.addEventListener("DOMContentLoaded", function () {
    let missions = document.querySelectorAll(".mission");
    let upgradeButton = document.getElementById("upgradeButton");
    let xpBar = document.getElementById("xpBar");
    
    let completedMissions = document.querySelectorAll(".mission.completed").length;
    let totalMissions = missions.length;
    let xpEarned = (completedMissions / totalMissions) * 100;

    // Set XP Progress Bar
    xpBar.style.width = `${xpEarned}%`;
    xpBar.innerText = `${Math.round(xpEarned)} XP`;

    // Check if all missions are completed
    if (completedMissions === totalMissions) {
        upgradeButton.classList.add("active");
        upgradeButton.classList.remove("disabled");
        upgradeButton.innerHTML = "✅ Upgrade to Advanced User";
        upgradeButton.style.cursor = "pointer";

        document.querySelector(".access-status p").innerHTML = "✅ SQL Injection Simulation Unlocked";
        document.querySelector(".access-status p").style.color = "#00c7a9";
    }
});