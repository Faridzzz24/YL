/* ==========================================================================
   11 FOTO + RUMAHSAKIT KUNING (CLEAN, FUNNY & INTERACTIVE)
   ========================================================================== */

const PHOTOS = [
  {
    id: 1,
    src: "./1.jpeg",
    rotateCCW: true,
    category: "indoor",
    badge: "01",
    title: "tipis aja",
    caption: "senyum dikit doang udah cakep bgt sih",
    secretNote: "asli baru buka aja udah manis bgt, pake jersey doang padahal",
    miniNote: "cakep bgt",
    gachaNote: "senyum tipisnya ga ada lawan sih"
  },
  {
    id: 2,
    src: "./2.jpeg",
    rotateCCW: true,
    category: "indoor",
    badge: "02",
    title: "langsung datar",
    caption: "cepet bgt ganti mood nya wkwk",
    secretNote: "muka datar gini aja tetep keliatan cakep, heran",
    miniNote: "diem aja cakep",
    gachaNote: "lagi ga senyum aja tetep aman"
  },
  {
    id: 3,
    src: "./3.jpeg",
    rotateCCW: false,
    category: "indoor",
    badge: "03",
    title: "gelangnya lucu",
    caption: "salfok gelangnya, lucu bgt kayak yang pake",
    secretNote: "pegang kepala gini aja gemes bgt, ga ngerti lagi",
    miniNote: "gemes bgt",
    gachaNote: "salfok gelangnya, tapi orangnya lebih lucu"
  },
  {
    id: 4,
    src: "./4.jpeg",
    rotateCCW: false,
    category: "pantai",
    badge: "04",
    title: "pantai + pink",
    caption: "tasnya nyala bgt, tapi cocok sih di kamu",
    secretNote: "nengok dikit doang cakep bgt asli, berasa di film",
    miniNote: "vibes pantai",
    gachaNote: "pantai sore sama outfit pink paling pas"
  },
  {
    id: 5,
    src: "./5.jpeg",
    rotateCCW: false,
    category: "indoor",
    badge: "05",
    title: "miring dikit",
    caption: "sampe ikut miringin kepala liatnya wkwk",
    secretNote: "jujur ini close-up paling cakep sih, parah",
    miniNote: "close-up terbaik",
    gachaNote: "mau miring gimana juga tetep cantik"
  },
  {
    id: 6,
    src: "./6.jpeg",
    rotateCCW: false,
    category: "indoor",
    badge: "06",
    title: "pegang kepala lagi",
    caption: "pusing beneran apa emang pose andalan nih",
    secretNote: "gaya sama lagi tapi tetep aja cakep, curang sih",
    miniNote: "pose andalan",
    gachaNote: "diulang terus juga tetep cakep"
  },
  {
    id: 7,
    src: "./7.jpeg",
    rotateCCW: false,
    category: "pantai",
    badge: "07",
    title: "cerah bgt",
    caption: "langitnya biru bgt, outfitnya juga pas",
    secretNote: "pake topi gini keliatan santai tapi tetep cakep bgt",
    miniNote: "outfitnya pas",
    gachaNote: "langitnya cerah, orangnya juga"
  },
  {
    id: 8,
    src: "./8.jpeg",
    rotateCCW: false,
    category: "pantai",
    badge: "08",
    title: "sok cool dikit",
    caption: "tangan masuk saku biar keliatan keren wkwk",
    secretNote: "niatnya mau cool tapi tetep aja jatohnya gemes",
    miniNote: "cool tapi lucu",
    gachaNote: "gaya santai bawah pohon kelapa, kece sih"
  },
  {
    id: 9,
    src: "./9.jpeg",
    rotateCCW: false,
    category: "pantai",
    badge: "09",
    title: "candid bgt",
    caption: "lagi liat apaan tuh jauh bgt wkwk",
    secretNote: "dari samping gini aja cakepnya ga berkurang",
    miniNote: "side profile",
    gachaNote: "candid dari samping paling cakep"
  },
  {
    id: 10,
    src: "./10.jpeg",
    rotateCCW: false,
    category: "kuliner",
    badge: "10",
    title: "tumben kalem",
    caption: "duduknya rapi bgt kayak lagi nunggu pesenan",
    secretNote: "hijab pink pastel gini cocok bgt sih di kamu, adem",
    miniNote: "pink cocok bgt",
    gachaNote: "mode kalem gini adem bgt diliatnya"
  },
  {
    id: 11,
    src: "./11.jpeg",
    rotateCCW: false,
    category: "pantai",
    badge: "11",
    title: "salfok belakang",
    caption: "bunganya udah cakep, eh belakang ada yang renang wkwk",
    secretNote: "biarpun ada yang numpang renang, tetep ini foto paling favorit sih",
    miniNote: "paling favorit",
    gachaNote: "bunga + laut + bonus orang renang wkwk"
  }
];

const TAPE_STYLES = [
  { color: "rgba(255, 230, 128, 0.92)", rot: "-2.5deg" },
  { color: "rgba(191, 245, 212, 0.92)", rot: "2deg" },
  { color: "rgba(196, 231, 255, 0.92)", rot: "-1.5deg" },
  { color: "rgba(255, 214, 189, 0.92)", rot: "2.6deg" },
  { color: "rgba(228, 215, 255, 0.92)", rot: "-2.8deg" }
];

const QUIZ_QUESTIONS = [
  {
    q: "di foto jersey, berapa kali dia pose pegang kepala?",
    options: ["sekali doang", "2 kali wkwk"],
    answer: 1,
    rightMsg: "bener, di foto #03 sama #06 pegang kepala semua",
    wrongMsg: "salah, aslinya 2 kali di foto #03 sama #06 wkwk"
  },
  {
    q: "di foto #11 yang pake bunga, di belakang laut ada siapa?",
    options: ["orang lagi renang", "ga ada siapa-siapa"],
    answer: 0,
    rightMsg: "nah bener, santai bgt ngambang di belakang wkwk",
    wrongMsg: "coba cek foto #11 lagi, ada yang asik renang di belakang"
  },
  {
    q: "warna tas yang dibawa pas foto pantai #04?",
    options: ["item", "pink nyala"],
    answer: 1,
    rightMsg: "bener, nyala bgt tasnya langsung keliatan",
    wrongMsg: "bukan, tasnya pink nyala bgt di foto #04"
  },
  {
    q: "di foto #10 pas di dalem ruangan, posenya gimana?",
    options: ["duduk rapi kalem bgt", "lagi berdiri"],
    answer: 0,
    rightMsg: "betul, tumben kalem bgt duduknya rapi",
    wrongMsg: "salah, duduk rapi kalem bgt di foto #10"
  }
];

