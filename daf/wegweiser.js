/* ════════════════════════════════════════════════════════════════════════
   ÜBUNGS-WEGWEISER · Mag. Amy Lang · amylang.at
   Man schreibt in eigenen Worten hinein, was schwerfällt – der Wegweiser
   deutet den Text, gibt Tipps, sagt, wie und wie viel man üben soll, und
   listet die passenden Seiten aus der Übungsliste (daf/index.html).

   Neue Übungen erscheinen automatisch: Der Wegweiser liest immer die
   aktuelle Übungsliste. Eigene Tipps und Lieblingsseiten lassen sich unten
   bei PROBLEME ändern (pins = Seiten, die immer zuerst empfohlen werden).

   Einbau:
   · daf/index.html:  <script src="wegweiser.js"></script> vor </body>
     → macht die vorhandene Suchmaske „schlau“.
   · Hauptseite:      <div id="wegweiser"></div> an die gewünschte Stelle
                      und <script src="daf/wegweiser.js"></script> vor </body>
   ════════════════════════════════════════════════════════════════════════ */
(function(){
"use strict";

const WA = "https://wa.me/4368120283291?text=" + encodeURIComponent("Hallo Amy, ich möchte gerne Unterricht buchen!");

/* ── Text vereinheitlichen: klein, ä→ae, ß→ss, Satzzeichen weg ── */
function norm(s){
  return String(s||"").toLowerCase()
    .replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
    .replace(/[„“"'’!?.,;:()\[\]{}«»…–—]/g," ").replace(/\s+/g," ").trim();
}

/* ════════════════════════════════════════════════════════════════════════
   PROBLEME – erkannt werden sie an Wörtern im Text (re, auf vereinheitlichtem Text).
   tipps  = kurze Ratschläge · plan = wie und wie viel üben
   pins   = Seiten, die immer zuerst kommen (Pfad wie in der Übungsliste)
   pick   = welche weiteren Seiten der Liste dazugehören (automatisch)
   ════════════════════════════════════════════════════════════════════════ */
const has = (e, re) => re.test(e._n);
const PROBLEME = [
{ id:"formulieren", em:"🎨", titel:"Besser formulieren",
  re:/formulier|ausdruck|ausdrueck|ausdrucksweise|aufsatz|aufsaetz|texte? (zu )?schreib|schreiben|schreibe|schreibt|nichts ein|langweilig|wiederhol|immer (die )?gleiche|eintoenig|stil\b|erzaehl|nacherzaehl|beschreib|lebendig|kreativ/,
  tipps:[
    "Treffende Verben machen jeden Text lebendiger: statt „sagte“, „ging“, „war schön“ lieber „flüsterte“, „schlenderte“, „leuchtete wie …“.",
    "Gefühle zeigen, statt sie nur zu benennen: Was macht der Körper, wenn jemand Angst hat? Genau das beschreiben – die Hände zittern, der Atem stockt.",
    "Gute Ausdrücke sammeln: Jede gelungene Formulierung kommt in ein eigenes Heft und wird im nächsten Text bewusst eingesetzt."],
  plan:"Täglich mindestens 10 Minuten mit der Formulierungshilfe und „Bilder im Kopf“, abwechselnd. Nach wenigen Wochen klingt jeder Text merklich reicher.",
  pins:["interdaf/formulierungshilfe.html","interdaf/Bilder-im-Kopf-Vergleiche-und-Gefuehle.html"],
  pick:e => e.th.includes("aufsatz") || has(e,/formulier|redemittel|baukasten|schreibtraining|beschreibung|bildergeschichte/) },

{ id:"beistrich", em:"🖊️", titel:"Beistriche (Kommas)",
  re:/beistrich|komma|zeichensetz|satzzeichen/,
  tipps:[
    "Die wichtigste Regel: Vor einem Nebensatz steht ein Beistrich – also vor dass, weil, wenn, ob, als, obwohl, damit und vor Relativsätzen (der, die, das, welcher …).",
    "Faustregel: Zwei gebeugte Verben im Satz bedeuten meist zwei Teilsätze – und dazwischen gehört ein Beistrich.",
    "Aufzählungen ohne „und“ bekommen Beistriche: Äpfel, Birnen, Kirschen und Trauben."],
  plan:"Jeden Tag 10 Minuten Beistrich-Training. Danach im eigenen Text gezielt nach den Bindewörtern suchen und jeden Beistrich prüfen.",
  pins:[],
  pick:e => has(e,/beistrich|komma|zeichensetz/) },

{ id:"dasdass", em:"🔤", titel:"das oder dass",
  re:/\bdas\b.{0,12}\bdass\b|\bdass\b.{0,12}\bdas\b|das\/dass|\bdass\b (schreib|fehler|regel|verwechsl)|^dass?$|verwechsle das/,
  tipps:[
    "Ersatzprobe: Lässt sich das Wort durch „dieses“ oder „welches“ ersetzen, schreibt man das. Sonst schreibt man dass.",
    "dass ist ein Bindewort und leitet einen Nebensatz ein – davor steht immer ein Beistrich: Ich hoffe, dass du kommst."],
  plan:"Täglich 10 Minuten, bis die Ersatzprobe ganz automatisch läuft. Beim Korrigieren eigener Texte jedes das und dass einzeln prüfen.",
  pins:["interdaf/das-dass-Training.html"],
  pick:e => has(e,/das\/dass|das oder dass|das & dass|das-dass|dasdass/) },

{ id:"vokabeln", em:"📇", titel:"Vokabeln lernen und behalten",
  re:/vokab|woerter (lernen|merken|behalten|vergess)|wortschatz|vergesse (die |alle )?woerter|merke mir (die |keine )?woerter|woerter.{0,20}(merken|vergess|behalt)|neue woerter|zu wenig woerter|fehlen (mir )?(die )?woerter/,
  tipps:[
    "Kleine Portionen: 10 neue Wörter am Tag bleiben viel besser hängen als 70 am Sonntag.",
    "Wiederholen nach 1, 3 und 7 Tagen – so wandert ein Wort ins Langzeitgedächtnis.",
    "Nomen immer mit Artikel lernen und jedes neue Wort sofort in einen eigenen Satz einbauen."],
  plan:"Täglich 10–15 Minuten mit Vokabeltrainer oder Memory, dazu zweimal pro Woche die Wörter der letzten Tage wiederholen.",
  pins:[],
  pick:e => !e.th.includes("artikel") && has(e,/vokab|lernkart|memory|synonym|phrasen|idiom/) },

{ id:"sprechen", em:"🗣️", titel:"Sich trauen zu sprechen", regenbogen:true,
  re:/sprech|sprich|rede\b|reden|traue|trau mich|angst|schuecht|blockier|schaem|peinlich|stotter|gespraech|konversation|mitreden|unterhalten|muendlich|bring (kein|nichts)|kein wort raus|sage nichts|still/,
  tipps:[
    "Am Anfang darf vereinfacht werden: Was ich sagen möchte, in einfache Sätze zerlegen. Ein einfacher Satz, der ausgesprochen wird, bringt mehr als ein perfekter, der im Kopf bleibt.",
    "Jeder ausgesprochene Satz trainiert – auch einer mit Fehlern. Genau so entsteht Sicherheit."],
  plan:"Jede Woche zwei bis drei Gesprächsthemen vorbereiten: Fragen lesen, fehlende Wörter nachschlagen, Antworten in Stichworten notieren – und dann im Unterricht darüber sprechen.",
  pins:["interdaf/mitreden-24-themen-b1.html"],
  pick:e => e.th.includes("sprechen") },

{ id:"artikel", em:"🏆", titel:"Artikel: der, die, das",
  re:/artikel|\bder die das\b|der\/die\/das|genus/,
  tipps:[
    "Nomen nie allein lernen, immer mit Artikel – am besten mit einer eigenen Farbe für jeden Artikel.",
    "Endungen verraten viel: -ung, -heit, -keit, -schaft, -ion → die · -chen, -lein → das · -ling, -ismus → der."],
  plan:"Täglich 10 Minuten Artikel-Training, Runde für Runde – das Gefühl für den richtigen Artikel wächst mit jeder Wiederholung.",
  pins:[], pick:e => e.th.includes("artikel") },

{ id:"kasus", em:"🎯", titel:"Die Fälle: Nominativ, Akkusativ, Dativ, Genitiv",
  re:/akkusativ|dativ|genitiv|nominativ|faelle|\bfall\b|kasus|\bwem\b|\bwen\b|\bden oder dem\b|\bdem oder den\b/,
  tipps:[
    "Die Fragen helfen: Wer oder was? → Nominativ · Wen oder was? → Akkusativ · Wem? → Dativ.",
    "Viele Verben verlangen einen bestimmten Fall – helfen, danken, gefallen gehören zum Dativ. Verben gleich mit ihrem Fall lernen."],
  plan:"Täglich 10 Minuten, ein Fall nach dem anderen: erst Akkusativ sicher, dann Dativ dazunehmen.",
  pins:[], pick:e => e.th.includes("kasus") },

{ id:"zeiten", em:"⏳", titel:"Verben und Zeiten",
  re:/zeitform|\bzeiten\b|perfekt|praeteritum|vergangenheit|futur|plusquam|unregelmaessig|starke verben|konjug|\bverben\b|partizip|konjunktiv|passiv|hilfsverb|haben oder sein/,
  tipps:[
    "Unregelmäßige Verben immer in Dreierreihen lernen: gehen – ging – ist gegangen.",
    "Perfekt mit sein bei Bewegung von A nach B und bei Veränderung (aufwachen, sterben) – fast alles andere mit haben."],
  plan:"Täglich 10 Minuten, dabei jeden Tag fünf neue Verbformen und fünf alte wiederholen.",
  pins:[], pick:e => e.th.includes("verben") },

{ id:"satzbau", em:"🧩", titel:"Satzbau und Nebensätze",
  re:/satzbau|satzstellung|wortstellung|nebensatz|nebensaetz|verb (am|ans) ende|stellung|konnektor|bindewort|bindewoert|relativsatz|hauptsatz|saetze (bauen|bilden)|satz (bauen|bilden)/,
  tipps:[
    "Im Hauptsatz steht das gebeugte Verb an Position 2, im Nebensatz rutscht es ganz ans Ende: …, weil ich heute keine Zeit habe.",
    "Satzanfänge wechseln: Zeitangabe nach vorn stellen – „Am Abend gehe ich …“ – und das Verb bleibt trotzdem an Position 2."],
  plan:"Täglich 10 Minuten Satzbau-Übungen. Danach drei eigene Sätze mit verschiedenen Bindewörtern bilden.",
  pins:[], pick:e => e.th.includes("satzbau") || e.th.includes("konnektoren") },

{ id:"adjektive", em:"✨", titel:"Adjektive und ihre Endungen",
  re:/adjektiv|endungen|deklination|steigerung|komparativ|superlativ/,
  tipps:[
    "Zeigt der Artikel den Fall schon deutlich (der, dem, des …), bekommt das Adjektiv nur -e oder -en.",
    "Ohne Artikel übernimmt das Adjektiv die Endung des Artikels: mit kalt-em Wasser (wie dem)."],
  plan:"Täglich 10 Minuten – erst eine Tabelle ganz sicher (bestimmter Artikel), dann die nächste.",
  pins:[], pick:e => e.th.includes("adjektive") },

{ id:"praepositionen", em:"📍", titel:"Präpositionen",
  re:/praeposition|wechselpraep|verhaeltniswort|\bauf oder an\b|\ban oder auf\b|\bin oder an\b/,
  tipps:[
    "Präpositionen immer mit ihrem Fall lernen: aus, bei, mit, nach, seit, von, zu → Dativ · durch, für, gegen, ohne, um → Akkusativ.",
    "Wechselpräpositionen: Wohin? → Akkusativ · Wo? → Dativ."],
  plan:"Täglich 10 Minuten, dazu Verben mit fester Präposition als Paare lernen: warten auf, denken an.",
  pins:[], pick:e => e.th.includes("praepositionen") },

{ id:"pronomen", em:"👥", titel:"Pronomen",
  re:/pronom|fuerwort|\bihm oder ihn\b|\bmir oder mich\b|\bdir oder dich\b/,
  tipps:["Pronomen in Tabellen lernen und laut durchgehen: ich – mich – mir, du – dich – dir …"],
  plan:"Täglich 10 Minuten, bis die Tabelle ohne Nachdenken sitzt.",
  pins:[], pick:e => e.th.includes("pronomen") },

{ id:"rechtschreibung", em:"✏️", titel:"Rechtschreibung",
  re:/rechtschreib|gross.{0,6}klein|grossschreib|kleinschreib|tippfehler|schreibfehler|diktat|\bss\b|doppel/,
  tipps:[
    "Nomen und Nominalisierungen werden großgeschrieben: das Lesen, beim Schwimmen, etwas Schönes.",
    "Schwierige Wörter einzeln einprägen: anschauen, abdecken, aufschreiben, vergleichen."],
  plan:"Täglich 10 Minuten – lieber wenige Wörter gründlich als viele halb.",
  pins:[], pick:e => e.th.includes("rechtschreibung") },

{ id:"schularbeit", em:"📝", titel:"Schularbeit, Test und Matura",
  re:/schularbeit|\btest\b|klassenarbeit|matura|zentralmatura|\bnoten?\b|fuenfer|vierer|nicht genuegend|zeugnis|lehrer(in)? sagt|nachhilfe/,
  tipps:[
    "Früh anfangen: Zwei Wochen lang täglich 15 Minuten wirken viel stärker als ein langer Lernabend kurz davor.",
    "Die Textsorte genau kennen: Aufbau, typische Formulierungen und Musterbeispiele ansehen – dann selbst schreiben."],
  plan:"Ab heute täglich 15 Minuten mit dem passenden Schularbeitstraining – und den Text zur Korrektur in die Stunde mitbringen.",
  pins:[], pick:e => e.nv.includes("Schule") && (e.th.includes("aufsatz") || e.th.includes("gemischt") || has(e,/schularbeit|training|matura/)) },

{ id:"pruefung", em:"🎓", titel:"Sprachprüfung (ÖSD, ÖIF, Goethe …)",
  re:/oesd|oeif|goethe|telc|integrationspruef|zertifikat|(a1|a2|b1|b2|c1|c2).?pruef|pruefung|staatsbuerger/,
  tipps:[
    "Das Prüfungsformat genau kennen: Welche Teile gibt es, wie viel Zeit, was wird bewertet?",
    "Musterlösungen ansehen und typische Redemittel für jeden Prüfungsteil auswendig parat haben."],
  plan:"Täglich 15–20 Minuten in den Wochen vor der Prüfung, abwechselnd Grammatik und Prüfungsteile.",
  pins:[], pick:e => has(e,/oesd|oeif|pruefung|zertifikat|musterloesung/) },

{ id:"lesen", em:"📖", titel:"Texte lesen und verstehen",
  re:/\blesen\b|leseverst|texte? (nicht )?versteh|versteh.{0,15}text|\bbuch\b|buecher|roman|lektuere/,
  tipps:[
    "Zuerst global lesen: Worum geht es? Erst danach auf Einzelheiten achten.",
    "Nicht jedes Wort nachschlagen – vieles ergibt sich aus dem Zusammenhang."],
  plan:"Täglich 10–15 Minuten lesen – lieber regelmäßig ein Kapitel als einmal im Monat ein ganzes Buch.",
  pins:[], pick:e => e.th.includes("lesen") },

{ id:"wortarten", em:"🎪", titel:"Wortarten erkennen",
  re:/wortart|substantiv|zeitwort|eigenschaftswort|hauptwort|nomen oder|ist das ein (nomen|verb|adjektiv)/,
  tipps:["Mit Proben arbeiten: Kann man einen Artikel davorsetzen? → Nomen. Kann man es beugen (ich …, du …)? → Verb."],
  plan:"Täglich 10 Minuten, bis jede Wortart auf einen Blick erkannt wird.",
  pins:[], pick:e => e.th.includes("wortarten") },

{ id:"anfang", em:"🧭", titel:"Wo fange ich an?",
  re:/wo (soll ich )?(an)?fang|anfang|keine ahnung|ueberfordert|grundlagen|von vorne|anfaenger|alles schwer|weiss nicht (wie|wo|was)/,
  tipps:[
    "Im Übungspool das eigene Niveau anklicken und die Reihenfolge „Vom Leichten zum Schweren“ wählen – so entsteht ein klarer Lernweg.",
    "Ein Thema nach dem anderen: lieber eines gründlich als fünf halb."],
  plan:"Täglich 10–15 Minuten zur festen Zeit – Regelmäßigkeit ist der größte Hebel.",
  pins:[], pick:() => false },

{ id:"dranbleiben", em:"⏱️", titel:"Dranbleiben und Motivation",
  re:/keine zeit|motivation|vergesse (alles|immer)|dranbleib|keine lust|faul|schaffe (es|das) nicht|aufgeben|frustr/,
  tipps:[
    "Eine feste Zeit am Tag – zum Beispiel nach dem Frühstück – macht das Üben zur Gewohnheit, und Gewohnheit trägt weiter als Willenskraft.",
    "10 Minuten sind genug, wenn sie täglich sind. Kleine Erfolge feiern!"],
  plan:"Ab heute täglich 10 Minuten, eine Woche lang – und dann spüren, wie viel leichter es geworden ist.",
  pins:[], pick:() => false },
];

const REGENBOGEN = "Niemand kann einen Regenbogen gleich in allen Farben beschreiben. Wer mit den ersten zwei Farben anfängt, wird trotzdem verstanden – und kommt viel schneller zu allen Farben als jemand, der aus Scheu oder Angst schweigt. Nur wer den kleinen Frust des unperfekten Ausdrucks in Kauf nimmt, kommt bis zu C2.";
const RHYTHMUS = "Täglich 10–15 Minuten bringen mehr als einmal pro Woche zwei Stunden am Stück: Das Gehirn verankert durch Wiederholung, nicht durch Menge.";

const STOPP = new Set(("ich mich mir mein meine meinem meinen meiner du dich dir dein er sie es wir ihr uns man und oder aber auch auf aus bei mit nach von vor zu zum zur im in an am um fuer ueber unter "+
 "der die das den dem des ein eine einen einem einer kein keine keinen nicht nichts nie immer wieder oft so sehr gut gute schlecht viel viele wenig mehr "+
 "kann koennen kannst konnte habe hab hat haben hatte bin ist sind war waere wuerde will moechte mochte brauche braucht muss musst soll sollte "+
 "probleme problem schwer schwierig faellt fallen hilfe helfen hilf ueben uebe lernen lerne deutsch deutschen wie was wo wann warum wer welche welcher "+
 "weiss mal noch schon ganz total echt bitte danke hallo ja nein dass da dann wenn weil als ob beim vom einfach richtig").split(" "));

/* ── Niveau aus dem Text ── */
function niveauAus(t){
  const r = {cefr:null, schule:false, kind:false};
  const m = t.match(/\b(a1|a2|b1|b2|c1|c2)\b/); if(m) r.cefr = m[1].toUpperCase();
  if(/schulstufe|klasse|schule|schularbeit|gymnasium|mittelschule|volksschule|matura|lehrer/.test(t)) r.schule = true;
  const st = t.match(/\b(1[0-3]|[1-9])\s*(klasse|schulstufe|stufe)\b/); if(st) r.stufe = st[1];
  if(/\bkind|sohn|tochter|volksschul|\b[1-4]\.? ?(klasse|schulstufe)/.test(t)) r.kind = true;
  return r;
}

/* ── Daten vorbereiten ── */
function vorbereiten(liste, basis){
  return liste.map(e => {
    const nv = Array.isArray(e.nv) ? e.nv : String(e.nv||"").split(/\s+/).filter(Boolean);
    const th = Array.isArray(e.th) ? e.th : String(e.th||"").split(/\s+/).filter(Boolean);
    const tg = Array.isArray(e.tg) ? e.tg.join(", ") : (e.tg||"");
    const url = /^https?:/.test(e.href) ? e.href : basis + e.href;
    return Object.assign({}, e, {nv, th, url, _n: norm([e.t, e.desc, tg, th.join(" "), e.href].join(" "))});
  });
}

/* ── Auswertung ── */
function auswerten(text, D){
  const t = norm(text);
  const lv = niveauAus(t);
  if(!t) return {t, lv, probleme:[], treffer:[], alle:[]};
  const gefunden = PROBLEME.filter(p => p.re.test(t)).slice(0, 3);

  const rang = e => {
    let r = 0;
    if(lv.cefr && (e.nv.includes(lv.cefr) || e.nv.includes("alle"))) r += 4;
    if(lv.schule && e.nv.includes("Schule")) r += 4;
    if(lv.kind && e.nv.includes("Kids")) r += 3;
    if(lv.cefr && e.nv.includes("Kids") && !lv.kind) r -= 2;
    if(!lv.schule && !lv.kind && e.nv.includes("Kids")) r -= 1;
    if(lv.stufe && new RegExp("\\b" + lv.stufe + " ?(schulstufe|klasse)|" + lv.stufe + "g\\b|" + lv.stufe + " html").test(e._n)) r += 3;
    if(e.tip) r += 1;
    return r;
  };
  const sortiert = l => l.slice().sort((a,b) => rang(b)-rang(a) || (b.d||"").localeCompare(a.d||""));

  // Freie Suche: bedeutungstragende Wörter, mit Wortstamm
  const woerter = t.split(" ").filter(w => w.length >= 3 && !STOPP.has(w) && !/^(a1|a2|b1|b2|c1|c2)$/.test(w));
  const staemme = woerter.map(w => w.length > 5 ? w.slice(0, Math.max(5, w.length - 2)) : w);
  let treffer = [];
  if(staemme.length){
    treffer = D.filter(e => staemme.every(s => e._n.includes(s)));
    if(!treffer.length && staemme.length > 1){
      const min = Math.ceil(staemme.length / 2);
      treffer = D.filter(e => staemme.filter(s => e._n.includes(s)).length >= min);
    }
    treffer = sortiert(treffer);
  }
  const trefferSet = new Set(treffer.map(e => e.href));
  const probleme = gefunden.map(p => {
    const pins = p.pins.map(h => D.find(e => e.href === h)).filter(Boolean);
    const rest = sortiert(D.filter(e => !p.pins.includes(e.href) && p.pick(e)));
    const direkt = rest.filter(e => trefferSet.has(e.href));
    return {p, seiten: pins.concat(direkt, rest.filter(e => !trefferSet.has(e.href)))};
  });

  // Liste unter der Maske: bei kurzen Suchwörtern nur echte Treffer (+ Lieblingsseiten),
  // bei beschriebenen Problemen (Sätzen) alle passenden Seiten
  const satz = woerter.length >= 2 || t.split(" ").length >= 4;
  const set = new Map();
  if(satz || !treffer.length) probleme.forEach(x => x.seiten.forEach(e => set.set(e.href, e)));
  else probleme.forEach(x => x.p.pins.forEach(h => { const e = D.find(y => y.href === h); if(e) set.set(h, e); }));
  treffer.forEach(e => set.set(e.href, e));
  return {t, lv, probleme, treffer, alle:[...set.values()]};
}

/* ── Darstellung ── */
const esc = s => String(s||"").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LV = {alle:"A1–C2", Kids:"Kinder", Schule:"Schule"};
function seiteZeile(e){
  const nv = e.nv.slice(0,3).map(x => `<span class="ww-lv">${LV[x]||x}</span>`).join("");
  return `<a class="ww-seite" href="${esc(e.url)}"><span class="ww-em">${e.em||"📄"}</span><span class="ww-st">${esc(e.t)}</span><span class="ww-nv">${nv}</span></a>`;
}
function rat(erg, opt){
  const sie = opt.anrede === "sie";
  if(!erg.t) return "";
  if(!erg.probleme.length && !erg.treffer.length){
    return `<div class="ww-box"><p class="ww-leer">Dazu habe ich noch nichts Passendes gefunden. ${sie ? "Beschreiben Sie es gern mit anderen Worten" : "Beschreib es gern mit anderen Worten"} – zum Beispiel „Beistriche“, „Vokabeln merken“ oder „ich traue mich nicht zu sprechen“.</p>${buchen(sie)}</div>`;
  }
  const kurz = erg.t.split(" ").length <= 2 && !opt.immerOffen;
  let h = "";
  erg.probleme.forEach(({p, seiten}, i) => {
    const max = opt.maxSeiten || 6;
    const liste = seiten.slice(0, max).map(seiteZeile).join("");
    const mehr = seiten.length > max ? `<p class="ww-mehr">${opt.mehrLink ? `<a href="${opt.mehrLink(erg)}">+ ${seiten.length - max} weitere passende Seiten im Übungspool →</a>` : `+ ${seiten.length - max} weitere – alle stehen unten in der Liste.`}</p>` : "";
    h += `<details class="ww-karte"${kurz ? "" : " open"}>
      <summary><span class="ww-kem">${p.em}</span><span class="ww-kt">${p.titel}</span><span class="ww-ktag">Tipps &amp; Seiten</span></summary>
      <div class="ww-inhalt">
        ${p.regenbogen ? `<div class="ww-regen"><b>🌈 Das Regenbogen-Prinzip</b><br>${REGENBOGEN}</div>` : ""}
        <ul class="ww-tipps">${p.tipps.map(x => `<li>${x}</li>`).join("")}</ul>
        <div class="ww-plan"><b>🗓 So wird geübt:</b> ${p.plan}</div>
        ${liste ? `<div class="ww-seiten">${liste}</div>${mehr}` : ""}
      </div></details>`;
  });
  if(!erg.probleme.length && erg.treffer.length){
    const max = opt.maxSeiten || 6;
    h += `<div class="ww-karte ww-nur"><div class="ww-kt" style="margin-bottom:8px">🔎 Passende Seiten</div><div class="ww-seiten">${erg.treffer.slice(0,max).map(seiteZeile).join("")}</div>${erg.treffer.length>max && opt.mehrLink ? `<p class="ww-mehr"><a href="${opt.mehrLink(erg)}">+ ${erg.treffer.length-max} weitere im Übungspool →</a></p>` : ""}</div>`;
  }
  if(erg.probleme.length) h += `<p class="ww-rhythmus">⏱ ${RHYTHMUS}</p>`;
  return `<div class="ww-box">${h}${buchen(sie)}</div>`;
}
function buchen(sie){
  const text = sie
    ? "Die Übungsseiten helfen beim Üben. Den schnellsten Weg zu Ihrem persönlichen Ziel finden wir gemeinsam: Im Unterricht sehe ich genau, wo es hakt, wähle die passenden Übungen in der richtigen Reihenfolge und begleite Sie, bis es sitzt."
    : "Die Übungsseiten helfen dir beim Üben. Den schnellsten Weg zu deinem persönlichen Ziel finden wir gemeinsam: Im Unterricht sehe ich genau, wo es hakt, wähle die passenden Übungen in der richtigen Reihenfolge und begleite dich, bis es sitzt.";
  return `<div class="ww-buchen"><p>${text}</p><a class="ww-btn" href="${WA}" target="_blank" rel="noopener">💬 Unterricht buchen</a></div>`;
}

const BEISPIELE = ["Ich kann nicht gut formulieren","Beistriche","das oder dass","Ich kann mir Vokabeln nicht merken","Ich traue mich nicht zu sprechen","Schularbeit nächste Woche"];

/* ── Gestaltung ── */
const CSS = `
.ww-hinweis{display:flex;gap:10px;align-items:flex-start;font-size:.92rem;line-height:1.5;color:#3a3226;margin:-6px 0 10px;}
.ww-hinweis b{color:#1d1a16}
.ww-bsp{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}
.ww-bsp button{font:inherit;font-size:.82rem;color:#2f2a23;background:#fff;border:1.5px dashed #d9bd78;border-radius:999px;padding:4px 12px;cursor:pointer;transition:all .18s}
.ww-bsp button:hover{border-style:solid;border-color:#b8892c;background:#fff8e6}
.ww-box{display:flex;flex-direction:column;gap:10px;margin:4px 0 14px;text-align:left}
.ww-karte{background:#fffdf8;border:1.5px solid #ecdcb4;border-radius:16px;overflow:hidden;box-shadow:0 6px 18px rgba(110,80,20,.07)}
.ww-nur{padding:14px 16px}
.ww-karte summary{list-style:none;display:flex;align-items:center;gap:10px;cursor:pointer;padding:11px 16px;
  background:linear-gradient(150deg,#0a0a0f 0%,#1d1c24 40%,#33313d 55%,#0d0d12 100%);color:#f3d98d}
.ww-karte summary::-webkit-details-marker{display:none}
.ww-kem{font-size:1.2rem}
.ww-kt{font-weight:600;font-size:1.04rem;flex:1;color:inherit}
.ww-nur .ww-kt{color:#1d1a16}
.ww-ktag{font-size:.75rem;color:#d9c48f;border:1px solid rgba(217,179,85,.55);border-radius:999px;padding:1px 10px}
.ww-karte[open] .ww-ktag::after{content:" ▴"} .ww-karte:not([open]) .ww-ktag::after{content:" ▾"}
.ww-inhalt{padding:12px 16px 14px;display:flex;flex-direction:column;gap:10px}
.ww-tipps{margin:0;padding-left:20px;color:#1d1a16;font-size:.95rem;line-height:1.55}
.ww-tipps li{margin:3px 0}
.ww-tipps li::marker{color:#b8892c}
.ww-plan{background:#fbf3df;border-left:4px solid #b8892c;border-radius:10px;padding:8px 12px;font-size:.93rem;line-height:1.5;color:#1d1a16}
.ww-regen{background:linear-gradient(135deg,#fdf1f3,#fff8ea);border:1px solid #ebc6cf;border-radius:12px;padding:10px 13px;font-size:.93rem;line-height:1.55;color:#1d1a16}
.ww-seiten{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:7px}
.ww-seite{display:flex;align-items:center;gap:9px;text-decoration:none;color:#1d1a16;background:#fff;border:1px solid #ecdcb4;border-radius:12px;padding:7px 10px;transition:all .18s}
.ww-seite:hover{border-color:#b8892c;background:#fffaf0;transform:translateY(-1px)}
.ww-em{font-size:1.1rem;flex-shrink:0}
.ww-st{flex:1;font-size:.9rem;font-weight:500;line-height:1.3}
.ww-nv{display:flex;gap:3px;flex-shrink:0}
.ww-lv{font-size:.68rem;font-weight:600;background:#f8eccb;border:1px solid #e9cf8a;border-radius:6px;padding:0 5px;color:#4a3a14}
.ww-mehr{font-size:.85rem;color:#6a604f;margin:0}
.ww-mehr a{color:#8a6418;font-weight:600}
.ww-rhythmus{font-size:.9rem;color:#3a3226;margin:0;padding:0 4px}
.ww-leer{font-size:.95rem;color:#3a3226;margin:0;padding:12px 14px;background:#fffdf8;border:1px dashed #e2c579;border-radius:14px}
.ww-buchen{display:flex;gap:14px;align-items:center;flex-wrap:wrap;background:linear-gradient(150deg,#0a0a0f,#1d1c24 45%,#0d0d12);border:1.5px solid #c99a3a;border-radius:16px;padding:12px 16px;color:#efe6d2}
.ww-buchen p{flex:1;min-width:230px;margin:0;font-size:.9rem;line-height:1.5}
.ww-btn{position:relative;display:inline-flex;align-items:center;gap:6px;text-decoration:none;font-weight:600;font-size:.92rem;color:#231a08;
  background:linear-gradient(135deg,#c4943a 0%,#f2d98e 45%,#e4c675 60%,#c99a3e 100%);border:1px solid #f3d98d;border-radius:999px;padding:9px 18px;
  box-shadow:0 0 0 0 rgba(236,208,126,.6);animation:wwGlanz 2.6s ease-in-out infinite;white-space:nowrap}
@keyframes wwGlanz{0%,100%{box-shadow:0 0 0 0 rgba(236,208,126,.55)}50%{box-shadow:0 0 16px 3px rgba(236,208,126,.55)}}
@media (prefers-reduced-motion:reduce){.ww-btn{animation:none}}
/* eigenständiges Feld (Hauptseite) */
.ww-solo{margin:26px 0 6px;padding:22px 22px 14px;border-radius:20px;background:rgba(255,255,255,.82);border:1.5px solid rgba(184,137,44,.5);box-shadow:inset 0 1px 0 #fff,0 12px 30px rgba(150,110,35,.12)}
.ww-solo h3{font-size:1.35em;line-height:1.25;color:#2a2010;margin:0 0 4px}
.ww-solo .ww-sub{font-size:.95em;color:#5b555f;margin:0 0 12px;line-height:1.55}
.ww-feld{display:flex;gap:8px;margin-bottom:10px}
.ww-feld input{flex:1;min-width:0;font:inherit;font-size:1.02em;color:#1d1a16;padding:13px 16px;border-radius:14px;border:1.5px solid #ecdcb4;background:#fff;outline:none}
.ww-feld input:focus{border-color:#b8892c;box-shadow:0 0 0 4px rgba(184,137,44,.14)}
.ww-feld button{font:inherit;font-weight:700;padding:0 18px;border-radius:14px;cursor:pointer;color:#231a08;border:1px solid rgba(138,100,24,.4);
  background:linear-gradient(135deg,#c4943a 0%,#f2d98e 45%,#e4c675 60%,#c99a3e 100%)}
@media (max-width:600px){.ww-seiten{grid-template-columns:1fr}.ww-solo{padding:18px 14px 10px}}
`;
function stil(){ if(document.getElementById("ww-stil")) return; const s=document.createElement("style"); s.id="ww-stil"; s.textContent=CSS; document.head.appendChild(s); }
function beispielKnoepfe(ziel, setzen){
  const d = document.createElement("div"); d.className = "ww-bsp";
  d.innerHTML = BEISPIELE.map(b => `<button type="button">${b}</button>`).join("");
  d.onclick = ev => { const b = ev.target.closest("button"); if(b) setzen(b.textContent); };
  ziel.insertAdjacentElement("afterend", d);
  return d;
}

/* ════════════════════════════════════════════════════════════════════════
   A) Übungspool (daf/index.html): vorhandene Suchmaske wird schlau
   ════════════════════════════════════════════════════════════════════════ */
function imUebungspool(){
  const qIn = document.getElementById("q");
  const such = qIn && qIn.closest(".search");
  if(!such || typeof window.zeichnen !== "function") return false;
  let D;
  try{ D = vorbereiten(DATA, ""); }catch(e){ return false; }   // DATA aus daf/index.html
  stil();
  qIn.placeholder = "Thema suchen – oder einfach hineinschreiben, was dir schwerfällt …";
  const hinweis = document.createElement("div"); hinweis.className = "ww-hinweis";
  hinweis.innerHTML = "<span>🧭</span><span><b>Übungs-Wegweiser:</b> Such ein Thema – oder beschreib in eigenen Worten, womit du Probleme hast. Du bekommst Tipps, einen Übungsplan und die passenden Seiten.</span>";
  such.insertAdjacentElement("beforebegin", hinweis);
  const bsp = beispielKnoepfe(such, txt => { qIn.value = txt; qIn.dispatchEvent(new Event("input")); });
  const box = document.createElement("div"); box.id = "wwRat";
  bsp.insertAdjacentElement("afterend", box);

  let cacheQ = null, cacheSet = null, cacheErg = null;
  const erg = q => { if(q !== cacheQ){ cacheQ = q; cacheErg = auswerten(q, D); cacheSet = new Set(cacheErg.alle.map(e => e.href)); } return cacheErg; };
  const altSuche = window.passtSuche;
  window.passtSuche = function(e, q){
    if(!q) return true;
    erg(q);
    return cacheSet.has(e.href) || altSuche(e, q);
  };
  const altZeichnen = window.zeichnen;
  window.zeichnen = function(){
    altZeichnen();
    const q = (typeof S !== "undefined" && S.q) || "";
    box.innerHTML = q ? rat(erg(q), {anrede:"du"}) : "";
  };
  window.zeichnen();
  return true;
}

/* ════════════════════════════════════════════════════════════════════════
   B) Hauptseite: eigenes Feld in <div id="wegweiser"></div>
   ════════════════════════════════════════════════════════════════════════ */
function aufHauptseite(){
  const ziel = document.getElementById("wegweiser");
  if(!ziel) return;
  stil();
  const basis = (ziel.dataset.basis || "daf/");
  ziel.classList.add("ww-solo");
  ziel.innerHTML = `<h3>🧭 Übungs-Wegweiser: Wobei hakt es?</h3>
    <p class="ww-sub">Beschreiben Sie in eigenen Worten, was Ihnen – oder Ihrem Kind – beim Deutschlernen schwerfällt. Der Wegweiser zeigt die passenden Übungsseiten und gibt Tipps, wie und wie viel damit geübt werden sollte.</p>
    <form class="ww-feld" onsubmit="return false"><input type="text" id="wwQ" placeholder="z. B. „Ich kann nicht gut formulieren“ oder „Beistriche“ …" autocomplete="off" aria-label="Problem beschreiben"><button type="submit">Los</button></form>
    <div id="wwAus"></div>`;
  const inp = ziel.querySelector("#wwQ"), aus = ziel.querySelector("#wwAus");
  beispielKnoepfe(ziel.querySelector(".ww-feld"), txt => { inp.value = txt; los(); });
  let D = null;
  const laden = fetch(basis + "index.html", {cache:"no-store"}).then(r => r.text()).then(html => {
    const a = html.indexOf("const EX = ["), b = html.indexOf("\n];", a);
    if(a < 0 || b < 0) throw new Error("Liste nicht gefunden");
    const liste = new Function("return " + html.slice(a + 11, b + 3).replace(/;\s*$/, ""))();
    D = vorbereiten(liste, basis);
  });
  const mehrLink = erg => basis + "index.html?suche=" + encodeURIComponent(inp.value.trim());
  let timer;
  function los(){
    clearTimeout(timer);
    timer = setTimeout(() => {
      const q = inp.value.trim();
      if(!q){ aus.innerHTML = ""; return; }
      laden.then(() => { aus.innerHTML = rat(auswerten(q, D), {anrede:"sie", maxSeiten:6, mehrLink, immerOffen:true}); })
           .catch(() => { aus.innerHTML = `<div class="ww-box"><p class="ww-leer">Die Übungsliste lässt sich gerade nicht laden – im <a href="${basis}index.html">Übungspool</a> finden Sie alle Seiten.</p></div>`; });
    }, 250);
  }
  inp.addEventListener("input", los);
  ziel.querySelector("form").addEventListener("submit", los);
}

function start(){ if(!imUebungspool()) aufHauptseite(); }
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

window.Wegweiser = {auswerten, PROBLEME, norm};
})();
