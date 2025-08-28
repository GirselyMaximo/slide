let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

document.getElementById("next").addEventListener("click", () => {
  changeSlide(currentSlide + 1);
});

document.getElementById("prev").addEventListener("click", () => {
  changeSlide(currentSlide - 1);
});

function changeSlide(n) {
  slides[currentSlide].classList.remove("active");
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
}

// Atalho com teclas ← →
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") changeSlide(currentSlide + 1);
  if (e.key === "ArrowLeft") changeSlide(currentSlide - 1);
});
