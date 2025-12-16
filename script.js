// script.js
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const navLinks = Array.from(document.querySelectorAll('.nav-menu a[href^="#"]'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  // ====== Navbar shadow saat scroll ======
  const setNavbarShadow = () => {
    if (!navbar) return;
    navbar.style.boxShadow = window.scrollY > 10
      ? "0 10px 25px rgba(0,0,0,0.12)"
      : "none";
  };
  setNavbarShadow();
  window.addEventListener("scroll", setNavbarShadow);

  // ====== Smooth scroll + offset navbar sticky ======
  const scrollToSection = (target) => {
    const navH = navbar ? navbar.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.pageYOffset - (navH + 12);
    window.scrollTo({ top, behavior: "smooth" });
  };

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      scrollToSection(target);

      // set active saat klik
      navLinks.forEach(a => a.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // ====== Active menu otomatis saat scroll ======
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const id = entry.target.getAttribute("id");
        navLinks.forEach(a => a.classList.remove("active"));

        const activeLink = navLinks.find(a => a.getAttribute("href") === `#${id}`);
        if (activeLink) activeLink.classList.add("active");
      });
    }, {
      root: null,
      threshold: 0.55
    });

    sections.forEach(sec => observer.observe(sec));
  }

  // ====== Bonus: Tahun otomatis di footer ======
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
