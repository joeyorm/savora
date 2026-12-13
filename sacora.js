/* Sacora, Savora's chef: sprite animations, the welcome screen, the guided tour and small reactions.
   Loaded last; shares the globals of index.html, features.js and calories.js. */
"use strict";

/* ---------- Translations ---------- */
I18N.en.sacora = {
  meet: "Meet Sacora",
  meetSub: "Track your pantry, cook with what you have, and log calories.",
  start: "Let's get started", skipNow: "Skip for now",
  skip: "Skip", back: "Back", next: "Next", finish: "Start using Savora", replay: "Replay tutorial",
  step: "Step {n} of {total}",
  over: "Tomorrow is a fresh plate!", overLabel: "Sacora has a note about your goal",
  proWelcome: "Welcome to Savora Pro!",
  nudgeOne: "{name} needs to be used soon. Tap for recipes.",
  nudgeMany: "{n} items need to be used soon. Tap for recipes.",
  dismiss: "Dismiss",
  tour: [
    ["Your pantry", "Tap any ingredient to stock it. Tap a stocked one to edit its days left and amount, or star it as a favorite."],
    ["Scan or add", "Snap a photo of your fridge to add items fast. Use + Add for your own foods, with calories and a spoil date."],
    ["Filter & Sort", "Pantry, My Shelf and Cook share this bar. See what expires first, hide allergens or show only favorites."],
    ["My Shelf", "Switch between Cards and a compact List, and change amounts in one tap. Starred favorites stay on top."],
    ["Cook & Favorites", "Recipes rank by what you own and point out food that expires soon. Tap the heart to save one."],
    ["Calories", "Watch your daily goal ring and log food with \"I ate this\". History shows your week, month and year."],
    ["Make it yours", "Find dark mode, Spanish, the Savora Pro preview and backups here. You can replay this tour anytime."]
  ]
};
I18N.es.sacora = {
  meet: "Conoce a Sacora",
  meetSub: "Organiza tu despensa, cocina con lo que tienes y registra tus calorías.",
  start: "Empecemos", skipNow: "Omitir por ahora",
  skip: "Omitir", back: "Atrás", next: "Siguiente", finish: "Empezar a usar Savora", replay: "Repetir tutorial",
  step: "Paso {n} de {total}",
  over: "¡Mañana es otro plato!", overLabel: "Sacora tiene una nota sobre tu meta",
  proWelcome: "¡Te damos la bienvenida a Savora Pro!",
  nudgeOne: "{name}: hay que usarlo pronto. Toca para ver recetas.",
  nudgeMany: "Hay {n} productos por usar pronto. Toca para ver recetas.",
  dismiss: "Cerrar",
  tour: [
    ["Tu despensa", "Toca un ingrediente para añadirlo. Toca uno que ya tienes para editar sus días y cantidad, o marcarlo como favorito."],
    ["Escanea o añade", "Toma una foto de tu nevera para añadir rápido. Usa + Añadir para tus propias comidas, con calorías y fecha."],
    ["Filtrar y ordenar", "Despensa, Mi Alacena y Recetas comparten esta barra. Mira qué vence primero, oculta alérgenos o ve solo favoritos."],
    ["Mi Alacena", "Cambia entre Tarjetas y Lista compacta, y ajusta cantidades con un toque. Tus favoritos quedan arriba."],
    ["Recetas y favoritos", "Las recetas se ordenan por lo que tienes y señalan lo que vence pronto. Toca el corazón para guardar una."],
    ["Calorías", "Sigue el anillo de tu meta y registra con \"Me lo comí\". El historial muestra tu semana, mes y año."],
    ["Hazla tuya", "Aquí están el modo oscuro, el inglés, la vista previa Pro y las copias de seguridad. Repite este tour cuando quieras."]
  ]
};

const sacoraText = (key, vars = {}) => Object.entries(vars).reduce((s, [k, v]) => s.replaceAll("{" + k + "}", v), t("sacora." + key));

