/* Savora calorie counter. Replaces the old Impact dashboard; loaded after features.js. */
"use strict";

(function () {
  Object.assign(I18N.en.nav, { impact: "Calories" });
  Object.assign(I18N.es.nav, { impact: "Calorías" });
  I18N.en.food = {
    today: "Today", yesterday: "Yesterday", of: "of {goal} kcal", left: "{n} kcal left", over: "{n} kcal over goal", goal: "Daily goal", editGoal: "Edit goal",
    ask: "What did you eat?", search: "Search a food...", quick: "Quick add", custom: "Add \"{q}\" with your own calories", customBlank: "Add a food that isn't listed",
    name: "Food name", kcal: "Calories per serving (estimate)", servings: "Servings", serving: "serving", add: "Add", save: "Save", cancel: "Cancel",
    added: "{name} added: {kcal} kcal", removed: "{name} removed", empty: "Nothing logged yet.", week: "Last 7 days", avg: "Average {n} kcal on days you logged",
    addingTo: "Adding to {day}", backToday: "Back to today", note: "Calorie values are estimates per serving.", ate: "I ate this", remove: "Remove", kcalWhole: "Total calories", wholeHint: "1 = all of it. Use 0.5 for half.", perWhole: "all of it",
    addToday: "Add to today", howMuch: "How much did you eat?", estimateDish: "Rough estimate for this type of dish. Change it if you know better.", estimateFood: "Estimate for {per}. Change it if you know better.",
    viewToday: "Today", viewHistory: "History", week7: "Week", month: "Month", year: "Year", prev: "Earlier", next: "Later",
    statAvg: "Avg / day", statDays: "Days logged", statGoal: "Within goal", statTotal: "Total kcal", noData: "Nothing logged in this period.",
    addToDay: "Add food to this day", pickDay: "Tap a day to see what you ate.", keyOk: "Within goal", keyOver: "Over goal", yearNote: "Bars show your average per logged day. Tap a month to open it."
  };
  I18N.es.food = {
    today: "Hoy", yesterday: "Ayer", of: "de {goal} kcal", left: "Quedan {n} kcal", over: "{n} kcal sobre la meta", goal: "Meta diaria", editGoal: "Cambiar meta",
    ask: "¿Qué comiste?", search: "Busca una comida...", quick: "Añadir rápido", custom: "Añadir \"{q}\" con tus calorías", customBlank: "Añadir una comida que no está",
    name: "Nombre de la comida", kcal: "Calorías por porción (estimado)", servings: "Porciones", serving: "porción", add: "Añadir", save: "Guardar", cancel: "Cancelar",
    added: "{name} añadido: {kcal} kcal", removed: "{name} eliminado", empty: "Todavía no has anotado nada.", week: "Últimos 7 días", avg: "Promedio de {n} kcal en los días anotados",
    addingTo: "Añadiendo a {day}", backToday: "Volver a hoy", note: "Las calorías son estimados por porción.", ate: "Me lo comí", remove: "Quitar", kcalWhole: "Calorías totales", wholeHint: "1 = todo. Usa 0.5 para la mitad.", perWhole: "todo",
    addToday: "Añadir a hoy", howMuch: "¿Cuánto comiste?", estimateDish: "Estimado aproximado para este tipo de plato. Cámbialo si sabes el dato.", estimateFood: "Estimado por {per}. Cámbialo si sabes el dato.",
    viewToday: "Hoy", viewHistory: "Historial", week7: "Semana", month: "Mes", year: "Año", prev: "Antes", next: "Después",
    statAvg: "Prom. / día", statDays: "Días anotados", statGoal: "Dentro de meta", statTotal: "kcal totales", noData: "Nada anotado en este periodo.",
    addToDay: "Añadir comida a este día", pickDay: "Toca un día para ver lo que comiste.", keyOk: "Dentro de la meta", keyOver: "Sobre la meta", yearNote: "Las barras muestran el promedio por día anotado. Toca un mes para abrirlo."
  };
})();