/* ==========================================================================
   1. AUDIO: RUMAHSAKIT - KUNING + SOFT TOUCH CHIME
   ========================================================================== */
const bgMusic = document.getElementById("bg-music");
const btnMusic = document.getElementById("btn-music");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");
const eqIndicator = document.getElementById("eq-indicator");

bgMusic.volume = 0.8;

function syncMusicUI() {
  const playing = !bgMusic.paused;
  btnMusic.classList.toggle("is-active", playing);
  eqIndicator.classList.toggle("is-playing", playing);
  musicIcon.textContent = playing ? "⏸️" : "▶️";
  musicLabel.textContent = playing ? "pause" : "play";
}

bgMusic.addEventListener("play", syncMusicUI);
bgMusic.addEventListener("pause", syncMusicUI);

btnMusic.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {});
  } else {
    bgMusic.pause();
  }
});

class SoftTouchChime {
  constructor() {
    this.ctx = null;
  }

  ensure() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return Boolean(this.ctx);
  }

  tick(freq = 640, dur = 0.055) {
    if (!this.ensure()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + dur);
    gain.gain.setValueAtTime(0.024, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }
}

const chime = new SoftTouchChime();

/* ==========================================================================
   2. GLOBAL STATE & SMOOTH TOUCH PARTICLES
   ========================================================================== */
const state = {
  deckOrder: [...PHOTOS],
  deckCursor: 0,
  gachaSpinning: false,
  ducks: [],
  quizIdx: 0,
  quizScore: 0,
  quizAnswered: false
};

const fxLayer = document.getElementById("touch-fx-layer");
const duckPlayground = document.getElementById("duck-playground");

const TRAIL_EMOJIS = ["⭐", "✨", "💛", "🫧", "✦", "🌸"];

function spawnRipple(x, y) {
  const ripple = document.createElement("div");
  ripple.className = "touch-ripple";
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  fxLayer.appendChild(ripple);
  setTimeout(() => ripple.remove(), 580);
}

function spawnParticles(x, y, count = 4, customList = null) {
  const pool = customList || TRAIL_EMOJIS;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "touch-particle";
    el.textContent = pool[Math.floor(Math.random() * pool.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 26 + Math.random() * 54;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const rot = (Math.random() - 0.5) * 90;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    el.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    el.style.setProperty("--rot", `${rot.toFixed(1)}deg`);
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 880);
  }
}

let lastTrailTime = 0;
window.addEventListener("pointerdown", (e) => {
  spawnRipple(e.clientX, e.clientY);
  spawnParticles(e.clientX, e.clientY, 3);
  updateMascotEyes(e.clientX, e.clientY);
});

window.addEventListener("pointermove", (e) => {
  updateMascotEyes(e.clientX, e.clientY);
  const now = performance.now();
  if (now - lastTrailTime > 85 && (e.buttons > 0 || e.pointerType === "touch")) {
    lastTrailTime = now;
    spawnParticles(e.clientX, e.clientY, 1, ["⭐", "✨", "🫧"]);
  }
});

/* ==========================================================================
   3. OPENING BUTTON -> IMMEDIATELY START "RUMAHSAKIT - KUNING"
   ========================================================================== */
const introOverlay = document.getElementById("intro-overlay");
const introMascot = document.getElementById("intro-mascot");
const btnEnter = document.getElementById("btn-enter");
const appShell = document.getElementById("app-shell");

introMascot.addEventListener("click", (e) => {
  e.stopPropagation();
  chime.tick(720);
  introMascot.classList.remove("is-squished");
  void introMascot.offsetWidth;
  introMascot.classList.add("is-squished");
  const rect = introMascot.getBoundingClientRect();
  spawnParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 7, ["⭐", "✨", "🐥"]);
  setTimeout(() => introMascot.classList.remove("is-squished"), 320);
});

btnEnter.addEventListener("click", (e) => {
  bgMusic.currentTime = 0;
  bgMusic.play().catch(() => {});
  syncMusicUI();

  spawnParticles(
    e.clientX || window.innerWidth / 2,
    e.clientY || window.innerHeight / 2,
    18,
    ["⭐", "✨", "💛", "🐥", "🌸"]
  );
  introOverlay.classList.add("is-dismissed");
  appShell.classList.remove("is-locked");
});

// Topbar Mascot Eye-Tracking
const headerMascot = document.getElementById("header-mascot");
const mascotStatus = document.getElementById("mascot-status");
const brandPoke = document.getElementById("brand-poke");
const MASCOT_QUIPS = [
  "now playing",
  "lagunya enak kan",
  "coba balik fotonya",
  "foto #11 ada yang renang tuh"
];
let mascotQuipIdx = 0;

function updateMascotEyes(clientX, clientY) {
  if (!headerMascot) return;
  const rect = headerMascot.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const angle = Math.atan2(clientY - cy, clientX - cx);
  const dist = Math.min(2.6, Math.hypot(clientX - cx, clientY - cy) / 45);
  const ox = Math.cos(angle) * dist;
  const oy = Math.sin(angle) * dist;
  headerMascot.querySelectorAll(".pupil").forEach((pupil) => {
    pupil.style.transform = `translate(calc(-50% + ${ox.toFixed(1)}px), calc(-50% + ${oy.toFixed(1)}px))`;
  });
}

brandPoke.addEventListener("click", () => {
  chime.tick(680);
  headerMascot.classList.remove("is-boing");
  void headerMascot.offsetWidth;
  headerMascot.classList.add("is-boing");
  mascotQuipIdx = (mascotQuipIdx + 1) % MASCOT_QUIPS.length;
  mascotStatus.textContent = MASCOT_QUIPS[mascotQuipIdx];
});

