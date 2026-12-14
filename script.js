/* ==========================================
   الإعدادات الأساسية
   ========================================== */
const WHATSAPP_NUMBER = "201044304188";

// دالة توحيد صيغة التاريخ (تقبل 17.10.2008 أو 17/10/2008 أو 17-10-2008)
function normalizeDateInput(val) {
  // تحويل الأرقام العربية إلى إنجليزية إن وجدت
  const arabicNums = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  let clean = val.trim().replace(/[٠-٩]/g, d => arabicNums.indexOf(d));
  const parts = clean.split(/[\.\-\/\s]+/).filter(Boolean);
  if (parts.length !== 3) return "";
  const day = parts[0].padStart(2, '0');
  const month = parts[1].padStart(2, '0');
  const year = parts[2];
  return `${day}.${month}.${year}`;
}

/* ==========================================
   1. خزنة الدخول المزدوجة (17.10.2008 ثم 19.04.2026)
   ========================================== */
let lockStep = 1;
const secretInput = document.getElementById("secret-input");
const unlockBtn = document.getElementById("unlock-btn");
const lockError = document.getElementById("lock-error");
const lockQuestion = document.getElementById("lock-question");
const lockStepLabel = document.getElementById("lock-step-label");
const lockEmoji = document.getElementById("lock-emoji");

function handleUnlock() {
  const formatted = normalizeDateInput(secretInput.value);

  if (lockStep === 1) {
    if (formatted === "17.10.2008") {
      lockStep = 2;
      lockError.textContent = "";
      secretInput.value = "";
      lockEmoji.textContent = "🔓";
      lockStepLabel.textContent = "الخطوة 2 من 2 (الأخيرة)";
      lockQuestion.innerHTML = `برافو يا قدورتي ❤️<br>دلوقتي اكتبي تاريخ اليوم اللي دنيتي نورت فيه بيكي؟<br><small>(أول يوم اتكلمنا فيه)</small>`;
      secretInput.placeholder = "يوم . شهر . سنة";
    } else {
      lockError.textContent = "ركزي يا قدورتي.. ده تاريخ ميلادك إنتي 😉";
    }
  } else if (lockStep === 2) {
    if (formatted === "19.04.2026") {
      lockError.textContent = "";
      openGiftExperience();
    } else {
      lockError.textContent = "افتكري يوم 19 أبريل 2026 يا ست الكل ❤️";
    }
  }
}

unlockBtn.addEventListener("click", handleUnlock);
secretInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleUnlock();
});

function openGiftExperience() {
  document.getElementById("lock-screen").classList.add("hidden");
  document.getElementById("top-bar").classList.remove("hidden");
  document.getElementById("main-content").classList.remove("hidden");

  startRomanticPiano();
  initScratchCard();
  drawStarMap();
  triggerFireworksBurst();
  startTypewriterLetter();
  checkScrollReveal();
}

/* ==========================================
   2. موسيقى بيانو رومانسية هادية (Web Audio API)
   ========================================== */
let audioCtx = null;
let isPlayingMusic = false;
let musicInterval = null;
const musicBtn = document.getElementById("music-btn");

function startRomanticPiano() {
  if (isPlayingMusic) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    isPlayingMusic = true;
    musicBtn.textContent = "🔊";

    // نغمات بيانو هادية رومانسية (A minor / F / C / G)
    const chords = [
      [220.00, 261.63, 329.63, 440.00], // Am
      [174.61, 220.00, 261.63, 349.23], // F
      [261.63, 329.63, 392.00, 523.25], // C
      [196.00, 246.94, 293.66, 392.00]  // G
    ];
    let chordIdx = 0;
    let noteIdx = 0;

    musicInterval = setInterval(() => {
      if (!isPlayingMusic || !audioCtx) return;
      const freq = chords[chordIdx][noteIdx];
      playSoftNote(freq);
      noteIdx++;
      if (noteIdx >= chords[chordIdx].length) {
        noteIdx = 0;
        chordIdx = (chordIdx + 1) % chords.length;
      }
    }, 650);
  } catch (e) {
    console.log("Audio blocked until interaction");
  }
}

function playSoftNote(freq) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 1.85);
}

