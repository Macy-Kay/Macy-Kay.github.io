const navLinks = [...document.querySelectorAll(".site-nav a")];
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

document.getElementById("year").textContent = new Date().getFullYear();
document.documentElement.classList.add("motion-ready");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.removeAttribute("aria-current"));
        const currentLink = navLinks.find((link) => link.hash === `#${entry.target.id}`);
        currentLink?.setAttribute("aria-current", "page");
      }
    });
  }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });

  navSections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });

  document.querySelectorAll(".portfolio-section, .resume-section, .about-section, .contact-section")
    .forEach((section) => revealObserver.observe(section));
} else {
  document.querySelectorAll(".portfolio-section, .resume-section, .about-section, .contact-section")
    .forEach((section) => section.classList.add("is-visible"));
}
