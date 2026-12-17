/* ════════════════════════════════════════════════════════════════════════
   Amy Lang Deutsch-Training · Leiste für die Übungsseiten
   Schneeflocken-Obsidian mit feiner Goldrahmung, dreigeteilt:
   Alle Übungen · Startseite · Merken (persönliche Sammlung)
   „Merken“ nutzt dieselbe Sammlung wie daf/index.html (nur im Browser
   gespeichert, nichts geht an einen Server).
   Einbinden: <script src="sammlung.js" defer></script>
   Eine ältere „Alle Übungen / Startseite“-Leiste wird automatisch ausgeblendet.
   ════════════════════════════════════════════════════════════════════════ */
(function(){
"use strict";
if(window.__amyLeiste) return;
window.__amyLeiste = true;

var URL_UEBUNGEN = "https://amylang.at/daf/index.html";
var URL_START    = "https://amylang.at/index.html";
var SK = "amy-daf-sammlung", STD = "Meine Übungen";

var teile = location.pathname.split("/");
var datei = decodeURIComponent(teile.pop() || "");
var H = (teile.pop() === "interdaf" && /\.html?$/i.test(datei)) ? "interdaf/" + datei : "";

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
"#al-leiste{all:initial;display:block;width:100%;flex:0 0 100%;order:-1;grid-column:1/-1;box-sizing:border-box;padding:10px 8px 6px;position:relative;z-index:900;" +
  "font-family:'Lexend',system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.4;color:#1d1b22;text-align:center;}" +
"#al-leiste *{box-sizing:border-box;}" +
"#al-leiste .al-band{position:relative;display:inline-flex;align-items:stretch;max-width:100%;border-radius:999px;padding:1px;" +
  "background:linear-gradient(110deg,#6e4c10 0%,#c9a24a 18%,#fff1c4 34%,#b8892c 50%,#f3dc98 68%,#8f6317 84%,#d9b355 100%);" +
  "box-shadow:0 8px 22px rgba(20,18,26,.28),0 0 14px rgba(184,137,44,.22);}" +
"#al-leiste .al-stein{display:flex;align-items:stretch;border-radius:999px;overflow:hidden;position:relative;" +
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
"#al-leiste .al-teil{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:8px 18px;position:relative;" +
  "color:#e3c46e;font-family:inherit;font-size:13px;font-weight:500;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;" +
  "transition:background .25s ease,color .25s ease;-webkit-tap-highlight-color:transparent;}" +
"#al-leiste .al-teil + .al-teil::before{content:'';position:absolute;left:0;top:22%;bottom:22%;width:1px;" +
  "background:linear-gradient(180deg,transparent,rgba(233,207,138,.85),transparent);}" +
"#al-leiste .al-teil span{background:linear-gradient(110deg,#c9a24a 0%,#fff1c4 45%,#d8b25a 62%,#b48a30 100%);" +
  "-webkit-background-clip:text;background-clip:text;color:transparent;}" +
"#al-leiste .al-teil svg{flex-shrink:0;filter:drop-shadow(0 0 3px rgba(233,207,138,.25));}" +
"#al-leiste .al-teil:hover,#al-leiste .al-teil:focus-visible{background:radial-gradient(ellipse at 50% 120%,rgba(233,207,138,.22),transparent 70%);color:#fff1c4;}" +
"#al-leiste .al-teil:focus-visible{outline:1px solid rgba(255,241,196,.7);outline-offset:-3px;border-radius:999px;}" +
"#al-leiste .al-teil.gemerkt .al-sternform{fill:url(#al-gold);stroke:#fff1c4;}" +
"#al-leiste .al-teil.gemerkt svg{filter:drop-shadow(0 0 5px rgba(255,226,140,.65));}" +
"#al-leiste .al-teil.blitz svg{animation:al-blitz .7s ease;}" +
"@keyframes al-blitz{0%{transform:scale(1);}40%{transform:scale(1.35) rotate(-12deg);}100%{transform:scale(1);}}" +
/* Notiz-Fenster */
"#al-leiste .al-box{position:absolute;top:calc(100% + 4px);left:50%;transform:translateX(-50%);width:min(380px,calc(100vw - 20px));" +
  "max-height:calc(100vh - 90px);overflow:auto;text-align:left;border-radius:20px;padding:1px;" +
  "background:linear-gradient(110deg,#6e4c10,#d9b355 30%,#fff1c4 50%,#c9a24a 70%,#8f6317);box-shadow:0 22px 50px rgba(20,18,26,.35);}" +
"#al-leiste .al-innen{border-radius:19px;background:linear-gradient(170deg,#fffdf8 0%,#fbf6ee 100%);overflow:hidden;}" +
"#al-leiste .al-kopf{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;color:#f3dc98;font-size:13px;letter-spacing:.08em;text-transform:uppercase;" +
  "background:radial-gradient(ellipse 8px 5px at 15% 40%,rgba(214,210,204,.3),transparent 70%),radial-gradient(ellipse 9px 6px at 70% 60%,rgba(214,210,204,.25),transparent 70%),linear-gradient(160deg,#0b0b10,#22212a 55%,#08080b);}" +
"#al-leiste .al-x{all:unset;cursor:pointer;color:#e3c46e;font-size:17px;line-height:1;padding:2px 4px;}" +
"#al-leiste .al-koerper{padding:6px 16px 14px;}" +
"#al-leiste .al-titel{font-size:14.5px;font-weight:600;margin:6px 0 2px;color:#1d1b22;}" +
"#al-leiste .al-lbl{font-size:13px;font-weight:600;margin:11px 0 6px;color:#1d1b22;}" +
"#al-leiste .al-chips{display:flex;flex-wrap:wrap;gap:6px;}" +
"#al-leiste .al-chip{all:unset;cursor:pointer;font-family:inherit;font-size:12.5px;color:#2a2730;background:#fff;border:1px solid rgba(184,137,44,.4);border-radius:999px;padding:4px 10px;}" +
"#al-leiste .al-chip.on{background:linear-gradient(135deg,#a97e22 0%,#e6c76e 40%,#fff3c9 55%,#d3ab48 72%,#9a6f1c 100%);border-color:rgba(143,99,23,.6);color:#241d0e;font-weight:600;}" +
"#al-leiste textarea{display:block;width:100%;font-family:inherit;font-size:14.5px;line-height:1.45;color:#1d1b22;background:#fff;border:1px solid rgba(184,137,44,.45);border-radius:12px;padding:8px 11px;resize:vertical;outline:none;}" +
"#al-leiste textarea:focus{border-color:#b8892c;box-shadow:0 0 0 3px rgba(184,137,44,.15);}" +
"#al-leiste .al-st{display:flex;align-items:center;gap:8px;}" +
"#al-leiste .al-st button{all:unset;cursor:pointer;font-size:25px;line-height:1;color:#b8892c;padding:0 1px;font-family:system-ui,sans-serif;}" +
"#al-leiste .al-st small{font-size:12px;color:#5b555f;}" +
"#al-leiste .al-fuss{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px;}" +
"#al-leiste .al-fuss .al-luft{flex:1;}" +
"#al-leiste .al-ok{all:unset;cursor:pointer;font-family:inherit;font-size:13.5px;font-weight:700;color:#241d0e;border-radius:999px;padding:7px 17px;" +
  "background:linear-gradient(135deg,#a97e22 0%,#e6c76e 40%,#fff3c9 55%,#d3ab48 72%,#9a6f1c 100%);border:1px solid rgba(143,99,23,.6);box-shadow:0 4px 12px rgba(150,110,35,.3);}" +
"#al-leiste .al-link{font-size:12.5px;color:#8f6317;text-decoration:underline;text-underline-offset:3px;}" +
"#al-leiste .al-weg{all:unset;cursor:pointer;font-family:inherit;font-size:12px;color:#8a2f43;text-decoration:underline;text-underline-offset:3px;}" +
"#al-leiste .al-ordner{font-size:12px;color:#5b555f;margin-top:8px;}" +
"@media (max-width:480px){#al-leiste{padding:8px 4px 4px;}#al-leiste .al-teil{padding:8px 11px;gap:6px;font-size:12px;letter-spacing:.04em;}}" +
"@media (max-width:360px){#al-leiste .al-teil{padding:8px 8px;letter-spacing:0;text-transform:none;font-size:12.5px;}}" +
"@media print{#al-leiste{display:none!important;}}";

function baue(){
  if(document.getElementById("al-leiste")) return;
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var nav = document.createElement("nav");
  nav.id = "al-leiste";
  nav.setAttribute("aria-label", "Navigation");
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

  /* ältere Leiste („Alle Übungen“ / „Startseite“) ausblenden, auch wenn sie später eingefügt wird */
  var MUSTER = /^[^\wÄÖÜäöü]{0,4}\s*(alle übungen|übungsliste|startseite|hauptseite)\s*$/i;
  function alteAusblenden(){
    var links = document.querySelectorAll("a");
    for(var i = 0; i < links.length; i++){
      var a = links[i];
      if(nav.contains(a) || a.__alGeprueft) continue;
      var t = (a.textContent || "").replace(/\s+/g, " ").trim();
      if(!MUSTER.test(t)) continue;
      a.__alGeprueft = true;
      var c = a.parentElement;
      while(c && c !== document.body && c !== document.documentElement){
        var treffer = 0, alle = c.querySelectorAll("a");
        for(var j = 0; j < alle.length; j++) if(MUSTER.test((alle[j].textContent || "").replace(/\s+/g, " ").trim())) treffer++;
        if(treffer >= 2) break;
        c = c.parentElement;
      }
      if(c && c !== document.body && c !== document.documentElement && !c.contains(nav) && (c.textContent || "").replace(/\s+/g, " ").trim().length < 90){
        c.style.setProperty("display", "none", "important");
      }
    }
  }
  alteAusblenden();
  if(window.MutationObserver){
    var mo = new MutationObserver(alteAusblenden);
    mo.observe(document.body, {childList:true, subtree:true});
    setTimeout(function(){ mo.disconnect(); }, 6000);
  }
}

if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", baue);
else baue();
})();