// Quick Hero Interactive Chips
document.querySelectorAll(".toy-chip").forEach((chip) => {
  chip.addEventListener("click", (e) => {
    chime.tick(740);
    const action = chip.dataset.action;
    if (action === "flowers") {
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          const rx = window.innerWidth * (0.18 + Math.random() * 0.64);
          const ry = window.innerHeight * (0.2 + Math.random() * 0.45);
          spawnParticles(rx, ry, 10, ["⭐", "🌸", "✨", "💛", "🐥"]);
        }, i * 90);
      }
    } else if (action === "spawn-duck") {
      spawnRoamingChick(e.clientX, e.clientY);
    } else if (action === "bubbles") {
      for (let i = 0; i < 12; i++) {
        setTimeout(() => {
          spawnParticles(
            Math.random() * window.innerWidth,
            window.innerHeight * (0.25 + Math.random() * 0.6),
            3,
            ["🫧", "✨", "⭐"]
          );
        }, i * 55);
      }
    }
  });
});

/* ==========================================================================
   4. BOUNCING LITTLE YELLOW CHICKS (POKEABLE!)
   ========================================================================== */
function spawnRoamingChick(startX, startY) {
  if (state.ducks.length >= 14) {
    const oldest = state.ducks.shift();
    oldest.el.remove();
  }
  const el = document.createElement("div");
  el.className = "roaming-duck";
  el.textContent = "🐥";
  duckPlayground.appendChild(el);

  const chick = {
    el,
    x: startX || Math.random() * (window.innerWidth - 60) + 20,
    y: startY || 90,
    vx: (Math.random() - 0.5) * 5 || 2.2,
    vy: -4 - Math.random() * 3.5
  };

  el.addEventListener("pointerdown", (ev) => {
    ev.stopPropagation();
    chime.tick(820);
    chick.vy = -10;
    chick.vx = (Math.random() - 0.5) * 9;
    spawnParticles(ev.clientX, ev.clientY, 6, ["⭐", "✨", "💛"]);
  });

  state.ducks.push(chick);
}

function animateChicks() {
  const maxW = window.innerWidth - 44;
  const maxH = window.innerHeight - 48;
  for (const d of state.ducks) {
    d.vy += 0.26;
    d.x += d.vx;
    d.y += d.vy;

    if (d.x <= 8) {
      d.x = 8;
      d.vx *= -0.88;
    } else if (d.x >= maxW) {
      d.x = maxW;
      d.vx *= -0.88;
    }

    if (d.y >= maxH) {
      d.y = maxH;
      d.vy *= -0.72;
      d.vx *= 0.985;
      if (Math.abs(d.vy) < 1.1) d.vy = 0;
    }

    const flip = d.vx >= 0 ? -1 : 1;
    d.el.style.transform = `translate3d(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px, 0) scaleX(${flip})`;
  }
  requestAnimationFrame(animateChicks);
}
requestAnimationFrame(animateChicks);

/* ==========================================================================
   5. BAGIAN 1: 3D TOUCH SWIPEABLE CARD DECK
   ========================================================================== */
const swipeDeckEl = document.getElementById("swipe-deck");
const deckIndexLabel = document.getElementById("deck-index-label");

function renderSwipeDeck() {
  swipeDeckEl.innerHTML = "";
  const visibleCount = 3;

  for (let offset = visibleCount - 1; offset >= 0; offset--) {
    const idx = (state.deckCursor + offset) % state.deckOrder.length;
    const item = state.deckOrder[idx];
    const card = document.createElement("div");
    card.className = "deck-card";
    card.dataset.offset = offset;

    const scale = 1 - offset * 0.045;
    const translateY = offset * 12;
    const rotateZ = offset === 1 ? 2.2 : offset === 2 ? -2.2 : 0;
    card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotateZ}deg)`;
    card.style.zIndex = String(20 - offset);

    card.innerHTML = `
      <div class="deck-card-inner">
        <div class="deck-face deck-face-front">
          <div class="swipe-stamp stamp-right">valid ⭐</div>
          <div class="swipe-stamp stamp-left">next 👉</div>
          <div class="photo-viewport">
            <span class="photo-num-tag">#${item.badge}</span>
            <div class="img-stage">
              <img src="${item.src}" alt="${item.title}" class="${item.rotateCCW ? "is-rotated-ccw" : ""}" draggable="false" />
            </div>
            <div class="holo-glare"></div>
          </div>
          <div class="deck-caption-area">
            <h4 class="deck-card-title">${item.title}</h4>
            <p class="deck-card-joke">${item.caption}</p>
          </div>
        </div>
        <div class="deck-face deck-face-back">
          <div class="back-note-header">
            <span class="back-note-tag">#${item.badge}</span>
            <span>⭐</span>
          </div>
          <p class="handwritten-note">"${item.secretNote}"</p>
          <div class="fun-stat-box">
            <div class="fun-stat-label" style="margin-bottom: 0;">
              <span>✨ ${item.miniNote}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    if (offset === 0) {
      attachDeckDrag(card);
    }
    swipeDeckEl.appendChild(card);
  }

  const currentPhoto = state.deckOrder[state.deckCursor % state.deckOrder.length];
  deckIndexLabel.textContent = currentPhoto.id;
}

