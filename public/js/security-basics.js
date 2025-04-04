function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('active');
  }

  // Sidebar navigation logic: when a sidebar item is clicked, show the corresponding section.
  const menuItems = document.querySelectorAll('.sidebar ul li');
  const sections = document.querySelectorAll('.section');

  menuItems.forEach((item) => {
    item.addEventListener('click', () => {
      // Remove active classes from all items and sections
      menuItems.forEach((menuItem) => menuItem.classList.remove('active'));
      sections.forEach((section) => section.classList.remove('active'));

      // Set active state on the clicked item and show the target section
      item.classList.add('active');
      const target = item.getAttribute('data-target');
      document.getElementById(target).classList.add('active');
    });
  });

  // Modal logic
  function openModal() {
    document.getElementById('doneModal').style.display = 'block';
  }

  function closeModal() {
    document.getElementById('doneModal').style.display = 'none';
  }

  function takeQuiz() {
    window.location.href = '/SimulatePhishing/startquiz';
  }