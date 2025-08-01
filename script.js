// Typing animation
let i = 0;
const text = "Hi, I'm Aditya Dharmadhikari";
const speed = 100;

function typeWriter() {
  if (i < text.length) {
    document.querySelector(".typing-text").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
window.onload = typeWriter;

// Dark mode toggle
function toggleTheme() {
  document.body.classList.toggle("dark-theme");
}