musicBtn.addEventListener("click", () => {
  if (isPlayingMusic) {
    isPlayingMusic = false;
    clearInterval(musicInterval);
    musicBtn.textContent = "🔇";
  } else {
    startRomanticPiano();
  }
});

/* ==========================================
   3. تغيير الثيم + الترحيب الذكي حسب الوقت
   ========================================== */
const themes = ["theme-gold", "theme-purple", "theme-blue"];
let currentThemeIdx = 0;
document.getElementById("theme-btn").addEventListener("click", () => {
  document.body.classList.remove(themes[currentThemeIdx]);
  currentThemeIdx = (currentThemeIdx + 1) % themes.length;
  document.body.classList.add(themes[currentThemeIdx]);
});

function setSmartTimeGreeting() {
  const hour = new Date().getHours();
  const greetEl = document.getElementById("time-greeting");
  if (hour >= 4 && hour < 12) {
    greetEl.textContent = "☀️ صباح الخير يا قدورتي.. فاكره لما كنا بنصحى في الوقت ده نذاكر سوا؟";
  } else if (hour >= 12 && hour < 18) {
    greetEl.textContent = "🌤️ نهارك جميل يا آلاء.. يا رب يومك كله خير ونجاح";
  } else {
    greetEl.textContent = "🌙 مساء الجمال يا قدورتي.. سنة جديدة وإحنا سند لبعض";
  }
}
setSmartTimeGreeting();

/* ==========================================
   4. العدادات الحية (17.10.2008 و 19.04.2026)
   ========================================== */
const birthDate = new Date("2008-10-17T00:00:00").getTime();
const usDate = new Date("2026-04-19T00:00:00").getTime();

function updateTimers() {
  const now = Date.now();

  const diffBirth = Math.max(0, now - birthDate);
  document.getElementById("b-days").textContent = Math.floor(diffBirth / (1000 * 60 * 60 * 24));
  document.getElementById("b-hours").textContent = Math.floor((diffBirth / (1000 * 60 * 60)) % 24);
  document.getElementById("b-mins").textContent = Math.floor((diffBirth / 1000 / 60) % 60);
  document.getElementById("b-secs").textContent = Math.floor((diffBirth / 1000) % 60);

  const diffUs = Math.max(0, now - usDate);
  document.getElementById("u-days").textContent = Math.floor(diffUs / (1000 * 60 * 60 * 24));
  document.getElementById("u-hours").textContent = Math.floor((diffUs / (1000 * 60 * 60)) % 24);
  document.getElementById("u-mins").textContent = Math.floor((diffUs / 1000 / 60) % 60);
  document.getElementById("u-secs").textContent = Math.floor((diffUs / 1000) % 60);
}
setInterval(updateTimers, 1000);
updateTimers();

/* ==========================================
   5. كارت مسح الضباب (Scratch Card)
   ========================================== */
