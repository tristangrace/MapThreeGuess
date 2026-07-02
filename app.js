/* ————————————————————————————————————————————
   Terra Incognita — globe quiz engine
   ———————————————————————————————————————————— */

const ROUNDS = 3;
const QUESTIONS_PER_ROUND = 4;
const REVEAL_MS = 1150;

const el = {
  startBtn: document.getElementById("startBtn"),
  againBtn: document.getElementById("againBtn"),
  roundValue: document.getElementById("roundValue"),
  scoreValue: document.getElementById("scoreValue"),
  scoreChip: document.getElementById("scoreChip"),
  timerValue: document.getElementById("timerValue"),
  status: document.getElementById("status"),
  intro: document.getElementById("intro"),
  card: document.getElementById("card"),
  cardCat: document.getElementById("cardCat"),
  cardCountry: document.getElementById("cardCountry"),
  cardQuestion: document.getElementById("cardQuestion"),
  cardOptions: document.getElementById("cardOptions"),
  end: document.getElementById("endScreen"),
  endTitle: document.getElementById("endTitle"),
  endScore: document.getElementById("endScore"),
  endTime: document.getElementById("endTime"),
  endRecap: document.getElementById("endRecap"),
};

const state = {
  playing: false,
  seq: 0,          // invalidates in-flight async sequences on restart
  score: 0,
  startedAt: 0,
  elapsedMs: 0,
  timerId: null,
  targetId: null,  // highlighted country's ISO numeric id
  recap: [],       // { country, points }
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const flagUrl = (iso2, w = 320) => `https://flagcdn.com/w${w}/${iso2}.png`;

/* ——— Globe setup ——— */
const DEFAULT_CAP = "rgba(30, 46, 80, 0.85)";
const DEFAULT_SIDE = "rgba(8, 13, 25, 0.9)";
const DEFAULT_STROKE = "rgba(201, 162, 39, 0.28)";

const globe = Globe()(document.getElementById("globe"))
  .backgroundColor("rgba(0,0,0,0)")
  .showAtmosphere(true)
  .atmosphereColor("#4a7aa5")
  .atmosphereAltitude(0.16)
  .showGraticules(true)
  .polygonCapColor(capColor)
  .polygonSideColor(() => DEFAULT_SIDE)
  .polygonStrokeColor(strokeColor)
  .polygonAltitude(polyAltitude)
  .polygonsTransitionDuration(400)
  .ringColor(() => (t) => `rgba(236, 208, 127, ${Math.sqrt(1 - t)})`)
  .ringMaxRadius("maxR")
  .ringPropagationSpeed(3)
  .ringRepeatPeriod(900)
  .pointOfView({ lat: 18, lng: -30, altitude: 2.3 }, 0);

globe.globeMaterial().color.set("#0d1526");
globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.55;
globe.controls().enableZoom = false;

function featureId(f) {
  return Number(f.id);
}
function capColor(f) {
  return featureId(f) === state.targetId ? "rgba(201, 162, 39, 0.95)" : DEFAULT_CAP;
}
function strokeColor(f) {
  return featureId(f) === state.targetId ? "#ffeeb0" : DEFAULT_STROKE;
}
function polyAltitude(f) {
  return featureId(f) === state.targetId ? 0.045 : 0.006;
}

fetch("https://unpkg.com/world-atlas@2/countries-110m.json")
  .then((r) => r.json())
  .then((topo) => {
    const features = topojson
      .feature(topo, topo.objects.countries)
      .features.filter((f) => f.properties.name !== "Antarctica");
    globe.polygonsData(features);
  })
  .catch(() => setStatus("The atlas failed to load — check your connection and refresh."));

window.addEventListener("resize", () => {
  globe.width(window.innerWidth).height(window.innerHeight);
});

function setTarget(id) {
  state.targetId = id;
  // reassigning accessors forces globe.gl to re-evaluate polygon styling
  globe.polygonCapColor(capColor).polygonStrokeColor(strokeColor).polygonAltitude(polyAltitude);
  globe.ringsData(
    id == null ? [] : [{ lat: currentCountry.lat, lng: currentCountry.lng, maxR: 4 + currentCountry.z * 5 }]
  );
}

/* ——— Formatting (population in millions, GDP in billions USD) ——— */
function fmtPop(popM) {
  if (popM >= 1000) return trim((popM / 1000).toFixed(2)) + " billion";
  if (popM >= 100) return Math.round(popM) + " million";
  if (popM >= 1) return trim(popM.toFixed(1)) + " million";
  return Math.round(popM * 1000) + " thousand";
}
function fmtGdp(gdpB) {
  if (gdpB >= 1000) return "$" + trim((gdpB / 1000).toFixed(2)) + " trillion";
  return "$" + Math.round(gdpB) + " billion";
}
function trim(s) {
  return s.replace(/\.?0+$/, "");
}

/* Two plausible numeric distractors — one below, one above the true value,
   rounded to 2 significant figures so they read like real statistics. */
function numericDistractors(value, fmt) {
  const truth = fmt(value);
  const out = [];
  let guard = 0;
  while (out.length < 2 && guard++ < 60) {
    const factor = out.length === 0 ? rand(0.28, 0.55) : rand(1.9, 3.6);
    const raw = value * factor;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)) - 1);
    const rounded = Math.round(raw / mag) * mag;
    const label = fmt(rounded);
    if (label !== truth && !out.includes(label)) out.push(label);
  }
  return out;
}

