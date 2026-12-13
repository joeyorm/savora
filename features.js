/* Savora 3.0 features. Loaded after the main script in index.html and shares its globals. */
"use strict";

/* ---------- Translations ---------- */
(function () {
  const add = (lang, extra) => {
    for (const key of Object.keys(extra)) {
      const value = extra[key];
      if (value && typeof value === "object" && !Array.isArray(value)) {
        I18N[lang][key] = I18N[lang][key] || {};
        for (const k of Object.keys(value)) {
          const v = value[k];
          I18N[lang][key][k] = v && typeof v === "object" ? { ...I18N[lang][key][k], ...v } : v;
        }
      } else I18N[lang][key] = value;
    }
  };
  add("en", {
    nav: { shelf: "My Shelf", fav: "Favorites" },
    prefs: { title: "Preferences", appearance: "Appearance", auto: "Auto", light: "Light", dark: "Dark", language: "Language", back: "Back to Preferences",
      settings: "Settings", settingsSub: "Units, allergens, {avatar} and more", proSub: "See and try the Pro features", backups: "Backups", backupsSub: "Save or restore your data",
      backupsHint: "A backup holds your pantry, favorites, calorie log and settings. Export copies it, so paste it somewhere safe, like Notes.",
      secLook: "Appearance & Language", secKitchen: "Kitchen & Nutrition", secApp: "App & {avatar}",
      units: "Measurement", imperial: "Imperial", metric: "Metric", unitsHint: "Amounts you already set keep their unit.",
      soon: "\"Use soon\" alert", days: "{n} days", goal: "Daily calorie goal", week: "Week starts on", sun: "Sunday", mon: "Monday",
      allergens: "My allergens", highlight: "Highlight", hide: "Hide everywhere", highlightHint: "Matching foods and recipes stand out in red.", hideHint: "Hidden in Pantry, My Shelf and Cook. Saved favorites still show, marked in red.",
      hiddenOne: "1 item hidden by your saved allergens.", hiddenMany: "{n} items hidden by your saved allergens.", hiddenChange: "Change",
      avatar: "Avatar", sacora: "Reactions", playful: "Playful", quiet: "Quiet", off: "Off", playfulHint: "{avatar} reacts all around the app.", quietHint: "Only in the tour and the photo scanner.", offHint: "The tour still works, as text.",
      start: "Open app on", last: "Last used" },
    search: { clear: "Clear search" }, pin: { add: "Add to favorites", remove: "Remove from favorites", saved: "Favorite" },
    flt: { button: "Filter & Sort", sortBy: "Sort by", show: "Show only", allergens: "Allergens", hide: "Hide these", only: "Show only these", chipHide: "Hide", chipOnly: "Only", recipes: "Show {n} recipes", recipeOne: "Show 1 recipe",
      sort: { standard: "Standard", name: "A–Z", soon: "Use first", stock: "In stock first", cat: "Category", low: "Low / Qty", added: "Recently added", best: "Best match", quick: "Quickest", kcal: "Fewest calories", protein: "Most protein", fav: "Favorites first" },
      opt: { stocked: "In stock", missing: "Not in stock", pinned: "Favorites", low: "Running low", fav: "Favorites", rescue: "Uses food expiring soon" } }, step: { less: "Less", more: "More" }, mainNav: "Main navigation",
    pantry: { tapHint: "Tap to stock • Tap the amount to edit", todayShort: "today", useBy: "Spoils on (optional)", useByHint: "Leave empty to estimate it from the status above.", totalKcal: "Total calories (optional)", totalKcalHint: "For all of the amount you are adding.", customPlaceholder: "e.g. Sardines / Plantains", stockHint: "Tap to stock • Tap a stocked item to edit", expired: "Expired", lasts: "Lasts ~{n} d", emptyStatus: "No stocked items match this filter. Tap it again to see everything." },
    shelf: {
      sortCat: "Category", sortLow: "Low / Qty", sortSoon: "Use first", sortName: "A–Z",
      cards: "Cards", list: "List", search: "Search my shelf...", noMatch: "Nothing on your shelf matches.",
      daysLeft: "Days left", today: "Use today", dLeft: "{n} d left", expiredAgo: "Expired {n} d ago",
      shelfStable: "Shelf-stable · {n} d", reset: "Reset to estimate", estimate: "Usual shelf life: about {n} days. An estimate, so trust your eyes and nose.",
      browse: "Browse pantry", view: "View", sort: "Sort", delete: "Delete",
      filterSort: "Filter & Sort", sortBy: "Sort by", showOnly: "Show only", category: "Category", hideAllergens: "Hide items with",
      sortAdded: "Recently added", lowOnly: "Running low", lowHint: "Running low uses the low-stock alert you set on an item.",
      clearAll: "Clear all", showN: "Show {n} items", showOne: "Show 1 item", removeFilter: "Remove filter", hide: "No {a}"
    },
    allergen: {
      names: { dairy: "Dairy", peanut: "Peanuts", treenut: "Tree Nuts", gluten: "Gluten/Wheat", egg: "Eggs", soy: "Soy", fish: "Fish", shellfish: "Shellfish" },
      from: "{a}: from {i}", disclaimer: "Allergen flags are estimates from ingredient names. Always check the package label."
    },
    cook: {
      filters: { online: "TheMealDB" }, logMeal: "Log meal", protein: "Protein", carbs: "Carbs", fat: "Fat",
      sourceApi: "Source: TheMealDB", sourceLocal: "Savora Recipes", about: "About these recipes",
      aboutApi: "Online recipes, photos and instructions come from TheMealDB, a free public recipe database. To find matches, Savora sends the names of some stocked ingredients (not your pantry, amounts or identity) to themealdb.com. These recipes are in English and have no cost data. Their calorie figures are Savora's rough estimate by dish type.",
      aboutLocal: "Savora Recipes are built into the app. Nutrition and cost figures are estimates.",
      loading: "Looking for recipes on TheMealDB...", offline: "Couldn't reach TheMealDB. Showing saved and Savora recipes.",
      onlyEnglish: "Instructions in English.", staple: "Pantry staple", openSource: "View on TheMealDB", gotIt: "Got it", favorite: "Save to favorites", unfavorite: "Remove from favorites"
    },
    fav: { title: "Saved recipes", empty: "No favorites yet. Tap the heart on any recipe to save it here.", browse: "Browse recipes" }
  });
  add("es", {
    nav: { shelf: "Mi Alacena", fav: "Favoritos" },
    prefs: { title: "Preferencias", appearance: "Apariencia", auto: "Automático", light: "Claro", dark: "Oscuro", language: "Idioma", back: "Volver a Preferencias",
      settings: "Ajustes", settingsSub: "Medidas, alérgenos, {avatar} y más", proSub: "Mira y prueba las funciones Pro", backups: "Copias de seguridad", backupsSub: "Guarda o restaura tus datos",
      backupsHint: "La copia incluye tu despensa, favoritos, registro de calorías y ajustes. Al exportar se copia al portapapeles: pégala en un lugar seguro, como Notas.",
      secLook: "Apariencia e idioma", secKitchen: "Cocina y nutrición", secApp: "App y {avatar}",
      units: "Medidas", imperial: "Imperial", metric: "Métrico", unitsHint: "Las cantidades que ya pusiste conservan su unidad.",
      soon: "Aviso de \"Usar pronto\"", days: "{n} días", goal: "Meta diaria de calorías", week: "La semana empieza el", sun: "Domingo", mon: "Lunes",
      allergens: "Mis alérgenos", highlight: "Resaltar", hide: "Ocultar siempre", highlightHint: "Los alimentos y recetas que los tienen se marcan en rojo.", hideHint: "Ocultos en Despensa, Mi Alacena y Recetas. Tus favoritas guardadas se ven, marcadas en rojo.",
      hiddenOne: "1 oculto por tus alérgenos guardados.", hiddenMany: "{n} ocultos por tus alérgenos guardados.", hiddenChange: "Cambiar",
      avatar: "Avatar", sacora: "Reacciones", playful: "Divertidas", quiet: "Discretas", off: "Apagadas", playfulHint: "{avatar} reacciona por toda la app.", quietHint: "Solo en el tutorial y el escáner de fotos.", offHint: "El tutorial sigue funcionando, en texto.",
      start: "Abrir la app en", last: "Última usada" },
    search: { clear: "Borrar búsqueda" }, pin: { add: "Añadir a favoritos", remove: "Quitar de favoritos", saved: "Favorito" },
    flt: { button: "Filtrar y ordenar", sortBy: "Ordenar por", show: "Mostrar solo", allergens: "Alérgenos", hide: "Ocultar estos", only: "Mostrar solo estos", chipHide: "Ocultar", chipOnly: "Solo", recipes: "Ver {n} recetas", recipeOne: "Ver 1 receta",
      sort: { standard: "Normal", name: "A–Z", soon: "Usar primero", stock: "Primero en alacena", cat: "Categoría", low: "Poco / Cantidad", added: "Recién añadidos", best: "Mejor coincidencia", quick: "Más rápidas", kcal: "Menos calorías", protein: "Más proteína", fav: "Favoritas primero" },
      opt: { stocked: "En alacena", missing: "No tengo", pinned: "Favoritos", low: "Queda poco", fav: "Favoritas", rescue: "Usa lo que vence pronto" } }, step: { less: "Menos", more: "Más" }, mainNav: "Navegación principal",
    pantry: { tapHint: "Toca para añadir • Toca la cantidad para editar", todayShort: "hoy", useBy: "Se daña el (opcional)", useByHint: "Déjalo vacío para estimarlo según el estado.", totalKcal: "Calorías totales (opcional)", totalKcalHint: "De toda la cantidad que añades.", customPlaceholder: "p. ej. Sardinas / Plátanos", stockHint: "Toca para añadir • Toca uno añadido para editar", expired: "Vencido", lasts: "Dura ~{n} d", emptyStatus: "Nada en tu alacena coincide con este filtro. Tócalo otra vez para ver todo." },
    shelf: {
      sortCat: "Categoría", sortLow: "Poco / Cant.", sortSoon: "Usar primero", sortName: "A–Z",
      cards: "Tarjetas", list: "Lista", search: "Buscar en mi alacena...", noMatch: "Nada en tu alacena coincide.",
      daysLeft: "Días restantes", today: "Usar hoy", dLeft: "Quedan {n} d", expiredAgo: "Venció hace {n} d",
      shelfStable: "Duradero · {n} d", reset: "Volver al estimado", estimate: "Duración usual: unos {n} días. Es un estimado, confía en tu vista y olfato.",
      browse: "Ver ingredientes", view: "Vista", sort: "Orden", delete: "Borrar",
      filterSort: "Filtrar y ordenar", sortBy: "Ordenar por", showOnly: "Mostrar solo", category: "Categoría", hideAllergens: "Ocultar los que tengan",
      sortAdded: "Recién añadidos", lowOnly: "Queda poco", lowHint: "Queda poco usa la alerta de bajo inventario que pongas en cada producto.",
      clearAll: "Borrar filtros", showN: "Ver {n} productos", showOne: "Ver 1 producto", removeFilter: "Quitar filtro", hide: "Sin {a}"
    },
    allergen: {
      names: { dairy: "Lácteos", peanut: "Maní", treenut: "Frutos secos", gluten: "Gluten/Trigo", egg: "Huevo", soy: "Soya", fish: "Pescado", shellfish: "Mariscos" },
      from: "{a}: por {i}", disclaimer: "Las alertas de alérgenos son estimados según el nombre del ingrediente. Revisa siempre la etiqueta."
    },
    cook: {
      filters: { online: "TheMealDB" }, logMeal: "Registrar comida", protein: "Proteína", carbs: "Carbohidratos", fat: "Grasa",
      sourceApi: "Fuente: TheMealDB", sourceLocal: "Recetas de Savora", about: "Sobre estas recetas",
      aboutApi: "Las recetas, fotos e instrucciones en línea vienen de TheMealDB, una base de datos pública y gratuita. Para buscar coincidencias, Savora envía a themealdb.com los nombres de algunos ingredientes que tienes (no tu despensa, cantidades ni identidad). Estas recetas están en inglés y no traen costo. Sus calorías son un estimado aproximado de Savora según el tipo de plato.",
      aboutLocal: "Las Recetas de Savora vienen dentro de la app. La nutrición y el costo son estimados.",
      loading: "Buscando recetas en TheMealDB...", offline: "No se pudo conectar con TheMealDB. Se muestran recetas guardadas y de Savora.",
      onlyEnglish: "Instrucciones en inglés.", staple: "Básico de cocina", openSource: "Ver en TheMealDB", gotIt: "Entendido", favorite: "Guardar en favoritos", unfavorite: "Quitar de favoritos"
    },
    fav: { title: "Recetas guardadas", empty: "Aún no tienes favoritos. Toca el corazón en una receta para guardarla aquí.", browse: "Ver recetas" }
  });
})();