/* ---------- Sprites: 4x4 sheets of 160px cells ---------- */
const SACORA_CELL = 160;
// [sheet, row, column, milliseconds]
const SACORA_ANIMS = {
  idle: [["happy", 0, 0, 1800], ["happy", 0, 1, 1800], ["happy", 0, 0, 1400], ["happy", 0, 2, 220], ["happy", 0, 3, 1400]],
  walk: [["happy", 1, 0, 450], ["happy", 1, 1, 450], ["happy", 1, 2, 450], ["happy", 1, 3, 450]],
  explain: [["happy", 2, 0, 1100], ["happy", 2, 2, 1100], ["happy", 2, 3, 1200]],
  point: [["happy", 2, 1, 1100], ["happy", 2, 2, 1100]],
  wave: [["happy", 3, 0, 1000], ["happy", 0, 0, 1000]],
  celebrate: [["happy", 3, 1, 900], ["happy", 3, 2, 900]],
  thumbsUp: [["happy", 3, 3, 1200], ["happy", 0, 0, 1200]],
  // The moody sheet's top row is left out on purpose: her glasses are missing in one frame
  scold: [["moody", 1, 0, 900], ["moody", 1, 1, 900], ["moody", 1, 2, 900], ["moody", 1, 3, 900]],
  sigh: [["moody", 2, 0, 1000], ["moody", 2, 1, 1000], ["moody", 2, 2, 1000], ["moody", 2, 3, 1000]],
  facepalm: [["moody", 3, 0, 1000], ["moody", 3, 1, 1000], ["moody", 3, 2, 1200], ["moody", 3, 3, 1000]]
};
const calmMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const sacoraSheets = {};
const sacoraTimers = new WeakMap(); // canvas -> its next-frame timer

function loadSacoraSheet(name) {
  const img = new Image();
  sacoraSheets[name] = img;
  img.onload = () => document.querySelectorAll("canvas.sacora").forEach(playSacora);
  // Without her pictures the app simply runs without her
  img.onerror = () => document.querySelectorAll("canvas.sacora").forEach(playSacora);
  img.src = `icons/sacora-${name}.png`;
}
loadSacoraSheet("happy");
loadSacoraSheet("moody");
window.addEventListener("online", () => Object.keys(sacoraSheets).forEach(name => {
  if (sacoraSheets[name].complete && !sacoraSheets[name].naturalWidth) loadSacoraSheet(name);
}));

// Preferences: "playful" shows her everywhere, "quiet" only in the tour and scanner, "off" nowhere
function sacoraHtml(anim, size, cls = "") {
  if (state.sacoraMode === "off") return "";
  return `<canvas class="sacora ${cls}" data-anim="${anim}" style="--size:${size}px" aria-hidden="true"></canvas>`;
}

function setSacora(canvas, anim) {
  if (!canvas || canvas.dataset.anim === anim) return;
  canvas.dataset.anim = anim;
  playSacora(canvas);
}

function playSacora(canvas) {
  clearTimeout(sacoraTimers.get(canvas));
  const frames = SACORA_ANIMS[canvas.dataset.anim] || SACORA_ANIMS.idle;
  let i = 0;
  const draw = () => {
    if (!canvas.isConnected) return; // removed from the page: stop
    const [sheet, row, col, ms] = frames[i];
    const img = sacoraSheets[sheet];
    const ready = img.complete && img.naturalWidth > 0;
    canvas.classList.toggle("missing", img.complete && !ready);
    if (!ready) return; // plays again when the sheet loads
    const side = Math.max(1, Math.round((canvas.clientWidth || SACORA_CELL) * Math.min(3, window.devicePixelRatio || 1)));
    if (canvas.width !== side) canvas.width = canvas.height = side;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, side, side);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, col * SACORA_CELL, row * SACORA_CELL, SACORA_CELL, SACORA_CELL, 0, 0, side, side);
    if (calmMotion.matches) return; // one still picture
    i = (i + 1) % frames.length;
    sacoraTimers.set(canvas, setTimeout(draw, ms));
  };
  draw();
}

// Any Sacora added to the page starts by herself
new MutationObserver(changes => {
  for (const change of changes) for (const node of change.addedNodes) {
    if (node.nodeType !== 1) continue;
    if (node.matches("canvas.sacora")) playSacora(node);
    else node.querySelectorAll("canvas.sacora").forEach(playSacora);
  }
}).observe(document.body, { childList: true, subtree: true });
calmMotion.addEventListener("change", () => document.querySelectorAll("canvas.sacora").forEach(playSacora));

