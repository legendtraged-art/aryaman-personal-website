// Personal site settings. Replace these placeholders before publishing.
const SITE_SETTINGS = {
  email: "hello@example.com",
  // Add only public profile URLs you control. Leave blank to hide a link.
  socials: {
    instagram: "",
    youtube: "",
    linkedin: "",
    github: ""
  }
};

document.getElementById("year").textContent = new Date().getFullYear();
const emailLink = document.getElementById("emailLink");
if (SITE_SETTINGS.email && SITE_SETTINGS.email !== "hello@example.com") {
  emailLink.href = `mailto:${SITE_SETTINGS.email}`;
  document.querySelector(".contact-edit-note").textContent = "Email address updated in site settings.";
} else {
  emailLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Before publishing, add your email address in script.js.");
  });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));