/* ---------- Search box ---------- */
const SEARCH_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>';

// handler is the name of the function that receives the typed value
function searchBoxHtml(id, value, placeholder, handler) {
  return `<div class="search-box">${SEARCH_SVG}<input type="text" id="${id}" placeholder="${placeholder}" aria-label="${placeholder}" value="${escapeHtml(value || "")}" autocomplete="off" enterkeyhint="search" oninput="this.nextElementSibling.hidden = !this.value; ${handler}(this.value)" /><button type="button" class="search-clear" aria-label="${t("search.clear")}" onclick="clearSearch('${id}')" ${value ? "" : "hidden"}>×</button></div>`;
}

function clearSearch(id) {
  const input = document.getElementById(id);
  input.value = "";
  input.dispatchEvent(new Event("input"));
  input.focus();
}

/* ---------- Theme ---------- */
const THEME_KEY = "savora_theme";
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function storedTheme() {
  try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
}

function applyTheme() {
  const saved = storedTheme();
  const theme = saved === "dark" || saved === "light" ? saved : (darkQuery.matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#19302B" : "#D7EDE3";
  const scheme = document.querySelector('meta[name="color-scheme"]');
  if (scheme) scheme.content = theme;
}

function pickTheme(theme) {
  try {
    if (theme === "auto") localStorage.removeItem(THEME_KEY); // follow the phone
    else localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
  applyTheme();
  openPrefs();
}

function pickLanguage(lang) {
  setLanguage(lang);
  openPrefs();
}

/* ---------- Preferences sheet ---------- */
const prefsButton = ([on, action, text]) => `<button type="button" class="${on ? "active on" : ""}" aria-pressed="${on}" onclick="${action}">${text}</button>`;
const prefsSeg = (label, options, hint) => `<div class="prefs-label">${label}</div><div class="cal-seg" role="group" aria-label="${escapeHtml(label)}">${options.map(prefsButton).join("")}</div>${hint ? `<div class="filter-hint">${hint}</div>` : ""}`;
const prefsChips = (label, options) => `<div class="prefs-label">${label}</div><div class="filter-options" role="group" aria-label="${escapeHtml(label)}">${options.map(prefsButton).join("")}</div>`;
const prefsSection = (title, body) => `<section class="prefs-section"><h4>${title}</h4>${body}</section>`;

// Preferences, Settings and Backups share one sheet. Redrawing the same view keeps its scroll position and focus.
function paintPrefs(view, title, body) {
  const sheet = document.getElementById("modalContent");
  const redraw = sheet.querySelector(`[data-prefs="${view}"]`) && document.getElementById("modalBackdrop").classList.contains("open");
  const keep = redraw ? sheet.scrollTop : 0;
  const focused = redraw ? [...sheet.querySelectorAll("button")].indexOf(document.activeElement) : -1;
  sheet.innerHTML = `
    <div class="sheet-handle" data-prefs="${view}"></div>
    <div class="prefs-head">
      ${view === "menu" ? "" : `<button type="button" class="btn btn-secondary" onclick="openPrefs()" aria-label="${t("prefs.back")}">‹</button>`}
      <h3>${title}</h3>
      <button type="button" class="btn btn-secondary" onclick="closeModal()" aria-label="${t("shelf.done")}">✕</button>
    </div>
    ${body}`;
  openModal();
  sheet.scrollTop = keep;
  if (focused >= 0) sheet.querySelectorAll("button")[focused]?.focus({ preventScroll: true });
}

function openPrefs() {
  const theme = storedTheme() || "auto";
  const link = (action, label, sub, cls = "") => `<button type="button" class="prefs-link ${cls}" onclick="${action}"><span>${label}<small>${sub}</small></span><b aria-hidden="true">›</b></button>`;
  paintPrefs("menu", t("prefs.title"), `
    ${prefsSection(t("prefs.secLook"),
      prefsSeg(t("prefs.appearance"), ["auto", "light", "dark"].map(k => [theme === k, `pickTheme('${k}')`, t("prefs." + k)]))
      + prefsSeg(t("prefs.language"), [[state.lang === "en", "pickLanguage('en')", "English"], [state.lang === "es", "pickLanguage('es')", "Español"]]))}
    <div class="prefs-links">
      ${link("closeModal(); switchTab('plan')", "Savora Pro", t("prefs.proSub"), "pro")}
      ${link("openSettings()", t("prefs.settings"), avatarText("prefs.settingsSub"))}
      ${link("openBackups()", t("prefs.backups"), t("prefs.backupsSub"))}
    </div>`);
}

function openBackups() {
  paintPrefs("backups", t("prefs.backups"), `
    <p class="section-hint">${t("prefs.backupsHint")}</p>
    <div class="prefs-actions">
      <button type="button" class="btn btn-primary" onclick="exportPantryJson()">${t("plan.exportBtn")}</button>
      <button type="button" class="btn btn-secondary" onclick="openImportModal()">${t("plan.importBtn")}</button>
    </div>`);
}

// focusId scrolls to one setting
function openSettings(focusId) {
  const pref = (key, value, text) => [state[key] === value, `setPref('${key}', ${typeof value === "number" ? value : `'${value}'`})`, text];
  paintPrefs("settings", t("prefs.settings"), `
    ${prefsSection(t("prefs.secKitchen"),
      prefsSeg(t("prefs.units"), PREF_OPTIONS.units.map(k => pref("units", k, t("prefs." + k))), t("prefs.unitsHint"))
      + prefsSeg(t("prefs.soon"), PREF_OPTIONS.soonDays.map(n => pref("soonDays", n, fill("prefs.days", { n }))))
      + `<button type="button" class="prefs-row" id="prefGoal" onclick="openCalorieGoal(true)"><span>${t("prefs.goal")}</span><strong>${state.calorieGoal.toLocaleString()} kcal ›</strong></button>`
      + prefsSeg(t("prefs.week"), [pref("weekStart", 0, t("prefs.sun")), pref("weekStart", 1, t("prefs.mon"))])
      + `<div id="prefAllergens">${prefsChips(t("prefs.allergens"), ALLERGEN_KEYS.map(k => [state.myAllergens.includes(k), `toggleMyAllergen('${k}')`, t("allergen.names." + k)]))}</div>`
      + `<div class="cal-seg prefs-mode" role="group" aria-label="${t("prefs.allergens")}">${PREF_OPTIONS.allergenMode.map(k => prefsButton(pref("allergenMode", k, t("prefs." + k)))).join("")}</div>
        <div class="filter-hint">${t(`prefs.${state.allergenMode}Hint`)} ${t("allergen.disclaimer")}</div>`)}
    ${prefsSection(avatarText("prefs.secApp"),
      avatarPicker() + prefsSeg(t("prefs.sacora"), PREF_OPTIONS.sacoraMode.map(k => pref("sacoraMode", k, t("prefs." + k))), avatarText(`prefs.${state.sacoraMode}Hint`))
      + prefsChips(t("prefs.start"), PREF_OPTIONS.startTab.map(k => pref("startTab", k, k === "last" ? t("prefs.last") : t("nav." + k))))
      + `<button type="button" class="btn btn-secondary prefs-wide" onclick="startTour()">${t("sacora.replay")}</button>`
      + (isStandalone() ? "" : `<button type="button" class="btn btn-secondary prefs-wide" onclick="installApp()">${t("install.btn")}</button>`))}
    <button type="button" class="btn prefs-reset prefs-wide" onclick="openResetConfirmModal()">${t("plan.resetBtn")}</button>`);
  if (focusId) document.getElementById(focusId).scrollIntoView({ block: "center" });
}

// Saves one preference and updates the tab behind the sheet right away
function setPref(key, value) {
  if (!PREF_OPTIONS[key] || !PREF_OPTIONS[key].includes(value)) return;
  state[key] = value;
  if (key === "sacoraMode" && value !== "playful") hideSacoraToast();
  refreshStockViews(); // re-derives freshness, saves, redraws
  openSettings();
}

function toggleMyAllergen(key) {
  state.myAllergens = ALLERGEN_KEYS.filter(k => (k === key) !== state.myAllergens.includes(k));
  refreshStockViews();
  openSettings();
}

darkQuery.addEventListener("change", applyTheme);
// The phone may have switched theme while Savora was in the background
document.addEventListener("visibilitychange", () => { if (!document.hidden) applyTheme(); });

/* ---------- Shelf life ---------- */
// Days from the day an item is stocked, stored the usual way (fridge for perishables, sealed for jars and cans).
const SHELF_LIFE_DAYS = {
  canned_tuna: 1095, chicken_breast: 2, eggs: 28, black_beans: 730, chickpeas: 730, lentils: 365, protein_powder: 365,
  beef_jerky: 180, ground_beef: 2, canned_chicken: 1095, tofu: 5, sardines: 1095, canned_salmon: 1095, turkey_deli: 4,
  frozen_shrimp: 180, bacon: 7, edamame: 240,
  oats: 365, white_rice: 730, tortillas: 14, pasta: 730, bread: 5, ramen: 240, potatoes: 30, quinoa: 365,
  brown_rice: 180, pita: 6, granola: 180, crackers: 180, flour: 240,
  peanut_butter: 270, canned_corn: 730, canned_tomatoes: 540, almonds: 270, chia_seeds: 730, salsa: 365,
  coconut_milk: 730, tomato_sauce: 540, chicken_broth: 365, gandules: 730, pink_beans: 730, olives: 365,
  spinach: 5, onion: 45, garlic: 60, banana: 4, apple: 28, avocado: 4, bell_pepper: 8, broccoli: 5, lemon_lime: 21,
  tomato: 6, carrot: 28, sweet_potato: 30, plantain: 8, cucumber: 7, mushrooms: 5, zucchini: 6, cilantro: 5,
  green_onion: 7, cabbage: 30, jalapeno: 10, frozen_veg: 240, frozen_berries: 240,
  cheese: 21, greek_yogurt: 14, milk: 7, butter: 60, olive_oil: 540, mayo: 90, parmesan: 60, cream_cheese: 14,
  sour_cream: 14, almond_milk: 10,
  soy_sauce: 730, hot_sauce: 730, honey: 1095, garlic_powder: 730, cumin: 730, paprika: 730, cinnamon: 730,
  mustard: 365, sofrito: 14, adobo: 730, vinegar: 1095, sesame_oil: 365, oregano: 730, maple_syrup: 365
};
const CATEGORY_LIFE_DAYS = { produce: 6, dairy: 10, proteins: 3, grains: 180, canned: 365, condiments: 180 };
const soonWindow = () => Number(state.soonDays) || 3; // "use soon" starts this many days before
const STABLE_DAYS = 90;

function todayNum() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

function lifeFor(id) {
  if (SHELF_LIFE_DAYS[id]) return SHELF_LIFE_DAYS[id];
  const ing = getIngredientById(id);
  if (ing && ing.life) return ing.life; // their own item, added with a spoil date
  return (ing && CATEGORY_LIFE_DAYS[ing.cat]) || 30;
}

function daysLeft(id) {
  const e = state.expiry && state.expiry[id];
  return e ? e.d - todayNum() : lifeFor(id);
}

function statusFor(id) {
  const d = daysLeft(id);
  if (d < 0) return "expired";
  if (d <= soonWindow()) return "soon";
  return (d >= STABLE_DAYS || lifeFor(id) >= STABLE_DAYS) ? "shelf" : "fresh";
}

// Every stocked item gets an expiry day; its status is always derived from that day.
function syncShelf() {
  state.expiry = state.expiry || {};
  state.pinned = state.pinned || [];
  state.favRecipes = state.favRecipes || {};
  state.foodLog = state.foodLog || [];
  state.myFoods = state.myFoods || [];
  state.calorieGoal = state.calorieGoal || 2000;
  for (const id of Object.keys(state.pantry)) {
    if (!state.expiry[id]) {
      const life = lifeFor(id);
      const wanted = state.pantry[id];
      // "soon" counts only when someone chose it (their own items, or one marked by hand in the old app),
      // not when it was just that food's factory default
      const custom = id.startsWith("custom_");
      const chosenSoon = wanted === "soon" && (custom || (getIngredientById(id) || {}).defaultStatus !== "soon");
      const days = chosenSoon ? Math.min(soonWindow(), life) : (wanted === "shelf" && custom ? Math.max(STABLE_DAYS, life) : life);
      state.expiry[id] = { d: todayNum() + days, added: Date.now() };
    }
    state.pantry[id] = statusFor(id);
  }
  for (const id of Object.keys(state.expiry)) if (!state.pantry[id]) delete state.expiry[id];
}

// Whole days from today to a date input's "YYYY-MM-DD"; null when left empty
function daysUntil(value) {
  const [y, m, d] = String(value || "").split("-").map(Number);
  if (!y || !m || !d) return null;
  const now = new Date();
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
}

function setDays(id, days) {
  const n = Math.max(-365, Math.min(3650, Math.round(Number(days))));
  if (!isFinite(n)) return;
  state.expiry[id] = { ...state.expiry[id], d: todayNum() + n };
  refreshStockViews();
}

function fill(path, vars) {
  return String(t(path)).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

// Text that names the chosen avatar
const avatarText = path => fill(path, { avatar: AVATARS[state.avatar].name });

function freshnessText(id) {
  const d = daysLeft(id);
  const status = statusFor(id);
  if (status === "expired") return fill("shelf.expiredAgo", { n: -d });
  if (d === 0) return t("shelf.today");
  if (status === "shelf") return fill("shelf.shelfStable", { n: d });
  return fill("shelf.dLeft", { n: d });
}

function freshnessPill(id) {
  const status = statusFor(id);
  return `<button class="status-pill-btn ${status}" onclick="openQtyEditor('${id}', event)"><span class="dot dot-${status === "fresh" ? "fresh" : status}"></span>${freshnessText(id)}</button>`;
}

// The single line under a stocked pantry tile, e.g. "1 can · 2d"
function stockLine(id) {
  const q = getQty(id);
  const d = daysLeft(id);
  return `${fmtNum(q.n)} ${unitLabel(q.unit, q.n)} · ${d < 0 ? t("pantry.expired") : d === 0 ? t("pantry.todayShort") : d + "d"}`;
}

/* ---------- Allergens ---------- */
const ALLERGEN_IDS = {
  dairy: ["cheese", "greek_yogurt", "milk", "butter", "parmesan", "cream_cheese", "sour_cream", "protein_powder"],
  peanut: ["peanut_butter"],
  treenut: ["almonds", "almond_milk", "granola"],
  gluten: ["tortillas", "pasta", "bread", "ramen", "pita", "granola", "crackers", "flour", "soy_sauce", "beef_jerky"],
  egg: ["eggs", "mayo"],
  soy: ["soy_sauce", "tofu", "edamame", "beef_jerky", "ramen"],
  fish: ["canned_tuna", "sardines", "canned_salmon"],
  shellfish: ["frozen_shrimp"]
};
// Used for custom items and TheMealDB ingredients. Names are lowercased and accent-free first.
const ALLERGEN_WORDS = {
  dairy: /\b(milk|leche|cheese|queso|butter|mantequilla|cream|crema|yogh?urt|yogur|parmesan|parmigiano|mozzarella|cheddar|ricotta|mascarpone|ghee|feta|gruyere|pecorino|custard)s?\b/,
  peanut: /peanut|cacahuate|\bmani\b/,
  treenut: /almond|walnut|cashew|pecan|pistachio|hazelnut|macadamia|pine nut|almendra|\bnuez\b|nueces|avellana|pistacho/,
  gluten: /\b(wheat|trigo|flour|harina|bread|breadcrumbs?|pan|pasta|spaghetti|noodles?|fideos?|tortillas?|couscous|barley|rye|crackers?|galletas?|pastry|pita|buns?|penne|macaroni|lasagne?|fettuccine|linguine|farfalle|rigatoni|semolina|soy sauce)\b/,
  egg: /\b(eggs?|yolks?|huevos?|mayonnaise|mayonesa)\b/,
  soy: /\b(soy|soya|tofu|edamame|miso)\b/,
  fish: /fish|\b(tuna|salmon|sardines?|anchov\w*|cod|haddock|mackerel|trout|worcestershire|atun|sardinas?|pescado|bacalao)\b/,
  shellfish: /shrimp|prawn|\b(crab|lobster|mussels?|clams?|oysters?|scallops?|squid|camaron\w*|cangrejo|langosta|mejillon\w*)\b/
};
const DAIRY_LOOKALIKES = /(peanut|cocoa|shea|almond) butter|mantequilla (de )?mani|(coconut|almond|soy|oat|rice) (milk|cream)|leche de (coco|almendra|soya|avena)|cream of tartar|butter ?(beans?|nut)/g;
const GLUTEN_FREE_FORMS = /(rice|corn|almond|coconut|chickpea|gram) (flour|noodles?|tortillas?)/g;

function allergensFromName(name) {
  const n = normText(name);
  return ALLERGEN_KEYS.filter(key => {
    let text = n;
    if (key === "dairy") text = n.replace(DAIRY_LOOKALIKES, "");
    if (key === "gluten") text = n.replace(GLUTEN_FREE_FORMS, "");
    return ALLERGEN_WORDS[key].test(text);
  });
}

// id is a pantry id, or "x:<name>" for a TheMealDB ingredient Savora doesn't stock
function allergensFor(id) {
  if (id.startsWith("x:")) return allergensFromName(id.slice(2));
  if (BASE_INGREDIENTS.some(i => i.id === id)) return ALLERGEN_KEYS.filter(k => ALLERGEN_IDS[k].includes(id));
  const ing = getIngredientById(id);
  return ing ? allergensFromName(ing.en + " " + ing.es) : [];
}

function allergenBadge(keys, plain) {
  // the user's own allergens get their own red badge, first
  const badge = (list, cls) => list.length ? `<span class="allergen-badge ${cls}">${plain ? "" : "⚠️ "}${allergenNames(list)}</span>` : "";
  return badge(myAllergensIn(keys), "mine") + badge(keys.filter(k => !state.myAllergens.includes(k)), "");
}

const allergenNames = keys => keys.map(k => t("allergen.names." + k).replace("/", "/<wbr>")).join(" · ");
const myAllergensIn = keys => keys.filter(k => state.myAllergens.includes(k));
// True when the saved profile says to leave this food or recipe out
const hiddenByProfile = keys => state.allergenMode === "hide" && myAllergensIn(keys).length > 0;

// How many results the saved allergens take out of a tab's current list
function hiddenCount(tab) {
  if (state.allergenMode !== "hide" || !state.myAllergens.length) return 0;
  const list = { pantry: pantryList, shelf: shelfItems, cook: cookResults }[tab];
  const shown = list().length;
  state.allergenMode = "highlight";
  const all = list().length;
  state.allergenMode = "hide";
  return all - shown;
}

function hiddenNote(tab) {
  const n = hiddenCount(tab);
  return n ? `<div class="hidden-note"><span>${n === 1 ? t("prefs.hiddenOne") : fill("prefs.hiddenMany", { n })}</span><button type="button" onclick="openSettings('prefAllergens')">${t("prefs.hiddenChange")}</button></div>` : "";
}

// One line per allergen naming the ingredient(s) that trigger it
function allergenNote(ids) {
  const lines = ALLERGEN_KEYS.map(key => {
    const hits = ids.filter(id => allergensFor(id).includes(key)).map(id => recipeIng(id).name);
    const line = hits.length ? `⚠️ ${escapeHtml(fill("allergen.from", { a: t("allergen.names." + key), i: hits.join(", ") }))}` : "";
    return line && state.myAllergens.includes(key) ? `<strong class="mine">${line}</strong>` : line;
  }).filter(Boolean);
  return lines.length ? `<div class="allergen-note">${lines.join("<br>")}<br><small>${t("allergen.disclaimer")}</small></div>` : "";
}

/* ---------- Header, navigation, rendering ---------- */
function updateHeaderAndNav() {
  document.documentElement.lang = state.lang;
  document.querySelector(".bottom-nav").setAttribute("aria-label", t("mainNav"));
  applyTheme();

  const settings = document.getElementById("settingsBtn");
  settings.setAttribute("aria-label", t("prefs.title"));
  settings.title = t("prefs.title");
  settings.classList.toggle("active", state.tab === "plan");
  const feedback = document.getElementById("feedbackBtn");
  feedback.setAttribute("aria-label", t("feedback.open"));
  feedback.title = t("feedback.open");
  feedback.querySelector(".badge-dot").hidden = !(Array.isArray(state.feedbackQueue) && state.feedbackQueue.length);
  const labels = { navPantry: "nav.pantry", navShelf: "nav.shelf", navCook: "nav.cook", navFav: "nav.fav", navImpact: "nav.impact" };
  for (const [el, path] of Object.entries(labels)) document.getElementById(el).textContent = t(path);

  const badge = (id, n) => {
    const el = document.getElementById(id);
    el.textContent = n;
    el.hidden = !n;
  };
  badge("shelfBadge", Object.keys(state.pantry).filter(id => getIngredientById(id) && !hiddenByProfile(allergensFor(id))).length);
  badge("favBadge", state.favorites.filter(id => findRecipe(id)).length);

  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === state.tab));
}

function renderTab() {
  const main = document.getElementById("mainContent");
  const views = { pantry: renderPantryTab, shelf: renderShelfTab, cook: renderCookTab, fav: renderFavTab, impact: renderImpactTab, plan: renderPlanTab };
  (views[state.tab] || renderPantryTab)(main);
}

function renderApp() {
  syncShelf();
  updateHeaderAndNav();
  renderTab();
}

// Re-render everything that shows stock, keeping the scroll position
function refreshStockViews() {
  syncShelf();
  saveState();
  updateHeaderAndNav();
  if (state.tab === "plan") return;
  const main = document.getElementById("mainContent");
  const keepScroll = main.scrollTop;
  const focused = document.activeElement && main.contains(document.activeElement) ? document.activeElement.id : "";
  renderTab();
  main.scrollTop = keepScroll;
  if (focused && document.getElementById(focused)) document.getElementById(focused).focus({ preventScroll: true });
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshStockViews(); // days may have rolled over
});