function countryDistractors(country, n) {
  const sameRegion = COUNTRIES.filter((c) => c.region === country.region && c.id !== country.id);
  const others = COUNTRIES.filter((c) => c.region !== country.region && c.id !== country.id);
  return shuffle([...shuffle(sameRegion).slice(0, n + 2), ...shuffle(others)]).slice(0, n);
}

/* ——— Question builders ——— */
function buildQuestions(country) {
  const nameFoils = countryDistractors(country, 2);
  const flagFoils = countryDistractors(country, 2);
  const [popLow, popHigh] = numericDistractors(country.popM, fmtPop);
  const [gdpLow, gdpHigh] = numericDistractors(country.gdpB, fmtGdp);

  return [
    {
      cat: "I · The Land",
      showName: false,
      text: "Which country lies beneath the golden mark?",
      options: shuffle([
        { label: country.name, correct: true },
        ...nameFoils.map((c) => ({ label: c.name, correct: false })),
      ]),
    },
    {
      cat: "II · The Banner",
      showName: true,
      text: `Which banner flies over ${country.name}?`,
      flags: true,
      options: shuffle([
        { flag: country.iso2, correct: true },
        ...flagFoils.map((c) => ({ flag: c.iso2, correct: false })),
      ]),
    },
    {
      cat: "III · The People",
      showName: true,
      text: `How many people call ${country.name} home?`,
      options: shuffle([
        { label: fmtPop(country.popM), correct: true },
        { label: popLow, correct: false },
        { label: popHigh, correct: false },
      ]),
    },
    {
      cat: "IV · The Treasury",
      showName: true,
      text: `What is ${country.name}'s gross domestic product?`,
      options: shuffle([
        { label: fmtGdp(country.gdpB), correct: true },
        { label: gdpLow, correct: false },
        { label: gdpHigh, correct: false },
      ]),
    },
  ];
}

/* ——— UI helpers ——— */
function setStatus(msg) {
  el.status.textContent = msg || "";
  el.status.classList.toggle("visible", Boolean(msg));
}

