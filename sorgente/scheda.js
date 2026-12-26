/* Sawatdee — parole singole: scheda di ogni lezione (a schermo e in PDF) e ripasso parola per parola.
   Una parola è una voce del glossario (data/parole.js); nel ripasso ha id "w:" + romanizzazione e una sua scheda in A.st.wsrs. */
{
const S = window.SW, { esc, ic, today, shuffle } = A;
const NAME = /\(nome\)|^Alessandro$|^Sandro$/; /* i nomi propri non si ripassano */
/* Il PDF sta sul sito: così si apre e si stampa anche dall'app installata sull'iPhone e dal file sul PC */
const PDF = 'https://alucc92.github.io/sawatdee/schede/', pdfOf = d => PDF + 'lezione-' + String(d).padStart(2, '0') + '.pdf';

const wordsIn = ids => { const seen = new Set(), out = []; ids.forEach(id => { const p = A.ph(id); if (p && p.r) A.units(p.r, id).forEach(u => { if (u.th && !seen.has(u.r)) { seen.add(u.r); out.push(u); } }); }); return out; };
/* Parole che compaiono per la prima volta in quella lezione, con il significato che hanno lì */
A.lessonWords = d => { const i = A.LS.findIndex(l => l.d === +d), before = new Set(wordsIn(A.LS.slice(0, i).flatMap(l => l.ids)).map(u => u.r)); return wordsIn(A.LS[i].ids).filter(u => !before.has(u.r) && !NAME.test(u.it)); };

/* ── Ripasso delle parole: entrano da sole quelle delle frasi già viste ── */
const NEW = 8, MAX = 16;
A.wordsSeen = () => wordsIn(Object.keys(A.st.srs)).filter(u => !NAME.test(u.it)).map(u => 'w:' + u.r).filter(A.ph);
A.wordsDue = () => {
  const ids = A.wordsSeen(), w = A.st.wsrs, startedToday = ids.filter(id => w[id] && w[id].seen === today()).length;
  const due = ids.filter(id => w[id] && w[id].due <= today()).sort((a, b) => w[b].l - w[a].l || (w[a].due < w[b].due ? -1 : 1));
  return due.concat(ids.filter(id => !w[id]).slice(0, Math.max(0, NEW - startedToday))).slice(0, MAX);
};
/* Una frase già vista che contiene la parola */
A.wordExample = id => { const r = id.slice(2), has = x => { const p = A.ph(x); return p && p.r !== r && A.units(p.r, x).some(u => u.r === r); }; const x = Object.keys(A.st.srs).filter(has).sort((a, b) => A.hearOnly(A.ph(a)) - A.hearOnly(A.ph(b)))[0]; return x ? A.ph(x) : null; };
A.wordsCard = () => {
  const seen = A.wordsSeen(); if (!seen.length) return ''; const due = A.wordsDue(), known = seen.filter(id => A.card(id) && A.card(id).ok > 0).length;
  return `<section class="card" style="margin-top:14px"><h2>${due.length ? `Parole singole: ${due.length} da ripassare` : 'Parole singole: per oggi sei a posto'}</h2>
   <p class="mu">Se conosci le singole parole puoi usarle in frasi nuove. Finora ne hai ricordate <b style="color:var(--ink)">${known} su ${seen.length}</b>.</p>
   <div class="row">${due.length ? `<button class="btn pri" data-a="r_words">${ic('type')} Ripassa le parole</button>` : ''}<button class="btn" data-a="sheet" data-d="${(A.lastDone() || A.LS[0]).d}">${ic('file-text')} Schede da stampare</button></div></section>`;
};
A.lastDone = () => A.LS.filter(l => A.st.lessons[l.d] && A.st.lessons[l.d].done).pop();

/* ── Scheda della lezione ── */
const say = (th, g) => `<button class="btn icon sm noprint" data-a="say" data-th="${esc(th)}" data-g="${g}" aria-label="Ascolta">${ic('volume-2')}</button>`;
A.sheetHTML = d => {
  const l = A.LS.find(x => x.d === +d), words = A.lessonWords(d);
  return `<article class="sheet"><header><div class="shday">Sawatdee · Giorno ${l.d}</div><h2>${esc(l.t)}</h2><p>${esc(l.goal)}</p></header>
  <ol class="shhow"><li>Leggi ad alta voce ogni parola e copiala a mano, qui o su un quaderno.</li><li>Passa alle frasi e guarda come si combinano le parole.</li><li>Copri la frase in thai e ridilla partendo solo dall'italiano.</li></ol>
  ${words.length ? `<h3>Parole nuove (${words.length})</h3>
  <table><thead><tr><th>Italiano</th><th>Si dice</th><th class="shth">Thai</th><th class="shw">Scrivila tu</th></tr></thead><tbody>
  ${words.map(w => `<tr><td>${esc(w.it)}</td><td><div class="shr">${say(w.th, 'm')}<div><b>${esc(A.rom(w.r))}</b><span>${esc(A.itp(w.r))}</span></div></div></td><td class="shth th">${esc(w.th)}</td><td class="shw"></td></tr>`).join('')}</tbody></table>` : ''}
  <h3 class="shp">Frasi (${l.ids.length})</h3>
  ${l.ids.map((id, i) => { const p = A.ph(id), u = A.units(p.r, id); return `<section class="shf"><div class="shr">${say(p.th, A.phGender(p))}<div><div class="shit">${i + 1}. ${esc(p.it)}${A.hearOnly(p) ? ' <em>(da capire, non la dici tu)</em>' : ''}</div><b>${esc(A.rom(p.r))}</b> <span class="shp1">${esc(A.itp(p.r))}</span> <span class="th">${esc(p.th)}</span>
   ${u.length > 1 ? `<div class="shu">${u.map(x => `<span><b>${esc(A.rom(x.r))}</b> ${esc(x.it || '—')}</span>`).join('<i>+</i>')}</div>` : ''}</div></div><div class="shline"></div></section>`; }).join('')}
  <footer><b>Accenti = tono della voce:</b> a medio · à basso · â discendente · á alto · ǎ ascendente. <b>ʉ</b> u con le labbra tirate · <b>ə</b> e neutra · <b>ɛ</b> è aperta · <b>ɔ</b> ò aperta · vocale doppia = lunga.</footer></article>`;
};
A.SD = 1;
A.V.scheda = () => {
  const i = A.LS.findIndex(l => l.d === A.SD), l = A.LS[i], b = (x, t, icon) => x ? `<button class="btn sm" data-a="sheet" data-d="${x.d}">${icon === 'arrow-left' ? ic(icon) + ' ' + t : t + ' ' + ic(icon)}</button>` : '<span></span>';
  return `<div class="row sp"><button class="btn sm ghost" data-a="go" data-v="lezioni">${ic('arrow-left')} Lezioni</button><a class="btn sm gold" href="${pdfOf(l.d)}" target="_blank" rel="noopener">${ic('printer')} PDF da stampare</a></div>
  <div class="row sp" style="margin:10px 0">${b(A.LS[i - 1], 'Giorno ' + (l.d - 1), 'arrow-left')}${b(A.LS[i + 1], 'Giorno ' + (l.d + 1), 'arrow-right')}</div>
  <div class="card">${A.sheetHTML(l.d)}</div>`;
};
}