function removeItem(id, event) {
  if (event) event.stopPropagation();
  if (!state.pantry[id]) return;
  const snapshot = { status: state.pantry[id], qty: state.qty[id], expiry: state.expiry[id] };
  const name = ingName(id);
  delete state.pantry[id];
  delete state.qty[id];
  refreshStockViews();
  showToast(`${name} ${t("shelf.removed")}`, t("shelf.undo"), () => {
    state.pantry[id] = snapshot.status;
    if (snapshot.qty) state.qty[id] = snapshot.qty;
    if (snapshot.expiry) state.expiry[id] = snapshot.expiry;
    refreshStockViews();
  });
}

/* ---------- My Shelf tab ---------- */
const CATEGORY_ORDER = ["proteins", "grains", "canned", "produce", "dairy", "condiments"];
const STAR_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/></svg>';
const TRASH_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>';

// Filters aren't saved, so the app always opens showing everything. Sort choices are saved.
const newFilter = () => ({ show: new Set(), allergens: new Set(), mode: "hide" });
const FILTERS = { pantry: newFilter(), shelf: newFilter(), cook: newFilter() };
const SORTS = {
  pantry: ["standard", "name", "soon", "stock"],
  shelf: ["soon", "name", "cat", "low", "added"],
  cook: ["best", "quick", "kcal", "protein", "name", "fav"]
};
const SHOWS = {
  pantry: ["stocked", "missing", "pinned"],
  shelf: ["fresh", "soon", "shelf", "expired", "low", "pinned"],
  cook: ["fav", "rescue"]
};
const FRESHNESS = ["fresh", "soon", "shelf", "expired"];
const SHOP_CATS = ["all", ...CATEGORY_ORDER];