/* ---------- Food table: estimated calories per serving ---------- */
// Pantry ids: [kcal, serving in English, serving in Spanish]
const FOOD_KCAL = {
  canned_tuna: [120, "1 can", "1 lata"], chicken_breast: [190, "4 oz cooked", "4 oz cocida"], eggs: [72, "1 egg", "1 huevo"], black_beans: [110, "1/2 cup", "1/2 taza"],
  chickpeas: [135, "1/2 cup", "1/2 taza"], lentils: [115, "1/2 cup", "1/2 taza"], protein_powder: [120, "1 scoop", "1 medida"], beef_jerky: [80, "1 oz", "1 oz"],
  ground_beef: [280, "4 oz cooked", "4 oz cocida"], canned_chicken: [100, "1/2 can", "1/2 lata"], tofu: [90, "3 oz", "3 oz"], sardines: [190, "1 can", "1 lata"],
  canned_salmon: [120, "3 oz", "3 oz"], turkey_deli: [60, "2 oz", "2 oz"], frozen_shrimp: [100, "4 oz", "4 oz"], bacon: [90, "2 slices", "2 lonjas"], edamame: [120, "1/2 cup", "1/2 taza"],
  oats: [150, "1/2 cup dry", "1/2 taza seca"], white_rice: [205, "1 cup cooked", "1 taza cocido"], tortillas: [140, "1 tortilla", "1 tortilla"], pasta: [220, "1 cup cooked", "1 taza cocida"],
  bread: [80, "1 slice", "1 rebanada"], ramen: [380, "1 pack", "1 paquete"], potatoes: [160, "1 medium", "1 mediana"], quinoa: [220, "1 cup cooked", "1 taza cocida"],
  brown_rice: [215, "1 cup cooked", "1 taza cocido"], pita: [165, "1 pita", "1 pita"], granola: [200, "1/2 cup", "1/2 taza"], crackers: [70, "5 crackers", "5 galletas"], flour: [110, "1/4 cup", "1/4 taza"],
  peanut_butter: [190, "2 tbsp", "2 cdas"], canned_corn: [70, "1/2 cup", "1/2 taza"], canned_tomatoes: [25, "1/2 cup", "1/2 taza"], almonds: [165, "1 oz", "1 oz"],
  chia_seeds: [70, "1 tbsp", "1 cda"], salsa: [10, "2 tbsp", "2 cdas"], coconut_milk: [120, "1/4 cup canned", "1/4 taza de lata"], tomato_sauce: [30, "1/2 cup", "1/2 taza"],
  chicken_broth: [15, "1 cup", "1 taza"], gandules: [110, "1/2 cup", "1/2 taza"], pink_beans: [120, "1/2 cup", "1/2 taza"], olives: [25, "5 olives", "5 aceitunas"],
  spinach: [10, "1 cup raw", "1 taza cruda"], onion: [45, "1 medium", "1 mediana"], garlic: [5, "1 clove", "1 diente"], banana: [105, "1 banana", "1 guineo"], apple: [95, "1 apple", "1 manzana"],
  avocado: [240, "1 avocado", "1 aguacate"], bell_pepper: [30, "1 pepper", "1 pimiento"], broccoli: [30, "1 cup", "1 taza"], lemon_lime: [15, "1 fruit", "1 fruta"], tomato: [25, "1 tomato", "1 tomate"],
  carrot: [25, "1 carrot", "1 zanahoria"], sweet_potato: [115, "1 medium", "1 mediana"], plantain: [220, "1 plantain", "1 plátano"], cucumber: [30, "1 cucumber", "1 pepinillo"], mushrooms: [20, "1 cup", "1 taza"],
  zucchini: [35, "1 medium", "1 mediano"], cilantro: [1, "1/4 cup", "1/4 taza"], green_onion: [5, "2 stalks", "2 tallos"], cabbage: [20, "1 cup", "1 taza"], jalapeno: [5, "1 pepper", "1 pimiento"],
  frozen_veg: [80, "1 cup", "1 taza"], frozen_berries: [70, "1 cup", "1 taza"], cheese: [110, "1/4 cup", "1/4 taza"], greek_yogurt: [130, "1 cup", "1 taza"], milk: [150, "1 cup", "1 taza"],
  butter: [100, "1 tbsp", "1 cda"], olive_oil: [120, "1 tbsp", "1 cda"], mayo: [95, "1 tbsp", "1 cda"], parmesan: [110, "1 oz", "1 oz"], cream_cheese: [100, "2 tbsp", "2 cdas"],
  sour_cream: [60, "2 tbsp", "2 cdas"], almond_milk: [40, "1 cup", "1 taza"], soy_sauce: [10, "1 tbsp", "1 cda"], hot_sauce: [0, "1 tsp", "1 cdta"], honey: [64, "1 tbsp", "1 cda"],
  garlic_powder: [10, "1 tsp", "1 cdta"], cumin: [8, "1 tsp", "1 cdta"], paprika: [6, "1 tsp", "1 cdta"], cinnamon: [6, "1 tsp", "1 cdta"], mustard: [3, "1 tsp", "1 cdta"], sofrito: [10, "1 tbsp", "1 cda"],
  adobo: [0, "1/4 tsp", "1/4 cdta"], vinegar: [3, "1 tbsp", "1 cda"], sesame_oil: [120, "1 tbsp", "1 cda"], oregano: [3, "1 tsp", "1 cdta"], maple_syrup: [52, "1 tbsp", "1 cda"]
};
// Common foods that aren't pantry ingredients: [English, Spanish, kcal, serving, porción]
const COMMON_FOODS = [
  ["Pizza slice", "Pedazo de pizza", 285, "1 slice", "1 pedazo"], ["Cheeseburger", "Hamburguesa con queso", 535, "1 burger", "1 hamburguesa"], ["French fries", "Papas fritas", 365, "medium", "medianas"],
  ["Chicken wings", "Alitas de pollo", 430, "6 wings", "6 alitas"], ["Fried chicken", "Pollo frito", 320, "1 piece", "1 presa"], ["Roast pork (pernil)", "Pernil", 300, "4 oz", "4 oz"],
  ["Steak", "Bistec", 340, "6 oz", "6 oz"], ["Fried plantains (tostones)", "Tostones", 250, "5 pieces", "5 pedazos"], ["Sweet plantains (maduros)", "Maduros", 240, "1 cup", "1 taza"],
  ["Mofongo", "Mofongo", 500, "1 plate", "1 plato"], ["Rice and beans", "Arroz con habichuelas", 420, "1 plate", "1 plato"], ["Empanadilla", "Empanadilla", 320, "1 piece", "1 unidad"],
  ["Sandwich", "Sándwich", 350, "1 sandwich", "1 sándwich"], ["Burrito", "Burrito", 650, "1 burrito", "1 burrito"], ["Taco", "Taco", 200, "1 taco", "1 taco"], ["Sushi roll", "Rollo de sushi", 300, "8 pieces", "8 piezas"],
  ["Salad with dressing", "Ensalada con aderezo", 250, "1 bowl", "1 plato"], ["Soup", "Sopa", 180, "1 bowl", "1 plato"], ["Cereal with milk", "Cereal con leche", 280, "1 bowl", "1 plato"],
  ["Pancakes", "Panqueques", 450, "3 pancakes", "3 panqueques"], ["Donut", "Donut", 250, "1 donut", "1 donut"], ["Cookie", "Galleta dulce", 160, "1 cookie", "1 galleta"], ["Chocolate bar", "Barra de chocolate", 230, "1 bar", "1 barra"],
  ["Potato chips", "Papitas", 160, "1 oz bag", "bolsa de 1 oz"], ["Ice cream", "Helado", 270, "1 cup", "1 taza"], ["Protein bar", "Barra de proteína", 210, "1 bar", "1 barra"],
  ["Soda", "Refresco", 150, "12 oz can", "lata de 12 oz"], ["Juice", "Jugo", 110, "1 cup", "1 taza"], ["Black coffee", "Café negro", 5, "1 cup", "1 taza"], ["Coffee with milk and sugar", "Café con leche y azúcar", 120, "1 cup", "1 taza"],
  ["Energy drink", "Bebida energética", 160, "16 oz", "16 oz"], ["Beer", "Cerveza", 150, "12 oz", "12 oz"], ["Water", "Agua", 0, "1 glass", "1 vaso"]
];