/* ---------- Welcome screen ---------- */
function showWelcome() {
  endTour();
  document.getElementById("sacoraWelcome")?.remove();
  hideSacoraToast();
  hideRecipePulse();
  const el = document.createElement("div");
  el.id = "sacoraWelcome";
  el.className = "welcome";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-labelledby", "welcomeTitle");
  el.tabIndex = -1;
  el.innerHTML = `
    <div class="cal-seg welcome-lang" role="group" aria-label="${t("prefs.language")}">
      ${[["en", "English"], ["es", "Español"]].map(([code, label]) => `<button type="button" class="${state.lang === code ? "active" : ""}" aria-pressed="${state.lang === code}" onclick="setLanguage('${code}'); showWelcome()">${label}</button>`).join("")}
    </div>
    <div class="welcome-main">
      ${sacoraHtml("wave", 160)}
      <h1 id="welcomeTitle">${t("sacora.meet")}</h1>
      <p>${t("sacora.meetSub")}</p>
    </div>
    <div class="welcome-actions">
      <button type="button" class="btn btn-primary" onclick="closeWelcome(); startTour()">${t("sacora.start")}</button>
      <button type="button" class="btn welcome-skip" onclick="finishIntro()">${t("sacora.skipNow")}</button>
    </div>`;
  document.body.appendChild(el);
  setPageInert(true);
  el.focus({ preventScroll: true });
}

function closeWelcome() {
  document.getElementById("sacoraWelcome")?.remove();
  setPageInert(false);
}

function finishIntro() {
  state.tutorialDone = true;
  saveState();
  closeWelcome();
  endTour();
  switchTab("pantry");
  document.getElementById("mainContent").focus({ preventScroll: true });
}

/* ---------- Guided tour ---------- */
const inMain = sel => [...document.querySelectorAll("#mainContent " + sel)];
const TOUR = [
  { tab: "pantry", anim: "point", live: true, targets: () => { const tiles = inMain(".pantry-grid .ing-card"); return tiles.filter(x => x.offsetTop === tiles[0].offsetTop); } },
  { tab: "pantry", anim: "explain", targets: () => inMain(".search-row .scan-btn, .search-row .btn-primary") },
  { tab: "pantry", anim: "point", targets: () => inMain(".search-row, .chip-strip, .filter-bar") },
  { tab: "shelf", anim: "explain", targets: () => inMain(".view-toggle") },
  { tab: "cook", anim: "explain", targets: () => inMain(".recipe-card").slice(0, 1) },
  { tab: "impact", anim: "thumbsUp", targets: () => inMain(".cal-hero") },
  { tab: "pantry", anim: "celebrate", targets: () => [document.getElementById("settingsBtn")] }
];
let tourStep = -1; // -1 = not running
let tourTimer = null;

function startTour() {
  closeModal();
  hideSacoraToast();
  hideRecipePulse();
  // Start from a clean view so every highlighted control is on screen
  Object.keys(FILTERS).forEach(resetFilter);
  Object.assign(state, { pantrySearch: "", pantryCat: "all", shelfSearch: "", shelfCat: "all", cookSearch: "", cookFilter: "all" });
  calView = "today";
  foodDay = null;
  foodQuery = "";
  document.getElementById("sacoraTour")?.remove();
  const el = document.createElement("div");
  el.id = "sacoraTour";
  el.innerHTML = `<div class="tour-veil"></div><div class="tour-ring"></div>
    <div class="tour-stage">${sacoraHtml("point", 150)}<div class="tour-bubble" role="dialog" aria-modal="true" aria-labelledby="tourTitle" aria-describedby="tourText" tabindex="-1"></div></div>`;
  document.body.appendChild(el);
  document.body.classList.add("touring");
  document.addEventListener("click", guardTourTap, true);
  document.addEventListener("keydown", tourKeys, true);
  window.addEventListener("resize", placeTour);
  tourTimer = setInterval(placeTour, 350); // recipes and photos can still be loading in
  goToStep(0);
}

