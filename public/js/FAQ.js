document.addEventListener("DOMContentLoaded", function() {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
      const question = item.querySelector(".faq-question");
      question.addEventListener("click", () => {
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
          }
        });
        item.classList.toggle("active");
      });
    });

    // FAQ Search Filter
    document.getElementById("faq-search-input").addEventListener("input", function() {
      const searchText = this.value.toLowerCase();
      faqItems.forEach(item => {
        const text = item.querySelector(".faq-question").textContent.toLowerCase();
        item.style.display = text.includes(searchText) ? "block" : "none";
      });
    });
  });