function attachDeckDrag(card) {
  let startX = 0;
  let startY = 0;
  let currentX = 0;
  let currentY = 0;
  let dragging = false;

  const stampRight = card.querySelector(".stamp-right");
  const stampLeft = card.querySelector(".stamp-left");
  const glare = card.querySelector(".holo-glare");

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    currentX = 0;
    currentY = 0;
    card.classList.add("is-dragging");
    card.setPointerCapture(e.pointerId);
    if (glare) glare.style.opacity = "1";
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    currentX = e.clientX - startX;
    currentY = (e.clientY - startY) * 0.35;
    const rot = currentX * 0.075;
    card.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${rot}deg)`;

    const progress = Math.min(1, Math.abs(currentX) / 95);
    if (currentX > 15) {
      stampRight.style.opacity = String(progress);
      stampLeft.style.opacity = "0";
    } else if (currentX < -15) {
      stampLeft.style.opacity = String(progress);
      stampRight.style.opacity = "0";
    } else {
      stampLeft.style.opacity = "0";
      stampRight.style.opacity = "0";
    }

    if (glare) {
      const gx = Math.max(0, Math.min(100, 50 + currentX * 0.25));
      const gy = Math.max(0, Math.min(100, 50 + currentY * 0.35));
      glare.style.setProperty("--gx", `${gx}%`);
      glare.style.setProperty("--gy", `${gy}%`);
    }
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove("is-dragging");
    if (glare) glare.style.opacity = "0";

    if (Math.abs(currentX) > 90) {
      swipeOutTopCard(currentX > 0 ? 1 : -1);
    } else {
      if (Math.abs(currentX) < 7 && Math.abs(currentY) < 7 && e.type === "pointerup") {
        chime.tick(680);
        card.classList.toggle("is-flipped");
      }
      stampLeft.style.opacity = "0";
      stampRight.style.opacity = "0";
      card.style.transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
    }
  };

  card.addEventListener("pointerup", endDrag);
  card.addEventListener("pointercancel", endDrag);
}

function swipeOutTopCard(dir = 1) {
  const topCard = swipeDeckEl.querySelector('.deck-card[data-offset="0"]');
  if (!topCard) return;
  chime.tick(dir > 0 ? 740 : 560);

  const stamp = topCard.querySelector(dir > 0 ? ".stamp-right" : ".stamp-left");
  if (stamp) stamp.style.opacity = "1";

  const flyX = dir * (window.innerWidth * 0.75 + 180);
  topCard.style.transition = "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease";
  topCard.style.transform = `translate3d(${flyX}px, -24px, 0) rotate(${dir * 26}deg)`;
  topCard.style.opacity = "0";

  const rect = topCard.getBoundingClientRect();
  spawnParticles(
    rect.left + rect.width / 2,
    rect.top + rect.height / 2,
    6,
    dir > 0 ? ["⭐", "💛", "✨"] : ["✨", "🫧"]
  );

  setTimeout(() => {
    state.deckCursor = (state.deckCursor + 1) % state.deckOrder.length;
    renderSwipeDeck();
  }, 240);
}

document.getElementById("btn-deck-left").addEventListener("click", () => swipeOutTopCard(-1));
document.getElementById("btn-deck-right").addEventListener("click", () => swipeOutTopCard(1));
document.getElementById("btn-deck-flip").addEventListener("click", () => {
  const topCard = swipeDeckEl.querySelector('.deck-card[data-offset="0"]');
  if (!topCard) return;
  chime.tick(680);
  topCard.classList.toggle("is-flipped");
});

/* ==========================================================================
   6. BAGIAN 2: GALERI POLAROID (3D TILT, JELLY TAP, FLIP & ZOOM)
   ========================================================================== */
const polaroidGrid = document.getElementById("polaroid-grid");

function renderPolaroidGallery() {
  polaroidGrid.innerHTML = "";

  PHOTOS.forEach((item, idx) => {
    const tape = TAPE_STYLES[idx % TAPE_STYLES.length];
    const wrap = document.createElement("div");
    wrap.className = "polaroid-wrap";
    wrap.dataset.category = item.category;

    wrap.innerHTML = `
      <article class="polaroid-card" data-id="${item.id}">
        <!-- FRONT SIDE -->
        <div class="polaroid-side polaroid-front">
          <div class="polaroid-tape" style="--tape-color: ${tape.color}; --tape-rot: ${tape.rot}"></div>
          <div class="photo-viewport">
            <span class="photo-num-tag">#${item.badge}</span>
            <div class="img-stage">
              <img src="${item.src}" alt="${item.title}" class="${item.rotateCCW ? "is-rotated-ccw" : ""}" loading="lazy" />
            </div>
            <div class="holo-glare"></div>
          </div>

          <div class="polaroid-footer">
            <div class="polaroid-title-row">
              <h4 class="polaroid-title">${item.title}</h4>
            </div>
            <p class="polaroid-caption">${item.caption}</p>
            <div class="polaroid-actions">
              <button type="button" class="card-action-btn btn-react-trigger">
                <span>⭐</span> <span class="react-count">${10 + item.id * 2}</span>
              </button>
              <button type="button" class="card-action-btn btn-flip-trigger">
                🔄 balik
              </button>
              <button type="button" class="card-action-btn btn-zoom-trigger" aria-label="Perbesar foto">
                🔍
              </button>
            </div>
          </div>
        </div>

        <!-- BACK SIDE -->
        <div class="polaroid-side polaroid-back">
          <div class="back-note-header">
            <span class="back-note-tag">#${item.badge}</span>
            <span>⭐</span>
          </div>
          <p class="handwritten-note">"${item.secretNote}"</p>
          <div>
            <div class="fun-stat-box" style="margin-bottom: 10px;">
              <div class="fun-stat-label" style="margin-bottom: 0;">
                <span>✨ ${item.miniNote}</span>
              </div>
            </div>
            <button type="button" class="card-action-btn btn-flip-back" style="width: 100%;">
              ↩️ balik
            </button>
          </div>
        </div>
      </article>
    `;

    const card = wrap.querySelector(".polaroid-card");
    const viewport = wrap.querySelector(".photo-viewport");
    const glare = wrap.querySelector(".holo-glare");

    card.addEventListener("pointermove", (e) => {
      if (card.classList.contains("is-flipped")) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * 14;
      const rotX = (0.5 - py) * 14;
      card.classList.add("is-tilting");
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
      glare.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      glare.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    });

    const resetTilt = () => {
      card.classList.remove("is-tilting");
      if (!card.classList.contains("is-flipped")) {
        card.style.transform = "";
      }
    };
    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointerup", () => {
      setTimeout(resetTilt, 160);
    });

    // Tap foto langsung jelly bounce + buka zoom!
    viewport.addEventListener("click", (e) => {
      chime.tick(700);
      card.classList.remove("is-jelly");
      void card.offsetWidth;
      card.classList.add("is-jelly");
      spawnParticles(e.clientX, e.clientY, 5, ["⭐", "✨", "💛"]);
      setTimeout(() => openLightbox(item), 130);
    });

    const reactBtn = wrap.querySelector(".btn-react-trigger");
    const reactCount = wrap.querySelector(".react-count");
    reactBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      chime.tick(780);
      reactCount.textContent = Number(reactCount.textContent) + 1;
      card.classList.remove("is-jelly");
      void card.offsetWidth;
      card.classList.add("is-jelly");
      spawnParticles(e.clientX, e.clientY, 6, ["⭐", "💛", "✨"]);
    });

    wrap.querySelector(".btn-flip-trigger").addEventListener("click", (e) => {
      e.stopPropagation();
      chime.tick(680);
      card.style.transform = "";
      card.classList.add("is-flipped");
    });

    wrap.querySelector(".btn-flip-back").addEventListener("click", (e) => {
      e.stopPropagation();
      chime.tick(620);
      card.classList.remove("is-flipped");
    });

    wrap.querySelector(".btn-zoom-trigger").addEventListener("click", (e) => {
      e.stopPropagation();
      chime.tick(640);
      openLightbox(item);
    });

    polaroidGrid.appendChild(wrap);
  });
}

document.querySelectorAll("#gallery-filters .filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    chime.tick(640);
    document.querySelectorAll("#gallery-filters .filter-pill").forEach((p) => p.classList.remove("is-active"));
    pill.classList.add("is-active");
    const filter = pill.dataset.filter;

    document.querySelectorAll(".polaroid-wrap").forEach((wrap) => {
      const match = filter === "all" || wrap.dataset.category === filter;
      wrap.classList.toggle("is-filtered-out", !match);
    });
  });
});

/* ==========================================================================
   7. BAGIAN 3A: ACAK FOTO
   ========================================================================== */
const btnGacha = document.getElementById("btn-gacha");
const gachaPlaceholder = document.getElementById("gacha-placeholder");
const gachaResult = document.getElementById("gacha-result");
const gachaImg = document.getElementById("gacha-img");
const gachaTag = document.getElementById("gacha-tag");
const gachaTitle = document.getElementById("gacha-title");
const gachaAdvice = document.getElementById("gacha-advice");

btnGacha.addEventListener("click", (e) => {
  if (state.gachaSpinning) return;
  state.gachaSpinning = true;

  gachaPlaceholder.style.display = "none";
  gachaResult.classList.remove("is-hidden");

  let ticks = 0;
  const totalTicks = 13;

  const spinStep = () => {
    const pick = PHOTOS[Math.floor(Math.random() * PHOTOS.length)];
    gachaImg.src = pick.src;
    gachaImg.classList.toggle("is-rotated-ccw", Boolean(pick.rotateCCW));
    gachaTag.textContent = ticks < totalTicks ? "..." : `#${pick.badge}`;
    gachaTitle.textContent = pick.title;
    gachaAdvice.textContent = ticks < totalTicks ? "..." : pick.gachaNote;

    chime.tick(500 + ticks * 20, 0.04);
    ticks += 1;

    if (ticks <= totalTicks) {
      setTimeout(spinStep, 55 + ticks * 14);
    } else {
      state.gachaSpinning = false;
      const rect = btnGacha.getBoundingClientRect();
      spawnParticles(
        e.clientX || rect.left + rect.width / 2,
        e.clientY || rect.top,
        12,
        ["⭐", "💛", "✨", "🐥"]
      );
    }
  };

  spinStep();
});