function endTour() {
  if (tourStep < 0) return;
  tourStep = -1;
  clearInterval(tourTimer);
  document.removeEventListener("click", guardTourTap, true);
  document.removeEventListener("keydown", tourKeys, true);
  window.removeEventListener("resize", placeTour);
  document.body.classList.remove("touring");
  document.getElementById("sacoraTour")?.remove();
  setPageInert(false);
}

function goToStep(n) {
  if (n >= TOUR.length) return finishIntro();
  tourStep = Math.max(0, n);
  const step = TOUR[tourStep];
  switchTab(step.tab);
  setPageInert(true);
  if (step.live) document.getElementById("mainContent").inert = false; // the ingredients can really be tapped
  const [title, text] = t("sacora.tour")[tourStep];
  const last = tourStep === TOUR.length - 1;
  const bubble = document.querySelector("#sacoraTour .tour-bubble");
  bubble.innerHTML = `
    <div class="tour-head">
      <h2 id="tourTitle">${title}</h2>
      <button type="button" class="tour-skip" onclick="finishIntro()">${t("sacora.skip")}</button>
    </div>
    <p id="tourText">${text}</p>
    <div class="tour-foot">
      <div class="tour-dots" role="img" aria-label="${sacoraText("step", { n: tourStep + 1, total: TOUR.length })}">${TOUR.map((_, i) => `<i class="${i === tourStep ? "on" : ""}"></i>`).join("")}</div>
      <div class="tour-nav">
        ${tourStep ? `<button type="button" class="btn btn-secondary" onclick="goToStep(${tourStep - 1})">${t("sacora.back")}</button>` : ""}
        <button type="button" class="btn btn-primary" onclick="goToStep(${tourStep + 1})">${t(last ? "sacora.finish" : "sacora.next")}</button>
      </div>
    </div>`;
  bubble.classList.toggle("last", last);
  setSacora(document.querySelector("#sacoraTour .sacora"), step.anim);
  placeTour();
  bubble.focus({ preventScroll: true });
}

