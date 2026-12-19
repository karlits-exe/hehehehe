const revealBtn = document.getElementById("revealBtn");
const letter = document.getElementById("letter");

// Reveal birthday letter
revealBtn.addEventListener("click", () => {
  letter.classList.add("show");

  revealBtn.textContent = "A little love, just for you ♡";
  revealBtn.disabled = true;

  letter.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  // Release extra hearts!
  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 100);
  }
});

// Floating hearts animation
function createHeart() {
  const heart = document.createElement("span");

  heart.classList.add("heart");
  heart.textContent = ["♡", "♥", "✿"][Math.floor(Math.random() * 3)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 20 + "px";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

// Random floating hearts in the background
setInterval(() => {
  createHeart();
}, 900);