let foodQuery = "";
let foodDay = null; // null means today

function selectedDay() { return foodDay === null ? todayNum() : foodDay; }

function foodText(key, vars) { return fill("food." + key, vars || {}); }

// "4 oz" reads as "115 g" when the user measures in metric
const metricText = text => state.units === "metric" ? text.replace(/(\d+) oz\b/g, (m, n) => Math.round(n * 28.35 / 5) * 5 + " g") : text;

function foodCatalog() {
  const es = state.lang === "es";
  const mine = (state.myFoods || []).map((f, n) => ({ key: "my:" + n, name: f.name, search: f.name, kcal: f.kcal, per: "" }));
  const pantry = getAllIngredients().filter(i => FOOD_KCAL[i.id]).map(i => {
    const [kcal, en, sp] = FOOD_KCAL[i.id];
    return { key: i.id, name: es ? i.es : i.en, search: i.en + " " + i.es, kcal, per: metricText(es ? sp : en) };
  });
  const own = getAllIngredients().filter(i => !FOOD_KCAL[i.id] && i.kcal > 0).map(i => ({ key: i.id, name: es ? i.es : i.en, search: i.en + " " + i.es, kcal: i.kcal, per: t("food.perWhole") }));
  const common = COMMON_FOODS.map(([en, sp, kcal, per, porcion], n) => ({ key: "c:" + n, name: es ? sp : en, search: en + " " + sp, kcal, per: es ? porcion : per }));
  const recipes = RECIPES_DB.map(r => ({ key: r.id, name: es ? r.es : r.en, search: r.en + " " + r.es, kcal: r.cal, per: t("food.serving") }));
  return [...mine, ...pantry, ...own, ...common, ...recipes];
}

