// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Rotating role text
const roles = ["DevOps Engineer", "Cloud Engineer", "Linux Administrator", "Automation Enthusiast"];
let i = 0;
const roleEl = document.getElementById("role");
setInterval(() => {
  i = (i + 1) % roles.length;
  roleEl.textContent = roles[i];
}, 2000);

// Theme toggle (remembered when storage is available)
const toggle = document.getElementById("theme-toggle");
try {
  if (localStorage.getItem("theme") === "light") document.body.classList.add("light");
} catch (e) {}
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  try {
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
  } catch (e) {}
});
