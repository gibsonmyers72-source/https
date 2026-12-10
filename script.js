// KRIS KREATIVE ARTS — navigation and contact form interactions
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

// The form prepares an email in the visitor's default email application.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const service = String(data.get("service")).trim();
    const message = String(data.get("message")).trim();

    const subject = encodeURIComponent(`Project inquiry: ${service}`);
    const body = encodeURIComponent(
      `Hello Kris Kreative Arts,\n\nMy name is ${name}.\nEmail: ${email}\nService needed: ${service}\n\nProject details:\n${message}\n\nThank you.`
    );

    if (formNote) formNote.textContent = "Opening your email app with your message...";
    window.location.href = `mailto:kriskreativearts@gmail.com?subject=${subject}&body=${body}`;
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


// Portfolio category filters
const portfolioFilters = document.querySelectorAll(".portfolio-filter");
const portfolioCards = document.querySelectorAll(".portfolio-card");
portfolioFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    portfolioFilters.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    portfolioCards.forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});
