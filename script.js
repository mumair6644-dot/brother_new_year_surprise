
const SECRET_PASSWORD = "BROTHERS";

const loginScreen = document.getElementById("loginScreen");
const missionScreen = document.getElementById("missionScreen");
const countScreen = document.getElementById("countScreen");
const mainContent = document.getElementById("mainContent");

document.getElementById("welcomeText").textContent =
  "A special surprise has been created for two special people...";

function unlock() {
  const entered = document.getElementById("password").value;

  if (entered === SECRET_PASSWORD) {
    loginScreen.classList.add("hidden");
    missionScreen.classList.remove("hidden");
    typeMission();
  } else {
    document.getElementById("error").textContent =
      "ACCESS DENIED! Wrong password. Try again ❤️";
  }
}

document.getElementById("password").addEventListener("keydown", function(e) {
  if (e.key === "Enter") unlock();
});

function typeMission() {
  const message =
`> Initializing New Year Surprise...
> Searching for two special brothers...
> Arsalan: FOUND ✔
> Abdullah Bhai: FOUND ✔
> Loading love, duas and happiness...
> Distance: NOT A PROBLEM
> Preparing fireworks...
> Mission status: READY!`;

  const output = document.getElementById("missionText");
  output.textContent = "";

  let i = 0;

  const typing = setInterval(() => {
    output.textContent += message.charAt(i);
    i++;

    if (i >= message.length) {
      clearInterval(typing);
    }
  }, 35);
}

let countdownTimer;

function startCountdown() {
  missionScreen.classList.add("hidden");
  countScreen.classList.remove("hidden");

  let number = 5;
  document.getElementById("countNumber").textContent = number;

  clearInterval(countdownTimer);

  countdownTimer = setInterval(() => {
    number--;

    if (number > 0) {
      document.getElementById("countNumber").textContent = number;
    } else {
      clearInterval(countdownTimer);
      countScreen.classList.add("hidden");
      mainContent.classList.remove("hidden");
      launchFireworks();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, 1000);
}

// INDIVIDUAL BROTHER GIFTS
function openGift(id) {
  const gift = document.getElementById(id);
  gift.classList.toggle("hidden");
}

// EXTRA LITTLE GIFTS
function giftAlert(type) {
  const gifts = {
    hug: "A HUGE VIRTUAL HUG FOR BOTH OF YOU! 🫂💗",
    rose: "Two beautiful roses for two beautiful souls! 🌹🌹",
    dua: "May Allah protect you both and fulfil your beautiful wishes. Ameen! 🤲",
    star: "You both are the shining stars of my little world! ⭐",
    heart: "Sending you unlimited love and happiness! 💗",
    luck: "May good luck and success follow you everywhere! 🍀"
  };

  alert(gifts[type]);
}

// SECRET MESSAGE
function revealSecret() {
  document.getElementById("secretMessage").classList.toggle("hidden");
}

// FIREWORKS
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksRunning = false;
let animationFrame;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.65;
  const colors = ["#ffcc66", "#e8aaff", "#ff85c8", "#7dffc0", "#ffffff"];

  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 75,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateFireworks() {
  if (!fireworksRunning) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.07) createFirework();

  particles.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / 75);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) particles.splice(index, 1);
  });

  ctx.globalAlpha = 1;
  animationFrame = requestAnimationFrame(animateFireworks);
}

function launchFireworks() {
  fireworksRunning = true;
  cancelAnimationFrame(animationFrame);
  animateFireworks();
}

// REPLAY
function replaySurprise() {
  fireworksRunning = false;
  cancelAnimationFrame(animationFrame);
  clearInterval(countdownTimer);

  particles = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  mainContent.classList.add("hidden");
  missionScreen.classList.add("hidden");
  countScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");

  document.getElementById("password").value = "";
  document.getElementById("error").textContent = "";
  document.getElementById("missionText").textContent = "";

  document.querySelectorAll(".gift-message").forEach(gift => {
    gift.classList.add("hidden");
  });

  document.getElementById("secretMessage").classList.add("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}
