document.getElementById("yesBtn").addEventListener("click", function () {
  startConfetti();
  const message = encodeURIComponent("Hai! Aku mau jadi pacarmu ❤️");
  const phone = "6281246262248"; // Ganti dengan nomor WA kamu
  setTimeout(() => {
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  }, 1500);
});

document.getElementById("noBtn").addEventListener("click", function () {
  alert("Yah, gapapa kok... yang penting udah jujur 😢");
});

function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confetti = [];
  for (let i = 0; i < 100; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10 + 5,
      color: `hsl(${Math.random() * 360}, 100%, 70%)`,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach(c => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.color;
      ctx.fill();
    });
    update();
  }

  function update() {
    confetti.forEach(c => {
      c.y += c.d;
      if (c.y > canvas.height) {
        c.y = 0;
        c.x = Math.random() * canvas.width;
      }
    });
  }

  let interval = setInterval(draw, 30);
  setTimeout(() => clearInterval(interval), 3000);
}