function foodMatches() {
  const q = normText(foodQuery).trim();
  const all = foodCatalog();
  if (q) {
    return all.filter(f => normText(f.search).includes(q))
      .sort((a, b) => (normText(b.name).startsWith(q) - normText(a.name).startsWith(q)) || a.name.length - b.name.length)
      .slice(0, 8);
  }
  // Nothing typed: recently eaten first, then what's on the shelf
  const recent = [...state.foodLog].reverse().map(e => all.find(f => f.name === e.name) || { key: "log", name: e.name, kcal: e.kcal, per: "" });
  const shelf = Object.keys(state.pantry).filter(id => state.pantry[id] !== "expired").map(id => all.find(f => f.key === id)).filter(f => f && f.kcal > 20);
  const seen = new Set();
  return [...recent, ...shelf].filter(f => !seen.has(f.name) && seen.add(f.name)).slice(0, 8);
}

function dayTotal(day) {
  return Math.round(state.foodLog.filter(e => e.day === day).reduce((sum, e) => sum + e.kcal * e.servings, 0));
}

function dayName(day, long) {
  if (day === todayNum()) return t("food.today");
  if (long && day === todayNum() - 1) return t("food.yesterday");
  return new Date(day * 86400000).toLocaleDateString(state.lang === "es" ? "es-US" : "en-US", long ? { weekday: "long", month: "short", day: "numeric", timeZone: "UTC" } : { weekday: "short", timeZone: "UTC" });
}

/* ---------- Logging ---------- */
function logFood(name, kcal, servings = 1, onUndo) {
  const entry = { id: Date.now() * 1000 + Math.floor(Math.random() * 1000), day: selectedDay(), name, kcal: Math.round(kcal), servings };
  state.foodLog.push(entry);
  state.foodLog = state.foodLog.filter(e => e.day > todayNum() - 1100); // about three years
  saveState();
  if (state.tab === "impact") redrawFood();
  showToast(foodText("added", { name, kcal: Math.round(entry.kcal * servings) }), t("shelf.undo"), () => {
    state.foodLog = state.foodLog.filter(e => e.id !== entry.id);
    saveState();
    if (onUndo) onUndo();
    if (state.tab === "impact") redrawFood();
  });
}

function logMatch(index) {
  const food = foodMatches()[index];
  if (!food) return;
  foodQuery = "";
  logFood(food.name, food.kcal);
}

function stepEntry(id, dir) {
  const entry = state.foodLog.find(e => e.id === id);
  if (!entry) return;
  entry.servings = Math.max(0.5, entry.servings + dir * 0.5);
  saveState();
  redrawFood();
}

function removeEntry(id) {
  const index = state.foodLog.findIndex(e => e.id === id);
  if (index < 0) return;
  const [entry] = state.foodLog.splice(index, 1);
  saveState();
  redrawFood();
  showToast(foodText("removed", { name: entry.name }), t("shelf.undo"), () => {
    state.foodLog.splice(index, 0, entry);
    saveState();
    if (state.tab === "impact") redrawFood();
  });
}

function openCustomFood() {
  document.getElementById("modalContent").innerHTML = `
    <div class="sheet-handle"></div>
    <h3 style="margin:0 0 14px; font-size:1.1rem;">${t("food.customBlank")}</h3>
    <form onsubmit="submitCustomFood(event)">
      <div class="form-group"><label class="form-label">${t("food.name")}</label><input class="form-input" id="foodName" required maxlength="40" value="${escapeHtml(foodQuery.trim())}" /></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">${t("food.kcal")}</label><input class="form-input" id="foodKcal" type="number" inputmode="numeric" min="0" max="5000" step="1" required /></div>
        <div class="form-group"><label class="form-label">${t("food.servings")}</label><input class="form-input" id="foodServings" type="number" inputmode="decimal" min="0.5" max="20" step="0.5" value="1" required /></div>
      </div>
      <div style="display:flex; gap:8px; margin-top:14px;">
        <button type="button" class="btn btn-secondary" style="flex:1;" onclick="closeModal()">${t("food.cancel")}</button>
        <button type="submit" class="btn btn-primary" style="flex:2;">${t("food.add")}</button>
      </div>
    </form>`;
  openModal();
  document.getElementById("foodKcal").focus();
}

