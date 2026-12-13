/**
 * Savora photo scanner: a private proxy between the Savora app and Google Gemini.
 *
 * Setup (once):
 *   1. Project Settings (gear icon) > Script Properties > Add property
 *        GEMINI_KEY = your key from aistudio.google.com
 *   2. Deploy > New deployment > type "Web app"
 *        Execute as: Me    Who has access: Anyone
 *   3. Copy the Web app URL into SCANNER_CONFIG.url in index.html.
 *
 * Optional Script Properties:
 *   GEMINI_MODEL   model to try first (otherwise the FALLBACK_MODELS list is used in order)
 *   DAILY_CAP      most scans per day for everyone together (default 60)
 *   WEEKLY_DEVICE  most scans per device per 7 days (default 10, the Pro limit)
 *
 * The key never leaves this script. Photos are sent to Gemini and not stored here.
 */

var FALLBACK_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash",
  "gemini-flash-latest",
  "gemini-flash-lite-latest"
];
var TIME_BUDGET_MS = 55000; // stop trying more models after this, so the app is never left hanging

function doPost(e) {
  try {
    var req = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var key = props.getProperty("GEMINI_KEY");
    if (!key) return reply({ ok: false, error: "not_configured" });

    var catalog = req.catalog || [];
    if (!req.image || !catalog.length) return reply({ ok: false, error: "bad_request" });
    if (req.image.length > 4 * 1024 * 1024) return reply({ ok: false, error: "too_big" });

    var device = String(req.device || "unknown").slice(0, 64);
    var limit = checkLimits(props, device);
    if (limit) return reply({ ok: false, error: limit });

    var ids = catalog.map(function (c) { return String(c.id); });
    var list = catalog.map(function (c) { return c.id + ": " + c.name; }).join("\n");
    var prompt =
      "You are looking at a photo of a fridge, pantry, shelf or groceries.\n" +
      "List every food item you can clearly see that matches an entry in this catalog.\n" +
      "Answer only with catalog ids. Skip anything you are unsure of, and skip items not in the catalog.\n\n" +
      "Catalog (id: name):\n" + list;

    var body = {
      contents: [{ parts: [
        { inline_data: { mime_type: req.mime || "image/jpeg", data: req.image } },
        { text: prompt }
      ] }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: "application/json",
        responseSchema: { type: "ARRAY", items: { type: "STRING" } }
      }
    };

    // Try the chosen model first, then fallbacks, so a retired model name doesn't break scanning.
    var models = [props.getProperty("GEMINI_MODEL")].concat(FALLBACK_MODELS)
      .filter(function (m, i, arr) { return m && arr.indexOf(m) === i; });
    var res, code, details = [];
    var started = Date.now();
    for (var m = 0; m < models.length; m++) {
      if (m > 0 && Date.now() - started > TIME_BUDGET_MS) break;
      res = UrlFetchApp.fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" + models[m] + ":generateContent",
        {
          method: "post",
          contentType: "application/json",
          headers: { "x-goog-api-key": key },
          payload: JSON.stringify(body),
          muteHttpExceptions: true
        }
      );
      code = res.getResponseCode();
      if (code === 200) break;
      details.push(models[m] + " " + code + ": " + errorMessage(res.getContentText()).slice(0, 90));
      console.error(details[details.length - 1]);
      if (code === 401 || code === 403) break; // a key problem won't improve with another model
    }

    // A busy or overloaded AI (429 / 5xx) doesn't use up the shared daily allowance.
    if (code !== 429 && code < 500) countDailyScan(props);

    var avgMs = Number(props.getProperty("avg_ms") || 0);
    var detail = details.join(" | ");
    if (code === 429 || code >= 500) return reply({ ok: false, error: "busy", detail: detail, avgMs: avgMs });
    if (code !== 200) return reply({ ok: false, error: "ai_error", detail: detail, avgMs: avgMs });

    // Running average of how long a successful scan takes, so the app can show real wait times.
    var took = Date.now() - started;
    avgMs = avgMs ? Math.round(avgMs * 0.7 + took * 0.3) : took;
    props.setProperty("avg_ms", String(avgMs));

    var data = JSON.parse(res.getContentText());
    var text = data.candidates && data.candidates[0] && data.candidates[0].content &&
      data.candidates[0].content.parts && data.candidates[0].content.parts[0].text;
    var found = [];
    try { found = JSON.parse(text || "[]"); } catch (err) { found = []; }
    var known = {};
    ids.forEach(function (id) { known[id] = true; });
    var seen = {};
    found = found.filter(function (id) {
      if (!known[id] || seen[id]) return false;
      seen[id] = true;
      return true;
    });

    recordDeviceScan(props, device); // only successful scans count toward the weekly limit
    return reply({ ok: true, items: found, avgMs: avgMs, model: models[m] });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "server_error" });
  }
}

// Lets you open the web app URL in a browser to check it is alive.
function doGet() {
  var props = PropertiesService.getScriptProperties();
  return reply({
    ok: true,
    service: "savora-scanner",
    ready: Boolean(props.getProperty("GEMINI_KEY")),
    avgMs: Number(props.getProperty("avg_ms") || 0)
  });
}

/** Returns an error code when a limit is reached, otherwise "". The daily count is added after Gemini answers. */
function checkLimits(props, device) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var now = Date.now();
    var dailyCap = Number(props.getProperty("DAILY_CAP") || 60);
    var weekly = Number(props.getProperty("WEEKLY_DEVICE") || 10);

    var today = Utilities.formatDate(new Date(), "UTC", "yyyy-MM-dd");
    var dayKey = "day_" + today;
    var dayCount = Number(props.getProperty(dayKey) || 0);
    if (dayCount >= dailyCap) return "busy";

    var devKey = "dev_" + device;
    var stamps = JSON.parse(props.getProperty(devKey) || "[]").filter(function (ts) {
      return now - ts < 7 * 24 * 3600 * 1000;
    });
    if (stamps.length >= weekly) return "weekly_limit";

    props.setProperty(devKey, JSON.stringify(stamps));
    cleanupOldDays(props, today);
    return "";
  } finally {
    lock.releaseLock();
  }
}

function todayKey() {
  return "day_" + Utilities.formatDate(new Date(), "UTC", "yyyy-MM-dd");
}

function countDailyScan(props) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var key = todayKey();
    props.setProperty(key, String(Number(props.getProperty(key) || 0) + 1));
  } finally {
    lock.releaseLock();
  }
}

function recordDeviceScan(props, device) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var devKey = "dev_" + device;
    var stamps = JSON.parse(props.getProperty(devKey) || "[]");
    stamps.push(Date.now());
    props.setProperty(devKey, JSON.stringify(stamps));
  } finally {
    lock.releaseLock();
  }
}

function cleanupOldDays(props, today) {
  var all = props.getKeys();
  all.forEach(function (k) {
    if (k.indexOf("day_") === 0 && k !== "day_" + today) props.deleteProperty(k);
  });
}

function errorMessage(text) {
  try { return String(JSON.parse(text).error.message).slice(0, 200); } catch (e) { return String(text).slice(0, 200); }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
