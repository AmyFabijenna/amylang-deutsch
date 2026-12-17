/* ════════════════════════════════════════════════════════════════════════
   LEISTE auf jeder Übungsseite (wird mit dieser Datei automatisch überall eingebaut)
   Schneeflocken-Obsidian mit feiner Goldrahmung, dreigeteilt:
     Alle Übungen  -> daf/index.html      (eine Ebene über dem Ordner interdaf)
     Startseite    -> index.html          (zwei Ebenen höher)
     Merken        -> persönliche Sammlung der Lernenden (nur im Browser gespeichert,
                      dieselbe Sammlung wie „Meine Sammlung“ auf daf/index.html)
   Die Ziele werden vom Speicherort dieser Datei aus berechnet – sie stimmen auf jeder Seite.
   ════════════════════════════════════════════════════════════════════════ */
(function(){
"use strict";
if(window.__alLeiste) return;
window.__alLeiste = true;

var skript = document.currentScript;
var basis = skript && skript.src ? skript.src : location.href;
var URL_UEBUNGEN, URL_START;
try{
  URL_UEBUNGEN = new URL("../index.html", basis).href;     // daf/index.html
  URL_START    = new URL("../../index.html", basis).href;  // Startseite
}catch(e){ URL_UEBUNGEN = "../index.html"; URL_START = "../../index.html"; }
var SK = "amy-daf-sammlung", STD = "Meine Übungen";

var datei = decodeURIComponent(location.pathname.split("/").pop() || "");
var mH = location.pathname.match(/\/daf\/(interdaf\/(?:[^\/]+\/)?[^\/]+\.html?)$/i);
var H = mH ? decodeURIComponent(mH[1]) : "";   // z. B. interdaf/negation.html oder interdaf/kapitel/…

var GR = [
  ["schwer","😓","Ist schwer für mich"],
  ["hue","📌","Hausübung"],
  ["wdh","🔁","Will ich wiederholen"],
  ["pruef","🎯","Prüfung / Schularbeit"],
  ["spass","😊","Macht mir Spaß"],
  ["nach","📚","Zum Nachschlagen"]
];
var ST = ["noch ohne Sterne","fällt mir noch schwer","wird schon besser","kann ich gut!"];

function lade(){
  var d;
  try{ d = JSON.parse(localStorage.getItem(SK) || "null"); }catch(e){ d = null; }
  if(!d || typeof d !== "object") d = {};
  if(!Array.isArray(d.ordner) || !d.ordner.length) d.ordner = [STD];
  if(!d.items || typeof d.items !== "object") d.items = {};
  if(!d.ui || typeof d.ui !== "object") d.ui = {};
  d.v = 1;
  return d;
}
function speichere(d){ try{ localStorage.setItem(SK, JSON.stringify(d)); return true; }catch(e){ return false; } }
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function titel(){ return ((document.title || datei).split("|")[0].trim()).slice(0, 200); }

/* Öffnen merken (für „zuletzt geöffnet“ in der Sammlung) */
if(H){ var d0 = lade(); if(d0.items[H]){ d0.items[H].o = Date.now(); speichere(d0); } }

/* ── feine Linien-Symbole in Gold ── */
var SVG = 'viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
var IC_LISTE = '<svg ' + SVG + '><path d="M7.5 5.5h8.5M7.5 10h8.5M7.5 14.5h8.5"/><path d="M4 4.7l.8.8-.8.8-.8-.8z M4 9.2l.8.8-.8.8-.8-.8z M4 13.7l.8.8-.8.8-.8-.8z" fill="currentColor" stroke-width=".6"/></svg>';
var IC_START = '<svg ' + SVG + '><circle cx="10" cy="10" r="7.4"/><path d="M6.9 13.4L10 6.3l3.1 7.1M8 10.9h4"/></svg>';
var IC_STERN = '<svg ' + SVG + '><path class="al-sternform" d="M10 2.9l2.05 4.3 4.65.6-3.4 3.2.85 4.65L10 13.4l-4.15 2.25.85-4.65-3.4-3.2 4.65-.6z"/></svg>';

var CSS =
"#al-zurueck{all:initial;display:block;width:100%;flex:0 0 100%;order:-1;grid-column:1/-1;box-sizing:border-box;padding:10px 8px 6px;position:relative;z-index:900;" +
  "font-family:'Lexend',system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.4;color:#1d1b22;text-align:center;}" +
"#al-zurueck *{box-sizing:border-box;}" +
"#al-zurueck .al-band{position:relative;display:inline-flex;align-items:stretch;max-width:100%;border-radius:999px;padding:1px;" +
  "background:linear-gradient(110deg,#6e4c10 0%,#c9a24a 18%,#fff1c4 34%,#b8892c 50%,#f3dc98 68%,#8f6317 84%,#d9b355 100%);" +
  "box-shadow:0 8px 22px rgba(20,18,26,.28),0 0 14px rgba(184,137,44,.22);}" +
"#al-zurueck .al-stein{display:flex;align-items:stretch;border-radius:999px;overflow:hidden;position:relative;" +
  "background:" +
    "radial-gradient(ellipse 9px 6px at 9% 32%,rgba(214,210,204,.42),transparent 70%)," +
    "radial-gradient(ellipse 6px 8px at 23% 74%,rgba(200,196,190,.30),transparent 70%)," +
    "radial-gradient(ellipse 11px 7px at 41% 22%,rgba(226,222,216,.34),transparent 72%)," +
    "radial-gradient(ellipse 7px 5px at 57% 80%,rgba(210,206,200,.36),transparent 70%)," +
    "radial-gradient(ellipse 10px 7px at 73% 38%,rgba(220,216,210,.30),transparent 72%)," +
    "radial-gradient(ellipse 6px 6px at 88% 70%,rgba(206,202,196,.38),transparent 70%)," +
    "radial-gradient(circle at 16% 58%,rgba(255,255,255,.55) 0 .8px,transparent 1.6px)," +
    "radial-gradient(circle at 34% 46%,rgba(255,255,255,.45) 0 .7px,transparent 1.5px)," +
    "radial-gradient(circle at 65% 18%,rgba(255,255,255,.5) 0 .8px,transparent 1.6px)," +
    "radial-gradient(circle at 81% 54%,rgba(255,255,255,.45) 0 .7px,transparent 1.5px)," +
    "linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.07) 44%,rgba(255,255,255,0) 58%)," +
    "linear-gradient(160deg,#0b0b10 0%,#16161c 40%,#24232b 55%,#111116 75%,#060609 100%);" +
  "box-shadow:inset 0 0 0 1px rgba(255,236,180,.16),inset 0 1px 0 rgba(255,255,255,.08);}" +
"#al-zurueck .al-teil{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:8px 18px;position:relative;" +
  "color:#e3c46e;font-family:inherit;font-size:13px;font-weight:500;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;" +
  "transition:background .25s ease,color .25s ease;-webkit-tap-highlight-color:transparent;}" +
"#al-zurueck .al-teil + .al-teil::before{content:'';position:absolute;left:0;top:22%;bottom:22%;width:1px;" +
  "background:linear-gradient(180deg,transparent,rgba(233,207,138,.85),transparent);}" +
"#al-zurueck .al-teil span{background:linear-gradient(110deg,#c9a24a 0%,#fff1c4 45%,#d8b25a 62%,#b48a30 100%);" +
  "-webkit-background-clip:text;background-clip:text;color:transparent;}" +
"#al-zurueck .al-teil svg{flex-shrink:0;filter:drop-shadow(0 0 3px rgba(233,207,138,.25));}" +
"#al-zurueck .al-teil:hover,#al-zurueck .al-teil:focus-visible{background:radial-gradient(ellipse at 50% 120%,rgba(233,207,138,.22),transparent 70%);color:#fff1c4;}" +
"#al-zurueck .al-teil:focus-visible{outline:1px solid rgba(255,241,196,.7);outline-offset:-3px;border-radius:999px;}" +
"#al-zurueck .al-teil.gemerkt .al-sternform{fill:url(#al-gold);stroke:#fff1c4;}" +
"#al-zurueck .al-teil.gemerkt svg{filter:drop-shadow(0 0 5px rgba(255,226,140,.65));}" +
"#al-zurueck .al-teil.blitz svg{animation:al-blitz .7s ease;}" +
"@keyframes al-blitz{0%{transform:scale(1);}40%{transform:scale(1.35) rotate(-12deg);}100%{transform:scale(1);}}" +
/* Notiz-Fenster */
"#al-zurueck .al-box{position:absolute;top:calc(100% + 4px);left:50%;transform:translateX(-50%);width:min(380px,calc(100vw - 20px));" +
  "max-height:calc(100vh - 90px);overflow:auto;text-align:left;border-radius:20px;padding:1px;" +
  "background:linear-gradient(110deg,#6e4c10,#d9b355 30%,#fff1c4 50%,#c9a24a 70%,#8f6317);box-shadow:0 22px 50px rgba(20,18,26,.35);}" +
"#al-zurueck .al-innen{border-radius:19px;background:linear-gradient(170deg,#fffdf8 0%,#fbf6ee 100%);overflow:hidden;}" +
"#al-zurueck .al-kopf{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;color:#f3dc98;font-size:13px;letter-spacing:.08em;text-transform:uppercase;" +
  "background:radial-gradient(ellipse 8px 5px at 15% 40%,rgba(214,210,204,.3),transparent 70%),radial-gradient(ellipse 9px 6px at 70% 60%,rgba(214,210,204,.25),transparent 70%),linear-gradient(160deg,#0b0b10,#22212a 55%,#08080b);}" +
"#al-zurueck .al-x{all:unset;cursor:pointer;color:#e3c46e;font-size:17px;line-height:1;padding:2px 4px;}" +
"#al-zurueck .al-koerper{padding:6px 16px 14px;}" +
"#al-zurueck .al-titel{font-size:14.5px;font-weight:600;margin:6px 0 2px;color:#1d1b22;}" +
"#al-zurueck .al-lbl{font-size:13px;font-weight:600;margin:11px 0 6px;color:#1d1b22;}" +
"#al-zurueck .al-chips{display:flex;flex-wrap:wrap;gap:6px;}" +
"#al-zurueck .al-chip{all:unset;cursor:pointer;font-family:inherit;font-size:12.5px;color:#2a2730;background:#fff;border:1px solid rgba(184,137,44,.4);border-radius:999px;padding:4px 10px;}" +
"#al-zurueck .al-chip.on{background:linear-gradient(135deg,#a97e22 0%,#e6c76e 40%,#fff3c9 55%,#d3ab48 72%,#9a6f1c 100%);border-color:rgba(143,99,23,.6);color:#241d0e;font-weight:600;}" +
"#al-zurueck textarea{display:block;width:100%;font-family:inherit;font-size:14.5px;line-height:1.45;color:#1d1b22;background:#fff;border:1px solid rgba(184,137,44,.45);border-radius:12px;padding:8px 11px;resize:vertical;outline:none;}" +
"#al-zurueck textarea:focus{border-color:#b8892c;box-shadow:0 0 0 3px rgba(184,137,44,.15);}" +
"#al-zurueck .al-st{display:flex;align-items:center;gap:8px;}" +
"#al-zurueck .al-st button{all:unset;cursor:pointer;font-size:25px;line-height:1;color:#b8892c;padding:0 1px;font-family:system-ui,sans-serif;}" +
"#al-zurueck .al-st small{font-size:12px;color:#5b555f;}" +
"#al-zurueck .al-fuss{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px;}" +
"#al-zurueck .al-fuss .al-luft{flex:1;}" +
"#al-zurueck .al-ok{all:unset;cursor:pointer;font-family:inherit;font-size:13.5px;font-weight:700;color:#241d0e;border-radius:999px;padding:7px 17px;" +
  "background:linear-gradient(135deg,#a97e22 0%,#e6c76e 40%,#fff3c9 55%,#d3ab48 72%,#9a6f1c 100%);border:1px solid rgba(143,99,23,.6);box-shadow:0 4px 12px rgba(150,110,35,.3);}" +
"#al-zurueck .al-link{font-size:12.5px;color:#8f6317;text-decoration:underline;text-underline-offset:3px;}" +
"#al-zurueck .al-weg{all:unset;cursor:pointer;font-family:inherit;font-size:12px;color:#8a2f43;text-decoration:underline;text-underline-offset:3px;}" +
"#al-zurueck .al-ordner{font-size:12px;color:#5b555f;margin-top:8px;}" +
"@media (max-width:480px){#al-zurueck{padding:8px 4px 4px;}#al-zurueck .al-teil{padding:8px 11px;gap:6px;font-size:12px;letter-spacing:.04em;}}" +
"@media (max-width:360px){#al-zurueck .al-teil{padding:8px 8px;letter-spacing:0;text-transform:none;font-size:12.5px;}}" +
"#al-zurueck.al-fix{position:fixed;top:0;left:0;right:0;width:auto;pointer-events:none;}#al-zurueck.al-fix .al-band,#al-zurueck.al-fix .al-box{pointer-events:auto;}" +
"@media print{#al-zurueck{display:none!important;}}";

function baue(){
  if(document.getElementById("al-zurueck")) return;
  var hier = location.href.split("#")[0].split("?")[0];
  if(hier === URL_UEBUNGEN || hier === URL_START) return;
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var nav = document.createElement("nav");
  nav.id = "al-zurueck";
  nav.setAttribute("aria-label", "Navigation");
  var anzeige = getComputedStyle(document.body).display;
  if(anzeige === "flex" || anzeige === "grid" || anzeige === "inline-flex") nav.className = "al-fix";
  document.body.insertBefore(nav, document.body.firstChild);

  var offen = false, gr = {}, s = 0;

  function zeichne(blitz){
    var it = H ? lade().items[H] : null;
    var notizAlt = nav.querySelector("textarea") ? nav.querySelector("textarea").value : null;
    var html = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="al-gold" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#b8892c"/><stop offset=".5" stop-color="#fff1c4"/><stop offset="1" stop-color="#c9a24a"/></linearGradient></defs></svg>' +
      '<div class="al-band"><div class="al-stein">' +
      '<a class="al-teil" href="' + URL_UEBUNGEN + '">' + IC_LISTE + '<span>Alle Übungen</span></a>' +
      '<a class="al-teil" href="' + URL_START + '">' + IC_START + '<span>Startseite</span></a>';
    if(H) html += '<button type="button" class="al-teil' + (it ? ' gemerkt' : '') + (blitz ? ' blitz' : '') + '" data-a="merk" aria-expanded="' + offen + '" title="' +
        (it ? 'In deiner Sammlung – Notiz ansehen oder ändern' : 'Diese Übung in meine Sammlung aufnehmen') + '">' + IC_STERN + '<span>' + (it ? 'Gemerkt' : 'Merken') + '</span></button>';
    html += '</div></div>';

    if(offen && H){
      html += '<div class="al-box" role="dialog" aria-label="Meine Sammlung"><div class="al-innen">' +
        '<div class="al-kopf"><span>' + (it ? '★ In deiner Sammlung' : '☆ In meine Sammlung') + '</span><button type="button" class="al-x" data-a="zu" aria-label="Schließen">✕</button></div>' +
        '<div class="al-koerper"><div class="al-titel">' + esc(titel()) + '</div>' +
        '<div class="al-lbl">Warum ist diese Übung wichtig für dich?</div><div class="al-chips">';
      GR.forEach(function(g){ html += '<button type="button" class="al-chip' + (gr[g[0]] ? ' on' : '') + '" data-g="' + g[0] + '" aria-pressed="' + !!gr[g[0]] + '">' + g[1] + ' ' + g[2] + '</button>'; });
      html += '</div><div class="al-lbl">Deine Notiz <span style="font-weight:400;color:#5b555f">(freiwillig)</span></div>' +
        '<textarea rows="3" maxlength="600" placeholder="z. B. Hilft mir bei der Wortstellung. Teil 2 noch einmal üben."></textarea>' +
        '<div class="al-lbl">Wie gut kannst du das schon?</div><div class="al-st">';
      for(var i = 1; i <= 3; i++) html += '<button type="button" data-s="' + i + '" aria-label="' + i + ' von 3 Sternen – ' + ST[i] + '">' + (i <= s ? '★' : '☆') + '</button>';
      html += '<small>' + ST[s] + '</small></div>' +
        (it ? '<div class="al-ordner">📁 ' + esc(it.f) + '</div>' : '') +
        '<div class="al-fuss"><a class="al-link" href="' + URL_UEBUNGEN + '#sammlung">Meine Sammlung ansehen</a><span class="al-luft"></span>' +
        (it ? '<button type="button" class="al-weg" data-a="weg">entfernen</button>' : '') +
        '<button type="button" class="al-ok" data-a="ok">★ Speichern</button></div></div></div></div>';
    }
    nav.innerHTML = html;
    var ta = nav.querySelector("textarea");
    if(ta) ta.value = (notizAlt !== null) ? notizAlt : (it ? it.n || "" : "");
  }

  function oeffne(){
    var it = lade().items[H];
    gr = {}; (it && Array.isArray(it.l) ? it.l : []).forEach(function(k){ gr[k] = true; });
    s = (it && [0,1,2,3].indexOf(it.s) >= 0) ? it.s : 0;
    offen = true;
    nav.innerHTML = "";
    zeichne();
  }
  function schliesse(){ offen = false; zeichne(); }

  nav.addEventListener("click", function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    var a = b.getAttribute("data-a");
    if(a === "merk") return offen ? schliesse() : oeffne();
    if(a === "zu") return schliesse();
    if(b.hasAttribute("data-g")){ var k = b.getAttribute("data-g"); gr[k] = !gr[k]; return zeichne(); }
    if(b.hasAttribute("data-s")){ var v = +b.getAttribute("data-s"); s = (s === v) ? v - 1 : v; return zeichne(); }
    if(a === "weg"){ var dw = lade(); delete dw.items[H]; speichere(dw); offen = false; return zeichne(); }
    if(a === "ok"){
      var d = lade(), alt = d.items[H];
      var f = (alt && alt.f) ? alt.f : ((d.ui.letzter && d.ordner.indexOf(d.ui.letzter) >= 0) ? d.ui.letzter : d.ordner[0]);
      if(d.ordner.indexOf(f) < 0) d.ordner.push(f);
      d.items[H] = {
        f: f, n: nav.querySelector("textarea").value.trim().slice(0, 600),
        l: GR.map(function(g){ return g[0]; }).filter(function(k){ return gr[k]; }),
        s: s, a: alt ? alt.a : Date.now(), o: Date.now(),
        t: (alt && alt.t) ? alt.t : titel(), em: (alt && alt.em) ? alt.em : "📄"
      };
      if(!speichere(d)){ alert("In diesem Browser kann gerade nichts gespeichert werden (z. B. im privaten Fenster)."); return; }
      offen = false; nav.innerHTML = ""; zeichne(!alt);
    }
  });
  document.addEventListener("click", function(ev){ if(offen && ev.target.isConnected && !nav.contains(ev.target)) schliesse(); });
  document.addEventListener("keydown", function(ev){ if(ev.key === "Escape" && offen) schliesse(); });
  window.addEventListener("storage", function(ev){ if(ev.key === SK && !offen) zeichne(); });
  zeichne();

}

if(document.body) baue();
else document.addEventListener("DOMContentLoaded", baue);
})();