function submitCustomFood(event) {
  event.preventDefault();
  const name = document.getElementById("foodName").value.trim();
  const kcal = Number(document.getElementById("foodKcal").value);
  const servings = Number(document.getElementById("foodServings").value) || 1;
  if (!name || !isFinite(kcal) || kcal < 0) return;
  // remember it so it shows up in search next time
  state.myFoods = state.myFoods.filter(f => normText(f.name) !== normText(name));
  state.myFoods.unshift({ name, kcal: Math.round(kcal) });
  state.myFoods = state.myFoods.slice(0, 100);
  foodQuery = "";
  closeModal();
  logFood(name, kcal, servings);
}

function openCalorieGoal(fromPrefs = false) {
  document.getElementById("modalContent").innerHTML = `
    <div class="sheet-handle"></div>
    <h3 style="margin:0 0 14px; font-size:1.1rem;">${t("food.goal")}</h3>
    <form onsubmit="submitCalorieGoal(event, ${fromPrefs})">
      <div class="form-group"><input class="form-input" id="goalInput" type="number" inputmode="numeric" min="800" max="6000" step="50" value="${state.calorieGoal}" required aria-label="${t("food.goal")}" /></div>
      <button type="submit" class="btn btn-primary" style="width:100%; padding:12px;">${t("food.save")}</button>
    </form>`;
  openModal();
}

function submitCalorieGoal(event, fromPrefs) {
  event.preventDefault();
  const goal = Math.round(Number(document.getElementById("goalInput").value));
  if (!(goal >= 800 && goal <= 6000)) return;
  state.calorieGoal = goal;
  saveState();
  if (fromPrefs) {
    renderTab();
    return openSettings("prefGoal");
  }
  closeModal();
  redrawFood();
}

function pickFoodDay(day) {
  foodDay = day === todayNum() ? null : day;
  redrawFood();
}

/* ---------- History navigation ---------- */
let calView = "today";
let histRange = "week";
let histOffset = 0; // 0 = current week, month or year; -1 = the one before
let histDay = null;

function setCalView(view) {
  calView = view;
  if (view === "history") foodDay = null;
  renderImpactTab(document.getElementById("mainContent"));
}

function setHistRange(range) { histRange = range; histOffset = 0; histDay = null; redrawFood(); }
function stepHist(dir) { histOffset = Math.min(0, histOffset + dir); histDay = null; redrawFood(); }
function pickHistDay(day) { histDay = histDay === day ? null : day; redrawFood(); }

function openHistMonth(year, month) {
  const now = new Date();
  histRange = "month";
  histOffset = (year - now.getFullYear()) * 12 + (month - now.getMonth());
  histDay = null;
  redrawFood();
}

function addToHistDay() {
  foodDay = histDay === todayNum() ? null : histDay;
  setCalView("today");
}

const utcDayNum = (y, m, d) => Math.floor(Date.UTC(y, m, d) / 86400000);
const dateText = (day, options) => new Date(day * 86400000).toLocaleDateString(state.lang === "es" ? "es-US" : "en-US", { ...options, timeZone: "UTC" });

// Totals for every logged day, so long ranges only walk the log once
function totalsByDay() {
  const map = new Map();
  for (const e of state.foodLog) map.set(e.day, (map.get(e.day) || 0) + e.kcal * e.servings);
  for (const [day, kcal] of map) map.set(day, Math.round(kcal));
  return map;
}

function historyPeriod() {
  const now = new Date();
  if (histRange === "week") {
    const end = todayNum() + histOffset * 7;
    const days = [6, 5, 4, 3, 2, 1, 0].map(n => end - n);
    return { days, title: dateText(days[0], { month: "short", day: "numeric" }) + " – " + dateText(end, { month: "short", day: "numeric" }) };
  }
  if (histRange === "month") {
    const first = new Date(now.getFullYear(), now.getMonth() + histOffset, 1);
    const y = first.getFullYear();
    const m = first.getMonth();
    const start = utcDayNum(y, m, 1);
    return { year: y, month: m, days: Array.from({ length: utcDayNum(y, m + 1, 1) - start }, (_, i) => start + i), title: dateText(start, { month: "long", year: "numeric" }) };
  }
  const y = now.getFullYear() + histOffset;
  const start = utcDayNum(y, 0, 1);
  return { year: y, days: Array.from({ length: utcDayNum(y + 1, 0, 1) - start }, (_, i) => start + i), title: String(y) };
}

function entryRow(e) {
  return `<div class="food-entry">
    <div class="food-entry-info"><strong>${escapeHtml(e.name)}</strong><small>${Math.round(e.kcal * e.servings)} kcal</small></div>
    <div class="stepper">
      <button aria-label="${t("step.less")}" onclick="stepEntry(${e.id}, -1)">−</button>
      <span>${fmtNum(e.servings)}×</span>
      <button aria-label="${t("step.more")}" onclick="stepEntry(${e.id}, 1)">+</button>
    </div>
    <button class="chip-x" aria-label="${t("food.remove")}: ${escapeHtml(e.name)}" onclick="removeEntry(${e.id})">✕</button>
  </div>`;
}