const isPinned = id => (state.pinned || []).includes(id);
const sortFor = tab => SORTS[tab].includes(state[tab + "Sort"]) ? state[tab + "Sort"] : SORTS[tab][0];
const showLabel = v => FRESHNESS.includes(v) ? t("pantry." + v) : t("flt.opt." + v);

function togglePin(id, event) {
  if (event) event.stopPropagation();
  state.pinned = isPinned(id) ? state.pinned.filter(x => x !== id) : [...state.pinned, id];
  refreshStockViews();
}

function edPin(id) {
  togglePin(id);
  openQtyEditor(id);
}

function pinButton(id) {
  const on = isPinned(id);
  const label = `${t(on ? "pin.remove" : "pin.add")}: ${escapeHtml(ingName(id))}`;
  return `<button type="button" id="pin-${id}" class="quiet-btn pin-btn ${on ? "on" : ""}" aria-pressed="${on}" aria-label="${label}" title="${label}" onclick="togglePin('${id}', event)">${STAR_SVG}</button>`;
}

function passAllergens(filter, found) {
  // "Show only these" in the sheet is an explicit request, so it wins over the saved profile
  if (!(filter.mode === "only" && filter.allergens.size) && hiddenByProfile(found)) return false;
  if (!filter.allergens.size) return true;
  const hit = found.some(k => filter.allergens.has(k));
  return filter.mode === "hide" ? !hit : hit;
}

function pantryList() {
  const q = normText(state.pantrySearch || "").trim();
  const f = FILTERS.pantry;
  const bothStock = f.show.has("stocked") === f.show.has("missing");
  const list = getAllIngredients().filter(i =>
    (state.pantryCat === "all" || i.cat === state.pantryCat)
    && (!q || normText(i.en + " " + i.es).includes(q))
    && (bothStock || f.show.has(state.pantry[i.id] ? "stocked" : "missing"))
    && (!f.show.has("pinned") || isPinned(i.id))
    && passAllergens(f, allergensFor(i.id)));
  const left = i => state.pantry[i.id] ? daysLeft(i.id) : 1e9;
  const sorts = {
    standard: () => 0,
    name: (a, b) => ingName(a.id).localeCompare(ingName(b.id)),
    soon: (a, b) => left(a) - left(b),
    stock: (a, b) => Boolean(state.pantry[b.id]) - Boolean(state.pantry[a.id])
  };
  const by = sorts[sortFor("pantry")];
  return list.sort((a, b) => isPinned(b.id) - isPinned(a.id) || by(a, b)); // favorites always on top
}

function shelfItems() {
  const q = normText(state.shelfSearch || "").trim();
  const f = FILTERS.shelf;
  const fresh = FRESHNESS.filter(v => f.show.has(v));
  const cat = SHOP_CATS.includes(state.shelfCat) ? state.shelfCat : "all";
  const items = Object.keys(state.pantry)
    .map(id => ({ id, ing: getIngredientById(id) }))
    .filter(i => i.ing && (!q || normText(i.ing.en + " " + i.ing.es).includes(q)) && (cat === "all" || i.ing.cat === cat))
    .map(i => ({ ...i, name: ingName(i.id), q: getQty(i.id), low: isLow(i.id), days: daysLeft(i.id), status: statusFor(i.id), added: (state.expiry[i.id] || {}).added || 0 }))
    .filter(i => (!fresh.length || fresh.includes(i.status)) && (!f.show.has("low") || i.low) && (!f.show.has("pinned") || isPinned(i.id)) && passAllergens(f, allergensFor(i.id)));

  const byName = (a, b) => a.name.localeCompare(b.name);
  const sorts = {
    soon: (a, b) => a.days - b.days || byName(a, b),
    name: byName,
    cat: (a, b) => CATEGORY_ORDER.indexOf(a.ing.cat) - CATEGORY_ORDER.indexOf(b.ing.cat) || byName(a, b),
    low: (a, b) => (b.low - a.low) || (a.q.n - b.q.n) || byName(a, b),
    added: (a, b) => b.added - a.added || byName(a, b)
  };
  const by = sorts[sortFor("shelf")];
  return items.sort((a, b) => isPinned(b.id) - isPinned(a.id) || by(a, b));
}

/* The same bar and sheet serve Pantry, My Shelf and Cook */
function activeFilters(tab) {
  const f = FILTERS[tab];
  return [
    ...[...f.show].map(v => ["show", v, showLabel(v)]),
    ...[...f.allergens].map(v => ["allergens", v, `${t(f.mode === "hide" ? "flt.chipHide" : "flt.chipOnly")}: ${t("allergen.names." + v)}`])
  ];
}

function filterBarHtml(tab) {
  const active = activeFilters(tab);
  return `<div class="filter-bar">
      <button id="filterBtn" class="filter-btn" onclick="openFilters('${tab}')" aria-haspopup="dialog">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
        ${t("flt.button")}${active.length ? `<span class="filter-count">${active.length}</span>` : ""}
      </button>
      <span class="filter-sorted">${t("flt.sort." + sortFor(tab))}</span>
    </div>
    ${active.length ? `<div class="chip-strip sort-strip">${active.map(([g, v, label]) => `<button class="chip active" aria-label="${t("shelf.removeFilter")}: ${label}" onclick="toggleFilter('${tab}','${g}','${v}')">${label} ✕</button>`).join("")}</div>` : ""}`;
}