/* ==========================================================================
   8. BAGIAN 3B: KUIS TEBAK DETAIL FOTO 👀
   ========================================================================== */
const quizProgress = document.getElementById("quiz-progress");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const btnQuizNext = document.getElementById("btn-quiz-next");
const btnQuizNextLabel = document.getElementById("btn-quiz-next-label");

function renderQuiz() {
  state.quizAnswered = false;
  quizFeedback.classList.add("is-hidden");
  btnQuizNext.classList.add("is-hidden");

  if (state.quizIdx >= QUIZ_QUESTIONS.length) {
    quizProgress.textContent = `skor ${state.quizScore}/${QUIZ_QUESTIONS.length}`;
    const summary =
      state.quizScore === QUIZ_QUESTIONS.length
        ? "bener semua wkwk, fix teliti bgt liat fotonya."
        : state.quizScore >= 2
          ? "lumayan hafal lah ya detail-detail fotonya."
          : "wah kurang fokus nih, coba scroll ke atas lagi wkwk.";
    quizQuestion.textContent = summary;
    quizOptions.innerHTML = "";
    btnQuizNextLabel.textContent = "main lagi 🔄";
    btnQuizNext.classList.remove("is-hidden");
    return;
  }

  const current = QUIZ_QUESTIONS[state.quizIdx];
  quizProgress.textContent = `${state.quizIdx + 1} / ${QUIZ_QUESTIONS.length}`;
  quizQuestion.textContent = current.q;
  quizOptions.innerHTML = "";

  current.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt-btn";
    btn.textContent = optText;

    btn.addEventListener("click", (e) => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;

      const isCorrect = idx === current.answer;
      if (isCorrect) {
        state.quizScore += 1;
        btn.classList.add("is-correct");
        chime.tick(780);
        spawnParticles(e.clientX, e.clientY, 10, ["⭐", "✨", "💛", "🐥"]);
      } else {
        btn.classList.add("is-wrong");
        quizOptions.children[current.answer].classList.add("is-correct");
        chime.tick(420);
      }

      Array.from(quizOptions.children).forEach((b) => {
        b.disabled = true;
      });

      quizFeedback.textContent = isCorrect ? current.rightMsg : current.wrongMsg;
      quizFeedback.classList.remove("is-hidden");
      btnQuizNextLabel.textContent =
        state.quizIdx < QUIZ_QUESTIONS.length - 1 ? "lanjut 👉" : "liat skor ✨";
      btnQuizNext.classList.remove("is-hidden");
    });

    quizOptions.appendChild(btn);
  });
}

btnQuizNext.addEventListener("click", () => {
  chime.tick(680);
  if (state.quizIdx >= QUIZ_QUESTIONS.length) {
    state.quizIdx = 0;
    state.quizScore = 0;
  } else {
    state.quizIdx += 1;
  }
  renderQuiz();
});

/* ==========================================================================
   9. FOOTER INTERACTIVE FILMSTRIP & LIGHTBOX MODAL
   ========================================================================== */
const footerFilmstrip = document.getElementById("footer-filmstrip");