function barButton(value, max, goal, label, aria, active, action) {
  return `<button class="week-bar ${active ? "active" : ""} ${value > goal ? "over" : ""}" onclick="${action}" aria-label="${aria}">
    <span class="week-value">${value ? (histRange === "year" ? (value / 1000).toFixed(1) + "k" : value) : ""}</span>
    <span class="week-fill" style="height:${value ? Math.max(4, (value / max) * 96) : 3}px;"></span>
    <span class="week-day">${label}</span>
  </button>`;
}

function historyHtml() {
  const goal = state.calorieGoal;
  const totals = totalsByDay();
  const period = historyPeriod();
  const values = period.days.map(d => totals.get(d) || 0);
  const logged = values.filter(Boolean);
  const sum = logged.reduce((a, b) => a + b, 0);
  const avg = logged.length ? Math.round(sum / logged.length) : 0;
  const tile = (value, label) => `<div class="hist-stat"><strong>${value}</strong><span>${label}</span></div>`;

  let chart = "";
  if (histRange === "week") {
    const max = Math.max(goal, ...values);
    chart = `<div class="week-chart"><div class="week-goal" style="bottom:${22 + (goal / max) * 96}px;"></div>
      ${period.days.map((d, i) => barButton(values[i], max, goal, dateText(d, { weekday: "short" }), `${dayName(d, true)}: ${values[i]} kcal`, d === histDay, `pickHistDay(${d})`)).join("")}
    </div>`;
  } else if (histRange === "month") {
    const firstDay = state.weekStart || 0; // 0 = Sunday, 1 = Monday
    const lead = (new Date(period.days[0] * 86400000).getUTCDay() - firstDay + 7) % 7;
    const weekdays = [0, 1, 2, 3, 4, 5, 6].map(i => dateText(3 + firstDay + i, { weekday: "narrow" })); // day 3 was a Sunday
    chart = `<div class="cal-grid">
      ${weekdays.map(w => `<span class="cal-weekday">${w}</span>`).join("")}
      ${"<span></span>".repeat(lead)}
      ${period.days.map((d, i) => {
        const v = values[i];
        const cls = [v ? (v > goal ? "over" : "ok") : "", d === histDay ? "active" : "", d === todayNum() ? "today" : ""].join(" ");
        return `<button class="${cls}" ${d > todayNum() ? "disabled" : ""} onclick="pickHistDay(${d})" aria-label="${dayName(d, true)}: ${v} kcal"><b>${i + 1}</b><small>${v || ""}</small></button>`;
      }).join("")}
    </div>
    <div class="cal-key"><span><i class="ok"></i>${t("food.keyOk")}</span><span><i class="over"></i>${t("food.keyOver")}</span></div>`;
  } else {
    const months = Array.from({ length: 12 }, (_, m) => {
      const days = period.days.filter(d => new Date(d * 86400000).getUTCMonth() === m).map(d => totals.get(d) || 0).filter(Boolean);
      return days.length ? Math.round(days.reduce((a, b) => a + b, 0) / days.length) : 0;
    });
    const max = Math.max(goal, ...months);
    chart = `<div class="week-chart year"><div class="week-goal" style="bottom:${22 + (goal / max) * 96}px;"></div>
      ${months.map((v, m) => barButton(v, max, goal, dateText(utcDayNum(period.year, m, 1), { month: "narrow" }), `${dateText(utcDayNum(period.year, m, 1), { month: "long" })}: ${v} kcal`, false, `openHistMonth(${period.year}, ${m})`)).join("")}
    </div>
    <div class="filter-hint">${t("food.yearNote")}</div>`;
  }

  const dayEntries = histDay === null ? [] : state.foodLog.filter(e => e.day === histDay).reverse();
  const detail = histRange === "year" ? "" : histDay === null
    ? `<div class="section-hint" style="text-align:center; margin-bottom:14px;">${t("food.pickDay")}</div>`
    : `<div class="card">
        <div class="card-header"><strong class="cal-title">${dayName(histDay, true)}</strong><span class="meta-pill">${(totals.get(histDay) || 0).toLocaleString()} kcal</span></div>
        ${dayEntries.length ? dayEntries.map(entryRow).join("") : `<div class="section-hint">${t("food.empty")}</div>`}
        <button class="food-custom" onclick="addToHistDay()">+ ${t("food.addToDay")}</button>
      </div>`;

  return `
    <div class="cal-seg small" role="group">
      ${[["week", "week7"], ["month", "month"], ["year", "year"]].map(([k, label]) => `<button class="${histRange === k ? "active" : ""}" aria-pressed="${histRange === k}" onclick="setHistRange('${k}')">${t("food." + label)}</button>`).join("")}
    </div>
    <div class="card">
      <div class="hist-nav">
        <button onclick="stepHist(-1)" aria-label="${t("food.prev")}">‹</button>
        <strong>${period.title}</strong>
        <button onclick="stepHist(1)" aria-label="${t("food.next")}" ${histOffset === 0 ? "disabled" : ""}>›</button>
      </div>
      <div class="hist-stats">
        ${tile(logged.length ? avg.toLocaleString() : "–", t("food.statAvg"))}
        ${tile(logged.length, t("food.statDays"))}
        ${tile(logged.length ? values.filter(v => v && v <= goal).length : "–", t("food.statGoal"))}
        ${tile(sum ? sum.toLocaleString() : "–", t("food.statTotal"))}
      </div>
      ${logged.length ? "" : `<div class="section-hint" style="text-align:center; margin-top:10px;">${t("food.noData")}</div>`}
      ${chart}
    </div>
    ${detail}
  `;
}