function toggleFilter(tab, group, value) {
  const set = FILTERS[tab][group];
  if (!set.delete(value)) set.add(value);
  refreshFilters();
}

function setAllergenMode(tab, mode) {
  FILTERS[tab].mode = mode;
  refreshFilters();
}

function setSort(tab, mode) {
  state[tab + "Sort"] = mode;
  saveState();
  refreshFilters();
}

function resetFilter(tab) {
  const f = FILTERS[tab];
  f.show.clear();
  f.allergens.clear();
  f.mode = "hide";
}

function clearFilters(tab) {
  resetFilter(tab);
  refreshFilters();
}

// Redraw the tab behind the sheet, and the sheet itself if it is open
function refreshFilters() {
  const main = document.getElementById("mainContent");
  const keepScroll = main.scrollTop;
  renderTab();
  main.scrollTop = keepScroll;
  const sheet = document.getElementById("modalContent");
  const open = sheet.querySelector("[data-filter-sheet]");
  if (open && document.getElementById("modalBackdrop").classList.contains("open")) {
    const keep = sheet.scrollTop;
    renderFilterSheet(open.dataset.filterSheet);
    sheet.scrollTop = keep;
  }
}

function renderFilterSheet(tab) {
  const f = FILTERS[tab];
  const option = (on, action, label, dot) => `<button class="${on ? "on" : ""}" aria-pressed="${on}" onclick="${action}">${dot ? `<span class="dot dot-${dot}"></span>` : ""}${label}</button>`;
  const group = (title, buttons, hint) => `<h4 class="filter-title">${title}</h4><div class="filter-options">${buttons}</div>${hint ? `<div class="filter-hint">${hint}</div>` : ""}`;
  const n = { pantry: pantryList, shelf: shelfItems, cook: cookResults }[tab]().length;
  const done = tab === "cook"
    ? (n === 1 ? t("flt.recipeOne") : fill("flt.recipes", { n }))
    : (n === 1 ? t("shelf.showOne") : fill("shelf.showN", { n }));
  document.getElementById("modalContent").innerHTML = `
    <div data-filter-sheet="${tab}" class="sheet-handle"></div>
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
      <h3 style="margin:0; font-size:1.15rem;">${t("flt.button")}</h3>
      <button class="btn btn-secondary" style="padding:6px 10px;" onclick="closeModal()" aria-label="${t("shelf.done")}">✕</button>
    </div>
    ${group(t("flt.sortBy"), SORTS[tab].map(k => option(sortFor(tab) === k, `setSort('${tab}','${k}')`, t("flt.sort." + k))).join(""))}
    ${group(t("flt.show"), SHOWS[tab].map(v => option(f.show.has(v), `toggleFilter('${tab}','show','${v}')`, showLabel(v), FRESHNESS.includes(v) ? v : "")).join(""), tab === "shelf" ? t("shelf.lowHint") : "")}
    <h4 class="filter-title">${t("flt.allergens")}</h4>
    <div class="seg" role="group" aria-label="${t("flt.allergens")}" style="margin-bottom:8px;">
      ${["hide", "only"].map(m => `<button class="${f.mode === m ? "active" : ""}" aria-pressed="${f.mode === m}" onclick="setAllergenMode('${tab}','${m}')">${t("flt." + m)}</button>`).join("")}
    </div>
    <div class="filter-options">${ALLERGEN_KEYS.map(v => option(f.allergens.has(v), `toggleFilter('${tab}','allergens','${v}')`, t("allergen.names." + v))).join("")}</div>
    <div class="filter-hint">${t("allergen.disclaimer")}</div>
    ${hiddenNote(tab)}
    <div class="filter-actions">
      <button class="btn btn-secondary" onclick="clearFilters('${tab}')">${t("shelf.clearAll")}</button>
      <button class="btn btn-primary" onclick="closeModal()">${done}</button>
    </div>
  `;
}

function openFilters(tab) {
  renderFilterSheet(tab);
  openModal();
  document.getElementById("modalContent").scrollTop = 0;
}

function stepperHtml(i) {
  return `<div class="stepper">
    <button aria-label="${t("step.less")}" onclick="stepQty(event, '${i.id}', -1)">−</button>
    <span>${fmtNum(i.q.n)}</span>
    <button aria-label="${t("step.more")}" onclick="stepQty(event, '${i.id}', 1)">+</button>
  </div>`;
}

function stockItemHtml(i, compact) {
  const remove = `${t("shelf.remove")}: ${escapeHtml(i.name)}`;
  const canEat = i.status !== "expired" && (FOOD_KCAL[i.id] || i.ing.kcal);
  const ate = canEat ? `<button class="ate-pill" onclick="openAte(event, '${i.id}')">+ ${t("food.ate")}</button>` : "";
  const unit = escapeHtml(unitLabel(i.q.unit, i.q.n));
  const mine = myAllergensIn(allergensFor(i.id));
  if (compact) {
    // one line: name, "I ate this", amount. Favorite and remove live in the editor.
    return `<div class="stock-item" data-status="${i.status}">
      <button class="stock-name" onclick="openQtyEditor('${i.id}')">
        <span>${isPinned(i.id) ? `<span class="pin-mark" aria-label="${t("pin.saved")}">★</span> ` : ""}${escapeHtml(i.name)}</span>
        <small>${unit}${mine.length ? ` · <span class="expired-note">⚠️ ${allergenNames(mine)}</span>` : ""}${i.status === "expired" ? ` · <span class="expired-note">${t("pantry.expired")}</span>` : ""}</small>
      </button>
      ${ate}
      ${stepperHtml(i)}
    </div>`;
  }
  return `<div class="stock-item" data-status="${i.status}">
    <div class="stock-top">
      <div class="stock-emoji" data-cat="${escapeHtml(i.ing.cat || "")}">${escapeHtml(i.ing.emoji)}</div>
      <div class="stock-info">
        <button class="stock-name" onclick="openQtyEditor('${i.id}')">${escapeHtml(i.name)}</button>
        <div class="stock-tags">${freshnessPill(i.id)}${allergenBadge(allergensFor(i.id))}${i.low ? `<span class="shelf-low">${t("shelf.low")}</span>` : ""}${ate}</div>
      </div>
      ${pinButton(i.id)}
    </div>
    <div class="stock-bottom">
      <div>${stepperHtml(i)}</div>
      <span class="stock-unit" style="flex:1;">${unit}</span>
      <button class="quiet-btn" aria-label="${remove}" title="${remove}" onclick="removeItem('${i.id}', event)">${TRASH_SVG}</button>
    </div>
  </div>`;
}

function renderShelfList() {
  const el = document.getElementById("shelfResults");
  if (!el) return;
  const compact = state.shelfView === "list";
  const items = shelfItems();
  if (!Object.keys(state.pantry).length) {
    el.innerHTML = `<div class="empty-state">${playfulSacora("point", 110)}${t("shelf.empty")}<br><br><button class="btn btn-primary" onclick="switchTab('pantry')">${t("shelf.browse")}</button></div>`;
    return;
  }
  if (!items.length) {
    el.innerHTML = hiddenNote("shelf") + `<div class="empty-state">${playfulSacora("facepalm", 88)}${t("shelf.noMatch")}${activeFilters("shelf").length ? `<br><br><button class="btn btn-secondary" onclick="clearFilters('shelf')">${t("shelf.clearAll")}</button>` : ""}</div>`;
    return;
  }
  const wrap = list => `<div class="${compact ? "shelf-rows" : "shelf-cards"}">${list.map(i => stockItemHtml(i, compact)).join("")}</div>`;
  const heading = (label, list) => list.length ? `<div class="shelf-group">${label}</div>${wrap(list)}` : "";
  el.innerHTML = sortFor("shelf") === "cat"
    ? heading("★ " + t("flt.opt.pinned"), items.filter(i => isPinned(i.id)))
      + CATEGORY_ORDER.map(c => heading(t("categories." + c), items.filter(i => i.ing.cat === c && !isPinned(i.id)))).join("")
    : wrap(items);
}

// The shelf toolbar is see-through at the top and turns frosted once it sticks
document.getElementById("mainContent").addEventListener("scroll", e => {
  const bar = e.target.querySelector(".shelf-toolbar");
  if (bar) bar.classList.toggle("stuck", e.target.scrollTop > 8);
}, { passive: true });

function renderShelfTab(container) {
  const view = state.shelfView === "list" ? "list" : "card";
  const cat = SHOP_CATS.includes(state.shelfCat) ? state.shelfCat : "all";
  container.innerHTML = `
    <div class="shelf-toolbar${document.getElementById("mainContent").scrollTop > 8 ? " stuck" : ""}">
      <div class="search-row">
        ${searchBoxHtml("shelfSearchInput", state.shelfSearch, t("shelf.search"), "onShelfSearch")}
        <div class="view-toggle" role="group" aria-label="${t("shelf.view")}">
          <button class="${view === "card" ? "active" : ""}" aria-pressed="${view === "card"}" onclick="setShelfView('card')">${t("shelf.cards")}</button>
          <button class="${view === "list" ? "active" : ""}" aria-pressed="${view === "list"}" onclick="setShelfView('list')">${t("shelf.list")}</button>
        </div>
      </div>
      <div class="chip-strip">
        ${SHOP_CATS.map(c => `<button class="chip ${cat === c ? "active" : ""}" onclick="setShelfCat('${c}')">${t("categories." + c)}</button>`).join("")}
      </div>
      ${filterBarHtml("shelf")}
    </div>
    <div id="shelfResults"></div>
  `;
  renderShelfList();
}

function setShelfCat(cat) {
  state.shelfCat = cat;
  saveState();
  renderTab();
}

function onShelfSearch(value) {
  state.shelfSearch = value;
  renderShelfList();
}

function setShelfView(view) {
  state.shelfView = view;
  saveState();
  renderTab();
}

