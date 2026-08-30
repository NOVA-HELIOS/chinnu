const openHeart = document.getElementById("openHeart");
const yesBtn = document.getElementById("yesBtn");
const hugBtn = document.getElementById("hugBtn");
const replayBtn = document.getElementById("replayBtn");
const microMessage = document.getElementById("microMessage");
const hearts = document.getElementById("hearts");
const sparkles = document.getElementById("sparkles");

const heartSymbols = ["♥", "♡", "❤", "💗", "💖", "💕"];

function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  heart.style.setProperty("--left", `${Math.random() * 100}%`);
  heart.style.setProperty("--size", `${14 + Math.random() * 20}px`);
  heart.style.setProperty("--duration", `${8 + Math.random() * 9}s`);
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 18000);
}

function createSparkles() {
  for (let i = 0; i < 22; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = Math.random() > .5 ? "✦" : "✧";
    sparkle.style.setProperty("--left", `${Math.random() * 100}%`);
    sparkle.style.setProperty("--top", `${Math.random() * 100}%`);
    sparkle.style.setProperty("--size", `${7 + Math.random() * 12}px`);
    sparkle.style.setProperty("--duration", `${2.5 + Math.random() * 3}s`);
    sparkle.style.setProperty("--delay", `${Math.random() * 4}s`);
    sparkles.appendChild(sparkle);
  }
}

setInterval(createFloatingHeart, 950);
createSparkles();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

openHeart.addEventListener("click", () => {
  document.getElementById("apology").scrollIntoView({ behavior: "smooth" });
  burstHearts(14);
});

yesBtn.addEventListener("click", () => {
  microMessage.textContent = "YAYYY 🥹❤️ Come here, you. You still owe me a hug though. 🤭";
  yesBtn.textContent = "Thank you, my love ❤️";
  yesBtn.disabled = true;
  burstHearts(55);
  setTimeout(() => {
    document.getElementById("final").scrollIntoView({ behavior: "smooth" });
  }, 1500);
});

hugBtn.addEventListener("click", () => {
  microMessage.textContent = "Deal. First a big, warm, ridiculously long hug. 🤗❤️";
  burstHearts(20);
});

replayBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  burstHearts(18);
});

function burstHearts(amount) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "celebrate-heart";
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.setProperty("--size", `${16 + Math.random() * 28}px`);
    heart.style.setProperty("--x", `${(Math.random() - .5) * 80}vw`);
    heart.style.setProperty("--y", `${(Math.random() - .5) * 75}vh`);
    heart.style.setProperty("--r", `${(Math.random() - .5) * 80}deg`);
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1900);
  }
}
