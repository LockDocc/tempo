// =========================
// EDITAR AQUI (personalize)
// =========================
const CONFIG = {
  pageTitle: "Nosso Tempo",
  subtitle: "Entre engrenagens, parafusos e barulhos de metal… eu escolho você a cada volta do relógio.",

  heroTitle: "O tempo gira da meia volta e sempre volto pra você",
  heroText:
    "O tempo não para, mas ele aprende.\n" +
    "E desde 23/11, cada segundo ganhou um brilho diferente.\n" +
    "Como um relógio antigo: por fora, metal e mistério… por dentro, uma força que insiste em continuar.",

  since: "2025-11-23T00:00:00",
  sinceLabel: "23/11 (O inicio de tudo)",

  secret:
    "Segredo de lua cheia:\n" +
    "Se o mundo acelerar, eu viro o ponteiro ao contrário só pra te encontrar de novo.\n" +
    "Você é meu agora favorito. 🌙🗝️",

  moments: [
    {
      when: "23/11 — o primeiro clique",
      what: "A engrenagem certa encontrou a outra",
      detail:
        "Foi como ouvir um 'tic' discreto no coração.\n" +
        "Daqueles que mudam o ritmo do dia sem avisar.\n" +
        "E eu pensei: é aqui."
    },
    {
      when: "Uma noite com a lua",
      what: "Quando o céu parecia assistir a gente",
      detail:
        "A lua pode ser distante, mas ela sempre volta.\n" +
        "E você… você é esse tipo de volta que faz sentido."
    },
    {
      when: "Entre pressas e atrasos",
      what: "A gente não perdeu tempo a gente virou tempo",
      detail:
        "Mesmo quando o dia puxa, você me lembra de respirar.\n" +
        "O relógio corre… mas com você eu não sinto urgência, eu sinto direção."
    },
    {
      when: "Hoje",
      what: "Eu te escolho na próxima volta do ponteiro",
      detail:
        "Se o tempo é uma máquina,\n" +
        "então meu combustível é a saudade,\n" +
        "e meu destino é o seu abraço."
    }
  ]
};

// =========================
// Helpers
// =========================
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");

function formatDateTime(d) {
  const dd = pad(d.getDate());
  const mm = pad(d.getMonth() + 1);
  const yyyy = d.getFullYear();
  const hh = pad(d.getHours());
  const mi = pad(d.getMinutes());
  const ss = pad(d.getSeconds());
  return { time: `${hh}:${mi}:${ss}`, date: `${dd}/${mm}/${yyyy}` };
}

function diffParts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return { days, hours, mins, secs };
}

function animateFill(el, pct) {
  el.style.width = `${Math.max(0, Math.min(100, pct))}%`;
}

// =========================
// Init content
// =========================
$("pageTitle").textContent = CONFIG.pageTitle;
$("subtitle").textContent = CONFIG.subtitle;
$("heroTitle").textContent = CONFIG.heroTitle;
$("heroText").textContent = CONFIG.heroText;
$("sinceLabel").textContent = CONFIG.sinceLabel;
$("secretText").textContent = CONFIG.secret;

// Timeline render
const tl = $("timeline");
CONFIG.moments.forEach((m, idx) => {
  const div = document.createElement("div");
  div.className = "event";
  div.tabIndex = 0;
  div.innerHTML = `
    <div class="when">${m.when}</div>
    <div class="what">${m.what}</div>
  `;
  div.addEventListener("click", () => openMoment(idx));
  div.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMoment(idx);
    }
  });
  tl.appendChild(div);
});

// Modal
const modal = $("modal");

