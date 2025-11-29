const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function heartFunction(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  return { x, y };
}

let particles = [];
let particleColor = "#ff4da6";

function generateParticles() {
  particles = [];
  for (let i = 0; i < 1200; i++) {
    let t = Math.random() * Math.PI * 2;
    let p = heartFunction(t);
    particles.push({
      x: p.x * 10 + canvas.width / 2,
      y: p.y * 10 + canvas.height / 2,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      alpha: Math.random()
    });
  }
}
generateParticles();

function draw() {
  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let p of particles) {
    ctx.fillStyle = `rgba(255,0,0,${p.alpha})`;
    ctx.shadowColor = particleColor;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;
    p.alpha *= 0.98;
  }

  requestAnimationFrame(draw);
}
draw();

// صوت نبض عند النقر
canvas.addEventListener("click", () => {
  const sound = document.getElementById("heartbeat-sound");
  sound.currentTime = 0;
  sound.play();
});

// زر تغيير الألوان
document.getElementById("colorBtn").addEventListener("click", () => {
  particleColor = getRandomColor();
});
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// زر إعادة العرض
document.getElementById("restartBtn").addEventListener("click", () => {
  location.reload();
});

// زر تشغيل الموسيقى
document.getElementById("musicBtn").addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  music.play().then(() => {
    music.addEventListener("ended", () => {
      showFinalMessage();
    });
  }).catch(() => {
    console.log("تشغيل يدوي مطلوب");
  });
});

// الرسائل بعد انتهاء الموسيقى
function showFinalMessage() {
  document.body.style.transition = "background 3s";
  document.body.style.background = "radial-gradient(circle, #ffb6c1, #330033)";

  const finalSound = document.getElementById("final-sound");
  finalSound.play().catch(() => {
    console.log("تشغيل يدوي مطلوب");
  });

  const msg = document.createElement("div");
  msg.style.position = "fixed";
  msg.style.top = "50%";
  msg.style.left = "50%";
  msg.style.transform = "translate(-50%, -50%)";
  msg.style.fontSize = "36px";
  msg.style.color = "#fff";
  msg.style.textShadow = "0 0 10px #ff4da6, 0 0 20px #ff4da6";
  msg.style.zIndex = "999";
  document.body.appendChild(msg);

  const text = "ما في نهاية لحبنا... في بداية جديدة كل يوم 🌅";
  let i = 0;
  const interval = setInterval(() => {
    msg.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 100);

  setTimeout(() => {
    msg.remove();

    const loveText = document.createElement("div");
    loveText.textContent = "بعشقك أميرتي 💖";
    loveText.style.position = "fixed";
    loveText.style.top = "50%";
    loveText.style.left = "50%";
    loveText.style.transform = "translate(-50%, -50%)";
    loveText.style.fontSize = "48px";
    loveText.style.fontWeight = "bold";
    loveText.style.color = "#fff";
    loveText.style.textAlign = "center";
    loveText.style.textShadow = "0 0 10px #ff69b4, 0 0 20px #ff69b4, 0 0 30px #ff1493";
    loveText.style.opacity = "0";
    loveText.style.transition = "opacity 2s";
    loveText.style.zIndex = "1000";
    document.body.appendChild(loveText);

    setTimeout(() => {
      loveText.style.opacity = "1";
    }, 100);

    // 🌸 بتلات ورد
    for (let i = 0; i < 30; i++) {
      const petal = document.createElement("div");
      petal.textContent = "🌸";
      petal.style.position = "fixed";
      petal.style.left = `${Math.random() * window.innerWidth}px`;
      petal.style.top = `${Math.random() * window.innerHeight}px`;
      petal.style.fontSize = "24px";
      petal.style.opacity = "0.8";
      petal.style.transition = "transform 5s linear, opacity 5s ease-out";
      petal.style.zIndex = "999";
      document.body.appendChild(petal);

      setTimeout(() => {
        petal.style.transform = "translateY(-100px)";
        petal.style.opacity = "0";
      }, 100);

      setTimeout(() => {
        petal.remove();
      }, 5000);
    }

    // 🌌 نجوم بالخلفية
    for (let i = 0; i < 50; i++) {
      const star = document.createElement("div");
      star.style.position = "fixed";
      star.style.left = `${Math.random() * window.innerWidth}px`;
      star.style.top = `${Math.random() * window.innerHeight}px`;
      star.style.width = "2px";
      star.style.height = "2px";
      star.style.background = "white";
      star.style.borderRadius = "50%";
      star.style.opacity = "0.6";
      star.style.zIndex = "0";
      star.style.animation = `twinkle ${2 + Math.random() * 3}s infinite`;
      document.body.appendChild(star);
    }

    // 🖋️ توقيع باسمك
    const signature = document.createElement("div");
    signature.textContent = "من علي... لحب حياتي 💌";
    signature.style.position = "fixed";
    signature.style.bottom = "20px";
    signature.style.left = "50%";
    signature.style.transform = "translateX(-50%)";
    signature.style.fontSize = "18px";
    signature.style.color = "#fff";
    signature.style.textShadow = "0 0 5px #ff4da6";
    signature.style.zIndex = "1000";
    document.body.appendChild(signature);

    // ❤️ إعادة رسم القلب بعد الرسالة
    setTimeout(() => {
      generateParticles();
      draw();
    }, 6000);
  }, 6000);
}

// تشغيل النص المتحرك بعد انتهاء الرسائل
setTimeout(() => {
  new Typed("#typed-text", {
    strings: ["love zozo", "❤️ forever ❤️", "Made with ❤️ by Ali"],
    typeSpeed: 100,
    backSpeed: 50,
    loop: true
  });
}, 14000);