function renderFooterFilmstrip() {
  footerFilmstrip.innerHTML = "";
  PHOTOS.forEach((item) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "strip-thumb";
    thumb.title = `#${item.badge} - ${item.title}`;
    thumb.innerHTML = `
      <div class="img-stage">
        <img src="${item.src}" alt="${item.title}" class="${item.rotateCCW ? "is-rotated-ccw" : ""}" loading="lazy" />
      </div>
    `;
    thumb.addEventListener("click", (e) => {
      chime.tick(700);
      spawnParticles(e.clientX, e.clientY, 5, ["⭐", "✨"]);
      openLightbox(item);
    });
    footerFilmstrip.appendChild(thumb);
  });
}

document.getElementById("btn-footer-duck").addEventListener("click", (e) => {
  chime.tick(760);
  spawnRoamingChick(e.clientX, e.clientY - 30);
});

const lightboxModal = document.getElementById("lightbox-modal");
const lightboxCard = lightboxModal.querySelector(".lightbox-card");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxBadge = document.getElementById("lightbox-badge");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCaption = document.getElementById("lightbox-caption");

function openLightbox(item) {
  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxImg.classList.toggle("is-rotated-ccw", Boolean(item.rotateCCW));
  lightboxCard.classList.toggle("is-landscape", Boolean(item.rotateCCW));
  lightboxBadge.textContent = `#${item.badge}`;
  lightboxTitle.textContent = item.title;
  lightboxCaption.textContent = item.secretNote;
  lightboxModal.classList.remove("is-hidden");
}

function closeLightbox() {
  chime.tick(520);
  lightboxModal.classList.add("is-hidden");
}

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightboxModal.classList.contains("is-hidden")) closeLightbox();
    if (!boothModal.classList.contains("is-hidden")) closeBoothModal();
  }
});

/* ==========================================================================
   10. PHOTOBOOTH IG STORY GENERATOR (1080x1920 CANVAS + WEB SHARE API)
   ========================================================================== */
const boothModal = document.getElementById("booth-modal");
const boothCanvas = document.getElementById("booth-canvas");
const boothCtx = boothCanvas.getContext("2d");
const boothPickerGrid = document.getElementById("booth-picker-grid");
const boothSelectedCount = document.getElementById("booth-selected-count");
const boothStatus = document.getElementById("booth-status");
const boothCustomTextInput = document.getElementById("booth-custom-text");

// Smart default vertical/pan focal point (0 = top, 1 = bottom) per photo ID
const BOOTH_DEFAULT_FOCUS = {
  1: 0.56,
  2: 0.56,
  3: 0.42,
  4: 0.48,
  5: 0.44,
  6: 0.44,
  7: 0.66,
  8: 0.50,
  9: 0.62,
  10: 0.52,
  11: 0.56
};

// Shared layout geometry for both drawing and hit-testing drag slots
const BOOTH_LAYOUT = {
  W: 1080,
  H: 1920,
  stripW: 796,
  stripH: 1696,
  padX: 48,
  padTop: 42,
  gap: 24,
  slotH: 330
};

function getBoothSlotRect(slotIndex) {
  const stripX = (BOOTH_LAYOUT.W - BOOTH_LAYOUT.stripW) / 2;
  const stripY = (BOOTH_LAYOUT.H - BOOTH_LAYOUT.stripH) / 2;
  const x = stripX + BOOTH_LAYOUT.padX;
  const y = stripY + BOOTH_LAYOUT.padTop + slotIndex * (BOOTH_LAYOUT.slotH + BOOTH_LAYOUT.gap);
  const w = BOOTH_LAYOUT.stripW - BOOTH_LAYOUT.padX * 2;
  const h = BOOTH_LAYOUT.slotH;
  return { x, y, w, h, stripX, stripY };
}

const BOOTH_THEMES = {
  kuning: {
    bgTop: "#fff6bf",
    bgBottom: "#ffe074",
    dot: "rgba(38, 34, 53, 0.08)",
    stripBg: "#fffdf5",
    stripBorder: "#262235",
    shadow: "rgba(38, 34, 53, 0.16)",
    ink: "#262235",
    inkSoft: "#6a637d",
    pillBg: "#ffe680",
    accent: "#ffd23f"
  },
  cream: {
    bgTop: "#fdf8ec",
    bgBottom: "#efe6d2",
    dot: "rgba(38, 34, 53, 0.07)",
    stripBg: "#ffffff",
    stripBorder: "#262235",
    shadow: "rgba(38, 34, 53, 0.14)",
    ink: "#262235",
    inkSoft: "#6b6578",
    pillBg: "#f5efe0",
    accent: "#bff5d4"
  },
  pink: {
    bgTop: "#ffeaf2",
    bgBottom: "#ffd0e2",
    dot: "rgba(38, 34, 53, 0.07)",
    stripBg: "#fffafc",
    stripBorder: "#262235",
    shadow: "rgba(38, 34, 53, 0.14)",
    ink: "#262235",
    inkSoft: "#746273",
    pillBg: "#ffd6e6",
    accent: "#ffafc9"
  },
  dark: {
    bgTop: "#272336",
    bgBottom: "#171422",
    dot: "rgba(255, 255, 255, 0.08)",
    stripBg: "#1f1b2c",
    stripBorder: "#ffe680",
    shadow: "rgba(0, 0, 0, 0.45)",
    ink: "#fffdf5",
    inkSoft: "#b7b0cc",
    pillBg: "#312b45",
    accent: "#ffe680"
  }
};

const boothState = {
  selectedIds: [1, 4, 10, 11],
  theme: "kuning",
  customText: "4 cuts ✦",
  focusMap: { ...BOOTH_DEFAULT_FOCUS },
  imageCache: new Map()
};

function loadBoothImage(src) {
  if (boothState.imageCache.has(src)) {
    return Promise.resolve(boothState.imageCache.get(src));
  }
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      boothState.imageCache.set(src, img);
      resolve(img);
    };
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawPhotoCover(ctx, img, x, y, w, h, radius, rotateCCW, focus = 0.5) {
  ctx.save();
  drawRoundedRectPath(ctx, x, y, w, h, radius);
  ctx.clip();

  const nw = img.naturalWidth || img.width;
  const nh = img.naturalHeight || img.height;
  const clampedFocus = Math.max(0, Math.min(1, focus));

  ctx.translate(x + w / 2, y + h / 2);

  if (rotateCCW) {
    ctx.rotate(-Math.PI / 2);
    // In rotated space: raw X maps to visual Y (height h), raw Y maps to visual X (width w)
    const scale = Math.max(h / nw, w / nh);
    const drawW = nw * scale;
    const drawH = nh * scale;
    const excessX = drawW - h; // vertical pan along visual Y
    const excessY = drawH - w; // horizontal pan along visual X
    const xLeft = -h / 2 - excessX * clampedFocus;
    const yTop = -w / 2 - excessY * 0.56;
    ctx.drawImage(img, xLeft, yTop, drawW, drawH);
  } else {
    const scale = Math.max(w / nw, h / nh);
    const drawW = nw * scale;
    const drawH = nh * scale;
    const excessH = drawH - h;
    const yTop = -h / 2 - excessH * clampedFocus;
    ctx.drawImage(img, -drawW / 2, yTop, drawW, drawH);
  }

  ctx.restore();
}