/* ---------- Item editor: days left, amount, unit, low-stock warning ---------- */
function openQtyEditor(id, event) {
  if (event) event.stopPropagation();
  const ing = getIngredientById(id);
  if (!ing || !state.pantry[id]) return;
  const q = getQty(id);
  const d = daysLeft(id);
  const units = UNIT_KEYS.includes(q.unit) ? UNIT_KEYS : [q.unit, ...UNIT_KEYS];
  const quick = [0, 3, 7, 30];

  document.getElementById("modalContent").innerHTML = `
    <div class="sheet-handle"></div>
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
      <h3 style="margin:0; font-size:1.15rem; display:flex; align-items:center; gap:8px;">
        <span style="font-size:1.5rem;">${escapeHtml(ing.emoji)}</span> ${escapeHtml(ingName(id))}
      </h3>
      <button class="btn btn-secondary" style="padding:6px 10px;" onclick="closeModal()" aria-label="${t("shelf.done")}">✕</button>
    </div>
    <div class="stock-tags" style="margin-top:8px;">${freshnessPill(id)}${allergenBadge(allergensFor(id))}</div>
    ${allergenNote([id])}

    <label class="form-label" style="margin-top:12px; text-align:center;">${t("shelf.daysLeft")}</label>
    <div class="qty-editor">
      <button aria-label="${t("step.less")}" onclick="edDays('${id}', ${d - 1})">−</button>
      <input type="number" inputmode="numeric" step="1" value="${d}" onchange="edDays('${id}', this.value)" />
      <button aria-label="${t("step.more")}" onclick="edDays('${id}', ${d + 1})">+</button>
    </div>
    <div class="seg seg-4">
      ${quick.map(n => `<button class="${d === n ? "active" : ""}" onclick="edDays('${id}', ${n})">${n} d</button>`).join("")}
    </div>
    <div class="section-hint" style="margin-bottom:6px;">${fill("shelf.estimate", { n: lifeFor(id) })}</div>
    <button class="btn btn-secondary" style="width:100%; margin-bottom:14px;" onclick="edDays('${id}', ${lifeFor(id)})">↺ ${t("shelf.reset")}</button>

    <label class="form-label" style="text-align:center;">${t("shelf.amount")}</label>
    <div class="qty-editor">
      <button aria-label="${t("step.less")}" onclick="edStep('${id}', -1)">−</button>
      <input type="number" inputmode="decimal" min="0" step="any" value="${fmtNum(q.n)}" onchange="edSetN('${id}', this.value)" />
      <button aria-label="${t("step.more")}" onclick="edStep('${id}', 1)">+</button>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">${t("shelf.unit")}</label>
        <select class="form-select" onchange="edUnit('${id}', this.value)">
          ${units.map(u => `<option value="${u}" ${u === q.unit ? "selected" : ""}>${escapeHtml(unitLabel(u, q.n))}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">${t("shelf.lowAt")} (0 = ${state.lang === "es" ? "apagado" : "off"})</label>
        <input class="form-input" type="number" inputmode="decimal" min="0" step="any" value="${fmtNum(q.low)}" onchange="edLow('${id}', this.value)" />
      </div>
    </div>
    ${id.startsWith("custom_") ? `<div class="form-group"><label class="form-label" for="edKcalInput">${t("pantry.totalKcal")}</label><input class="form-input" id="edKcalInput" type="number" inputmode="numeric" min="0" max="20000" step="1" value="${ing.kcal || ""}" onchange="edKcal('${id}', this.value)" /></div>` : ""}
    <button class="btn btn-secondary" style="width:100%; margin-bottom:8px;" aria-pressed="${isPinned(id)}" onclick="edPin('${id}')">${isPinned(id) ? "★ " + t("pin.remove") : "☆ " + t("pin.add")}</button>
    <button class="btn btn-secondary" style="width:100%; margin-bottom:8px;" onclick="openAte(event, '${id}')">+ ${t("food.ate")}</button>
    <div style="display:flex; gap:8px; margin-top:6px;">
      <button class="btn btn-danger-ghost" style="flex:1;" onclick="closeModal(); removeItem('${id}')">${t("shelf.remove")}</button>
      <button class="btn btn-primary" style="flex:1;" onclick="closeModal()">${t("shelf.done")}</button>
    </div>
  `;
  openModal();
}

function edKcal(id, value) {
  const item = state.customIngredients.find(c => c.id === id);
  if (!item) return;
  const kcal = Math.min(20000, Math.round(Number(value) || 0));
  if (kcal > 0) item.kcal = kcal; else delete item.kcal;
  refreshStockViews();
  openQtyEditor(id);
}

function edDays(id, value) {
  if (String(value).trim() !== "") setDays(id, value);
  openQtyEditor(id);
}

function edStep(id, dir) {
  const q = getQty(id);
  const next = q.n + dir * stepFor(q.unit);
  if (next <= 0) { closeModal(); removeItem(id); return; }
  setQty(id, next);
  openQtyEditor(id);
}

function edSetN(id, val) {
  const n = parseFloat(val);
  if (!isFinite(n)) { openQtyEditor(id); return; }
  if (n <= 0) { closeModal(); removeItem(id); return; }
  setQty(id, n);
  openQtyEditor(id);
}

function edUnit(id, unit) {
  const q = getQty(id);
  state.qty[id] = { n: q.n, unit, low: q.low };
  refreshStockViews();
}

function edLow(id, val) {
  const low = Math.max(0, parseFloat(val) || 0);
  const q = getQty(id);
  state.qty[id] = { n: q.n, unit: q.unit, low };
  refreshStockViews();
  openQtyEditor(id);
}

/* ---------- TheMealDB ---------- */
const MEALDB_URL = "https://www.themealdb.com/api/json/v1/1/";
const MEALDB_CACHE_KEY = "savora_mealdb_v1";
const MEALDB_MAX = 60;

// TheMealDB ingredient names (singular) mapped to Savora pantry ids. The first name per id is used to search.
const MEAL_ALIASES = {
  chicken_breast: ["chicken breast", "chicken", "chicken thigh"], eggs: ["egg", "egg yolk"], ground_beef: ["minced beef", "ground beef", "beef mince"],
  canned_tuna: ["tuna"], canned_salmon: ["salmon"], sardines: ["sardine"], frozen_shrimp: ["prawn", "king prawn", "shrimp"], bacon: ["bacon"], tofu: ["tofu", "firm tofu"],
  black_beans: ["black bean"], chickpeas: ["chickpea"], lentils: ["lentil", "red lentil"], oats: ["oat", "porridge oat", "rolled oat"],
  white_rice: ["rice", "white rice", "basmati rice", "jasmine rice"], brown_rice: ["brown rice"], pasta: ["spaghetti", "pasta", "penne rigate", "macaroni", "fettuccine"],
  bread: ["bread"], tortillas: ["tortilla", "flour tortilla"], pita: ["pita bread"], potatoes: ["potato", "potatoe"], sweet_potato: ["sweet potato", "sweet potatoe"],
  quinoa: ["quinoa"], flour: ["plain flour", "flour"], peanut_butter: ["peanut butter"], canned_tomatoes: ["chopped tomato", "canned tomato", "tinned tomato", "diced tomato", "chopped tomatoe", "canned tomatoe", "tinned tomatoe", "diced tomatoe"],
  tomato_sauce: ["tomato puree", "passata", "tomato sauce"], coconut_milk: ["coconut milk"], chicken_broth: ["chicken stock", "chicken broth"], almonds: ["almond"], olives: ["olive", "black olive"],
  spinach: ["spinach"], onion: ["onion", "red onion", "brown onion"], garlic: ["garlic", "garlic clove"], banana: ["banana"], apple: ["apple"], avocado: ["avocado"],
  bell_pepper: ["red pepper", "green pepper", "yellow pepper", "bell pepper"], broccoli: ["broccoli"], lemon_lime: ["lemon", "lime", "lemon juice", "lime juice"],
  tomato: ["tomato", "tomatoe", "cherry tomato", "cherry tomatoe"], carrot: ["carrot"], cucumber: ["cucumber"], mushrooms: ["mushroom"], zucchini: ["courgette", "zucchini"],
  cabbage: ["cabbage"], cilantro: ["coriander", "cilantro"], green_onion: ["spring onion", "green onion", "scallion"], jalapeno: ["jalapeno"],
  cheese: ["cheddar cheese", "cheese", "mozzarella"], parmesan: ["parmesan", "parmesan cheese"], milk: ["milk", "whole milk"], butter: ["butter", "unsalted butter"],
  cream_cheese: ["cream cheese"], sour_cream: ["sour cream"], greek_yogurt: ["greek yogurt"], olive_oil: ["olive oil", "extra virgin olive oil"], mayo: ["mayonnaise"],
  soy_sauce: ["soy sauce"], hot_sauce: ["hot sauce"], honey: ["honey"], garlic_powder: ["garlic powder"], cumin: ["cumin", "ground cumin"], paprika: ["paprika"],
  cinnamon: ["cinnamon", "ground cinnamon"], mustard: ["mustard", "dijon mustard"], vinegar: ["vinegar"], sesame_oil: ["sesame seed oil", "sesame oil"],
  oregano: ["oregano", "dried oregano"], maple_syrup: ["maple syrup"]
};
const MEAL_ALIAS_LOOKUP = {};
for (const [id, names] of Object.entries(MEAL_ALIASES)) for (const n of names) MEAL_ALIAS_LOOKUP[n] = id;
const MEAL_STAPLES = ["water", "salt", "pepper", "black pepper", "sea salt", "sugar", "oil", "vegetable oil", "sunflower oil"];

let mealCache = loadMealCache();
let mealLoading = false;
let mealFailed = false;
let mealFetchedFor = null;

function loadMealCache() {
  try { return JSON.parse(localStorage.getItem(MEALDB_CACHE_KEY)) || {}; } catch (e) { return {}; }
}

function saveMealCache() {
  const ids = Object.keys(mealCache);
  ids.slice(0, Math.max(0, ids.length - MEALDB_MAX)).forEach(id => delete mealCache[id]);
  try { localStorage.setItem(MEALDB_CACHE_KEY, JSON.stringify(mealCache)); } catch (e) {}
}

function mealFromApi(m) {
  if (!m || !/^\d+$/.test(m.idMeal) || !m.strMeal) return null;
  const list = [];
  for (let n = 1; n <= 20; n++) {
    const name = String(m["strIngredient" + n] || "").trim();
    if (!name) continue;
    const key = normText(name).replace(/s$/, "");
    const staple = MEAL_STAPLES.includes(normText(name));
    list.push({ name, measure: String(m["strMeasure" + n] || "").trim(), staple, id: MEAL_ALIAS_LOOKUP[key] || MEAL_ALIAS_LOOKUP[normText(name)] || "x:" + name });
  }
  if (!list.length) return null;
  const steps = String(m.strInstructions || "").split(/\r?\n+/).map(s => s.trim()).filter(s => s && !/^(step\s*)?\d+\.?$/i.test(s));
  return {
    id: "mdb_" + m.idMeal,
    source: "mealdb",
    en: m.strMeal,
    es: m.strMeal,
    emoji: "🍽️",
    palette: ["#C7DEC9", "#A6C9CE"],
    img: /^https:\/\/www\.themealdb\.com\/images\//.test(m.strMealThumb || "") ? m.strMealThumb : "",
    area: m.strArea || "",
    category: m.strCategory || "",
    tags: ["Vegetarian", "Vegan"].includes(m.strCategory) ? ["veg"] : [],
    ingredients: [...new Set(list.filter(i => !i.staple).map(i => i.id))],
    list,
    steps: { en: steps, es: steps }
  };
}

async function mealApi(path) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(MEALDB_URL + path, { signal: ctrl.signal });
    if (!res.ok) throw new Error("http " + res.status);
    return (await res.json()).meals || [];
  } finally {
    clearTimeout(timer);
  }
}

function addMeals(raw) {
  raw.map(mealFromApi).filter(Boolean).forEach(meal => { mealCache[meal.id] = meal; });
}

// Ask TheMealDB for recipes using what expires first; fill in with a general batch.
async function loadMealDb() {
  const wanted = Object.keys(state.pantry)
    .filter(id => MEAL_ALIASES[id] && statusFor(id) !== "expired" && (getIngredientById(id) || {}).cat !== "condiments")
    .sort((a, b) => daysLeft(a) - daysLeft(b))
    .slice(0, 5);
  const signature = wanted.join(",");
  if (mealLoading || mealFetchedFor === signature || !navigator.onLine) return;
  mealLoading = true;
  mealFailed = false;
  updateCookFeed();
  try {
    const hits = {};
    const results = await Promise.all(wanted.map(id => mealApi("filter.php?i=" + encodeURIComponent(MEAL_ALIASES[id][0].replace(/ /g, "_")))));
    results.forEach(meals => meals.slice(0, 20).forEach(m => { hits[m.idMeal] = (hits[m.idMeal] || 0) + 1; }));
    const ids = Object.keys(hits).filter(id => /^\d+$/.test(id) && !mealCache["mdb_" + id]).sort((a, b) => hits[b] - hits[a]).slice(0, 6);
    const details = await Promise.all(ids.map(id => mealApi("lookup.php?i=" + id)));
    if (Object.keys(mealCache).length < 10) addMeals((await mealApi("search.php?s=")).slice(0, 15));
    addMeals(details.flat());
    saveMealCache();
    mealFetchedFor = signature;
  } catch (e) {
    mealFailed = true;
  }
  mealLoading = false;
  updateCookFeed();
}

let mealSearchTimer = null;
function searchMealDb(query) {
  clearTimeout(mealSearchTimer);
  const q = query.trim();
  if (q.length < 3 || !navigator.onLine) return;
  mealSearchTimer = setTimeout(async () => {
    try {
      addMeals((await mealApi("search.php?s=" + encodeURIComponent(q))).slice(0, 12));
      saveMealCache();
      updateCookFeed();
    } catch (e) {}
  }, 500);
}

window.addEventListener("online", () => { mealFetchedFor = null; if (state.tab === "cook") loadMealDb(); });
window.addEventListener("offline", () => updateCookFeed());

/* ---------- Recipes ---------- */
function allRecipes() {
  const online = { ...(state.favRecipes || {}), ...mealCache };
  return [...RECIPES_DB, ...Object.values(online)];
}

function findRecipe(id) {
  return RECIPES_DB.find(r => r.id === id) || mealCache[id] || (state.favRecipes || {})[id] || null;
}

function recipeIng(id) {
  const ing = getIngredientById(id);
  if (ing) return { name: state.lang === "es" ? ing.es : ing.en, emoji: ing.emoji };
  return { name: id.replace(/^x:/, ""), emoji: "🍽️" };
}

function scoreRecipe(recipe) {
  let owned = 0;
  let rescuesSoon = 0;
  const missingIds = [];
  recipe.ingredients.forEach(id => {
    const status = state.pantry[id];
    if (status && status !== "expired") {
      owned++;
      if (status === "soon" && !(state.expiry[id] || {}).rescued) rescuesSoon++;
    } else missingIds.push(id);
  });
  const matchPct = recipe.ingredients.length ? Math.round((owned / recipe.ingredients.length) * 100) : 0;
  return { ...recipe, ownedCount: owned, totalCount: recipe.ingredients.length, matchPct, rescuesSoon, missingIds, weightedScore: matchPct + rescuesSoon * 12 };
}

function scoreRecipes() {
  return allRecipes().map(scoreRecipe).sort((a, b) => b.weightedScore - a.weightedScore || (a.time || 99) - (b.time || 99));
}

function recipeAllergens(r) {
  const ids = r.list ? r.list.map(i => i.id) : r.ingredients;
  return ALLERGEN_KEYS.filter(k => ids.some(id => allergensFor(id).includes(k)));
}

const HEART_SVG = '<svg width="17" height="17" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';

function heartButton(id, cls) {
  const on = state.favorites.includes(id);
  return `<button class="${cls} ${on ? "on" : ""}" data-fav="${id}" aria-pressed="${on}" aria-label="${t(on ? "cook.unfavorite" : "cook.favorite")}" onclick="toggleFavorite(event, '${id}')">${HEART_SVG}</button>`;
}

function metaLine(r) {
  const parts = r.source === "mealdb"
    ? [r.category, r.area, `≈ ${recipeKcal(r)} kcal`]
    : [`${r.time}m`, t("cook.equip." + r.equip), `${r.cal} kcal`, `${r.pro}g P`];
  return `<div class="meta-line">${parts.filter(Boolean).map(escapeHtml).join(" · ")}</div>`;
}

// A photo that can't load (offline, or gone) turns its card into the plain layout
const failedImages = new Set();
let imageRedraw = null;
function recipeImageFailed(id) {
  const recipe = findRecipe(id);
  if (!recipe) return;
  failedImages.add(recipe.img);
  clearTimeout(imageRedraw);
  imageRedraw = setTimeout(() => {
    if (state.tab === "cook") updateCookFeed();
    else if (state.tab === "fav") renderTab();
  }, 50);
}

function recipeCard(r) {
  const title = state.lang === "es" ? r.es : r.en;
  const photo = r.img && !failedImages.has(r.img) ? r.img : "";
  const badgeClass = r.matchPct === 100 ? "match-100" : (r.matchPct >= 60 ? "match-mid" : "match-low");
  const badgeText = r.matchPct === 100 ? `✓ ${t("cook.ready")}` : `${r.matchPct}% ${t("cook.match")}`;
  const tags = `<span class="match-badge ${badgeClass}">${badgeText}</span>${r.source === "mealdb" ? '<span class="source-badge">TheMealDB</span>' : ""}`;
  const missing = r.missingIds.map(id => recipeIng(id).name);
  const allergens = allergenBadge(recipeAllergens(r));
  return `
    <article class="recipe-card ${photo ? "has-photo" : `split tone-${["mint", "sand", "peach"][[...String(r.id)].reduce((n, c) => n + c.charCodeAt(0), 0) % 3]}`}">
      ${photo ? `<div class="recipe-banner has-img"><img class="recipe-img" src="${escapeHtml(photo)}/medium" alt="" loading="lazy" onerror="recipeImageFailed('${r.id}')">${tags}</div>` : ""}
      <div class="recipe-head">
        ${photo ? "" : `<div class="recipe-tile" aria-hidden="true">${r.emoji}</div>`}
        <div class="recipe-head-text">
          <h3 class="recipe-title"><button type="button" class="recipe-open" id="open-${r.id}" onclick="openRecipeModal('${r.id}')">${escapeHtml(title)}</button></h3>
          ${photo ? "" : `<div class="recipe-tags">${tags}</div>`}
        </div>
        ${heartButton(r.id, "heart-btn")}
      </div>
      <div class="recipe-body">
        ${metaLine(r)}
        ${allergens || r.rescuesSoon > 0 ? `<div class="recipe-meta">${allergens}${r.rescuesSoon > 0 ? `<span class="shelf-low">${t("cook.rescuesSoon")} (${r.rescuesSoon})</span>` : ""}</div>` : ""}
        <div class="missing-line">
          ${missing.length === 0
            ? `<strong style="color:var(--ok-ink);">✓ ${t("cook.allOwned")}</strong>`
            : `<strong>${t("cook.missing")}:</strong> ${escapeHtml(missing.join(", "))}`}
        </div>
      </div>
    </article>`;
}

/* ---------- Cook tab ---------- */
function cookResults() {
  const q = normText(state.cookSearch || "").trim();
  const f = FILTERS.cook;
  const found = scoreRecipes().filter(r => {
    if (f.show.has("fav") && !state.favorites.includes(r.id)) return false;
    if (f.show.has("rescue") && !r.rescuesSoon) return false;
    if (!passAllergens(f, recipeAllergens(r))) return false;
    if (q && !normText(r.en + " " + r.es).includes(q)) return false;
    const local = r.source !== "mealdb"; // online recipes carry no time, macro or diet data
    switch (state.cookFilter) {
      case "ready": return r.matchPct === 100;
      case "nocook": return r.equip === "nocook";
      case "onepan": return r.equip === "onepan";
      case "quick": return local && r.time <= 15;
      case "protein": return local && r.pro >= 25;
      case "veg": return r.tags.includes("veg");
      case "df": return r.tags.includes("df");
      case "gf": return r.tags.includes("gf");
      case "online": return !local;
      default: return true;
    }
  });
  const title = r => state.lang === "es" ? r.es : r.en;
  const sorts = {
    best: () => 0, // scoreRecipes already puts the best match first
    quick: (a, b) => (a.time || 999) - (b.time || 999),
    kcal: (a, b) => recipeKcal(a) - recipeKcal(b),
    protein: (a, b) => (b.pro || 0) - (a.pro || 0),
    name: (a, b) => title(a).localeCompare(title(b)),
    fav: (a, b) => state.favorites.includes(b.id) - state.favorites.includes(a.id)
  };
  return found.sort(sorts[sortFor("cook")]);
}

function updateCookFeed() {
  const el = document.getElementById("cookResults");
  if (!el || state.tab !== "cook") return;
  const list = cookResults();
  const note = mealLoading ? t("cook.loading") : ((mealFailed || !navigator.onLine) ? t("cook.offline") : "");
  el.innerHTML = `
    ${note ? `<div class="feed-note" role="status">${note}</div>` : ""}
    ${list.length ? `<div class="recipe-list">${list.map(recipeCard).join("")}</div>` : `${hiddenNote("cook")}<div class="empty-state">${playfulSacora("facepalm", 88)}${t("cook.noRecipes")}</div>`}
  `;
}

function renderCookTab(container) {
  const base = ["all", "ready", "nocook", "onepan", "quick", "protein", "online"];
  const pro = ["veg", "df", "gf"];
  if (![...base, ...pro].includes(state.cookFilter)) state.cookFilter = "all";
  container.innerHTML = `
    <div class="search-row">
      ${searchBoxHtml("cookSearchInput", state.cookSearch, t("cook.searchPlaceholder"), "onCookSearch")}
      <button class="btn btn-secondary info-btn" onclick="openSourceInfo()" aria-label="${t("cook.about")}" title="${t("cook.about")}">ⓘ</button>
    </div>
    <div class="chip-strip">
      ${base.map(f => `<button class="chip ${state.cookFilter === f ? "active" : ""}" onclick="setCookFilter('${f}')">${t("cook.filters." + f)}</button>`).join("")}
      ${pro.map(f => `<button class="chip ${state.cookFilter === f ? "active" : (state.proMode ? "" : "pro-locked")}" onclick="setCookFilter('${f}', true)">${state.proMode ? "" : "🔒 "}${t("cook.filters." + f)}</button>`).join("")}
    </div>
    ${filterBarHtml("cook")}
    <div id="cookResults"></div>
  `;
  updateCookFeed();
  loadMealDb();
}

function onCookSearch(value) {
  state.cookSearch = value;
  updateCookFeed();
  searchMealDb(value);
}

function setCookFilter(f, requiresPro = false) {
  if (requiresPro && !state.proMode) {
    showToast(t("toasts.proNeeded"));
    return;
  }
  state.cookFilter = f;
  saveState();
  renderTab();
}

function openSourceInfo() {
  document.getElementById("modalContent").innerHTML = `
    <div class="sheet-handle"></div>
    <h3 style="margin:0 0 12px; font-size:1.1rem;">${t("cook.about")}</h3>
    <p style="font-size:0.85rem; line-height:1.5;"><strong>TheMealDB.</strong> ${t("cook.aboutApi")}</p>
    <p style="font-size:0.85rem; line-height:1.5;"><strong>${t("cook.sourceLocal")}.</strong> ${t("cook.aboutLocal")}</p>
    <button class="btn btn-primary" style="width:100%; padding:12px;" onclick="closeModal()">${t("cook.gotIt")}</button>
  `;
  openModal();
}

/* ---------- Favorites ---------- */
function toggleFavorite(event, id) {
  event.stopPropagation();
  const idx = state.favorites.indexOf(id);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    // keep the recipe reachable for an open detail sheet after its saved copy goes
    if (state.favRecipes[id]) mealCache[id] = state.favRecipes[id];
    delete state.favRecipes[id];
  } else {
    state.favorites.push(id);
    const recipe = findRecipe(id);
    if (recipe && recipe.source === "mealdb") state.favRecipes[id] = recipe;
  }
  saveState();
  const on = idx < 0;
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(btn => {
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on);
    btn.setAttribute("aria-label", t(on ? "cook.unfavorite" : "cook.favorite"));
  });
  updateHeaderAndNav();
  if (state.tab === "fav") renderTab();
}

function renderFavTab(container) {
  const saved = state.favorites.map(findRecipe).filter(Boolean).map(scoreRecipe);
  container.innerHTML = saved.length
    ? `<div class="section-row"><h2 class="section-title">${t("fav.title")}</h2><span class="section-hint"><strong>${saved.length}</strong></span></div>
       <div class="recipe-list">${saved.map(recipeCard).join("")}</div>`
    : `<div class="empty-state">${playfulSacora("point", 110) || `<div style="font-size:2.4rem; margin-bottom:10px;">🤍</div>`}${t("fav.empty")}<br><br><button class="btn btn-primary" onclick="switchTab('cook')">${t("fav.browse")}</button></div>`;
}

/* ---------- Recipe detail ---------- */
function openRecipeModal(recipeId) {
  const found = findRecipe(recipeId);
  if (!found) return;
  const r = scoreRecipe(found);
  const api = r.source === "mealdb";
  const title = state.lang === "es" ? r.es : r.en;
  const rows = api ? r.list : r.ingredients.map(id => ({ id }));

  const ingHtml = rows.map(row => {
    const ing = recipeIng(row.id);
    const status = state.pantry[row.id];
    const have = status && status !== "expired";
    const swap = SUBSTITUTIONS_DB[row.id];
    const name = api ? row.name : ing.name;
    let detail = "";
    if (status) detail = `<div style="font-size:0.75rem; color:var(--text-secondary); margin-top:3px;">${t("shelf.youHave")} ${fmtNum(getQty(row.id).n)} ${escapeHtml(unitLabel(getQty(row.id).unit, getQty(row.id).n))} · ${freshnessText(row.id)}${isLow(row.id) ? " · " + t("shelf.low") : ""}</div>`;
    else if (row.staple) detail = `<div style="font-size:0.75rem; color:var(--text-secondary); margin-top:3px;">${t("cook.staple")}</div>`;
    else if (swap) detail = state.proMode
      ? `<div class="swap-box">✨ ${t("cook.smartSwap")}: ${escapeHtml(swap[state.lang])}</div>`
      : `<div class="swap-box" style="opacity:0.78;">🔒 ${t("cook.swapLocked")}</div>`;
    return `
      <div class="check-row">
        <div style="flex:1;">
          <div style="display:flex; align-items:center; gap:7px; font-weight:700; flex-wrap:wrap;">
            <span>${escapeHtml(ing.emoji)}</span>
            <span>${row.measure ? escapeHtml(row.measure) + " " : ""}${escapeHtml(name)}</span>
            ${allergenBadge(allergensFor(row.id))}
          </div>
          ${detail}
        </div>
        <span style="font-weight:700; color:${have || row.staple ? "var(--ok-ink)" : "var(--warn-ink)"};">${have || row.staple ? "✓" : "●"}</span>
      </div>`;
  }).join("");

  let nutrition = "";
  if (!api && state.proMode) {
    const bar = (label, g, factor, color, last) => `
      <div class="macro-bar-row" ${last ? 'style="margin-bottom:0;"' : ""}>
        <div class="macro-bar-label"><span>${label}</span><span>${g}g</span></div>
        <div class="macro-track"><div class="macro-fill" style="width:${Math.min(100, g * factor)}%; background:${color};"></div></div>
      </div>`;
    nutrition = `
      <div class="card" style="margin:12px 0;">
        <div class="card-header"><strong style="font-size:0.86rem;">${t("cook.nutrition")}</strong><span class="meta-pill">${t("cook.estCost")}: $${r.cost.toFixed(2)}</span></div>
        ${bar(t("cook.protein"), r.pro, 2, "var(--ok)")}${bar(t("cook.carbs"), r.carbs, 1.2, "var(--info)")}${bar(t("cook.fat"), r.fat, 2.5, "var(--warn)", true)}
      </div>`;
  } else if (!api) {
    nutrition = `
      <div class="card" style="margin:12px 0;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.82rem; font-weight:700;">
          <span>${r.cal} kcal • ${r.pro}g P</span><span>${t("cook.estCost")}: $${r.cost.toFixed(2)}</span>
        </div>
        <div style="font-size:0.75rem; color:var(--warn-ink); margin-top:6px;">🔒 ${t("cook.macrosLocked")}</div>
      </div>`;
  }

  const steps = r.steps[state.lang] || r.steps.en;
  document.getElementById("modalContent").innerHTML = `
    <div class="sheet-handle"></div>
    ${r.img ? `<img class="detail-img" src="${escapeHtml(r.img)}/medium" alt="" onerror="this.remove()">` : ""}
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:10px;">
      <div style="flex:1; min-width:0;">
        <h2 style="margin:0 0 6px; font-size:1.2rem; line-height:1.2;">${api ? "" : r.emoji + " "}${escapeHtml(title)}</h2>
        ${metaLine(r)}<div class="recipe-meta" style="margin:0;"><span class="meta-pill">${r.matchPct}% ${t("cook.match")}</span>${api ? '<span class="source-badge inline">TheMealDB</span>' : ""}</div>
      </div>
      ${heartButton(r.id, "heart-btn")}
      <button class="btn btn-secondary" style="padding:6px 10px;" onclick="closeModal()" aria-label="${t("shelf.done")}">✕</button>
    </div>
    ${allergenNote(rows.map(row => row.id))}

    <h4 style="margin:12px 0 8px; font-size:0.88rem;">${t("cook.ingredients")} (${r.ownedCount}/${r.totalCount})</h4>
    ${ingHtml}
    ${nutrition}

    <h4 style="margin:12px 0 8px; font-size:0.88rem;">${t("cook.steps")}</h4>
    ${api && state.lang === "es" ? `<div class="feed-note">${t("cook.onlyEnglish")}</div>` : ""}
    <ol style="margin:0 0 14px; padding-left:18px; font-size:0.86rem; line-height:1.5;">
      ${steps.map(s => `<li style="margin-bottom:6px;">${escapeHtml(s)}</li>`).join("")}
    </ol>
    ${api ? `<p style="margin:0 0 14px;"><a href="https://www.themealdb.com/meal/${r.id.slice(4)}" target="_blank" rel="noopener" style="color:var(--ok-ink); font-weight:700; font-size:0.82rem;">${t("cook.openSource")} ↗</a></p>` : ""}
    <button class="btn btn-primary" style="width:100%;" onclick="openAte(event, '${r.id}')">${t("cook.logMeal")}</button>
  `;
  openModal();
}

// Logging a recipe as a meal also counts it as cooked and marks its use-soon ingredients as rescued
function logRecipeMeal(recipeId, kcal, servings) {
  const found = findRecipe(recipeId);
  if (!found) return;
  const r = scoreRecipe(found);
  const rescued = r.ingredients.filter(id => state.pantry[id] === "soon" && state.expiry[id] && !state.expiry[id].rescued);
  rescued.forEach(id => { state.expiry[id].rescued = true; }); // count each rescue once
  state.stats.mealsCooked += 1;
  state.stats.rescuedItems += rescued.length;
  logFood(state.lang === "es" ? r.es : r.en, kcal, servings, () => {
    rescued.forEach(id => { if (state.expiry[id]) delete state.expiry[id].rescued; });
    state.stats.mealsCooked -= 1;
    state.stats.rescuedItems -= rescued.length;
    saveState();
    hideRecipePulse();
    renderApp();
  });
  renderApp();
  setTimeout(() => askRecipeThumbs(r, rescued), 900);
}
