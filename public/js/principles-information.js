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

function redirectToQuiz() {
    const activeSection = document.querySelector('.section.active');
    if (activeSection) {
        const principleType = activeSection.getAttribute('data-type');
        let quizPath = ''; 

        if (principleType === 'phishing') {
            quizPath = '/home/quiz';
        } else if (principleType === 'malware') {
            quizPath = '/Simulatemalware/start';
        } else if (principleType === 'SQL') {
            quizPath = '/sqlinjection/assessment/start';
        }

        location.href = quizPath;
    }
}