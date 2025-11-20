// Very small basic JS

// Smooth scrolling
const links = document.querySelectorAll("nav a");
links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
  });
});

// Simple alert for Contact button (optional)
const btn = document.getElementById("contactBtn");
if (btn) btn.onclick = () => alert("Thanks for visiting!");