async function renderBoothCanvas() {
  const { W, H, stripW, stripH, padTop, gap, slotH } = BOOTH_LAYOUT;
  const stripX = (W - stripW) / 2;
  const stripY = (H - stripH) / 2;
  const t = BOOTH_THEMES[boothState.theme];

  // 1. Background gradient
  const grad = boothCtx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, t.bgTop);
  grad.addColorStop(1, t.bgBottom);
  boothCtx.fillStyle = grad;
  boothCtx.fillRect(0, 0, W, H);

  // 2. Subtle dot grid
  boothCtx.fillStyle = t.dot;
  for (let gx = 36; gx < W; gx += 48) {
    for (let gy = 36; gy < H; gy += 48) {
      boothCtx.beginPath();
      boothCtx.arc(gx, gy, 3.2, 0, Math.PI * 2);
      boothCtx.fill();
    }
  }

  // 3. Soft decorative sparkles outside strip
  boothCtx.save();
  boothCtx.fillStyle = t.accent;
  boothCtx.font = "64px 'Fredoka', sans-serif";
  boothCtx.fillText("✦", 62, 170);
  boothCtx.fillText("✦", 955, 290);
  boothCtx.fillText("✦", 56, 1740);
  boothCtx.fillText("✦", 958, 1620);
  boothCtx.restore();

  // 4. Centered Photobooth Strip Card
  boothCtx.save();
  drawRoundedRectPath(boothCtx, stripX + 16, stripY + 18, stripW, stripH, 38);
  boothCtx.fillStyle = t.shadow;
  boothCtx.fill();
  boothCtx.restore();

  boothCtx.save();
  drawRoundedRectPath(boothCtx, stripX, stripY, stripW, stripH, 38);
  boothCtx.fillStyle = t.stripBg;
  boothCtx.fill();
  boothCtx.lineWidth = 7;
  boothCtx.strokeStyle = t.stripBorder;
  boothCtx.stroke();
  boothCtx.restore();

  // 5. Four Photo Cuts
  const pickedPhotos = boothState.selectedIds
    .map((id) => PHOTOS.find((p) => p.id === id))
    .filter(Boolean);

  for (let i = 0; i < 4; i++) {
    const rect = getBoothSlotRect(i);
    const item = pickedPhotos[i];

    boothCtx.save();
    drawRoundedRectPath(boothCtx, rect.x, rect.y, rect.w, rect.h, 22);
    boothCtx.fillStyle = t.pillBg;
    boothCtx.fill();
    boothCtx.restore();

    if (item) {
      try {
        const img = await loadBoothImage(item.src);
        const focus = boothState.focusMap[item.id] ?? 0.5;
        drawPhotoCover(boothCtx, img, rect.x, rect.y, rect.w, rect.h, 22, Boolean(item.rotateCCW), focus);
      } catch (_) {
        // Keep placeholder if image fails
      }
    }

    boothCtx.save();
    drawRoundedRectPath(boothCtx, rect.x, rect.y, rect.w, rect.h, 22);
    boothCtx.lineWidth = 4.5;
    boothCtx.strokeStyle = t.stripBorder;
    boothCtx.stroke();
    boothCtx.restore();
  }

  // 6. Photobooth Strip Footer (Generous padding, custom text + date)
  const slotsBottom = stripY + padTop + 4 * slotH + 3 * gap;
  const footerCenterY = slotsBottom + (stripY + stripH - slotsBottom) / 2;
  const labelText = (boothState.customText || "").trim();

  boothCtx.save();
  boothCtx.textAlign = "center";
  boothCtx.textBaseline = "middle";

  const now = new Date();
  const stamp = `${String(now.getDate()).padStart(2, "0")} . ${String(now.getMonth() + 1).padStart(2, "0")} . ${now.getFullYear()}`;

  if (labelText) {
    boothCtx.font = "700 38px 'Fredoka', system-ui, sans-serif";
    const textWidth = boothCtx.measureText(labelText).width;
    const pillW = Math.min(stripW - 110, Math.max(260, textWidth + 76));
    const pillH = 74;
    const pillX = (W - pillW) / 2;
    const pillY = footerCenterY - 56;

    drawRoundedRectPath(boothCtx, pillX, pillY, pillW, pillH, 37);
    boothCtx.fillStyle = t.pillBg;
    boothCtx.fill();
    boothCtx.lineWidth = 4;
    boothCtx.strokeStyle = t.stripBorder;
    boothCtx.stroke();

    boothCtx.fillStyle = t.ink;
    boothCtx.fillText(labelText, W / 2, pillY + pillH / 2 + 2, pillW - 44);

    boothCtx.fillStyle = t.inkSoft;
    boothCtx.font = "700 26px 'Plus Jakarta Sans', system-ui, sans-serif";
    boothCtx.fillText(stamp, W / 2, pillY + pillH + 44);
  } else {
    boothCtx.fillStyle = t.inkSoft;
    boothCtx.font = "700 30px 'Plus Jakarta Sans', system-ui, sans-serif";
    boothCtx.fillText(stamp, W / 2, footerCenterY);
  }

  boothCtx.restore();
}

// Direct Touch/Mouse Drag-to-Reposition inside each Photobooth Slot
let boothPan = null;

function clientToCanvasCoords(clientX, clientY) {
  const rect = boothCanvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * BOOTH_LAYOUT.W,
    y: ((clientY - rect.top) / rect.height) * BOOTH_LAYOUT.H
  };
}

