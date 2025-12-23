let progress = 0;
const maxPull = 300;

const superman = document.getElementById("superman");
const heroContent = document.getElementById("hero-content");
const startBtn = document.getElementById("startBtn");

window.addEventListener("wheel", (e) => {
  if (progress < maxPull) {
    progress += e.deltaY * 0.5;
    if (progress < 0) progress = 0;

    superman.style.transform = `translateY(-${progress}px)`;

    if (progress >= maxPull) {
      unlockHero();
    }
  }
});

function unlockHero() {
  heroContent.style.opacity = "1";
  document.body.style.overflow = "auto";
}

startBtn.addEventListener("click", () => {
  document.querySelector(".section").scrollIntoView({
    behavior: "smooth"
  });
});