/* ---------- "I ate this" for recipes and foods ---------- */
// TheMealDB has no nutrition data, so its recipes get a rough per-serving figure by dish type.
const DISH_KCAL = { Beef: 560, Chicken: 480, Dessert: 420, Lamb: 580, Pasta: 560, Pork: 550, Seafood: 420, Side: 250, Starter: 250, Vegan: 380, Vegetarian: 420, Breakfast: 400, Goat: 500 };
function recipeKcal(r) { return typeof r.cal === "number" ? r.cal : (DISH_KCAL[r.category] || 450); }

let pendingAte = null;

function openAte(event, id) {
  if (event) event.stopPropagation();
  const recipe = findRecipe(id);
  const ing = recipe ? null : getIngredientById(id);
  if (!recipe && !ing) return;
  const food = ing && foodCatalog().find(f => f.key === id);
  const whole = Boolean(ing && !FOOD_KCAL[id] && ing.kcal); // calories are for everything they added
  pendingAte = {
    step: whole ? 0.25 : 0.5,
    recipeId: recipe ? id : null,
    name: recipe ? (state.lang === "es" ? recipe.es : recipe.en) : ingName(id),
    kcal: recipe ? recipeKcal(recipe) : (food ? food.kcal : ""),
    servings: 1
  };
  const note = recipe ? (recipe.source === "mealdb" ? t("food.estimateDish") : "") : whole ? t("food.wholeHint") : (food ? foodText("estimateFood", { per: food.per }) : "");
  document.getElementById("modalContent").innerHTML = `
    <div class="sheet-handle"></div>
    <h3 style="margin:0 0 4px; font-size:1.1rem;">${escapeHtml(pendingAte.name)}</h3>
    <div class="section-hint">${t("food.howMuch")}</div>
    <form onsubmit="submitAte(event)">
      <div class="qty-editor">
        <button type="button" aria-label="${t("step.less")}" onclick="stepAte(-1)">−</button>
        <input id="ateServings" type="number" inputmode="decimal" min="${pendingAte.step}" max="20" step="${pendingAte.step}" value="1" aria-label="${t("food.servings")}" oninput="paintAte()" />
        <button type="button" aria-label="${t("step.more")}" onclick="stepAte(1)">+</button>
      </div>
      <div class="form-group"><label class="form-label">${t(whole ? "food.kcalWhole" : "food.kcal")}</label><input class="form-input" id="ateKcal" type="number" inputmode="numeric" min="0" max="20000" step="1" value="${pendingAte.kcal}" required oninput="paintAte()" /></div>
      ${note ? `<div class="filter-hint" style="margin-bottom:10px;">${escapeHtml(note)}</div>` : ""}
      <div class="ate-total" id="ateTotal"></div>
      <button type="submit" class="btn btn-primary" style="width:100%; padding:13px; font-size:0.95rem;">✓ ${t("food.addToday")}</button>
    </form>`;
  paintAte();
  openModal();
}

function paintAte() {
  const kcal = Number(document.getElementById("ateKcal").value) || 0;
  const servings = Number(document.getElementById("ateServings").value) || 0;
  document.getElementById("ateTotal").textContent = Math.round(kcal * servings).toLocaleString() + " kcal";
}

function stepAte(dir) {
  const input = document.getElementById("ateServings");
  input.value = Math.max(pendingAte.step, Math.min(20, (Number(input.value) || 1) + dir * pendingAte.step));
  paintAte();
}