// Cuts a rounded hole in the veil over the highlighted control and frames it
function placeTour() {
  if (tourStep < 0) return;
  const veil = document.querySelector(".tour-veil"), ring = document.querySelector(".tour-ring");
  const main = document.getElementById("mainContent");
  const limit = document.querySelector("#sacoraTour .tour-stage").getBoundingClientRect().top - 6;
  const found = TOUR[tourStep].targets().filter(Boolean);
  const measure = () => {
    const boxes = found.map(x => x.getBoundingClientRect()).filter(b => b.width);
    return boxes.length ? {
      left: Math.min(...boxes.map(b => b.left)), right: Math.max(...boxes.map(b => b.right)),
      top: Math.min(...boxes.map(b => b.top)), bottom: Math.max(...boxes.map(b => b.bottom))
    } : null;
  };
  let box = measure();
  // Bring a target hidden behind the speech bubble up into view
  if (box && box.bottom + 8 > limit && main.contains(found[0])) {
    const room = box.top - main.getBoundingClientRect().top - 10;
    main.scrollBy({ top: Math.min(room, box.bottom + 8 - limit), behavior: "instant" });
    box = measure();
  }
  const W = window.innerWidth, H = window.innerHeight;
  if (!box) {
    ring.hidden = true;
    veil.style.clipPath = "none";
    return;
  }
  const shell = document.querySelector(".app-shell").getBoundingClientRect();
  const x = Math.max(shell.left + 4, box.left - 7), y = Math.max(4, box.top - 7);
  const w = Math.min(shell.right - 4, box.right + 7) - x, h = Math.max(20, Math.min(limit, box.bottom + 7) - y);
  const r = Math.min(22, h / 2);
  const hole = `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
  veil.style.clipPath = `path(evenodd, "M0 0H${W}V${H}H0z${hole}")`;
  ring.hidden = false;
  Object.assign(ring.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px", borderRadius: r + "px" });
}

// During the tour only the tour's own buttons work, plus stocking an ingredient on the first step
function guardTourTap(e) {
  if (e.target.closest("#sacoraTour")) return;
  const tile = TOUR[tourStep].live && e.target.closest(".ing-card:not(.stocked)");
  if (!tile) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  setSacora(document.querySelector("#sacoraTour .sacora"), "thumbsUp");
  setTimeout(placeTour);
}

function tourKeys(e) {
  if (e.key === "Escape") {
    e.stopPropagation();
    return finishIntro();
  }
  if (e.key !== "Tab") return;
  // keep keyboard focus inside the speech bubble
  const buttons = [...document.querySelectorAll("#sacoraTour button")];
  const at = buttons.indexOf(document.activeElement);
  e.preventDefault();
  buttons[(at + (e.shiftKey ? (at < 0 ? 0 : -1) : 1) + buttons.length) % buttons.length].focus();
}

/* ---------- Small floating messages with Sacora ---------- */
let sacoraToastTimer = null;

function showSacoraToast({ anim, size, text, onTap, ms }) {
  hideSacoraToast();
  hideRecipePulse();
  const el = document.createElement("div");
  el.id = "sacoraToast";
  el.className = "sacora-toast";
  el.setAttribute("role", "status");
  el.innerHTML = `${sacoraHtml(anim, size)}<${onTap ? 'button type="button"' : "span"} class="sacora-toast-text">${escapeHtml(text)}</${onTap ? "button" : "span"}>
    <button type="button" class="pulse-x" aria-label="${t("sacora.dismiss")}">✕</button>`;
  document.body.appendChild(el);
  el.querySelector(".pulse-x").onclick = hideSacoraToast;
  if (onTap) el.querySelector(".sacora-toast-text").onclick = () => { hideSacoraToast(); onTap(); };
  sacoraToastTimer = setTimeout(hideSacoraToast, ms);
}

function hideSacoraToast() {
  clearTimeout(sacoraToastTimer);
  document.getElementById("sacoraToast")?.remove();
}

function celebratePro() {
  showSacoraToast({ anim: "celebrate", size: 76, text: t("sacora.proWelcome"), ms: 4500 });
}

// At most once a day: food that has to be used today or tomorrow
function nudgeExpiring() {
  if (state.sacoraMode !== "playful" || !state.tutorialDone || state.lastExpiryNudgeDay === todayNum()) return;
  const due = Object.keys(state.pantry).filter(id => getIngredientById(id) && !hiddenByProfile(allergensFor(id)) && [0, 1].includes(daysLeft(id)));
  if (!due.length) return;
  state.lastExpiryNudgeDay = todayNum();
  saveState();
  showSacoraToast({
    anim: "sigh", size: 56, ms: 15000,
    text: due.length === 1 ? sacoraText("nudgeOne", { name: ingName(due[0]) }) : sacoraText("nudgeMany", { n: due.length }),
    onTap: () => {
      resetFilter("cook");
      FILTERS.cook.show.add("rescue");
      state.cookSearch = "";
      state.cookFilter = "all";
      switchTab("cook");
    }
  });
}

/* ---------- Calories: Sacora on the edge of the daily card ---------- */
function calorieSacora(total, goal) {
  if (state.sacoraMode !== "playful") return "";
  if (total <= goal) return sacoraHtml(total >= goal / 2 ? "thumbsUp" : "idle", 66, "cal-sacora");
  return `<button type="button" class="cal-sacora" aria-label="${t("sacora.overLabel")}" aria-expanded="false" onclick="toggleSacoraTip(this)">${sacoraHtml("scold", 66)}</button>
    <div class="sacora-tip" role="status" hidden></div>`;
}

function toggleSacoraTip(btn) {
  const tip = btn.nextElementSibling;
  tip.hidden = !tip.hidden;
  tip.textContent = tip.hidden ? "" : t("sacora.over");
  btn.setAttribute("aria-expanded", String(!tip.hidden));
}

/* ---------- Start ---------- */
window.addEventListener("DOMContentLoaded", () => {
  if (!state.tutorialDone) showWelcome();
  else setTimeout(() => { if (!document.getElementById("modalBackdrop").classList.contains("open") && tourStep < 0) nudgeExpiring(); }, 900);
});