function initScratchCard() {
  const canvas = document.getElementById("scratch-canvas");
  const ctx = canvas.getContext("2d");
  const wrapper = canvas.parentElement;

  canvas.width = wrapper.offsetWidth;
  canvas.height = wrapper.offsetHeight;

  // رسم طبقة الضباب
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#1e2235");
  grad.addColorStop(1, "#2d3250");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f5b041";
  ctx.font = "bold 18px Cairo";
  ctx.textAlign = "center";
  ctx.fillText("🌫️ امسحي الضباب بصباعك هنا 🌫️", canvas.width / 2, canvas.height / 2);

  let isDrawing = false;

  function scratch(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  canvas.addEventListener("mousedown", (e) => { isDrawing = true; const p = getPos(e); scratch(p.x, p.y); });
  canvas.addEventListener("mousemove", (e) => { if (!isDrawing) return; const p = getPos(e); scratch(p.x, p.y); });
  window.addEventListener("mouseup", () => { isDrawing = false; });

  canvas.addEventListener("touchstart", (e) => { isDrawing = true; const p = getPos(e); scratch(p.x, p.y); }, { passive: true });
  canvas.addEventListener("touchmove", (e) => { if (!isDrawing) return; const p = getPos(e); scratch(p.x, p.y); }, { passive: true });
  canvas.addEventListener("touchend", () => { isDrawing = false; });
}

/* ==========================================
   6. رسم خريطة النجوم لليلة 19.04.2026
   ========================================== */
function drawStarMap() {
  const canvas = document.getElementById("starmap-canvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#04060e";
  ctx.fillRect(0, 0, w, h);

  // دوائر فلكية
  ctx.strokeStyle = "rgba(245, 176, 65, 0.25)";
  ctx.lineWidth = 1;
  [70, 110, 140].forEach(r => {
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // نجوم ثابتة بتوليد محدد لتاريخ 19042026
  let seed = 19042026;
  function pseudoRandom() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  const constellationPoints = [];
  for (let i = 0; i < 85; i++) {
    const angle = pseudoRandom() * Math.PI * 2;
    const dist = pseudoRandom() * 135;
    const x = w / 2 + Math.cos(angle) * dist;
    const y = h / 2 + Math.sin(angle) * dist;
    const size = pseudoRandom() * 2.2 + 0.5;

    ctx.fillStyle = i % 5 === 0 ? "#f5b041" : "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();

    if (i < 7) constellationPoints.push({ x, y });
  }

  // توصيل كوكبة على شكل قلب نجمي
  ctx.strokeStyle = "rgba(255, 77, 109, 0.65)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  constellationPoints.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.stroke();
}

/* ==========================================
   7. نبض القلب باللمس الطويل (3 ثواني + اهتزاز)
   ========================================== */
const holdBtn = document.getElementById("heart-hold-btn");
const pulseStatus = document.getElementById("pulse-status");
const pulseSecret = document.getElementById("pulse-secret");
let holdTimer = null;
let vibInterval = null;

function startHeartHold() {
  holdBtn.classList.add("pressing");
  pulseStatus.textContent = "خليكي ضاغطة.. بنسمع نبضنا سوا 💓";

  if (navigator.vibrate) {
    navigator.vibrate([100, 100, 100]);
    vibInterval = setInterval(() => navigator.vibrate([120, 150, 120]), 800);
  }

  holdTimer = setTimeout(() => {
    clearInterval(vibInterval);
    if (navigator.vibrate) navigator.vibrate(400);
    pulseStatus.textContent = "تم الاتصال بنجاح ❤️";
    pulseSecret.classList.remove("hidden");
    triggerFireworksBurst();
  }, 2600);
}

function cancelHeartHold() {
  holdBtn.classList.remove("pressing");
  clearTimeout(holdTimer);
  clearInterval(vibInterval);
}

holdBtn.addEventListener("mousedown", startHeartHold);
holdBtn.addEventListener("mouseup", cancelHeartHold);
holdBtn.addEventListener("mouseleave", cancelHeartHold);
holdBtn.addEventListener("touchstart", (e) => { e.preventDefault(); startHeartHold(); });
holdBtn.addEventListener("touchend", cancelHeartHold);

/* ==========================================
   8. برطمان الكبسولات + تعويض هدية 17 أكتوبر
   ========================================== */
const modal = document.getElementById("custom-modal");
const modalIcon = document.getElementById("modal-icon");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

const capsulesData = {
  prayer: {
    icon: "🕌✨",
    title: "أغلى وصية ليكي يا قدورتي",
    body: "أكتر حاجة تهمني في الدنيا إنك دايماً تكوني قريبة من ربنا.. حافظي على صلاتك ودعاءك مهما كنتي مشغولة أو تعبانة، واوعي في يوم تنسيني من دعائك في صلاتك، لإن دعوة منك بالدنيا وما فيها."
  },
  sad: {
    icon: "🤍🫂",
    title: "لما تكوني متضايقة أو مخنوقة",
    body: "إوعي تشيلي هم لوحدك وأنا موجود. إحنا اتفقنا نكون سند لبعض في الحزن قبل الفرح.. ابعتيلي فوراً واحكيلي مالك، وهتلاقيني في ضهرك لحد ما تضحكي تاني."
  },
  study: {
    icon: "📚☕",
    title: "لما تكسلي عن المذاكرة",
    body: "قومي يا قدورتي بلاش كسل! فاكره لما كنا بنصحى بدري نشجع بعض؟ إنتي شاطرة وقدها، ابدأي بـ 25 دقيقة بس وهتلاقي نفسك خلصتي، ولو وقف معاكي حاجة أنا معاكي."
  },
  miss: {
    icon: "❤️✨",
    title: "لما أوحشك",
    body: "وأنا كمان والله يا قدورتي دايماً في بالي.. افتحي الواتساب وابعتيلي نقطة بس وهتلاقيني بكلمك في ثانيتها!"
  },
  happy: {
    icon: "🎉🌟",
    title: "لما تكوني فرحانة",
    body: "يا رب دايماً أشوفك مبسوطة وبتضحكي من قلبك.. فرحتك هي فرحتي أنا الأول، ربنا يديم عليكي السعادة والنجاح يا آلاء."
  }
};

document.querySelectorAll(".capsule-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const data = capsulesData[btn.dataset.type];
    openModal(data.icon, data.title, data.body);
  });
});

document.getElementById("oct-gift-btn").addEventListener("click", () => {
  openModal(
    "🎁👑",
    "تعويض هدية 17 أكتوبر المتأخرة",
    "عشان 17/10/2008 ده اليوم اللي الدنيا جابتلي فيه أجمل إنسانة، فهديتك المتأخرة هي إن الموقع ده يفضل معاكي، وليكي عندي كارت مفتوح تطلبي فيه أي مساعدة أو تلخيص أو أي حاجة نفسك فيها كتعويض عن عيد ميلادك يا قدورتي!"
  );
});

function openModal(icon, title, body) {
  modalIcon.textContent = icon;
  modalTitle.textContent = title;
  modalBody.textContent = body;
  modal.classList.remove("hidden");
}

document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

/* ==========================================
   9. كورة الحظ: اسألي فارس 2027
   ========================================== */
const magicAnswers = [
  "أنا في ضهرك متقلقيش خالص ❤️",
  "قومي ذاكري نص ساعة كمان وهترتاحي 📚",
  "استغفري ربنا وادعيلي معاكي وهتتحل 🕌",
  "إنتي قدها وقدود يا قدورتي 💪",
  "خدي نفس عميق وابتسمي.. ضحكتك بالدنيا ✨",
  "لو محتارة، ابعتيلي وهنقرر سوا فوراً 💬",
  "ربنا هيكرمك أكتر مما تتخيلي إن شاء الله 🌟"
];

const magicBall = document.getElementById("magic-ball");
const magicAnswerEl = document.getElementById("magic-answer");

magicBall.addEventListener("click", () => {
  magicBall.classList.remove("shake");
  void magicBall.offsetWidth;
  magicBall.classList.add("shake");
  const rand = magicAnswers[Math.floor(Math.random() * magicAnswers.length)];
  magicAnswerEl.textContent = rand;
});

/* ==========================================
   10. ربط الكوبونات وردود الفعل بواتساب
   ========================================== */
function sendToWhatsApp(text) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

document.querySelectorAll(".wa-coupon-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const couponName = btn.dataset.coupon;
    sendToWhatsApp(`يا فارس، أنا اخترت أفعل (${couponName}) من هدية 2027 ❤️✨`);
  });
});