function submitAte(event) {
  event.preventDefault();
  const kcal = Number(document.getElementById("ateKcal").value);
  const servings = Number(document.getElementById("ateServings").value) || 1;
  if (!pendingAte || !isFinite(kcal) || kcal < 0) return;
  foodDay = null;
  closeModal();
  if (pendingAte.recipeId) logRecipeMeal(pendingAte.recipeId, kcal, servings);
  else logFood(pendingAte.name, kcal, servings);
}

/* ---------- Rendering ---------- */
function redrawFood() {
  const main = document.getElementById("mainContent");
  const keep = main.scrollTop;
  renderImpactTab(main);
  main.scrollTop = keep;
}

function updateFoodResults() {
  const el = document.getElementById("foodResults");
  if (!el) return;
  const q = foodQuery.trim();
  const list = foodMatches();
  el.innerHTML = `
    ${!q && list.length ? `<div class="food-label">${t("food.quick")}</div>` : ""}
    <div class="${q ? "food-options" : "food-quick"}">
      ${list.map((f, n) => q
        ? `<button onclick="logMatch(${n})"><span><strong>${escapeHtml(f.name)}</strong><small>${escapeHtml(f.per)}</small></span><span class="food-kcal">${f.kcal} kcal <b>+</b></span></button>`
        : `<button onclick="logMatch(${n})">+ ${escapeHtml(f.name)} <small>${f.kcal}</small></button>`).join("")}
    </div>
    <button class="food-custom ${q && !list.length ? "primary" : ""}" onclick="openCustomFood()">✎ ${q ? escapeHtml(foodText("custom", { q })) : t("food.customBlank")}</button>
  `;
}

function onFoodSearch(value) {
  foodQuery = value;
  updateFoodResults();
}

function renderImpactTab(container) {
  const day = selectedDay();
  const goal = state.calorieGoal;
  const total = dayTotal(day);
  const over = total > goal;
  const entries = state.foodLog.filter(e => e.day === day).reverse();
  const radius = 52;
  const circ = 2 * Math.PI * radius;

  const tabs = `<div class="cal-seg" role="group">${[["today", "viewToday"], ["history", "viewHistory"]].map(([k, label]) => `<button class="${calView === k ? "active" : ""}" aria-pressed="${calView === k}" onclick="setCalView('${k}')">${t("food." + label)}</button>`).join("")}</div>`;
  if (calView === "history") {
    container.innerHTML = tabs + historyHtml();
    return;
  }

  container.innerHTML = tabs + `
    <div class="cal-hero ${over ? "over" : ""} ${state.sacoraMode === "playful" ? "perched" : ""}">
      ${calorieSacora(total, goal)}
      <div class="cal-ring">
        <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
          <defs><linearGradient id="calGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ring-a)"/><stop offset="1" style="stop-color:var(--ring-b)"/></linearGradient></defs>
          <circle cx="66" cy="66" r="${radius}" class="track"/>
          <circle cx="66" cy="66" r="${radius}" class="value" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - Math.min(1, total / goal))}" transform="rotate(-90 66 66)" style="${total ? "" : "display:none"}"/>
        </svg>
        <div class="cal-ring-text"><strong>${total.toLocaleString()}</strong><span>kcal</span></div>
      </div>
      <div class="cal-summary">
        <div class="cal-day">${dayName(day, true)}</div>
        <div class="cal-left">${over ? foodText("over", { n: (total - goal).toLocaleString() }) : foodText("left", { n: (goal - total).toLocaleString() })}</div>
        <button class="cal-goal" onclick="openCalorieGoal()" aria-label="${t("food.editGoal")}">${t("food.goal")}: ${goal.toLocaleString()} ✎</button>
      </div>
    </div>

    <div class="card">
      <strong class="cal-title">${t("food.ask")}</strong>
      ${foodDay === null ? "" : `<div class="cal-past">${foodText("addingTo", { day: dayName(day, true) })} <button onclick="pickFoodDay(${todayNum()})">${t("food.backToday")}</button></div>`}
      <div class="search-row" style="margin:10px 0;">${searchBoxHtml("foodSearchInput", foodQuery, t("food.search"), "onFoodSearch")}</div>
      <div id="foodResults"></div>
    </div>

    <div class="card">
      <strong class="cal-title">${dayName(day, true)}</strong>
      ${entries.length === 0 ? `<div class="section-hint" style="margin-top:8px;">${t("food.empty")}</div>` : entries.map(entryRow).join("")}
    </div>
    <div class="filter-hint" style="margin:0 4px 14px;">${t("food.note")}</div>

  `;
  updateFoodResults();
}
