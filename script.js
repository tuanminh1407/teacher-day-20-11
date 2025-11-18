const wishBtn = document.getElementById("wish-btn");
const replayBtn = document.getElementById("replay-btn");
const wishCard = document.getElementById("wish-card");
const wishMessage = document.getElementById("wish-message");
const bgMusic = document.getElementById("bg-music");

// Danh sách lời chúc
const wishes = [
  "Chúc mẹ luôn mạnh khỏe, hạnh phúc và thành công trong sự nghiệp trồng người 🌷",
  "Chúc mẹ mãi luôn tràn đầy niềm vui và nhiệt huyết ❤️",
  "Ngày 20/11 thật rực rỡ và ý nghĩa, chúc mẹ luôn mỉm cười như hôm nay 🌸",
];

// ----------------------------
// ✨ Hiệu ứng gõ chữ
// ----------------------------
function typeText(text, element) {
  element.textContent = "";
  let index = 0;
  const speed = 40;

  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, speed);
    }
  }
  type();
}

// ----------------------------
// 🎉 Hiệu ứng Confetti
// ----------------------------
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiPieces = [];

function createConfetti() {
  const colors = ["#ffeb3b", "#ff4081", "#4caf50", "#03a9f4", "#ffffff"];
  for (let i = 0; i < 180; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 1,
      rotate: Math.random() * 360
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPieces.forEach(c => {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate((c.rotate * Math.PI) / 180);
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
    ctx.restore();
  });
}

function updateConfetti() {
  confettiPieces.forEach(c => {
    c.y += c.speed;
    c.rotate += 5;

    if (c.y > canvas.height) {
      c.y = -10;
      c.x = Math.random() * canvas.width;
    }
  });
}

let confettiInterval;
function startConfetti() {
  confettiPieces = [];
  createConfetti();
  confettiInterval = setInterval(() => {
    updateConfetti();
    drawConfetti();
  }, 30);
}

function stopConfetti() {
  clearInterval(confettiInterval);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// ----------------------------
// Hiệu ứng hoa rơi
// ----------------------------
function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");
  flower.textContent = "🌹";
  flower.style.left = Math.random() * 95 + "vw"; //
  flower.style.animationDuration = 3 + Math.random() * 3 + "s";
  document.body.appendChild(flower);

  setTimeout(() => flower.remove(), 6000);
}

let flowerInterval;
function startFlowers() {
  flowerInterval = setInterval(createFlower, 500);
}

function stopFlowers() {
  clearInterval(flowerInterval);
}

// ----------------------------
// ✨ Sự kiện nút bấm
// ----------------------------
wishBtn.addEventListener("click", () => {
  const randomWish = wishes[Math.floor(Math.random() * wishes.length)];

  wishCard.classList.remove("hidden");
  wishBtn.style.display = "none";

  // typing effect
  typeText(randomWish, wishMessage);

  // effects
  startConfetti();
  startFlowers();

  // music
  bgMusic.play().catch(() => {
    console.log("Autoplay bị chặn.");
  });
});

// Nhấn gửi lại lời chúc
replayBtn.addEventListener("click", () => {
  wishCard.classList.add("hidden");
  wishBtn.style.display = "inline-block";

  stopConfetti();
  stopFlowers();
});