document.querySelectorAll(".react-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    triggerFireworksBurst();
    sendToWhatsApp(btn.dataset.msg);
  });
});

/* ==========================================
   11. لوحة توقيع العهد (Signature Canvas)
   ========================================== */
const sigCanvas = document.getElementById("sig-canvas");
const sigCtx = sigCanvas.getContext("2d");
sigCtx.strokeStyle = "#f5b041";
sigCtx.lineWidth = 3;
sigCtx.lineCap = "round";
let signing = false;

function getSigPos(e) {
  const rect = sigCanvas.getBoundingClientRect();
  const cx = e.touches ? e.touches[0].clientX : e.clientX;
  const cy = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: cx - rect.left, y: cy - rect.top };
}

sigCanvas.addEventListener("mousedown", (e) => { signing = true; const p = getSigPos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); });
sigCanvas.addEventListener("mousemove", (e) => { if (!signing) return; const p = getSigPos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); });
window.addEventListener("mouseup", () => { signing = false; });

sigCanvas.addEventListener("touchstart", (e) => { signing = true; const p = getSigPos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); }, { passive: true });
sigCanvas.addEventListener("touchmove", (e) => { if (!signing) return; const p = getSigPos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); }, { passive: true });
sigCanvas.addEventListener("touchend", () => { signing = false; });