/* Passwort-Schleuse für alle Übungsseiten im Ordner interdaf – mit Monatspasswörtern.
   Die Passwörter stehen hier nur als verschlüsselter Fingerabdruck (SHA-256),
   niemand kann sie aus dieser Datei herauslesen.
   Am 1. jedes Monats gilt automatisch das neue Passwort; wer noch das alte hat,
   wird wieder gefragt. Gibt es für einen Monat keinen Eintrag, gilt der letzte. */
(function () {
  var PASSWOERTER = {
    "2026-10": "6815f3c300383519de8e437497e2c3e97852fe8d717a5419d5aafb00cb43c494",
    "2026-11": "64f29c9ba3ea53e9fddd5525969c8d653362a49f486483d4085311cdcaef3308",
    "2026-12": "b60c993b9ff62a6c10246ce59b14f7a089a702ca021522531a6a6992c8ded96b",
    "2027-01": "1b4c9133da73a711322404314402765ab0d23fd362a167d6f0c65bb215113d94",
    "2027-02": "98a4f7655958a385a0667bad61bac1b10f31df5f39eb57e06527dc1949acaf18",
    "2027-03": "06a4b0444ae1e6183e2e344f1dd1159373f6f2168213fe4d729b98d2079a17cc",
    "2027-04": "ed395599934e1cea771ff87b7296da2d0e0dea998610cfff6fb4ac6780afcc9e",
    "2027-05": "0b92634241a6e3859dfacff28f35c7a9b286ea35b8c2c1994de3c18abd5b3cc9",
    "2027-06": "f46b54b43c684b109d5356e48ec582b0659ceacb5e3e8f7e0133f97e7d9d7af1",
    "2027-07": "3ff468f75b48c2b419051676615aafd4c82862337c9b0ee77cedb2eeebf92232",
    "2027-08": "cfe33ee427523d0a0f82c3d0daa57f14f8c4fcbc356a73802ee279b7c3d2bcf2",
    "2027-09": "75d032b940a5cfa8d0ec0c472e874156392ead6d1cb7c03bf6ea7fb14bb3700f",
    "2027-10": "ef56f6725200005f77c6c0306228d004c136ce7a6cb6e423d6385d8acf4c4abc",
    "2027-11": "98a9c7c855a6677582a3ef80e35ad3fc852f203ff0c6cd4c423ec1faa4c1c433",
    "2027-12": "e8298542358283d3f0957aefe5a81a246b3adf1abdd00dfb5b7f64bb0ba29296"
  };
  var SCHLUESSEL = "interdaf-zugang";

  function aktuellerFingerabdruck() {
    var d = new Date();
    var jetzt = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
    var monate = Object.keys(PASSWOERTER).sort();
    var gueltig = monate[0];
    for (var i = 0; i < monate.length; i++) { if (monate[i] <= jetzt) gueltig = monate[i]; }
    return PASSWOERTER[gueltig];
  }
  var SOLL = aktuellerFingerabdruck();

  function freigegeben() {
    try { return localStorage.getItem(SCHLUESSEL) === SOLL; } catch (e) { return false; }
  }
  if (freigegeben()) return;

  function fingerabdruck(text) {
    var daten = new TextEncoder().encode(text.trim().toLowerCase());
    return crypto.subtle.digest("SHA-256", daten).then(function (puffer) {
      return Array.from(new Uint8Array(puffer)).map(function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    });
  }

  var html = document.documentElement;
  html.classList.add("pw-gesperrt");

  var schrift = document.createElement("link");
  schrift.rel = "stylesheet";
  schrift.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600&display=swap";
  document.head.appendChild(schrift);

  var stil = document.createElement("style");
  stil.textContent =
    "html.pw-gesperrt body > *:not(#pw-schleuse){display:none !important}" +
    "html.pw-gesperrt body{overflow:hidden}" +
    "#pw-schleuse{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;" +
    "padding:16px;background:linear-gradient(160deg,#e9eef2 0%,#e6ecea 55%,#ece8f0 100%);font-family:'Lexend',system-ui,sans-serif}" +
    "#pw-schleuse .pw-karte{background:#fff;border-radius:24px;padding:38px 28px;max-width:420px;width:100%;" +
    "box-shadow:0 12px 34px rgba(36,58,82,.14);text-align:center;color:#1b1b1b}" +
    "#pw-schleuse .pw-symbol{width:64px;height:64px;margin:0 auto 18px;border-radius:50%;background:#2e6f73;" +
    "display:flex;align-items:center;justify-content:center}" +
    "#pw-schleuse h1{font-size:1.6rem;font-weight:600;color:#2f4a68;margin:0 0 10px}" +
    "#pw-schleuse p{font-size:1.08rem;line-height:1.55;margin:0 0 22px;color:#2b2b2b}" +
    "#pw-schleuse input{width:100%;box-sizing:border-box;font:inherit;font-size:1.2rem;padding:14px 16px;" +
    "border:2px solid #c8d2da;border-radius:14px;outline:none;text-align:center;color:#1b1b1b;background:#fafbfc}" +
    "#pw-schleuse input:focus{border-color:#2e6f73}" +
    "#pw-schleuse button{margin-top:14px;width:100%;font:inherit;font-size:1.15rem;font-weight:500;padding:14px;" +
    "border:none;border-radius:14px;background:#2e6f73;color:#fff;cursor:pointer}" +
    "#pw-schleuse button:hover{background:#265e62}" +
    "#pw-schleuse .pw-fehler{min-height:1.5em;margin-top:14px;font-size:1rem;color:#6a4878}";
  document.head.appendChild(stil);

  function schleuseBauen() {
    var box = document.createElement("div");
    box.id = "pw-schleuse";
    box.innerHTML =
      '<form class="pw-karte" autocomplete="off">' +
        '<div class="pw-symbol"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/>' +
        '<path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg></div>' +
        '<h1>Übungsbereich</h1>' +
        '<p>Bitte gib das Passwort dieses Monats ein, das du im Unterricht bekommen hast.</p>' +
        '<input type="password" aria-label="Passwort" placeholder="Passwort">' +
        '<button type="submit">Öffnen</button>' +
        '<div class="pw-fehler" aria-live="polite"></div>' +
      '</form>';
    document.body.appendChild(box);

    var form = box.querySelector("form");
    var feld = box.querySelector("input");
    var fehler = box.querySelector(".pw-fehler");
    feld.focus();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      fingerabdruck(feld.value).then(function (wert) {
        if (wert === SOLL) {
          try { localStorage.setItem(SCHLUESSEL, SOLL); } catch (err) {}
          box.remove();
          html.classList.remove("pw-gesperrt");
        } else {
          fehler.textContent = "Das stimmt leider nicht – vielleicht gilt schon das Passwort des neuen Monats?";
          feld.value = "";
          feld.focus();
        }
      });
    });
  }

  if (document.body) schleuseBauen();
  else document.addEventListener("DOMContentLoaded", schleuseBauen);
})();