function fmtClock(ms) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const t = Math.floor((ms % 1000) / 100);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${t}`;
}

function startTimer() {
  state.startedAt = performance.now();
  state.timerId = setInterval(() => {
    state.elapsedMs = performance.now() - state.startedAt;
    el.timerValue.textContent = fmtClock(state.elapsedMs);
  }, 100);
}

function stopTimer() {
  clearInterval(state.timerId);
  state.elapsedMs = performance.now() - state.startedAt;
  el.timerValue.textContent = fmtClock(state.elapsedMs);
}

function addPoint() {
  state.score++;
  el.scoreValue.textContent = state.score;
  el.scoreChip.classList.remove("bump");
  void el.scoreChip.offsetWidth; // restart the CSS animation
  el.scoreChip.classList.add("bump");
}

/* Renders a question and resolves true if answered correctly. */
function askQuestion(q, seq) {
  return new Promise((resolve) => {
    el.cardCat.textContent = q.cat;
    el.cardCountry.textContent = q.showName ? `${currentCountry.name} · ${currentCountry.region}` : "Territory unknown";
    el.cardQuestion.textContent = q.text;
    el.cardOptions.className = "card-options" + (q.flags ? " flags" : "");
    el.cardOptions.innerHTML = "";

    let settled = false;
    const buttons = q.options.map((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "opt" + (q.flags ? " flag-opt" : "");
      if (q.flags) {
        const img = document.createElement("img");
        img.src = flagUrl(opt.flag);
        img.alt = `Flag choice ${i + 1}`;
        img.draggable = false;
        btn.appendChild(img);
      }
      const key = document.createElement("span");
      key.className = "opt-key";
      key.textContent = i + 1;
      const text = document.createElement("span");
      text.className = "opt-text";
      if (!q.flags) text.textContent = opt.label;
      btn.append(key, text);
      btn.addEventListener("click", () => choose(i));
      el.cardOptions.appendChild(btn);
      return btn;
    });

    function choose(i) {
      if (settled || seq !== state.seq) return;
      settled = true;
      keyHandler = null;
      const correct = q.options[i].correct;
      buttons.forEach((b, j) => {
        b.disabled = true;
        if (q.options[j].correct) b.classList.add("correct");
        else if (j === i) b.classList.add("wrong");
        else b.classList.add("faded");
      });
      resolve(correct);
    }

    keyHandler = (n) => choose(n);
    el.card.classList.remove("hidden");
  });
}

let keyHandler = null;
document.addEventListener("keydown", (e) => {
  const n = Number(e.key) - 1;
  if (keyHandler && n >= 0 && n < 3) keyHandler(n);
});

/* ——— Globe choreography ——— */
let currentCountry = null;

async function flyToCountry(country, seq) {
  const ctrl = globe.controls();

  setStatus("Spinning the globe…");
  ctrl.autoRotate = true;
  ctrl.autoRotateSpeed = 28;
  globe.pointOfView({ altitude: 2.4 }, 700);
  await sleep(1500);
  if (seq !== state.seq) return;

  setStatus("Charting a course…");
  ctrl.autoRotate = false;
  globe.pointOfView({ lat: country.lat, lng: country.lng, altitude: country.z }, 1900);
  await sleep(2000);
  if (seq !== state.seq) return;

  currentCountry = country;
  setTarget(country.id);
  setStatus("");
  await sleep(500);
}

/* ——— Game flow ——— */
async function runGame() {
  const seq = ++state.seq;
  state.playing = true;
  state.score = 0;
  state.recap = [];
  el.scoreValue.textContent = "0";
  el.roundValue.textContent = `1/${ROUNDS}`;
  el.timerValue.textContent = "00:00.0";
  el.startBtn.disabled = true;
  el.intro.classList.add("hidden");
  el.end.classList.add("hidden");
  el.card.classList.add("hidden");

  const countries = shuffle(COUNTRIES).slice(0, ROUNDS);
  // Preload every flag that can appear, so choices render instantly.
  startTimer();

  for (let r = 0; r < countries.length; r++) {
    if (seq !== state.seq) return;
    const country = countries[r];
    el.roundValue.textContent = `${r + 1}/${ROUNDS}`;
    setTarget(null);
    el.card.classList.add("hidden");

    const questions = buildQuestions(country);
    questions
      .filter((q) => q.flags)
      .forEach((q) => q.options.forEach((o) => { new Image().src = flagUrl(o.flag); }));

    await flyToCountry(country, seq);
    if (seq !== state.seq) return;

    let pts = 0;
    for (const q of questions) {
      const correct = await askQuestion(q, seq);
      if (seq !== state.seq) return;
      if (correct) {
        addPoint();
        pts++;
      }
      await sleep(REVEAL_MS);
      if (seq !== state.seq) return;
    }
    state.recap.push({ country, points: pts });
  }

  stopTimer();
  state.playing = false;
  showEnd();
}

const RANKS = [
  [12, "Master Cartographer"],
  [10, "Royal Navigator"],
  [7, "Seasoned Explorer"],
  [4, "Able Deckhand"],
  [0, "Lost at Sea"],
];

function showEnd() {
  el.card.classList.add("hidden");
  setTarget(null);
  globe.pointOfView({ altitude: 2.3 }, 1400);
  globe.controls().autoRotate = true;
  globe.controls().autoRotateSpeed = 0.55;

  el.endTitle.textContent = RANKS.find(([min]) => state.score >= min)[1];
  el.endScore.innerHTML = `${state.score}<span class="end-stat-of">/${ROUNDS * QUESTIONS_PER_ROUND}</span>`;
  el.endTime.textContent = fmtClock(state.elapsedMs);
  el.endRecap.innerHTML = "";
  state.recap.forEach(({ country, points }) => {
    const item = document.createElement("div");
    item.className = "end-recap-item";
    item.innerHTML = `
      <img src="${flagUrl(country.iso2, 160)}" alt="Flag of ${country.name}" />
      <span class="end-recap-name">${country.name}</span>
      <span class="end-recap-pts">${points}/${QUESTIONS_PER_ROUND} pts</span>`;
    el.endRecap.appendChild(item);
  });
  el.end.classList.remove("hidden");
  el.startBtn.disabled = false;
  el.startBtn.querySelector(".start-btn-inner").textContent = "Sail Again";
}

el.startBtn.addEventListener("click", runGame);
el.againBtn.addEventListener("click", runGame);