function openMoment(i) {
  const m = CONFIG.moments[i];
  $("modalTitle").textContent = m.what;
  $("modalWhen").textContent = m.when;
  $("modalBody").textContent = m.detail;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

$("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Clock live
function tick() {
  const now = new Date();
  const f = formatDateTime(now);
  $("timeNow").textContent = f.time;
  $("dateNow").textContent = f.date;
}
tick();
setInterval(tick, 1000);

// Since counter
const sinceDate = new Date(CONFIG.since);

function updateSince() {
  const now = new Date();
  const ms = now - sinceDate;
  const p = diffParts(ms);

  $("sinceCounter").textContent =
    `${p.days}d ${pad(p.hours)}h ${pad(p.mins)}m ${pad(p.secs)}s`;

  // barra enche 100% a cada 24h (estético)
  const pct = ((ms / 1000) % 86400) / 86400 * 100;
  animateFill($("sinceFill"), pct);

  // batimentos estimados: 70 bpm * minutos do dia
  const minutesToday = now.getHours() * 60 + now.getMinutes();
  const beats = Math.floor(minutesToday * 70);
  $("beats").textContent = beats.toLocaleString("pt-BR");
}
updateSince();
setInterval(updateSince, 1000);

// Botões
$("btnSecret").addEventListener("click", () => {
  $("secretBox").classList.toggle("show");
  sparkleBurst();
});

$("btnTravel").addEventListener("click", () => {
  const i = Math.floor(Math.random() * CONFIG.moments.length);
  openMoment(i);
  sparkleBurst(1.6);
});

// Rewind/Forward “ilusórios”
let offsetSeconds = 0;

function applyOffset(delta) {
  offsetSeconds += delta;

  const fakeNow = new Date(Date.now() + offsetSeconds * 1000);
  const f = formatDateTime(fakeNow);

  $("timeNow").textContent =
    f.time + (offsetSeconds ? `  (${offsetSeconds > 0 ? "+" : ""}${offsetSeconds}s)` : "");
  $("dateNow").textContent = f.date;

  sparkleBurst(1.2);

  // volta ao normal logo depois
  setTimeout(() => { offsetSeconds = 0; }, 1800);
}

$("btnRewind").addEventListener("click", () => applyOffset(-10));
$("btnForward").addEventListener("click", () => applyOffset(10));

// =========================
// Partículas (céu estrelado)
// =========================
const canvas = $("sky");
const ctx = canvas.getContext("2d");

let W, H, DPR;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = Math.floor(window.innerWidth);
  H = Math.floor(window.innerHeight);

  canvas.width = Math.floor(W * DPR);
  canvas.height = Math.floor(H * DPR);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
window.addEventListener("resize", resize);
resize();

const stars = [];
const STAR_COUNT = 120;

function rand(min, max) { return Math.random() * (max - min) + min; }

function initStars() {
  stars.length = 0;
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: rand(0, W),
      y: rand(0, H),
      r: rand(0.6, 1.8),
      a: rand(0.15, 0.85),
      s: rand(0.08, 0.35),
      tw: rand(0, Math.PI * 2)
    });
  }
}
initStars();

let sparks = [];

function sparkleBurst(mult = 1) {
  const n = Math.floor(26 * mult);
  for (let i = 0; i < n; i++) {
    sparks.push({
      x: rand(W * 0.2, W * 0.8),
      y: rand(H * 0.15, H * 0.55),
      vx: rand(-1.8, 1.8),
      vy: rand(-2.4, 1.2),
      life: rand(28, 52),
      r: rand(1, 2.2)
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, W, H);

  // estrelas
  for (const st of stars) {
    st.tw += 0.02;
    const twinkle = (Math.sin(st.tw) + 1) / 2;
    const alpha = st.a * (0.55 + twinkle * 0.45);

    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(203,213,225,1)"; // tom "lua"
    ctx.fill();

    st.x += st.s;
    if (st.x > W + 10) st.x = -10;
  }

  // faíscas
  const next = [];
  for (const sp of sparks) {
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.04;
    sp.life -= 1;

    if (sp.life > 0) {
      next.push(sp);
      ctx.globalAlpha = Math.min(1, sp.life / 45);
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fillStyle = "white";
      ctx.fill();
    }
  }
  sparks = next;

  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}
draw();