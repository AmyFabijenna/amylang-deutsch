/* ════════════════════════════════════════════════════════════════════════
   Amy Lang Deutsch-Training · Merkzettel auf den Übungsseiten
   Zeigt unten links an, ob die Übung in der persönlichen Sammlung ist,
   samt eigener Notiz – und erlaubt Merken/Ändern direkt in der Übung.
   Nutzt dieselbe Sammlung wie daf/index.html (nur im Browser gespeichert).
   Einbinden: <script src="sammlung.js" defer></script>
   ════════════════════════════════════════════════════════════════════════ */
(function(){
"use strict";
if(window.__amySammlung) return;
window.__amySammlung = true;

var SK = "amy-daf-sammlung", STD = "Meine Übungen";
var teile = location.pathname.split("/");
var datei = decodeURIComponent(teile.pop() || "");
if(teile.pop() !== "interdaf" || !/\.html?$/i.test(datei)) return;
var H = "interdaf/" + datei;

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
function titel(){
  var t = (document.title || datei).split("|")[0].trim();
  return t.slice(0, 200);
}

/* Öffnen merken */
(function(){ var d = lade(); if(d.items[H]){ d.items[H].o = Date.now(); speichere(d); } })();

function baue(){
  var css = document.createElement("style");
  css.textContent =
  "#amys{position:fixed;left:12px;bottom:12px;z-index:800;font-family:'Lexend',system-ui,-apple-system,'Segoe UI',sans-serif;font-size:15px;line-height:1.45;color:#1d1b22;}" +
  "#amys *{box-sizing:border-box;}" +
  "#amys .a-pill{display:inline-flex;align-items:center;gap:7px;font:inherit;font-size:.9rem;font-weight:600;color:#241d0e;cursor:pointer;" +
    "background:linear-gradient(135deg,#a97e22 0%,#e6c76e 40%,#fff3c9 55%,#d3ab48 72%,#9a6f1c 100%);border:1.5px solid rgba(143,99,23,.6);" +
    "border-radius:999px;padding:7px 14px;box-shadow:0 6px 18px rgba(38,38,52,.22),inset 0 1px 0 rgba(255,255,255,.6);}" +
  "#amys .a-pill.leer{background:rgba(255,255,255,.96);color:#5a420f;}" +
  "#amys .a-pill.klein{padding:6px 10px;}" +
  "#amys .a-box{width:min(340px,calc(100vw - 24px));max-height:calc(100vh - 30px);overflow:auto;background:linear-gradient(165deg,#fff,#fff8f9);" +
    "border:2.5px solid #8f6317;border-radius:20px;padding:14px 16px 12px;box-shadow:0 18px 44px rgba(20,18,26,.3),0 0 18px rgba(184,137,44,.3);}" +
  "#amys .a-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:600;font-size:.98rem;}" +
  "#amys .a-x{background:none;border:none;font-size:1.2rem;cursor:pointer;color:#5b555f;padding:2px 6px;line-height:1;}" +
  "#amys .a-lbl{font-size:.84rem;font-weight:600;margin:10px 0 5px;}" +
  "#amys .a-chips{display:flex;flex-wrap:wrap;gap:5px;}" +
  "#amys .a-chip{font:inherit;font-size:.8rem;background:#fff;border:1.5px solid rgba(184,137,44,.38);border-radius:999px;padding:3px 9px;cursor:pointer;color:#2a2730;}" +
  "#amys .a-chip.on{background:linear-gradient(135deg,#a97e22 0%,#e6c76e 40%,#fff3c9 55%,#d3ab48 72%,#9a6f1c 100%);border-color:rgba(143,99,23,.55);color:#241d0e;font-weight:600;}" +
  "#amys textarea{width:100%;font:inherit;font-size:.94rem;border:1.5px solid rgba(184,137,44,.4);border-radius:12px;padding:8px 10px;resize:vertical;outline:none;background:#fff;color:#1d1b22;}" +
  "#amys textarea:focus{border-color:#b8892c;box-shadow:0 0 0 3px rgba(184,137,44,.15);}" +
  "#amys .a-st{display:flex;align-items:center;gap:8px;}" +
  "#amys .a-st button{background:none;border:none;cursor:pointer;font-size:1.5rem;line-height:1;color:#b8892c;padding:0 1px;font-family:system-ui,sans-serif;}" +
  "#amys .a-st span{font-size:.8rem;color:#5b555f;}" +
  "#amys .a-fuss{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;flex-wrap:wrap;}" +
  "#amys .a-ok{font:inherit;font-size:.9rem;font-weight:700;color:#241d0e;cursor:pointer;border-radius:999px;padding:7px 16px;" +
    "background:linear-gradient(135deg,#a97e22 0%,#e6c76e 40%,#fff3c9 55%,#d3ab48 72%,#9a6f1c 100%);border:1.5px solid rgba(143,99,23,.6);}" +
  "#amys .a-link{font-size:.82rem;color:#8f6317;text-decoration:underline;text-underline-offset:3px;}" +
  "#amys .a-weg{font:inherit;font-size:.78rem;background:none;border:none;color:#8a2f43;cursor:pointer;text-decoration:underline;padding:0;}" +
  "#amys .a-info{font-size:.8rem;color:#5b555f;margin-top:6px;}" +
  "@media print{#amys{display:none!important;}}";
  document.head.appendChild(css);

  var w = document.createElement("div");
  w.id = "amys";
  document.body.appendChild(w);

  var offen = false, klein = false, gr = {}, s = 0;
  try{ klein = sessionStorage.getItem("amys-klein") === "1"; }catch(e){}

  function zeichne(){
    var d = lade(), it = d.items[H];
    if(!offen){
      if(klein){
        w.innerHTML = '<button type="button" class="a-pill klein' + (it ? '' : ' leer') + '" data-a="auf" title="Meine Sammlung" aria-label="Meine Sammlung öffnen">' + (it ? '★' : '☆') + '</button>';
      } else if(it){
        w.innerHTML = '<button type="button" class="a-pill" data-a="auf">★ In meiner Sammlung' + (it.n ? ' · 📝 Notiz' : '') + '</button>';
      } else {
        w.innerHTML = '<button type="button" class="a-pill leer" data-a="auf">☆ Merken</button>';
      }
      return;
    }
    var html = '<div class="a-box" role="dialog" aria-label="Meine Sammlung">' +
      '<div class="a-kopf"><span>' + (it ? '★ In deiner Sammlung' : '☆ In meine Sammlung') + '</span>' +
      '<button type="button" class="a-x" data-a="zu" aria-label="Schließen">✕</button></div>' +
      '<div class="a-lbl">Warum ist die Übung wichtig für dich?</div><div class="a-chips">';
    GR.forEach(function(g){ html += '<button type="button" class="a-chip' + (gr[g[0]] ? ' on' : '') + '" data-g="' + g[0] + '">' + g[1] + ' ' + g[2] + '</button>'; });
    html += '</div><div class="a-lbl">Deine Notiz</div><textarea rows="3" maxlength="600" placeholder="z. B. Teil 2 noch einmal üben."></textarea>' +
      '<div class="a-lbl">Wie gut kannst du das schon?</div><div class="a-st">';
    for(var i = 1; i <= 3; i++) html += '<button type="button" data-s="' + i + '" aria-label="' + i + ' von 3 Sternen – ' + ST[i] + '">' + (i <= s ? '★' : '☆') + '</button>';
    html += '<span>' + ST[s] + '</span></div>';
    if(it) html += '<div class="a-info">📁 ' + esc(it.f) + '</div>';
    html += '<div class="a-fuss"><a class="a-link" href="../index.html#sammlung">Alle meine Übungen →</a>' +
      (it ? '<button type="button" class="a-weg" data-a="weg">entfernen</button>' : '') +
      '<button type="button" class="a-ok" data-a="ok">★ Speichern</button></div></div>';
    var notiz = w.querySelector("textarea") ? w.querySelector("textarea").value : (it ? it.n || "" : "");
    w.innerHTML = html;
    w.querySelector("textarea").value = notiz;
  }

  function oeffne(){
    var it = lade().items[H];
    gr = {}; (it && Array.isArray(it.l) ? it.l : []).forEach(function(k){ gr[k] = true; });
    s = it && [0,1,2,3].indexOf(it.s) >= 0 ? it.s : 0;
    offen = true; klein = false;
    try{ sessionStorage.removeItem("amys-klein"); }catch(e){}
    w.innerHTML = "";
    zeichne();
  }

  w.addEventListener("click", function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    var a = b.getAttribute("data-a");
    if(a === "auf") return oeffne();
    if(a === "zu"){
      offen = false;
      if(!lade().items[H]){ klein = true; try{ sessionStorage.setItem("amys-klein","1"); }catch(e){} }
      return zeichne();
    }
    if(b.hasAttribute("data-g")){ var k = b.getAttribute("data-g"); gr[k] = !gr[k]; return zeichne(); }
    if(b.hasAttribute("data-s")){ var v = +b.getAttribute("data-s"); s = (s === v) ? v - 1 : v; return zeichne(); }
    if(a === "weg"){
      var d0 = lade(); delete d0.items[H]; speichere(d0);
      offen = false; return zeichne();
    }
    if(a === "ok"){
      var d = lade(), alt = d.items[H];
      var f = alt && alt.f ? alt.f : (d.ui.letzter && d.ordner.indexOf(d.ui.letzter) >= 0 ? d.ui.letzter : d.ordner[0]);
      if(d.ordner.indexOf(f) < 0) d.ordner.push(f);
      d.items[H] = {
        f: f,
        n: w.querySelector("textarea").value.trim().slice(0, 600),
        l: GR.map(function(g){ return g[0]; }).filter(function(k){ return gr[k]; }),
        s: s, a: alt ? alt.a : Date.now(), o: Date.now(),
        t: alt && alt.t ? alt.t : titel(), em: alt && alt.em ? alt.em : "📄"
      };
      if(!speichere(d)){ alert("In diesem Browser kann gerade nichts gespeichert werden (z. B. im privaten Fenster)."); return; }
      offen = false; zeichne();
    }
  });
  document.addEventListener("keydown", function(ev){ if(ev.key === "Escape" && offen){ offen = false; zeichne(); } });
  window.addEventListener("storage", function(ev){ if(ev.key === SK && !offen) zeichne(); });
  zeichne();
}

if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", baue);
else baue();
})();