document.getElementById("clear-sig-btn").addEventListener("click", () => {
  sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
  document.getElementById("certificate-box").classList.add("hidden");
});

document.getElementById("save-sig-btn").addEventListener("click", () => {
  const dataUrl = sigCanvas.toDataURL();
  document.getElementById("sig-preview").src = dataUrl;
  document.getElementById("certificate-box").classList.remove("hidden");
  triggerFireworksBurst();
});

/* ==========================================
   12. الرسالة الختامية بالآلة الكاتبة (Typewriter)
   ========================================== */
const finalLetterText = `يا آلاء.. يا أغلى قدورتي في الدنيا،
إحنا داخلين سنة 2027 سوا، ولما ببص لورا على يوم 19 أبريل 2026، بحمد ربنا على الصدفة اللي جمعتنا صحاب وخلتك أقرب حد لقلبي.
فاكر كل صبحية صحينا فيها بدري نذاكر سوا، وفاكر أيام الدروس اللي كنتي شايفاني فيها وأنا لسه معرفش ملامحك، وفاكر كل مرة وقفنا فيها جنب بعض في الفرح قبل الزعل.
وأنا داخل معاكِ السنة الجديدة، مش طالب منك غير حاجة واحدة من قلبي:
حافظي على صلاتك ودعاءك مهما حصل، وفضلي دايماً قريبة من ربنا.. واوعي في يوم تكوني بتنسيني في دعائك، لإن دعوة منك هي اللي بتسندني في الدنيا.
كل سنة وإنتي طيبة وسندي وقدورتي، ويا رب نفضل مع بعض في كل سنين العمر الجاية.`;

function startTypewriterLetter() {
  const el = document.getElementById("typewriter-letter");
  let idx = 0;
  el.textContent = "";
  const interval = setInterval(() => {
    el.textContent += finalLetterText.charAt(idx);
    idx++;
    if (idx >= finalLetterText.length) clearInterval(interval);
  }, 38);
}

/* ==========================================
   13. خلفية النجوم والألعاب النارية (Canvas)
   ========================================== */
const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");
let stars = [];
let particles = [];

function resizeBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeBg);
resizeBg();

for (let i = 0; i < 90; i++) {
  stars.push({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: Math.random() * 1.6,
    alpha: Math.random(),
    speed: Math.random() * 0.02 + 0.005
  });
}

function triggerFireworksBurst() {
  const colors = ["#f5b041", "#ff4d6d", "#c77dff", "#38bdf8", "#ffffff"];
  for (let b = 0; b < 4; b++) {
    const cx = Math.random() * bgCanvas.width * 0.8 + bgCanvas.width * 0.1;
    const cy = Math.random() * bgCanvas.height * 0.5 + bgCanvas.height * 0.1;
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 35; i++) {
      const angle = (Math.PI * 2 * i) / 35;
      const speed = Math.random() * 4 + 1.5;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color
      });
    }
  }
}

document.getElementById("fireworks-btn").addEventListener("click", () => {
  triggerFireworksBurst();
  setTimeout(triggerFireworksBurst, 400);
});

function animateBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  // رسم النجوم
  stars.forEach(s => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.2) s.speed *= -1;
    bgCtx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fill();
  });

  // رسم الألعاب النارية
  particles.forEach((p, idx) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04; // جاذبية خفيفة
    p.life -= 0.015;
    if (p.life <= 0) {
      particles.splice(idx, 1);
      return;
    }
    bgCtx.globalAlpha = p.life;
    bgCtx.fillStyle = p.color;
    bgCtx.beginPath();
    bgCtx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.globalAlpha = 1;
  });

  requestAnimationFrame(animateBg);
}
animateBg();

// إظهار الأقسام بنعومة مع السكرول
function checkScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", checkScrollReveal);