boothCanvas.addEventListener("pointerdown", (e) => {
  e.stopPropagation();
  const pt = clientToCanvasCoords(e.clientX, e.clientY);
  for (let i = 0; i < 4; i++) {
    const r = getBoothSlotRect(i);
    if (pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h) {
      const photoId = boothState.selectedIds[i];
      if (!photoId) return;
      boothPan = {
        photoId,
        startY: pt.y,
        startFocus: boothState.focusMap[photoId] ?? 0.5
      };
      boothCanvas.classList.add("is-panning");
      boothCanvas.setPointerCapture(e.pointerId);
      break;
    }
  }
});

boothCanvas.addEventListener("pointermove", (e) => {
  if (!boothPan) return;
  e.stopPropagation();
  const pt = clientToCanvasCoords(e.clientX, e.clientY);
  const dy = pt.y - boothPan.startY;
  // Dragging finger DOWN reveals higher part of photo (lower focus value)
  const nextFocus = Math.max(0, Math.min(1, boothPan.startFocus - dy / 420));
  boothState.focusMap[boothPan.photoId] = nextFocus;
  renderBoothCanvas();
});

const stopBoothPan = () => {
  if (!boothPan) return;
  boothPan = null;
  boothCanvas.classList.remove("is-panning");
};

boothCanvas.addEventListener("pointerup", stopBoothPan);
boothCanvas.addEventListener("pointercancel", stopBoothPan);

boothCustomTextInput.addEventListener("input", () => {
  boothState.customText = boothCustomTextInput.value;
  renderBoothCanvas();
});

function renderBoothPicker() {
  boothPickerGrid.innerHTML = "";
  boothSelectedCount.textContent = `${boothState.selectedIds.length} / 4`;

  PHOTOS.forEach((item) => {
    const orderIdx = boothState.selectedIds.indexOf(item.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `booth-pick-btn ${orderIdx !== -1 ? "is-picked" : ""}`;
    btn.title = `#${item.badge} - ${item.title}`;
    btn.innerHTML = `
      ${orderIdx !== -1 ? `<span class="booth-pick-order">${orderIdx + 1}</span>` : ""}
      <div class="img-stage">
        <img src="${item.src}" alt="${item.title}" class="${item.rotateCCW ? "is-rotated-ccw" : ""}" loading="lazy" />
      </div>
    `;

    btn.addEventListener("click", () => {
      chime.tick(700);
      const pos = boothState.selectedIds.indexOf(item.id);
      if (pos !== -1) {
        if (boothState.selectedIds.length > 1) {
          boothState.selectedIds.splice(pos, 1);
        }
      } else {
        if (boothState.selectedIds.length >= 4) {
          boothState.selectedIds.shift();
        }
        boothState.selectedIds.push(item.id);
      }
      boothStatus.textContent = "";
      renderBoothPicker();
      renderBoothCanvas();
    });

    boothPickerGrid.appendChild(btn);
  });
}

function openBoothModal() {
  chime.tick(720);
  boothStatus.textContent = "";
  boothModal.classList.remove("is-hidden");
  renderBoothPicker();
  renderBoothCanvas();
}

function closeBoothModal() {
  chime.tick(520);
  boothModal.classList.add("is-hidden");
}

document.getElementById("btn-open-booth-hero").addEventListener("click", openBoothModal);
document.getElementById("btn-open-booth-footer").addEventListener("click", openBoothModal);
document.getElementById("booth-close").addEventListener("click", closeBoothModal);
document.getElementById("booth-backdrop").addEventListener("click", closeBoothModal);

document.getElementById("btn-booth-random").addEventListener("click", (e) => {
  chime.tick(760);
  const shuffled = [...PHOTOS].sort(() => Math.random() - 0.5).slice(0, 4).map((p) => p.id);
  boothState.selectedIds = shuffled;
  boothStatus.textContent = "";
  spawnParticles(e.clientX, e.clientY, 6, ["⭐", "✨", "🎲"]);
  renderBoothPicker();
  renderBoothCanvas();
});

document.querySelectorAll("#booth-themes .theme-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    chime.tick(680);
    document.querySelectorAll("#booth-themes .theme-dot").forEach((d) => d.classList.remove("is-active"));
    dot.classList.add("is-active");
    boothState.theme = dot.dataset.theme;
    boothStatus.textContent = "";
    renderBoothCanvas();
  });
});

function exportBoothBlob() {
  return new Promise((resolve, reject) => {
    try {
      boothCanvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Gagal export gambar"));
      }, "image/png");
    } catch (err) {
      reject(err);
    }
  });
}

function triggerDownloadBlob(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "photobooth-story.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

document.getElementById("btn-booth-download").addEventListener("click", async (e) => {
  chime.tick(760);
  try {
    await renderBoothCanvas();
    const blob = await exportBoothBlob();
    triggerDownloadBlob(blob);
    boothStatus.textContent = "tersimpan! siap upload ke ig story ✨";
    spawnParticles(e.clientX, e.clientY, 10, ["📸", "⭐", "✨", "💛"]);
  } catch (_) {
    boothStatus.textContent = "kalau dibuka lewat file://, upload/buka via link biar bisa simpan png ya ✨";
  }
});

document.getElementById("btn-booth-share").addEventListener("click", async (e) => {
  chime.tick(780);
  try {
    await renderBoothCanvas();
    const blob = await exportBoothBlob();
    const file = new File([blob], "photobooth-story.png", { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "photobooth story"
      });
      boothStatus.textContent = "mantap, tinggal post ke story ✨";
      spawnParticles(e.clientX, e.clientY, 10, ["📸", "⭐", "✨"]);
    } else {
      triggerDownloadBlob(blob);
      boothStatus.textContent = "gambar tersimpan! buka ig terus upload ke story ya 📸";
      spawnParticles(e.clientX, e.clientY, 10, ["📸", "⭐", "✨"]);
    }
  } catch (err) {
    if (err && err.name === "AbortError") return;
    boothStatus.textContent = "kalau dibuka lewat file://, upload/buka via link biar bisa share png ya ✨";
  }
});

document.getElementById("btn-back-top").addEventListener("click", () => {
  chime.tick(700);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ==========================================================================
   INITIALIZE
   ========================================================================== */
renderSwipeDeck();
renderPolaroidGallery();
renderQuiz();
renderFooterFilmstrip();
