/* Sawatdee — viste: dashboard, lezioni, esercizi, ripasso, ascolto, pronuncia, dizionario, progressi, impostazioni. */
{
const S = window.SW, { esc, ic, today, shuffle, pick } = A;

A.NAV = [
  ['dashboard', 'Dashboard', 'layout-dashboard'], ['lezioni', 'Lezioni', 'book-open'], ['conversazioni', 'Conversazioni', 'messages-square'],
  ['pronuncia', 'Pronuncia', 'audio-lines'], ['ascolto', 'Ascolto', 'headphones'], ['ripasso', 'Ripasso', 'repeat'],
  ['dizionario', 'Dizionario personale', 'book-a'], ['preferiti', 'Preferiti', 'star'], ['progressi', 'Progressi', 'chart-column'], ['impostazioni', 'Impostazioni', 'settings']
];
A.BOTTOM = ['dashboard', 'lezioni', 'conversazioni', 'ripasso', 'altro'];

/* ── Curriculum ── */
A.buildLessons = () => {
  const used = new Set(); S.lessons.forEach(l => l.ids.forEach(i => used.add(i)));
  const rest = S.phrases.filter(p => !used.has(p.id));
  const out = S.lessons.map(l => Object.assign({ curated: true }, l));
  let d = out.length + 1;
  S.modules.forEach(m => {
    const ps = rest.filter(p => p.m === m.id); if (!ps.length) return;
    for (let i = 0; i < ps.length; i += 8) {
      const ids = ps.slice(i, i + 8).map(p => p.id); if (ids.length < 3 && out.length && !out[out.length - 1].curated && out[out.length - 1].m === m.id) { out[out.length - 1].ids.push(...ids); continue; }
      out.push({ d: d++, m: m.id, t: S.autoTitles[m.id] + (ps.length > 8 ? ' (' + (Math.floor(i / 8) + 1) + ')' : ''), goal: 'Nuove espressioni dal modulo ' + m.n + ': ' + m.t, ids, dlg: S.autoDialogue[m.id], ch: 'Usa oggi almeno una di queste espressioni in un messaggio o ad alta voce.' });
    }
  });
  return out;
};
A.nextLesson = () => A.LS.find(l => !(A.st.lessons[l.d] && A.st.lessons[l.d].done));
A.hearOnly = p => !!p && (p.sp === 'lei' || p.sp === 'sentire');
A.phGender = p => (p.sp === 'lei' || /ค่ะ|คะ|จ้า/.test(p.th)) ? 'f' : 'm';

/* ── Componenti ── */
A.sayBtns = (th, g, words = true) => {
  if (!th) return '<span class="pill">Audio non disponibile per questa voce personale</span>';
  const t = esc(th);
  return `<div class="row">
  <button class="btn sm pri" data-a="say" data-th="${t}" data-g="${g}">${ic('volume-2')} Normale</button>
  <button class="btn sm" data-a="say" data-th="${t}" data-g="${g}" data-slow="1">${ic('turtle')} Lenta</button>
  <button class="btn sm" data-a="say3" data-th="${t}" data-g="${g}">${ic('repeat-2')} 3 volte</button>
  ${words && A.audio.words(th) ? `<button class="btn sm" data-a="sayw" data-th="${t}" data-g="${g}">${ic('split')} Parola per parola</button>` : ''}
  </div>`;
};
A.tagsFor = p => {
  const t = [];
  if (p.f) t.push(`<span class="pill">${esc(p.f)}</span>`);
  if (p.tg) t.push(`<span class="pill gd">${ic('heart')} ${esc(p.tg)}${p.tg === 'coppia' ? ': solo in una relazione' : ''}</span>`);
  if (p.sp === 'lei') t.push('<span class="pill bad">la dice una donna: tu non usarla</span>');
  if (p.sp === 'sentire') t.push('<span class="pill ac">da capire quando la senti</span>');
  if (p.v) t.push('<span class="pill bad" title="Contenuto da far confermare a un madrelingua">da verificare con un madrelingua</span>');
  if (p.custom) t.push('<span class="pill">aggiunta da te</span>');
  return t.join('');
};
A.miniPh = (id, extra = '') => {
  const p = A.ph(id); if (!p) return '';
  return `<div class="li">${p.th ? `<button class="btn icon sm" data-a="say" data-th="${esc(p.th)}" data-g="${A.phGender(p)}" aria-label="Ascolta">${ic('volume-2')}</button>` : ''}<div class="grow"><b class="sm" style="color:var(--ac)">${esc(A.rom(p.r))}</b><div class="xs mu">${esc(p.it)}</div></div>${extra}<button class="btn icon sm ghost" data-a="open" data-id="${esc(id)}" aria-label="Apri scheda">${ic('chevron-right')}</button></div>`;
};
A.phraseCard = (id, o = {}) => {
  const p = A.ph(id); if (!p) return '';
  const g = A.phGender(p), fav = A.st.fav.includes(id), c = A.card(id);
  const reps = (p.rep || []).filter(A.ph), fus = (p.fu || []).filter(A.ph);
  return `<article class="card phr fade" data-ph="${esc(id)}">
  <div class="row sp"><div class="chips">${A.tagsFor(p)}</div>
   <div class="row"><button class="btn icon sm ghost" data-a="fav" data-id="${esc(id)}" aria-label="${fav ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}" aria-pressed="${fav}">${ic('star', fav ? 'fill' : '')}</button>
   <button class="btn icon sm ghost" data-a="colPick" data-id="${esc(id)}" aria-label="Aggiungi a una raccolta">${ic('folder-plus')}</button>
   <button class="btn icon sm ghost" data-a="toReview" data-id="${esc(id)}" aria-label="Metti in ripasso">${ic('calendar-plus')}</button></div></div>
  ${A.hearOnly(p) ? `<div class="fb info sm" style="margin:8px 0">${p.sp === 'lei' ? 'Questa frase la dicono le donne (finisce con khâ/khá o è tipicamente femminile). Impara a <b>capirla</b>: tu, da uomo, rispondi sempre con frasi che finiscono in <b>khráp</b>.' : 'Questa frase la sentirai dire a te: impara a capirla e a rispondere.'}</div>` : ''}<div class="lbl">Italiano</div><div class="it">${esc(p.it)}</div>
  <div class="lbl">Thai romanizzato</div><div class="rom">${esc(A.rom(p.r))}</div>
  <div class="lbl">Pronuncia facilitata per italiani</div><div class="itp">${esc(A.itp(p.r))}</div>
  ${p.r ? `<div class="lbl">Parola per parola: cosa significa (tocca una parola per ascoltarla)</div>${A.wordChips(p.r, id, g)}${A.toneKey()}` : ''}
  <div class="lbl">Ascolta</div>${A.sayBtns(p.th, g)}
  <div class="row" style="margin-top:8px">${p.th ? `<button class="btn sm ghost" data-a="practice" data-id="${esc(id)}">${ic('mic')} Pratica pronuncia</button>` : ''}
   ${p.th ? `<button class="btn sm ghost" data-a="reveal" aria-expanded="${A.st.settings.thai}">${ic('eye')} Scrittura thai</button><span class="thbox th ${A.st.settings.thai ? '' : 'hide'}" lang="th">${esc(p.th)}</span>` : ''}</div>
  ${p.c ? `<div class="lbl">Quando usarla</div><p>${esc(p.c)}</p>` : ''}
  ${p.n ? `<div class="lbl">Come la dicono davvero</div><p>${esc(p.n)}</p>` : ''}
  ${p.note ? `<div class="lbl">Nota</div><p>${esc(p.note)}</p>` : ''}
  ${reps.length ? `<div class="lbl">Possibili risposte di un thailandese</div><div class="list">${reps.map(r => A.miniPh(r)).join('')}</div>` : ''}
  ${fus.length ? `<div class="lbl">Come continuare la conversazione</div><div class="list">${fus.map(r => A.miniPh(r)).join('')}</div>` : ''}
  ${o.noGrade ? '' : `<div class="lbl">Quanto la ricordi?${c ? ` <span class="mu">· prossimo ripasso: ${c.due <= today() ? 'oggi' : esc(c.due)}</span>` : ''}</div><div class="row">${A.GRADES.map((n, i) => `<button class="btn sm ${i === 0 ? 'bad' : ''}" data-a="gradeCard" data-id="${esc(id)}" data-g="${i}">${n}</button>`).join('')}</div>`}
  </article>`;
};
A.openPhrase = id => A.modal(`<div class="row sp"><h3>Scheda espressione</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div>${A.phraseCard(id).replace('class="card phr fade"', 'class="phr"')}`);

/* ── Grafici (HTML puro) ── */
A.colChart = (vals, labels, goal) => {
  const max = Math.max(goal || 0, ...vals, 1);
  return `<div style="display:flex;align-items:flex-end;gap:${vals.length > 14 ? 2 : 8}px;height:140px;position:relative" role="img" aria-label="Minuti di studio per giorno">
  ${goal ? `<div style="position:absolute;left:0;right:0;bottom:${goal / max * 100}%;border-top:1.5px dashed var(--gd);opacity:.7"></div>` : ''}
  ${vals.map((v, i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end" title="${esc(labels[i])}: ${v} min"><div style="width:100%;max-width:34px;height:${Math.max(v ? 4 : 2, v / max * 100)}%;background:${v >= (goal || 1e9) ? 'var(--ac)' : v ? 'color-mix(in srgb,var(--ac) 55%,transparent)' : 'var(--sf3)'};border-radius:6px 6px 3px 3px"></div></div>`).join('')}</div>
  <div style="display:flex;gap:${vals.length > 14 ? 2 : 8}px;margin-top:6px">${labels.map((l, i) => `<span class="xs mu" style="flex:1;text-align:center;white-space:nowrap;overflow:hidden">${vals.length > 14 ? (i % 5 === 0 ? esc(l) : '') : esc(l)}</span>`).join('')}</div>`;
};
A.lastDays = n => { const out = []; for (let i = n - 1; i >= 0; i--) { const d = A.addDays(today(), -i); out.push([d, Math.round(((A.st.days[d] || {}).sec || 0) / 60)]); } return out; };
const WD = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const wd = d => { const [y, m, dd] = d.split('-').map(Number); return WD[new Date(y, m - 1, dd).getDay()]; };
A.ring = (v, max) => { const p = Math.min(1, v / Math.max(1, max)), r = 40, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 96 96" role="img" aria-label="${v} di ${max} minuti"><circle cx="48" cy="48" r="${r}" fill="none" stroke="rgb(255 255 255/.15)" stroke-width="9"/><circle cx="48" cy="48" r="${r}" fill="none" stroke="#e9c46a" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 48 48)"/><text x="48" y="46" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">${v}</text><text x="48" y="64" text-anchor="middle" font-size="11" fill="#cbd5e1">/ ${max} min</text></svg>`; };

/* ── Livelli ── */
A.metrics = () => {
  const st = A.st, ls = Object.values(st.lessons).filter(l => l.done).length;
  const adv = st.conv.filter(c => c.diff !== 'principiante' && c.score >= 70).length;
  return { learned: A.learned().length, mastered: A.mastered().length, scen: st.stats.scen, lessons: ls, numOk: st.stats.numbers[0], listen: A.pct(st.stats.listen), listenN: st.stats.listen[1], adv };
};
A.LEVELS = [
  { n: 'Principiante assoluto', d: 'Il punto di partenza.', req: [] },
  { n: 'Thai di sopravvivenza', d: 'Saluti, numeri, ordinare e chiedere aiuto.', req: [['Espressioni imparate', 'learned', 30], ['Scenari completati', 'scen', 3], ['Numeri capiti correttamente', 'numOk', 20]] },
  { n: 'Thai quotidiano', d: 'Gestisci bar, taxi, negozi e hotel.', req: [['Espressioni imparate', 'learned', 80], ['Espressioni padroneggiate', 'mastered', 25], ['Scenari completati', 'scen', 8], ['Lezioni completate', 'lessons', 10]] },
  { n: 'Thai sociale', d: 'Fai amicizia e organizzi uscite.', req: [['Espressioni imparate', 'learned', 150], ['Espressioni padroneggiate', 'mastered', 60], ['Scenari intermedi/avanzati ≥70%', 'adv', 6], ['Risposte di ascolto', 'listenN', 150]] },
  { n: 'Thai conversazionale', d: 'Conversazioni di qualche minuto senza aiuti.', req: [['Espressioni imparate', 'learned', 300], ['Espressioni padroneggiate', 'mastered', 150], ['Scenari intermedi/avanzati ≥70%', 'adv', 20]] },
  { n: 'Parlante indipendente', d: 'Te la cavi da solo in quasi ogni situazione.', req: [['Espressioni imparate', 'learned', 600], ['Espressioni padroneggiate', 'mastered', 350], ['Scenari intermedi/avanzati ≥70%', 'adv', 50]] }
];
A.level = () => { const m = A.metrics(); let lv = 0; for (let i = 1; i < A.LEVELS.length; i++) { if (A.LEVELS[i].req.every(r => (m[r[1]] || 0) >= r[2])) lv = i; else break; } return lv; };

/* ── DASHBOARD ── */
A.V = {};
A.V.dashboard = () => {
  const st = A.st, s = st.settings, m = A.metrics(), lv = A.level(), next = A.nextLesson(), due = A.due();
  const tmin = Math.round((A.day().sec || 0) / 60), streak = A.streak();
  const wk = A.lastDays(7), mo = A.lastDays(30);
  const weak = A.weakAreas();
  const recent = Object.entries(st.srs).filter(([, c]) => c.ok >= 1).sort((a, b) => (b[1].last > a[1].last ? 1 : -1)).slice(0, 5).map(([id]) => id);
  const goals = A.todayGoals();
  const upcoming = A.LS.filter(l => !(st.lessons[l.d] && st.lessons[l.d].done)).slice(0, 4);
  const done = A.LS.filter(l => st.lessons[l.d] && st.lessons[l.d].done).slice(-4).reverse();
  const h = new Date().getHours(), greet = h < 12 ? 'Buongiorno' : h < 18 ? 'Buon pomeriggio' : 'Buonasera';
  return `
  <section class="hero fade">
   <svg class="deco" viewBox="0 0 440 260" aria-hidden="true"><g fill="none" stroke="#e9c46a" stroke-width="2" opacity=".55"><path d="M40 250 L40 170 L70 140 L100 170 L100 250"/><path d="M55 170 L70 120 L85 170"/><path d="M70 120 L70 70"/><circle cx="70" cy="62" r="6"/></g><g fill="none" stroke="#5eead4" stroke-width="2.2" opacity=".7"><path d="M150 250 V160 l40-35 40 35 v90"/><path d="M165 160 l25-55 25 55"/><path d="M190 105 V40"/><path d="M178 52h24M181 64h18M184 76h12"/><path d="M250 250 V185 l30-25 30 25 v65"/><path d="M262 185 l18-40 18 40"/><path d="M280 145 V100"/></g><g fill="none" stroke="#e9c46a" stroke-width="1.6" opacity=".45"><path d="M330 250 V200 l25-20 25 20 v50"/><path d="M355 180 V150"/></g><path d="M0 252 H440" stroke="#5eead4" stroke-width="1.5" opacity=".5"/><g fill="#5eead4" opacity=".75"><circle cx="300" cy="40" r="20"/></g><g fill="#0f2a3a" opacity=".9"><circle cx="292" cy="34" r="18"/></g></svg>
   <div style="max-width:620px;position:relative">
    <div class="row"><span class="pill">${ic('award')} ${esc(A.LEVELS[lv].n)}</span><span class="pill">${ic('flame')} ${streak} ${streak === 1 ? 'giorno' : 'giorni'} di fila</span></div>
    <h1 style="margin-top:14px">${greet}, ${esc(s.name)}.<br><span style="color:#5eead4" class="th">สวัสดีครับ</span> <span style="font-size:.6em;color:#e9c46a">sà-wàt-dii khráp</span></h1>
    <p class="mu">${next ? `Prossima tappa: <b style="color:#fff">Giorno ${next.d} — ${esc(next.t)}</b>. ${esc(next.goal)}.` : 'Hai completato tutte le lezioni disponibili: continua con ripasso e conversazioni.'}</p>
    <div class="row" style="margin-top:16px;gap:16px">${A.ring(tmin, s.goal)}
     <div class="stack" style="flex:1;min-width:220px"><button class="btn gold big" data-a="continue">${ic('play')} ${due.length && !A.day().did.review ? 'Prima il ripasso di oggi' : 'Continua a imparare'}</button>
     <div class="xs" style="color:#cbd5e1">${due.length ? `${due.length} espressioni da ripassare oggi` : 'Nessun ripasso in scadenza'} · obiettivo ${s.goal} min al giorno</div></div></div>
   </div>
  </section>
  <section class="grid g4" style="margin-top:16px">
   ${[['clock', A.totalMin() + ' min', 'Tempo totale di studio'], ['messages-square', m.learned, 'Espressioni imparate'], ['gem', m.mastered, 'Espressioni padroneggiate'], ['type', A.wordsKnown(), 'Parole thai che riconosci'],
      ['headphones', m.listen == null ? '—' : m.listen + '%', 'Ascolto: risposte giuste'], ['audio-lines', st.stats.pron[1], 'Esercizi di pronuncia svolti'], ['users', st.stats.scen, 'Conversazioni completate'], ['book-check', m.lessons + ' / ' + A.LS.length, 'Lezioni completate']]
      .map(([i, v, l]) => `<div class="card stat">${ic(i, 'mu')}<b style="margin-top:6px">${v}</b><span>${l}</span></div>`).join('')}
  </section>
  <section class="grid g2" style="margin-top:16px">
   <div class="card"><h3>Obiettivi di oggi</h3><div class="list">${goals.map(g => `<button class="li" data-a="go" data-v="${g.go}">${ic(g.done ? 'circle-check' : 'circle', g.done ? '' : 'mu')}<span class="grow" style="${g.done ? 'text-decoration:line-through;color:var(--mu)' : ''}">${esc(g.t)}</span>${ic('chevron-right', 'mu')}</button>`).join('')}</div></div>
   <div class="card"><div class="row sp"><h3>Questa settimana</h3><span class="xs mu">minuti al giorno · linea = obiettivo</span></div>${A.colChart(wk.map(x => x[1]), wk.map(x => wd(x[0])), s.goal)}</div>
  </section>
  <section class="grid g2" style="margin-top:16px">
   <div class="card"><h3>Lezione consigliata</h3>${A.recommend()}</div>
   <div class="card"><div class="row sp"><h3>Ultimi 30 giorni</h3><span class="xs mu">${mo.filter(x => x[1] > 0).length} giorni attivi</span></div>${A.colChart(mo.map(x => x[1]), mo.map(x => x[0].slice(8)), 0)}</div>
  </section>
  <section class="grid g3" style="margin-top:16px">
   <div class="card"><h3>Da ripassare</h3>${due.length ? `<div class="list">${due.slice(0, 4).map(id => A.miniPh(id)).join('')}</div><button class="btn pri" style="margin-top:10px" data-a="go" data-v="ripasso">${ic('repeat')} Ripassa ${due.length}</button>` : '<p class="mu">Nessuna espressione in scadenza. Le espressioni entrano in ripasso dopo le lezioni.</p>'}</div>
   <div class="card"><h3>Aree più deboli</h3>${weak.length ? `<div class="list">${weak.map(w => `<div><div class="row sp sm"><b>${esc(w.n)}</b><span class="mu">${w.p}%</span></div><div class="bar ${w.p < 60 ? 'gd' : ''}"><i style="width:${w.p}%"></i></div></div>`).join('')}</div>` : '<p class="mu">Servono almeno 5 risposte per area prima di mostrarle. Nessun dato inventato.</p>'}</div>
   <div class="card"><h3>Imparate di recente</h3>${recent.length ? `<div class="list">${recent.map(id => A.miniPh(id)).join('')}</div>` : '<p class="mu">Ancora nessuna. Un\'espressione conta come imparata dopo almeno una risposta corretta, non solo perché l\'hai vista.</p>'}</div>
  </section>
  <section class="grid g2" style="margin-top:16px">
   <div class="card"><h3>Lezioni completate</h3>${done.length ? `<div class="list">${done.map(l => `<button class="li" data-a="lesson" data-d="${l.d}"><span class="pill ok">G${l.d}</span><span class="grow">${esc(l.t)}</span><span class="mu sm">${st.lessons[l.d].known ? 'Già fatta' : st.lessons[l.d].score + '%'}</span></button>`).join('')}</div>` : '<p class="mu">Nessuna lezione completata per ora.</p>'}</div>
   <div class="card"><h3>Prossime lezioni</h3><div class="list">${upcoming.map(l => `<button class="li" data-a="lesson" data-d="${l.d}"><span class="pill gd">G${l.d}</span><span class="grow">${esc(l.t)}</span>${ic('chevron-right', 'mu')}</button>`).join('')}</div></div>
  </section>`;
};
A.weakAreas = () => { const s = A.st.stats; return [['Ascolto', s.listen], ['Richiamo del vocabolario', s.recall], ['Numeri e prezzi', s.numbers], ['Risposte in conversazione', s.conv]].filter(x => x[1][1] >= 5).map(([n, a]) => ({ n, p: A.pct(a) })).sort((a, b) => a.p - b.p).slice(0, 4); };
A.todayGoals = () => {
  const d = A.day(), next = A.nextLesson(), due = A.due().length;
  return [
    { t: next ? `Completa la lezione del giorno ${next.d}` : 'Ripeti una lezione a scelta', done: !!d.did.lesson, go: 'continue' },
    { t: due ? `Ripassa le espressioni in scadenza (${due})` : 'Ripasso del giorno', done: !!d.did.review || !due, go: 'ripasso' },
    ...(A.wordsSeen().length ? [{ t: 'Ripassa le parole singole', done: !!d.did.words || !A.wordsDue().length, go: 'ripasso' }] : []),
    { t: 'Un giro di numeri e prezzi', done: !!d.did.numbers, go: 'ascolto' },
    { t: 'Una conversazione simulata', done: !!d.did.conv, go: 'conversazioni' },
    { t: `Raggiungi ${A.st.settings.goal} minuti di studio`, done: d.sec / 60 >= A.st.settings.goal, go: 'continue' }
  ];
};
A.recommend = () => {
  const next = A.nextLesson(), w = A.weakAreas()[0], due = A.due().length;
  let html = '';
  if (due && !A.day().did.review) html = `<p>${due === 1 ? 'Hai <b>1</b> frase che rischi' : `Hai <b>${due}</b> frasi che rischi`} di dimenticare: ripassale prima della lezione nuova.</p><button class="btn pri" data-a="reviewGo">${ic('repeat')} Inizia il ripasso</button>`;
  else if (w && w.p < 60) html = `<p>La tua area più debole è <b>${esc(w.n)}</b> (${w.p}%). Un allenamento mirato di 5 minuti fa la differenza.</p><button class="btn pri" data-a="go" data-v="${w.n.startsWith('Numeri') || w.n === 'Ascolto' ? 'ascolto' : w.n.startsWith('Risposte') ? 'conversazioni' : 'ripasso'}">${ic('target')} Allenati</button>`;
  else if (next) html = `<p><b>Giorno ${next.d} — ${esc(next.t)}</b><br><span class="mu">${esc(next.goal)} · ${next.ids.length} nuove espressioni · circa 20–25 minuti</span></p><button class="btn pri" data-a="lesson" data-d="${next.d}">${ic('play')} Inizia</button>`;
  else html = `<p>Tutte le lezioni disponibili sono completate. Prova la Modalità Bangkok.</p><button class="btn pri" data-a="go" data-v="conversazioni">${ic('building-2')} Modalità Bangkok</button>`;
  return html;
};

/* ── LEZIONI ── */
A.V.lezioni = () => {
  const st = A.st, next = A.nextLesson(), weeks = [];
  for (let w = 0; w < 13; w++) weeks.push({ t: S.planWeeks[w], days: Array.from({ length: 7 }, (_, i) => w * 7 + i + 1).filter(d => d <= 90) });
  return `<h1>Lezioni</h1><p class="mu">Percorso di 90 giorni. Ogni lezione: ripasso, nuove espressioni, ascolto, pronuncia, richiamo attivo, conversazione, test e sfida pratica (20–30 minuti). Disponibili ora: <b>${A.LS.length} giorni</b> con ${S.phrases.length} espressioni.</p>
  ${weeks.map(w => `<section style="margin-top:22px"><h3>${esc(w.t)}</h3><div class="grid g4">${w.days.map(d => { const l = A.LS.find(x => x.d === d), r = st.lessons[d];
    if (!l) return `<div class="lesson-day soon"><span class="pill">Giorno ${d}</span><span class="sm mu">In preparazione. Questi giorni verranno sbloccati quando il database crescerà (Fase 2): nel frattempo usa ripasso, ascolto e conversazioni.</span></div>`;
    return `<button class="lesson-day ${r && r.done ? 'done' : next && next.d === d ? 'next' : ''}" data-a="lesson" data-d="${d}"><span class="row sp"><span class="pill ${r && r.done ? 'ok' : next && next.d === d ? 'gd' : ''}">Giorno ${d}</span>${r && r.done ? `<span class="sm" style="color:var(--ok)">${ic('check')} ${r.known ? 'Già fatta' : r.score + '%'}</span>` : ''}</span><b>${esc(l.t)}</b><span class="xs mu">${esc(l.goal)}</span></button>`; }).join('')}</div></section>`).join('')}`;
};

/* "La so già": la lezione risulta fatta e le sue frasi vanno nel ripasso di oggi. Le schede già presenti non si toccano. */
A.markKnown = d => {
  const l = A.LS.find(x => x.d === +d), r = l && A.st.lessons[l.d]; if (!l || (r && r.done)) return false;
  A.st.lessons[l.d] = { done: true, score: 0, date: A.today(), known: true };
  l.ids.forEach(id => { if (!A.st.srs[id]) { A.introduce(id); A.st.srs[id].seen = A.addDays(A.today(), -1); } });
  if (A.LP && A.LP.l.d === l.d) { A.LP = null; A.saveLP(); }
  A.save(); return true;
};
/* Una volta sola: le lezioni 1 e 2 erano state fatte, ma il difetto di salvataggio corretto il 26/12/2026 le aveva cancellate */
A.recoverLessons = () => { if (A.st.rec12) return false; A.st.rec12 = 1; const n = [1, 2].filter(A.markKnown).length; A.save(); return n > 0; };

/* Lettore di lezione */
A.LP = null;
A.startLesson = (d, step) => {
  const l = A.LS.find(x => x.d === +d); if (!l) return;
  if (step == null && A.LP && A.LP.l.d === l.d) return A.go('lezione');
  A.LP = newLP(l, step); A.go('lezione');
};
const newLP = (l, step) => {
  const steps = [['review', 'Ripasso'], ['learn', 'Nuove espressioni'], ['listen', 'Ascolto'], ['pron', 'Pronuncia'], ['recall', 'Richiamo attivo'], ['convo', 'Conversazione'], ['test', 'Test finale'], ['challenge', 'Sfida del giorno']];
  return { l, steps, si: step || 0, li: 0, max: A.st.lessons[l.d] && A.st.lessons[l.d].done ? steps.length - 1 : (step || 0), start: Date.now(), q: {} };
};
/* La lezione in corso resta ricordata su questo dispositivo: si riprende dal punto esatto */
const LPK = 'sawatdee.lezione';
A.saveLP = () => { try { const P = A.LP; if (!P) localStorage.removeItem(LPK); else localStorage.setItem(LPK, JSON.stringify({ d: P.l.d, si: P.si, li: P.li, max: P.max, score: P.score })); } catch (e) { } };
A.loadLP = () => { try { const x = JSON.parse(localStorage.getItem(LPK) || 'null'); const l = x && A.LS.find(y => y.d === x.d); if (!l) return; const P = A.LP = newLP(l, x.si); P.li = Math.min(x.li || 0, P.l.ids.length - 1); P.max = Math.max(P.max, x.max || 0); P.score = x.score; } catch (e) { } };
/* Uscendo da un passo la conversazione si mette da parte, non si perde */
A.lessonPark = () => { const P = A.LP; if (!P || !P.convStarted) return; P.cv = A.CV; P.convStarted = false; A.CV = null; A.audio.stop(); };
A.lessonGo = (i, li) => { const P = A.LP; if (!P || i < 0 || i > P.max) return; A.lessonPark(); A.audio.stop(); P.si = i; P.li = li || 0; A.render(); window.scrollTo(0, 0); };
A.resumeBar = () => { const P = A.LP; return P ? `<div class="card resume row sp"><span class="sm">Lezione in corso: <b>Giorno ${P.l.d} · ${P.steps[P.si][1]}</b></span><span class="row"><button class="btn sm gold" data-a="lresume">${ic('arrow-left')} Torna alla lezione</button><button class="btn sm ghost" data-a="ldrop" aria-label="Chiudi la lezione in corso">${ic('x')}</button></span></div>` : ''; };
A.V.lezione = () => {
  const P = A.LP; if (!P) return A.V.lezioni();
  const [k, name] = P.steps[P.si];
  const head = `<div class="row sp"><button class="btn sm ghost" data-a="go" data-v="lezioni">${ic('arrow-left')} Lezioni</button><span class="pill gd">Giorno ${P.l.d} · ${esc(P.l.t)}</span></div>
  <button class="btn sm" style="margin-top:10px" data-a="sheet" data-d="${P.l.d}">${ic('file-text')} Parole e frasi della lezione</button>
  <div class="phases" id="phases" role="group" aria-label="Passi della lezione">${P.steps.map((s, i) => `<button class="btn sm ${i === P.si ? 'on' : ''}" data-a="lgo" data-i="${i}" ${i === P.si ? 'aria-current="step"' : ''} ${i > P.max ? 'disabled' : ''}>${i < P.max && i !== P.si ? ic('check') : ''}${i + 1}. ${s[1]}</button>`).join('')}</div>
  <p class="sm mu">Passo ${P.si + 1} di ${P.steps.length}: <b style="color:var(--ink)">${name}</b>. Tocca un passo già fatto per tornarci: non perdi nulla.</p>${A.st.lessons[P.l.d] && A.st.lessons[P.l.d].done ? '' : `<p><button class="btn sm ghost" data-a="lknown">${ic('check')} La so già, mettila nel ripasso</button></p>`}`;
  return head + `<div id="lstep">${A.lessonStep(k)}</div>`;
};
A.lessonNext = () => { const P = A.LP; A.lessonPark(); P.si++; P.li = 0; P.max = Math.max(P.max, Math.min(P.si, P.steps.length - 1)); if (P.si >= P.steps.length) return A.finishLesson(); A.render(); };
/* Un esercizio lasciato a metà si ritrova dove era; se è stato chiuso con "Avanti" riparte nuovo */
const keepQuiz = (k, make) => { const P = A.LP, Q = P.q[k]; if (Q && !Q.closed) { if (Q.answered && Q.i < Q.items.length) Q.i++; A.Q = Q; } else { make(); P.q[k] = A.Q; } return A.quizHTML(); };
A.lessonStep = k => {
  const P = A.LP, ids = P.l.ids;
  if (k === 'review') {
    if (P.q.review && !P.q.review.closed) { A.F = P.q.review; return A.flashHTML(); }
    const due = A.due().filter(id => !ids.includes(id)).slice(0, 8);
    if (!due.length) return `<div class="card"><h2>Ripasso</h2><p class="mu">Nessuna espressione in scadenza: si parte subito con le novità.</p><button class="btn pri" data-a="lnext">${ic('arrow-right')} Avanti</button></div>`;
    A.startFlash(due, 'Ripasso iniziale', () => A.lessonNext(), true); P.q.review = A.F; return A.flashHTML();
  }
  if (k === 'learn') {
    const id = ids[P.li]; A.introduce(id);
    return `<p class="sm mu">Espressione ${P.li + 1} di ${ids.length}. Ascolta, ripeti ad alta voce almeno due volte, poi vai avanti.</p>${A.phraseCard(id, { noGrade: true })}
    <div class="row" style="margin-top:12px">${P.li > 0 ? `<button class="btn" data-a="lprev">${ic('arrow-left')} Indietro</button>` : ''}<button class="btn pri" data-a="${P.li < ids.length - 1 ? 'lnextItem' : 'lnext'}">${ic('arrow-right')} ${P.li < ids.length - 1 ? 'Prossima espressione' : 'Vai all\'ascolto'}</button></div>`;
  }
  if (k === 'listen') return keepQuiz(k, () => {
    let items = ids.map(id => A.mk.meaning(id)).filter(Boolean);
    items = items.concat(ids.map(id => A.mk.reply(id)).filter(Boolean).slice(0, 3));
    if (P.l.numbers) items = items.concat([0, 1, 2, 3].map(() => A.mk.number()));
    if (P.l.times) items = items.concat([0, 1, 2].map(() => A.mk.time()));
    A.startQuiz(shuffle(items).slice(0, 10), 'Ascolto', () => A.lessonNext(), true);
  });
  if (k === 'pron') {
    const say = ids.filter(id => !A.hearOnly(A.ph(id))), list = say.length ? say : ids;
    P.li = Math.min(P.li, list.length - 1); const id = list[P.li], last = P.li === list.length - 1;
    return `<div class="card"><h2>Pronuncia</h2><p class="mu">Ascolta, ripeti subito sopra la voce (shadowing), poi registrati se il tuo browser lo permette. Puoi cambiare espressione e tornare indietro quando vuoi; ne bastano 3 per proseguire.</p>
    <div class="lbl">Scegli l'espressione (${P.li + 1} di ${list.length})</div><div class="chips">${list.map((x, i) => `<button class="btn sm ${i === P.li ? 'pri' : ''}" data-a="litem" data-i="${i}" ${i === P.li ? 'aria-current="true"' : ''}>${esc(A.ph(x).it)}</button>`).join('')}</div></div><div style="margin-top:12px">${A.practiceHTML(id)}</div>
    <div class="row" style="margin-top:12px">${P.li > 0 ? `<button class="btn" data-a="lprev">${ic('arrow-left')} Espressione precedente</button>` : ''}${last ? '' : `<button class="btn pri" data-a="lnextItem">${ic('arrow-right')} Prossima espressione</button>`}<button class="btn ${last ? 'pri' : ''}" data-a="lnext">${ic('skip-forward')} Vai al richiamo attivo</button></div>`;
  }
  if (k === 'recall') return keepQuiz(k, () => {
    const items = shuffle(ids.filter(id => !A.hearOnly(A.ph(id)))).map((id, i) => i % 2 ? A.mk.typeRom(id) : A.mk.toThai(id)).filter(Boolean);
    A.startQuiz(items, 'Richiamo attivo', () => A.lessonNext(), true);
  });
  if (k === 'convo') {
    if (!P.convStarted) { P.convStarted = true; if (P.cv && !P.cv.done) A.CV = P.cv; else A.convStart(P.l.dlg, { embed: true }); }
    return `<div id="convo">${A.convHTML()}</div><div class="row" style="margin-top:12px"><button class="btn" id="cvSkip" data-a="lnext">${ic('skip-forward')} ${A.CV && A.CV.done ? 'Avanti' : 'Salta la conversazione'}</button></div>`;
  }
  if (k === 'test') return keepQuiz(k, () => {
    const pool = ids.concat(A.learned().filter(i => !ids.includes(i)).slice(0, 6));
    const mks = [A.mk.meaning, A.mk.toThai, A.mk.typeRom, A.mk.meaning];
    const items = shuffle(pool).slice(0, 8).map((id, i) => mks[i % 4](id)).filter(Boolean);
    if (P.l.numbers) items.push(A.mk.number());
    A.startQuiz(items, 'Test finale', r => { P.score = r; A.lessonNext(); }, true, true);
  });
  if (k === 'challenge') {
    const ok = A.st.challenges[P.l.d];
    return `<div class="card"><h2>Sfida pratica del giorno</h2><p style="font-size:18px">${esc(P.l.ch)}</p><div class="row"><button class="btn ${ok ? 'pri' : ''}" data-a="chal" data-d="${P.l.d}">${ic(ok ? 'circle-check' : 'circle')} ${ok ? 'Sfida completata' : 'Segna come fatta (anche più tardi)'}</button><button class="btn gold" data-a="lnext">${ic('flag')} Chiudi la lezione</button></div></div>`;
  }
  return '';
};
A.finishLesson = () => {
  const P = A.LP, sc = P.score ? Math.round(P.score.ok / Math.max(1, P.score.tot) * 100) : 0;
  const prev = A.st.lessons[P.l.d];
  A.st.lessons[P.l.d] = { done: true, score: Math.max(sc, prev && prev.score || 0), date: today(), last: sc };
  A.day().did.lesson = true; A.save();
  const learnedNow = P.l.ids.filter(id => (A.card(id) || {}).ok >= 1).length;
  A.LP = null; A.saveLP();
  document.getElementById('main').innerHTML = `<div class="card fade" style="max-width:640px"><span class="pill ok">${ic('party-popper')} Lezione completata</span><h1 style="margin-top:12px">Giorno ${P.l.d}: ${esc(P.l.t)}</h1>
  <p>Test finale: <b>${sc}%</b>. Espressioni di oggi con almeno una risposta giusta: <b>${learnedNow} su ${P.l.ids.length}</b>. Le altre torneranno nel ripasso finché non le ricordi.</p>
  <div class="fb info" style="margin-bottom:14px"><b style="color:var(--ink)">Il punteggio di oggi non basta per ricordarle.</b> Stasera ripeti le frasi di oggi. Da domani le ritrovi nel ripasso: se le ricordi, tornano dopo circa 3 giorni, 1 settimana, 3 settimane e 2 mesi. Per oggi una lezione nuova è sufficiente.</div>
  <div class="row"><button class="btn pri" data-a="todayGo">${ic('brain')} Ripeti le frasi di oggi</button><button class="btn" data-a="go" data-v="dashboard">${ic('layout-dashboard')} Dashboard</button><button class="btn" data-a="lessonAt" data-d="${P.l.d}" data-i="1">${ic('book-open')} Rivedi le espressioni</button><button class="btn" data-a="lessonAt" data-d="${P.l.d}" data-i="3">${ic('mic')} Riprova la pronuncia</button><button class="btn" data-a="lesson" data-d="${P.l.d}">${ic('rotate-ccw')} Ripeti tutto</button></div></div>`;
  A.icons();
};

/* ── Motore esercizi ── */
const optsFrom = (id, field, n = 4) => { const p = A.ph(id); const pool = shuffle(A.allPhrases().filter(x => x.id !== id && (field !== 'r' || !A.hearOnly(x)) && x[field] && x[field] !== p[field] && x.th)); const o = [p].concat(pool.slice(0, n - 1)); return shuffle(o); };
A.mk = {
  meaning: id => { const p = A.ph(id); if (!p || !p.th) return null; const o = optsFrom(id, 'it'); return { type: 'meaning', id, cat: 'listen', th: p.th, g: A.phGender(p), q: 'Ascolta: cosa significa?', opts: o.map(x => ({ l: x.it })), ans: o.findIndex(x => x.id === id) }; },
  toThai: id => { const p = A.ph(id); if (!p || !p.th) return null; if (A.hearOnly(p)) return A.mk.meaning(id); const o = optsFrom(id, 'r'); return { type: 'toThai', id, cat: 'recall', q: 'Come si dice in thai?', big: p.it, opts: o.map(x => ({ l: A.rom(x.r), sub: A.itp(x.r), it: x.it, th: x.th, g: A.phGender(x) })), ans: o.findIndex(x => x.id === id) }; },
  toIt: id => { const p = A.ph(id); if (!p) return null; const o = optsFrom(id, 'it'); return { type: 'toIt', id, cat: 'recall', q: 'Cosa significa?', big: A.rom(p.r), th: p.th, g: A.phGender(p), opts: o.map(x => ({ l: x.it })), ans: o.findIndex(x => x.id === id) }; },
  typeRom: id => { const p = A.ph(id); if (!p) return null; if (A.hearOnly(p)) return A.mk.meaning(id); return { type: 'typeRom', id, cat: 'recall', q: 'Scrivilo in thai con lettere latine (gli accenti non servono)', big: p.it }; },
  reply: id => { const p = A.ph(id); if (!p || !p.th || !p.rep || !p.rep.filter(A.ph).length) return null; const good = A.ph(pick(p.rep.filter(A.ph))); const pool = shuffle(S.phrases.filter(x => x.id !== id && !(p.rep || []).includes(x.id) && x.m !== p.m)).slice(0, 3); const o = shuffle([good].concat(pool)); return { type: 'reply', id: good.id, cat: 'listen', th: p.th, g: A.phGender(p), q: 'Ascolta la domanda: quale risposta ha senso?', opts: o.map(x => ({ l: A.rom(x.r), sub: x.it, th: x.th, g: A.phGender(x) })), ans: o.indexOf(good), qid: id }; },
  number: kind => { kind = kind || pick(['price', 'price', 'price', 'phone', 'room']); let n, th, r, label;
    if (kind === 'phone') { const s = '08' + Math.floor(Math.random() * 1e8).toString().padStart(8, '0'); const d = A.digits(s); n = s; th = d.th; r = d.r; label = 'Numero di telefono: scrivi tutte le cifre'; }
    else if (kind === 'room') { n = String(pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) * 100 + Math.floor(Math.random() * 30) + 1); const d = A.digits(n); th = 'ห้อง ' + d.th; r = 'hɔɔngF ' + d.r; label = 'Numero di stanza (le cifre si leggono una a una)'; }
    else { const v = A.randPrice(); n = String(v); const w = A.num(v); th = w.th + 'บาท'; r = w.r + ' baatL'; label = 'Prezzo in baht'; }
    return { type: 'number', cat: 'numbers', th, r, ans: n, q: label, g: 'f' }; },
  time: () => { const h = Math.floor(Math.random() * 24) + 1, half = Math.random() < .25; const t = A.timeTh(h % 24 === 0 ? 24 : h, half); const others = new Set([t.it]); const opts = [t]; while (opts.length < 4) { const hh = Math.floor(Math.random() * 24) + 1; const x = A.timeTh(hh, Math.random() < .25); if (!others.has(x.it)) { others.add(x.it); opts.push(x); } } const o = shuffle(opts); return { type: 'time', cat: 'numbers', th: t.th, r: t.r, g: 'f', q: 'Che ora è? (orario thai parlato)', opts: o.map(x => ({ l: x.it === '24:00' ? '00:00 (mezzanotte)' : x.it })), ans: o.indexOf(t) }; },
  pair: () => { const g = pick(S.pairs); const t = pick(g.items); return { type: 'pair', cat: 'listen', th: t[0], g: 'f', q: `${g.g}: quale parola senti?`, tip: g.tip, opts: g.items.map(x => ({ l: A.rom(x[1]), sub: x[2], tones: x[1] })), ans: g.items.indexOf(t) }; },
  line: () => { const d = pick(S.dialogues); const n = pick(Object.values(d.nodes)); const L = A.line(n.npc[0]); if (!L.th) return null; const pool = shuffle(S.dialogues.flatMap(x => Object.values(x.nodes).map(y => A.line(y.npc[0]))).filter(x => x.it !== L.it)).slice(0, 3); const o = shuffle([L].concat(pool)); return { type: 'line', cat: 'listen', th: L.th, r: L.r, g: d.g, q: `Velocità naturale, solo audio (${d.who}, ${d.place}): cosa ha detto?`, fast: true, opts: o.map(x => ({ l: x.it })), ans: o.indexOf(L) }; }
};
A.Q = null;
A.startQuiz = (items, title, onDone, embed, isTest) => { A.Q = { items: items.filter(Boolean), i: 0, ok: 0, title, onDone, embed, isTest, answered: false, t0: 0, autoplay: true }; };
A.quizHTML = () => {
  const Q = A.Q; if (!Q) return '';
  if (Q.i >= Q.items.length) {
    const p = Math.round(Q.ok / Math.max(1, Q.items.length) * 100);
    return `<div class="card fade"><h2>${esc(Q.title)}: ${Q.ok} / ${Q.items.length}</h2><div class="bar" style="margin:10px 0 16px"><i style="width:${p}%"></i></div><p class="mu">${p >= 80 ? 'Ottimo lavoro.' : p >= 50 ? 'Buona base: gli errori sono già nel ripasso.' : 'Normale all\'inizio: gli errori tornano nel ripasso finché non li ricordi.'}</p><button class="btn pri" data-a="quizDone">${ic('arrow-right')} ${Q.embed ? 'Avanti' : 'Fine'}</button>${Q.embed ? '' : ` <button class="btn" data-a="quizAgain">${ic('rotate-ccw')} Un altro giro</button>`}</div>`;
  }
  const it = Q.items[Q.i]; Q.answered = false; Q.t0 = Date.now();
  const audio = it.th && ['meaning', 'reply', 'number', 'time', 'pair', 'line'].includes(it.type);
  return `<div class="card fade" id="qcard"><div class="row sp"><span class="pill">${esc(Q.title)} · ${Q.i + 1}/${Q.items.length}</span><span class="pill ok">${Q.ok} giuste</span></div>
  <h3 style="margin-top:14px">${esc(it.q)}</h3>
  ${it.big ? `<div style="font-size:26px;font-weight:800;margin:6px 0 12px">${esc(it.big)}</div>` : ''}
  ${it.type === 'toIt' && it.th ? `<button class="btn sm" data-a="say" data-th="${esc(it.th)}" data-g="${it.g}">${ic('volume-2')} Ascolta</button>` : ''}
  ${audio ? `<div class="row" style="margin:8px 0 14px"><button class="btn pri big" data-a="qplay">${ic('volume-2')} Ascolta</button>${it.fast ? '' : `<button class="btn" data-a="qplay" data-slow="1">${ic('turtle')} Lenta</button>`}</div>` : ''}
  ${it.tip ? `<p class="sm mu">${esc(it.tip)}</p>` : ''}
  ${it.opts ? `<div class="list" id="qopts">${it.opts.map((o, i) => `<button class="opt" data-a="qans" data-i="${i}">${o.tones ? `<span class="chips" style="margin-bottom:4px">${A.sylChips(o.tones)}</span>` : ''}${esc(o.l)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</button>`).join('')}</div>` : ''}
  ${it.type === 'typeRom' || it.type === 'number' ? `<form data-f="qtype" class="row"><input type="${it.type === 'number' ? 'text' : 'text'}" id="qin" ${it.type === 'number' ? 'inputmode="numeric"' : 'autocapitalize="off" autocomplete="off" spellcheck="false"'} placeholder="${it.type === 'number' ? 'Scrivi il numero in cifre, es. 350' : 'es. sawatdii khrap'}" style="flex:1;min-width:180px"><button class="btn pri" type="submit">${ic('check')} Controlla</button></form>${it.type === 'typeRom' ? `<button class="btn sm ghost" data-a="qskip" style="margin-top:8px">Non lo so, mostrami</button>` : ''}` : ''}
  <div id="qfb" style="margin-top:12px"></div></div>`;
};
A.quizPlay = slow => { const it = A.Q.items[A.Q.i]; if (it && it.th) A.audio.play(it.th, { slow: !!slow, g: it.g, rate: it.fast ? 1.05 : undefined }); };
A.quizAnswer = (ok, shown) => {
  const Q = A.Q, it = Q.items[Q.i]; if (Q.answered) return; Q.answered = true;
  const ms = Date.now() - Q.t0;
  if (ok) Q.ok++;
  A.rec(it.cat, ok, ms);
  if (it.cat === 'numbers') A.day().did.numbers = true;
  if (it.id) A.autoGrade(it.id, ok, it.type === 'typeRom');
  const p = it.id ? A.ph(it.id) : null;
  const fb = document.getElementById('qfb');
  const shown4 = it.opts && it.opts.some(o => o.th);
  if (shown4) document.querySelectorAll('#qopts .opt').forEach((b, i) => { const o = it.opts[i]; if (o && o.it) b.insertAdjacentHTML('beforeend', `<small style="color:var(--ink)">= ${esc(o.it)}</small>`); });
  const ref = p ? `<div class="li" style="margin-top:8px"><button class="btn icon sm" data-a="say" data-th="${esc(p.th)}" data-g="${A.phGender(p)}" aria-label="Ascolta">${ic('volume-2')}</button><div class="grow"><b style="color:var(--ac)">${esc(A.rom(p.r))}</b> · <span style="color:var(--gd)">${esc(A.itp(p.r))}</span><div class="sm">${esc(p.it)}</div></div></div>${A.wordChips(p.r, it.id, A.phGender(p))}${A.toneKey()}`
    : it.r ? `<div class="li" style="margin-top:8px"><div class="grow"><b style="color:var(--ac)">${esc(A.rom(it.r))}</b>${A.wordChips(it.r, null, it.g)}</div></div>` : '';
  fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? 'Giusto!' : shown ? 'Ecco la risposta:' : 'Non proprio.'} ${!ok && it.type === 'number' ? 'Era: <b>' + esc(it.q.startsWith('Prezzo') ? Number(it.ans).toLocaleString('it-IT') + ' baht' : it.ans) + '</b>' : ''}</div>${shown4 ? '<p class="sm mu" style="margin:8px 0 0">Tocca una qualsiasi delle risposte qui sopra per riascoltarla.</p>' : ''}${ref}<button class="btn pri" style="margin-top:12px" data-a="qnext">${ic('arrow-right')} Avanti</button>`;
  A.icons(); const b = fb.querySelector('[data-a=qnext]'); b && b.focus();
};
A.quizNext = () => { A.Q.i++; A.rerenderQuiz(); };
A.rerenderQuiz = () => { const host = document.getElementById('lstep') || document.getElementById('qhost'); if (host) { host.innerHTML = A.quizHTML(); A.icons(); const it = A.Q.items[A.Q.i]; if (it && it.th && A.Q.autoplay && ['meaning', 'reply', 'number', 'time', 'pair', 'line'].includes(it.type)) A.quizPlay(false); } };

/* Flashcard SRS */
A.F = null;
A.startFlash = (ids, title, onDone, embed) => { A.F = { ids, i: 0, flip: false, title, onDone, embed, again: [], known: 0, total: ids.length, dir: 'mix' }; };
/* Nel ripasso misto quasi sempre si produce la frase; una volta su tre la si riconosce a orecchio */
A.flashDir = id => { const p = A.ph(id), c = A.card(id), d = A.F.dir || 'it'; return A.hearOnly(p) ? 'th' : d !== 'mix' ? d : c && c.r % 3 === 2 ? 'th' : 'it'; };
A.flashHTML = () => {
  const F = A.F; if (!F) return '';
  if (F.i >= F.ids.length) return `<div class="card fade"><h2>${esc(F.title)} completato</h2><p>Ricordate al primo colpo: <b>${F.known} su ${F.total}</b>. Quelle sbagliate tornano domani, le altre sempre più di rado.</p><button class="btn pri" data-a="flashDone">${ic('arrow-right')} ${F.embed ? 'Avanti' : 'Fine'}</button>${!F.embed && !F.words && A.wordsDue().length ? ` <button class="btn gold" data-a="r_words">${ic('type')} Ora le parole singole (${A.wordsDue().length})</button>` : ''}${!F.embed && A.nextLesson() && !A.day().did.lesson ? ` <button class="btn" data-a="lesson" data-d="${A.nextLesson().d}">${ic('book-open')} Vai alla lezione nuova</button>` : ''}</div>`;
  const id = F.ids[F.i], p = A.ph(id); if (!p) { F.i++; return A.flashHTML(); }
  const dir = A.flashDir(id), M = A.mic, canRecog = M.inClaude ? !!M.dict : !!M.native, c = A.card(id) || { e: 2.5, i: 0, due: today() };
  const ex = p.word && F.flip ? A.wordExample(id) : null;
  const u = A.units(p.r, id), sug = F.heard ? (F.heard.s >= .8 ? 2 : F.heard.s >= .5 ? 1 : 0) : -1;
  return `<div class="card fade"><div class="row sp"><span class="pill">${esc(F.title)} · ${F.i + 1}/${F.ids.length}</span>${A.tagsFor(p)}</div>
  <div style="text-align:center;padding:26px 0 10px">
   ${dir === 'it' ? `<div class="mu sm">${p.word ? 'Come si dice questa parola? Dilla ad alta voce' : 'Dillo in thai ad alta voce, prima di guardare'}</div><div style="font-size:28px;font-weight:800">${esc(p.it)}</div>` : `<div class="mu sm">Ascolta e ricorda il significato</div><button class="btn pri big" data-a="say" data-th="${esc(p.th)}" data-g="${A.phGender(p)}" style="margin-top:8px">${ic('volume-2')} Ascolta</button>`}
  </div>
  ${F.hint && !F.flip ? `<p style="text-align:center">Comincia con <b style="color:var(--ac)">${esc(A.rom(u[0].r))}</b>${u[0].it ? ` (${esc(u[0].it)})` : ''}</p>` : ''}
  ${F.flip ? `<div class="fade" style="text-align:center">${F.heard ? `<div class="fb ${sug === 2 ? 'ok' : 'warn'}" style="margin-bottom:12px">Ho sentito: ${esc(A.romThai(F.heard.t) || F.heard.t)}</div>` : ''}<div class="phr"><div class="rom">${esc(A.rom(p.r))}</div><div class="itp">${esc(A.itp(p.r))}</div>${dir !== 'it' ? `<div class="it" style="margin-top:6px">${esc(p.it)}</div>` : ''}</div><div style="display:flex;flex-direction:column;align-items:center;margin:10px 0">${A.wordChips(p.r, id, A.phGender(p)).replace('class="words"', 'class="words" style="justify-content:center"')}${A.toneKey()}</div>${ex ? `<div class="fb info" style="margin-bottom:12px"><span class="sm">La trovi qui:</span> <b style="color:var(--ac)">${esc(A.rom(ex.r))}</b> <span class="sm">${esc(ex.it)}</span> <button class="btn icon sm" data-a="say" data-th="${esc(ex.th)}" data-g="${A.phGender(ex)}" aria-label="Ascolta la frase">${ic('volume-2')}</button></div>` : ''}${dir === 'it' ? A.sayBtns(p.th, A.phGender(p), false).replace('class="row"', 'class="row" style="justify-content:center"') : ''}
   <div class="lbl" style="margin-top:16px">Quanto la ricordavi?</div><div class="row" style="justify-content:center">${['Non la ricordavo', 'A fatica', 'La sapevo', 'Facile'].map((n, i) => `<button class="btn sm ${i === 0 ? 'bad' : ''} ${i === sug ? 'pri' : ''}" style="flex-direction:column;gap:0;min-height:52px" data-a="flashGrade" data-g="${i}"><span>${n}</span><span class="xs">${i === 0 ? 'torna tra poco' : A.inDays(A.nextStep(c, i).i)}</span></button>`).join('')}</div></div>`
    : `<div class="row" style="justify-content:center">${dir === 'it' && canRecog ? `<button class="btn pri big" data-a="flashVoice">${ic('mic')} Dilla</button>` : ''}<button class="btn gold big" data-a="flashFlip">${ic('rotate-3d')} Mostra la risposta</button>${dir === 'it' && !F.hint && u.length > 1 ? `<button class="btn" data-a="flashHint">${ic('lightbulb')} Aiutino</button>` : ''}</div><p id="flashOut" class="sm mu" style="text-align:center;margin-top:10px" role="status"></p>`}
  </div>`;
};

/* ── RIPASSO ── */
A.V.ripasso = () => {
  const due = A.due(), mist = Object.entries(A.st.mistakes).sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(A.ph), seen = Object.keys(A.st.srs);
  return `<h1>Ripasso</h1>
  <section class="card"><h2>${due.length ? `Oggi: ${due.length} ${due.length === 1 ? 'frase' : 'frasi'} da ripassare` : seen.length ? 'Per oggi sei a posto' : 'Si parte dopo la prima lezione'}</h2>
   <p class="mu">Ogni frase torna proprio quando stai per dimenticarla: domani, poi dopo circa 3 giorni, 1 settimana, 3 settimane e 2 mesi. Se la sbagli, ricomincia da domani. Devi dirla tu, non sceglierla tra quattro.</p>
   <div class="row">${due.length ? `<button class="btn gold big" data-a="r_due">${ic('brain')} Inizia (circa ${Math.max(1, Math.round(Math.min(20, due.length) / 3))} min)</button>` : ''}${A.todayIds().length ? `<button class="btn ${due.length ? '' : 'pri'}" data-a="r_today">${ic('moon')} Ripeti le frasi di oggi</button>` : ''}</div></section>
  ${A.wordsCard()}
  <div id="qhost" style="margin-top:18px"></div>
  ${seen.length ? A.learnedHTML() : ''}
  <h2 style="margin-top:24px">Altri allenamenti</h2><div class="grid g3" style="margin-top:10px">
   ${[['languages', 'Italiano → Thai', 'Richiamo attivo scritto', 'r_type', !seen.length],
      ['ear', 'Thai → Italiano', 'Comprensione', 'r_toit', !seen.length],
      ['list-checks', 'Quiz a scelta multipla', 'Misto', 'r_quiz', !seen.length],
      ['timer', 'Sfida a tempo', '60 secondi', 'r_timed', !seen.length],
      ['circle-alert', 'I miei errori', `${mist.length} espressioni`, 'r_mist', !mist.length],
      ['shield-alert', 'Sfida di sopravvivenza', 'Emergenze, numeri, "non capisco"', 'r_surv', false],
      ['shuffle', 'Conversazione a sorpresa', 'Scenario casuale', 'r_randconv', false],
      ['building-2', 'Modalità Bangkok', 'Una giornata simulata', 'r_bkk', false]]
      .map(([i, t, s, a, dis]) => `<button class="card li" style="flex-direction:column;align-items:flex-start;gap:6px" data-a="${a}" ${dis ? 'disabled' : ''}>${ic(i)}<b>${t}</b><span class="xs mu">${dis ? 'Completa prima una lezione' : s}</span></button>`).join('')}
  </div>`;
};
/* Cosa ho imparato: ogni frase vista, divisa per quanto è solida, e carico dei prossimi giorni */
A.learnedHTML = () => {
  const all = Object.entries(A.st.srs).filter(([id]) => A.ph(id)), by = A.STAGES.map(() => []);
  all.sort((a, b) => a[1].due < b[1].due ? -1 : 1).forEach(([id, c]) => by[A.stageOf(c)].push(id));
  const next = Array.from({ length: 7 }, (_, i) => { const d = A.addDays(today(), i); return [i ? wd(d) : 'oggi', all.filter(([, c]) => i ? c.due === d : c.due <= d).length]; });
  return `<section class="card" style="margin-top:18px"><h2>Cosa ho imparato</h2><p class="mu sm">${all.length} frasi viste finora. Apri un gruppo per rileggerle e riascoltarle.</p>
  ${A.STAGES.map(([n, d], i) => `<details><summary><span style="flex:1">${n} <span class="pill ${['bad', 'gd', 'ac', 'ok'][i]}">${by[i].length}</span><br><span class="xs mu">${d}</span></span>${ic('chevron-down', 'mu')}</summary>${by[i].length ? `<div class="list" style="margin:8px 0">${by[i].map(id => A.miniPh(id, `<span class="xs mu">${A.dueIn(id)}</span>`)).join('')}</div>` : '<p class="sm mu">Ancora nessuna.</p>'}</details>`).join('')}
  <div class="lbl">Ripassi dei prossimi giorni</div><div class="chips">${next.map(([l, n]) => `<span class="pill">${l}: ${n}</span>`).join('')}</div></section>`;
};
A.timed = null;

/* ── ASCOLTO ── */
A.V.ascolto = () => `<h1>Ascolto</h1><p class="mu">Allena l'orecchio a capire le risposte, non solo a memorizzare domande. L'audio parte da solo; puoi riascoltare quanto vuoi.</p>
  <div class="grid g3">${[['circle-dollar-sign', 'Prezzi e numeri', 'Senti un prezzo, scrivi la cifra', 'l_num'], ['phone', 'Telefoni e stanze', 'Cifre lette una a una', 'l_phone'], ['clock', 'Orari thai', 'thûm, bàai, cháao, tii…', 'l_time'],
    ['message-circle-question', 'Significato', 'Senti e scegli il significato', 'l_mean'], ['reply', 'La risposta giusta', 'Capisci la domanda e scegli come rispondere', 'l_reply'], ['git-compare', 'Coppie simili', 'Toni, vocali lunghe, soffio', 'l_pair'],
    ['zap', 'Thai veloce', 'Battute dei dialoghi a velocità naturale, senza testo', 'l_line'], ['mic-vocal', 'Shadowing', 'Ascolta e ripeti subito', 'l_shadow'], ['shuffle', 'Mix', 'Un po\' di tutto', 'l_mix']]
    .map(([i, t, s, a]) => `<button class="card li" style="flex-direction:column;align-items:flex-start;gap:6px" data-a="${a}">${ic(i)}<b>${t}</b><span class="xs mu">${s}</span></button>`).join('')}</div>
  <div id="qhost" style="margin-top:18px"></div>`;
A.listenPool = () => { const l = A.learned(); const seen = Object.keys(A.st.srs); return (l.length >= 6 ? l : seen.length >= 6 ? seen : S.phrases.slice(0, 40).map(p => p.id)); };

/* Shadowing */
A.SH = null;
A.shadowHTML = () => {
  const s = A.SH; if (!s) return '';
  if (s.i >= s.ids.length) return `<div class="card fade"><div class="fb ok">Shadowing completato: ${s.ids.length} frasi ripetute.</div><div class="lbl">Riprendi una frase</div><div class="chips">${s.ids.map((x, i) => `<button class="btn sm" data-a="shGo" data-i="${i}">${esc(A.ph(x).it)}</button>`).join('')}</div><div class="row" style="margin-top:12px"><button class="btn pri" data-a="l_shadow">${ic('rotate-ccw')} Altre frasi</button></div></div>`;
  const p = A.ph(s.ids[s.i]);
  return `<div class="card fade"><div class="row sp"><span class="pill">Shadowing · ${s.i + 1}/${s.ids.length}</span><span class="xs mu">Ascolta e parla <b>sopra</b> la voce, imitando ritmo e toni.</span></div>
  <div class="phr" style="margin-top:12px"><div class="it">${esc(p.it)}</div><div class="rom">${esc(A.rom(p.r))}</div><div class="itp">${esc(A.itp(p.r))}</div>${A.wordChips(p.r, s.ids[s.i], A.phGender(p))}${A.toneKey()}</div>
  <div class="row" style="margin-top:14px"><button class="btn pri big" data-a="shPlay">${ic('play')} Ascolta e ripeti ×3</button><button class="btn" data-a="say" data-th="${esc(p.th)}" data-g="${A.phGender(p)}" data-slow="1">${ic('turtle')} Lenta</button></div>
  <div class="row" style="margin-top:12px">${s.i > 0 ? `<button class="btn" data-a="shPrev">${ic('arrow-left')} Precedente</button>` : ''}<button class="btn" data-a="shDone">${ic('check')} ${s.i < s.ids.length - 1 ? 'Fatto, prossima' : 'Fatto'}</button></div></div>`;
};

/* ── PRONUNCIA ── */
A.PR = { tab: 'toni', id: null };
A.V.pronuncia = () => {
  const t = A.PR.tab;
  return `<h1>Pronuncia</h1><div class="seg" role="tablist">${[['toni', 'I 5 toni'], ['suoni', 'Suoni difficili'], ['pratica', 'Pratica con le tue frasi']].map(([k, n]) => `<button role="tab" aria-selected="${t === k}" class="${t === k ? 'on' : ''}" data-a="prTab" data-v="${k}">${n}</button>`).join('')}</div>
  <div style="margin-top:16px">${t === 'toni' ? A.tonesHTML() : t === 'suoni' ? A.soundsHTML() : A.practicePick()}</div>`;
};
A.tonesHTML = () => `<p class="mu">Ogni sillaba thai ha un tono, e il tono cambia il significato. In tutta l'app i toni hanno sempre lo stesso colore e la stessa curva.</p>
  <div class="grid g3">${S.tones.map(t => `<div class="card t${t.k}"><div class="row sp"><h3 style="color:var(--ink)">${t.n}</h3><svg viewBox="0 0 30 20" width="72" height="44" aria-hidden="true"><path d="${A.CURVE[t.k]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></div><p style="color:var(--ink)">${esc(t.tip)}</p><div class="row"><button class="btn sm" data-a="say" data-th="${esc(t.ex[0])}" data-g="f" data-slow="1">${ic('volume-2')} ${esc(A.rom(t.ex[1]))}</button><span class="sm mu">= ${esc(t.ex[2])}</span></div></div>`).join('')}
  <div class="card"><h3>Ascolta i cinque in fila</h3><p class="sm mu">khaa · khàa · khâa · kháa · khǎa: stessa sillaba, cinque parole diverse.</p><button class="btn pri" data-a="toneSeq">${ic('play')} Ascolta la sequenza</button></div></div>
  <div class="card" style="margin-top:14px"><h3>Allenati a distinguerli</h3><p class="mu sm">Senti una parola e scegli quale tra quelle simili. È l'esercizio più utile per l'orecchio.</p><button class="btn pri" data-a="l_pair">${ic('git-compare')} Inizia</button></div>
  <div id="qhost" style="margin-top:14px"></div>`;
A.soundsHTML = () => `<div class="grid g2">${S.soundTips.map(s => `<div class="card"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('')}</div>
  <h2 style="margin-top:20px">Confronti da ascoltare</h2><div class="grid g2">${S.pairs.map(g => `<div class="card"><span class="pill ac">${esc(g.g)}</span><p class="sm mu">${esc(g.tip)}</p><div class="list">${g.items.map(x => `<div class="li"><button class="btn icon sm" data-a="say" data-th="${esc(x[0])}" data-g="f" data-slow="1" aria-label="Ascolta">${ic('volume-2')}</button><div class="grow"><b>${esc(A.rom(x[1]))}</b> <span class="mu sm">${esc(x[2])}</span></div><div class="chips">${A.sylChips(x[1])}</div></div>`).join('')}</div></div>`).join('')}</div>`;
A.practicePick = () => {
  const ids = A.practiceIds(), cur = A.PR.id && A.ph(A.PR.id) ? A.PR.id : ids[0], i = ids.indexOf(cur);
  return `<label class="f" for="prsel">Scegli un'espressione (${i + 1} di ${ids.length})</label><select id="prsel" data-c="prSel">${ids.map(id => `<option value="${esc(id)}" ${id === cur ? 'selected' : ''}>${esc(A.ph(id).it)} — ${esc(A.rom(A.ph(id).r))}</option>`).join('')}</select>
  <div class="row" style="margin-top:10px"><button class="btn sm" data-a="prGo" data-i="${i - 1}" ${i > 0 ? '' : 'disabled'}>${ic('arrow-left')} Precedente</button><button class="btn sm" data-a="prGo" data-i="${i + 1}" ${i < ids.length - 1 ? '' : 'disabled'}>${ic('arrow-right')} Prossima</button></div>
  <div style="margin-top:14px">${A.practiceHTML(cur)}</div>`;
};
/* Prima le espressioni della lezione in corso, poi tutte quelle già viste */
A.practiceIds = () => {
  const ok = id => A.ph(id) && A.ph(id).th && !A.hearOnly(A.ph(id));
  let ids = [...new Set((A.LP ? A.LP.l.ids : []).concat(Object.keys(A.st.srs)))].filter(ok);
  if (!ids.length) ids = S.lessons[0].ids.filter(ok);
  if (A.PR.id && A.ph(A.PR.id) && !ids.includes(A.PR.id)) ids.unshift(A.PR.id);
  return ids;
};
A.practiceHTML = id => {
  const p = A.ph(id); if (!p) return '';
  const M = A.mic, canRec = !M.inClaude && !!(navigator.mediaDevices && window.MediaRecorder);
  const canRecog = M.inClaude ? !!M.dict : !!M.native;
  return `<div class="card" id="practice" data-id="${esc(id)}">
  <div class="phr"><div class="it">${esc(p.it)}</div><div class="rom">${esc(A.rom(p.r))}</div><div class="itp">${esc(A.itp(p.r))}</div><div class="lbl">Parola per parola: cosa significa (tocca una parola per ascoltarla)</div>${A.wordChips(p.r, id, A.phGender(p))}${A.toneKey()}</div>
  <div class="lbl">1 · Ascolta</div>${A.sayBtns(p.th, A.phGender(p))}
  <div class="lbl">2 · Registrati e confronta</div>
  <div class="row">${canRec ? `<button class="btn pri" data-a="recStart" id="recBtn">${ic('mic')} Registra</button>` : `<button class="btn" data-a="recStart" id="recBtn">${ic('mic')} Prova a registrare</button>`}
   <label class="btn">${ic('upload')} Carica un memo vocale<input type="file" accept="audio/*" data-c="recFile" class="hide"></label>
   <button class="btn hide" data-a="recPlay" id="recPlay">${ic('play')} Riascoltami</button>
   <button class="btn hide" data-a="recCompare" id="recCmp">${ic('arrow-left-right')} Io + riferimento</button></div>
  <p class="xs mu" id="recNote">${M.inClaude ? 'In questa finestra il browser non dà accesso diretto al microfono per la registrazione. Puoi registrare un memo vocale con il telefono e caricarlo qui (resta solo nel browser), oppure usare la versione standalone.' : 'La registrazione resta solo in memoria in questa pagina: non viene salvata né inviata.'}</p>
  ${canRec && !M.ios ? `<button class="btn sm ghost" data-a="micPick">${ic('settings-2')} Scegli il microfono</button>` : ''}
  <canvas class="wave hide" id="pitch" width="900" height="200" aria-label="Curva della tua intonazione"></canvas>
  <p class="xs mu hide" id="pitchNote">Linea colorata: la tua intonazione misurata dalla registrazione (approssimativa, Web Audio). Linea tratteggiata: forma <b>schematica ideale</b> dei toni, non una registrazione di un madrelingua. È un aiuto visivo, non un punteggio di pronuncia.</p>
  <div class="lbl">3 · Riconoscimento vocale (opzionale)</div>
  ${canRecog ? `<button class="btn" data-a="recog" id="recogBtn">${ic('audio-lines')} Parla: cosa capisce il computer?</button>` : `<p class="sm mu">Riconoscimento vocale non disponibile in questo browser.${M.inClaude ? ' La dettatura funziona nell\'app desktop di Claude o in Chrome.' : ''}</p>`}
  <div id="recogOut" style="margin-top:10px"></div>
  <details style="margin-top:10px"><summary class="sm">Cosa può valutare davvero questo esercizio?</summary><ul class="sm mu">
   <li><b>Riconoscimento vocale</b>: mostra quale testo il sistema ha capito. ${M.inClaude ? 'La dettatura di Claude potrebbe non essere impostata sul thai: se scrive in lettere latine o italiane, non significa che hai sbagliato.' : 'Il browser usa il riconoscimento thai (th-TH) se disponibile.'}</li>
   <li><b>Corrispondenza della frase</b>: percentuale di somiglianza tra testo riconosciuto e frase attesa. Non misura toni né suoni.</li>
   <li><b>Valutazione della pronuncia e dei toni</b>: <u>non disponibile</u>. Nessun punteggio viene inventato. La curva dell'intonazione è solo un confronto visivo.</li></ul></details>
  <div class="row" style="margin-top:10px"><button class="btn sm ghost" data-a="pronDone">${ic('check')} Ho ripetuto ad alta voce</button></div>
  </div>`;
};
A.drawPitch = (f0, r) => {
  const cv = document.getElementById('pitch'); if (!cv) return; cv.classList.remove('hide'); document.getElementById('pitchNote').classList.remove('hide');
  const W = cv.width = cv.clientWidth * (devicePixelRatio || 1), H = cv.height = 150 * (devicePixelRatio || 1), g = cv.getContext('2d');
  g.clearRect(0, 0, W, H);
  const v = f0.filter(Boolean); if (v.length < 3) { g.fillStyle = getComputedStyle(document.body).color; g.font = `${14 * (devicePixelRatio || 1)}px Manrope`; g.fillText('Voce non rilevata: registra più vicino al microfono.', 16, H / 2); return; }
  let first = f0.findIndex(Boolean), last = f0.length - 1 - [...f0].reverse().findIndex(Boolean); const seg = f0.slice(first, last + 1);
  const st = seg.map(x => x ? 12 * Math.log2(x) : null), vs = st.filter(x => x != null), mid = vs.slice().sort((a, b) => a - b)[Math.floor(vs.length / 2)];
  const y = s => H / 2 - (s - mid) / 8 * (H * 0.42);
  const syl = A.syls(r), n = syl.length, shape = { M: [0, 0, 0], L: [-1.5, -2, -2.5], F: [1.5, 2.2, -3], H: [1.6, 1.8, 2.6], R: [-1.5, -2.2, 2.5] };
  const css = getComputedStyle(document.documentElement);
  g.setLineDash([6, 6]); g.lineWidth = 2 * (devicePixelRatio || 1); g.strokeStyle = css.getPropertyValue('--mu');
  g.beginPath(); syl.forEach((s, i) => { const sh = shape[s.t]; for (let k = 0; k < 3; k++) { const x = (i + (k + 0.5) / 3) / n * W, yy = y(mid + sh[k]); (i === 0 && k === 0) ? g.moveTo(x, yy) : g.lineTo(x, yy); } }); g.stroke();
  g.setLineDash([]); g.lineWidth = 3 * (devicePixelRatio || 1); g.strokeStyle = css.getPropertyValue('--ac'); g.beginPath(); let pen = false;
  st.forEach((s, i) => { if (s == null) { pen = false; return; } const x = i / Math.max(1, st.length - 1) * W, yy = Math.max(4, Math.min(H - 4, y(s))); pen ? g.lineTo(x, yy) : g.moveTo(x, yy); pen = true; }); g.stroke();
};

/* ── DIZIONARIO ── */
A.DZ = { q: '', mod: '', open: null };
A.searchPh = q => {
  q = q.trim(); if (!q) return [];
  const isT = A.isThai(q), nq = A.norm(q), lq = q.toLowerCase();
  return A.allPhrases().map(p => {
    let s = 0;
    if (isT) { if (p.th && A.cleanTh(p.th).includes(A.cleanTh(q))) s = 3; }
    else {
      const it = (p.it + ' ' + (p.c || '') + ' ' + (p.en || '')).toLowerCase();
      if (p.it.toLowerCase().includes(lq)) s = 3; else if (it.includes(lq)) s = 1.5;
      const nr = A.normRom(p.r); if (nq.length >= 3 && nr.includes(nq)) s = Math.max(s, 2.5); else if (nq.length >= 3) { const sm = A.sim(nq, nr); if (sm > .6) s = Math.max(s, sm * 2); }
      const words = lq.split(/\s+/).filter(w => w.length > 2); if (!s && words.length) { const hit = words.filter(w => it.includes(w)).length; if (hit) s = hit / words.length; }
    }
    return [p, s];
  }).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0]);
};
A.V.dizionario = () => {
  const D = A.DZ, res = D.q ? A.searchPh(D.q) : A.allPhrases().filter(p => !D.mod || p.m === D.mod);
  return `<h1>Dizionario personale</h1><p class="mu">Cerca in italiano, in thai romanizzato (anche scritto "a modo tuo") o incollando scrittura thai.</p>
  <div class="row"><input type="search" id="dzq" data-c="dzq" value="${esc(D.q)}" placeholder="es. conto, khrap, ฝันดี, piccante…" style="flex:1;min-width:200px" aria-label="Cerca"><button class="btn" data-a="addCustom">${ic('plus')} Aggiungi espressione</button></div>
  <div class="row" style="margin-top:10px"><select data-c="dzmod" aria-label="Filtra per modulo" style="max-width:340px"><option value="">Tutti i moduli (${A.allPhrases().length})</option>${S.modules.map(m => `<option value="${m.id}" ${D.mod === m.id ? 'selected' : ''}>Modulo ${m.n} — ${esc(m.t)}</option>`).join('')}<option value="custom" ${D.mod === 'custom' ? 'selected' : ''}>Aggiunte da te</option></select></div>
  <section class="card" style="margin-top:16px"><h3>Come si dice?</h3><p class="sm mu">Scrivi una frase in italiano (o inglese). Prima cerco tra le espressioni verificate dell'app${A.ai ? '; se non c\'è, puoi chiedere a Claude una traduzione naturale' : ''}.</p>
   <form data-f="csd" class="row"><input type="text" id="csdq" placeholder="es. Mi piace molto il tuo sorriso" style="flex:1;min-width:200px"><button class="btn pri" type="submit">${ic('search')} Cerca</button></form><div id="csdOut" style="margin-top:12px"></div></section>
  <div class="list" style="margin-top:16px" id="dzlist">${res.slice(0, 120).map(p => A.miniPh(p.id)).join('') || '<p class="mu">Nessun risultato. Prova "Come si dice?" qui sopra.</p>'}</div>
`;
};
A.customForm = () => A.modal(`<div class="row sp"><h3>Nuova espressione</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div>
  <form data-f="custom" class="stack"><div><label class="f" for="cu_it">Significato in italiano</label><input type="text" id="cu_it" required></div>
  <div><label class="f" for="cu_r">Thai romanizzato</label><input type="text" id="cu_r" required placeholder="es. mai pen rai"><p class="xs mu">Facoltativo: indica il tono con una lettera maiuscola dopo la sillaba (L basso, F discendente, H alto, R ascendente), es. "maiF pen rai".</p></div>
  <div><label class="f" for="cu_th">Scrittura thai (facoltativa, serve solo per l'audio)</label><input type="text" id="cu_th" lang="th" placeholder="incolla qui, se ce l'hai"></div>
  <div><label class="f" for="cu_c">Note / dove l'hai sentita</label><input type="text" id="cu_c"></div>
  <div><label class="f" for="cu_col">Raccolta</label><select id="cu_col">${Object.keys(A.st.cols).map(c => `<option ${c === 'Sentite da amici thai' ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></div>
  <button class="btn pri" type="submit">${ic('save')} Salva e metti in ripasso</button></form>`);

/* ── PREFERITI e raccolte ── */
A.V.preferiti = () => {
  const st = A.st;
  return `<h1>Preferiti e raccolte</h1>
  <section class="card"><h3>${ic('star')} Preferiti (${st.fav.length})</h3>${st.fav.length ? `<div class="list">${st.fav.map(id => A.miniPh(id)).join('')}</div><button class="btn" style="margin-top:10px" data-a="studyList" data-l="fav">${ic('repeat')} Ripassa i preferiti</button>` : '<p class="mu">Tocca la stella su qualsiasi espressione per salvarla qui.</p>'}</section>
  <div class="row sp" style="margin-top:20px"><h2>Raccolte</h2><form data-f="newcol" class="row"><input type="text" id="newcol" placeholder="Nuova raccolta" style="width:200px"><button class="btn" type="submit">${ic('folder-plus')} Crea</button></form></div>
  <div class="grid g2">${Object.entries(st.cols).map(([n, ids]) => `<details class="card"><summary>${ic('folder')}&nbsp; ${esc(n)} <span class="mu">&nbsp;(${ids.length})</span></summary>${ids.length ? `<div class="list" style="margin-top:8px">${ids.filter(A.ph).map(id => A.miniPh(id, `<button class="btn icon sm ghost" data-a="colRemove" data-c="${esc(n)}" data-id="${esc(id)}" aria-label="Togli dalla raccolta">${ic('x')}</button>`)).join('')}</div><button class="btn sm" style="margin-top:8px" data-a="studyList" data-l="${esc(n)}">${ic('repeat')} Ripassa</button>` : '<p class="sm mu">Vuota. Usa il pulsante cartella su un\'espressione.</p>'}</details>`).join('')}</div>`;
};

/* ── PROGRESSI ── */
A.V.progressi = () => {
  const st = A.st, m = A.metrics(), lv = A.level(), s = st.stats;
  const bars = [['Ascolto', s.listen], ['Richiamo del vocabolario', s.recall], ['Numeri e prezzi', s.numbers], ['Risposte nelle conversazioni', s.conv]];
  const spd = s.speed[1] ? (s.speed[0] / s.speed[1] / 1000).toFixed(1) : null;
  const mist = Object.entries(st.mistakes).sort((a, b) => b[1] - a[1]).slice(0, 6).filter(x => A.ph(x[0]));
  return `<h1>Progressi</h1>
  <section class="card"><h3>Livello pratico</h3><p class="sm mu">I livelli indicano abilità dimostrate negli esercizi di questa app, non certificazioni ufficiali.</p>
   <div class="list">${A.LEVELS.map((L, i) => `<div class="li" style="${i === lv ? 'border-color:var(--gd)' : ''}">${ic(i <= lv ? 'circle-check' : 'circle', i <= lv ? '' : 'mu')}<div class="grow"><b>${esc(L.n)}</b> <span class="sm mu">— ${esc(L.d)}</span>${i === lv + 1 ? `<div class="stack" style="margin-top:8px">${L.req.map(r => { const v = m[r[1]] || 0, p = Math.min(100, Math.round(v / r[2] * 100)); return `<div><div class="row sp xs"><span>${esc(r[0])}</span><span class="mu">${v} / ${r[2]}</span></div><div class="bar gd"><i style="width:${p}%"></i></div></div>`; }).join('')}</div>` : ''}</div>${i === lv ? '<span class="pill gd">Ora</span>' : ''}</div>`).join('')}</div></section>
  <section class="grid g2" style="margin-top:16px"><div class="card"><h3>Abilità misurate</h3><div class="stack">${bars.map(([n, a]) => `<div><div class="row sp sm"><b>${n}</b><span class="mu">${a[1] ? A.pct(a) + '% · ' + a[1] + ' risposte' : 'nessun dato'}</span></div><div class="bar"><i style="width:${A.pct(a) || 0}%"></i></div></div>`).join('')}
   <div class="row sp sm"><b>Pratica di pronuncia</b><span class="mu">${s.pron[1]} esercizi (non è un punteggio)</span></div>
   <div class="row sp sm"><b>Velocità di risposta media</b><span class="mu">${spd ? spd + ' s' : 'nessun dato'}</span></div>
   <div class="row sp sm"><b>Scenari reali completati</b><span class="mu">${s.scen}</span></div>
   <div class="row sp sm"><b>Espressioni padroneggiate</b><span class="mu">${m.mastered}</span></div></div></div>
   <div class="card"><h3>Studio negli ultimi 30 giorni</h3>${A.colChart(A.lastDays(30).map(x => x[1]), A.lastDays(30).map(x => x[0].slice(8)), st.settings.goal)}<p class="sm mu" style="margin-top:8px">Serie attuale: ${A.streak()} giorni · Totale: ${A.totalMin()} minuti. Un giorno conta nella serie con almeno 5 minuti di studio o una lezione completata.</p></div></section>
  <section class="grid g2" style="margin-top:16px"><div class="card"><h3>Report settimanale</h3>${A.weeklyReport()}</div>
   <div class="card"><h3>Verifica settimanale</h3><p class="mu sm">15 domande miste sulle espressioni che hai già incontrato. Il risultato resta nello storico.</p>
   ${st.weeklyTests.length ? `<div class="list">${st.weeklyTests.slice(-5).reverse().map(t => `<div class="li"><span class="grow">${esc(t.date)}</span><b>${t.score}%</b></div>`).join('')}</div>` : ''}
   <button class="btn pri" style="margin-top:10px" data-a="weeklyTest" ${Object.keys(st.srs).length < 6 ? 'disabled' : ''}>${ic('clipboard-check')} Inizia la verifica</button>${Object.keys(st.srs).length < 6 ? '<p class="xs mu">Disponibile dopo la prima lezione.</p>' : ''}
   <div id="qhost" style="margin-top:12px"></div></div></section>
  <section class="grid g2" style="margin-top:16px"><div class="card"><h3>Errori più frequenti</h3>${mist.length ? `<div class="list">${mist.map(([id, n]) => A.miniPh(id, `<span class="pill bad">${n}×</span>`)).join('')}</div>` : '<p class="mu">Nessun errore registrato.</p>'}</div>
   <div class="card"><h3>Storico conversazioni</h3>${st.conv.length ? `<div class="list">${st.conv.slice(-8).reverse().map(c => `<div class="li"><div class="grow"><b class="sm">${esc((S.dialogues.find(d => d.id === c.id) || { title: c.id }).title)}</b><div class="xs mu">${esc(c.date)} · ${esc(c.diff)}</div></div><b>${c.score}%</b></div>`).join('')}</div>` : '<p class="mu">Nessuna conversazione completata.</p>'}</div></section>`;
};
A.weeklyReport = () => {
  const st = A.st, from = A.addDays(today(), -6);
  const mins = A.lastDays(7).reduce((a, x) => a + x[1], 0);
  const les = Object.entries(st.lessons).filter(([, l]) => l.done && l.date >= from);
  const newL = Object.entries(st.srs).filter(([, c]) => c.seen >= from && c.ok >= 1).map(([id]) => id).filter(A.ph);
  const say = newL.filter(id => !A.hearOnly(A.ph(id))).slice(0, 6), und = newL.filter(id => A.ph(id).sp === 'sentire' || (A.ph(id).rep || []).length).slice(0, 4);
  const convs = st.conv.filter(c => c.date >= from && c.score >= 70).map(c => (S.dialogues.find(d => d.id === c.id) || {}).title).filter(Boolean);
  const mist = Object.entries(st.mistakes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => A.ph(x[0])).filter(Boolean);
  const w = A.weakAreas()[0];
  if (!mins && !les.length) return '<p class="mu">Il report si riempie con i dati reali della settimana. Per ora non hai ancora studiato in questi 7 giorni.</p>';
  return `<div class="stack sm"><p>Questa settimana hai studiato <b>${mins} minuti</b> e completato <b>${les.length} lezioni</b>.</p>
  ${say.length ? `<div><b>Ora sai dire:</b> ${say.map(id => esc(A.ph(id).it)).join(' · ')}</div>` : ''}
  ${und.length ? `<div><b>Ora capisci:</b> ${und.map(id => esc(A.ph(id).it)).join(' · ')}</div>` : ''}
  <div><b>Ascolto:</b> ${A.pct(st.stats.listen) == null ? 'nessun dato' : A.pct(st.stats.listen) + '% di risposte giuste in totale'}.</div>
  ${mist.length ? `<div><b>Errori più frequenti:</b> ${mist.map(p => esc(A.rom(p.r)) + ' (' + esc(p.it) + ')').join(' · ')}</div>` : ''}
  ${convs.length ? `<div><b>Situazioni che sai gestire:</b> ${[...new Set(convs)].map(esc).join(' · ')}</div>` : ''}
  <div><b>Da allenare ora:</b> ${w ? esc(w.n) + ' (' + w.p + '%)' : 'continua con la prossima lezione e il ripasso quotidiano'}.</div></div>`;
};

/* ── IMPOSTAZIONI ── */
A.V.impostazioni = () => {
  const s = A.st.settings, AU = A.audio, eng = AU.engine();
  return `<h1>Impostazioni</h1>
  <section class="grid g2">
  <div class="card stack"><h3>Profilo e obiettivo</h3>
   <div><label class="f" for="s_name">Nome</label><input type="text" id="s_name" data-c="setName" value="${esc(s.name)}"></div>
   <div><span class="f">Obiettivo giornaliero</span><div class="seg">${[10, 15, 20, 30, 45, 60].map(m => `<button class="${s.goal === m ? 'on' : ''}" data-a="setGoal" data-v="${m}">${m} min</button>`).join('')}</div></div>
   <div><span class="f">Tema</span><div class="seg">${[['dark', 'Scuro'], ['light', 'Chiaro'], ['auto', 'Automatico']].map(([k, n]) => `<button class="${s.theme === k ? 'on' : ''}" data-a="setTheme" data-v="${k}">${n}</button>`).join('')}</div></div>
   <div><span class="f">Scrittura thai</span><div class="seg">${[[false, 'Nascosta (predefinito)'], [true, 'Sempre visibile']].map(([k, n]) => `<button class="${s.thai === k ? 'on' : ''}" data-a="setThai" data-v="${k}">${n}</button>`).join('')}</div></div>
  </div>
  <div class="card stack"><h3>Audio thai</h3>
   <div class="fb ${eng ? 'ok' : 'warn'}">${eng === 'browser' ? `Voce thai del dispositivo attiva (${AU.th.length} ${AU.th.length === 1 ? 'voce' : 'voci'} th-TH).` : eng === 'claude' ? 'Voce di Claude attiva (sintesi in thai dal servizio di Claude).' : 'Nessuna voce thai trovata. L\'app non userà mai una voce italiana o inglese al posto del thai.'}</div>
   <div><span class="f">Motore</span><div class="seg">${[['auto', 'Automatico'], ['browser', 'Voce del dispositivo'], ['claude', 'Voce di Claude']].map(([k, n]) => `<button class="${s.engine === k ? 'on' : ''}" data-a="setEngine" data-v="${k}">${n}</button>`).join('')}</div>
   <p class="xs mu">Voce del dispositivo: ${AU.th.length ? 'disponibile' : 'non trovata'} · Voce di Claude: ${AU.tts ? 'disponibile' : 'non disponibile qui'}</p></div>
   ${AU.th.length ? `<div><label class="f" for="s_vf">Voce per i personaggi femminili</label><select id="s_vf" data-c="setVF">${AU.th.map(v => `<option value="${esc(v.voiceURI)}" ${s.voiceF === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></div>
   <div><label class="f" for="s_vm">Voce per i personaggi maschili</label><select id="s_vm" data-c="setVM">${AU.th.map(v => `<option value="${esc(v.voiceURI)}" ${s.voiceM === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select><p class="xs mu">Il browser non dice se una voce è maschile o femminile: scegli ascoltando. Su iPhone di solito c'è solo "Kanya" (femminile).</p></div>` : ''}
   <div class="row"><label class="f" for="s_rn" style="flex:1">Velocità normale <span class="mu">${s.rateN}</span><input type="range" id="s_rn" min="0.7" max="1.2" step="0.05" value="${s.rateN}" data-c="setRN" style="width:100%"></label><label class="f" for="s_rs" style="flex:1">Velocità lenta <span class="mu">${s.rateS}</span><input type="range" id="s_rs" min="0.4" max="0.8" step="0.05" value="${s.rateS}" data-c="setRS" style="width:100%"></label></div>
   <div class="row"><button class="btn" data-a="say" data-th="สวัสดีครับ ยินดีที่ได้รู้จักครับ" data-g="m">${ic('volume-2')} Prova voce maschile</button><button class="btn" data-a="say" data-th="สวัสดีค่ะ กินข้าวหรือยังคะ" data-g="f">${ic('volume-2')} Prova voce femminile</button></div>
   <details><summary class="sm">Come attivare una voce thai</summary><ul class="sm mu"><li><b>iPhone</b>: Impostazioni → Accessibilità → Contenuto letto ad alta voce → Voci → Thai → scarica "Kanya". Poi riapri l'app.</li><li><b>Mac</b>: Impostazioni di Sistema → Accessibilità → Contenuto letto → Voce di sistema → Gestisci voci → Thai.</li><li><b>Windows</b>: Impostazioni → Ora e lingua → Lingua → Aggiungi lingua → Thai (con sintesi vocale). Su Chrome per Windows compare anche "Google ไทย" se disponibile.</li><li>In alternativa usa "Voce di Claude", se compare come disponibile.</li></ul></details>
  </div></section>
  ${A.mic.inClaude ? '' : `<section class="card stack" style="margin-top:16px"><h3>Sincronizza telefono e PC</h3><div id="syncBox" class="stack">${A.gsync.html()}</div></section>`}
  <section class="card stack" style="margin-top:16px"><h3>Dove sono salvati i tuoi progressi</h3>
   <div class="fb ${A.hasCloud() ? 'ok' : 'info'}">${A.hasCloud() ? `Salvataggio automatico nel tuo account Claude, in un'area privata di questo artifact che solo tu puoi leggere. Se apri questo stesso artifact con lo stesso account su iPhone o computer, ritrovi gli stessi progressi. Ultima sincronizzazione: ${A.sync.last ? new Date(A.sync.last).toLocaleTimeString('it-IT') : '—'}${A.sync.err ? ' · ultimo errore: ' + esc(A.sync.err) : ''}.` : A.gsync.cfg ? 'Salvataggio automatico in questo browser e nel tuo account GitHub.' : 'Salvataggio automatico solo in questo browser. Per ritrovare i progressi anche sull\'altro dispositivo, collega telefono e PC qui sopra.'}</div>
   <p class="sm mu">Le registrazioni della tua voce non vengono mai salvate né inviate: restano in memoria finché non chiudi o cambi pagina. Il riconoscimento vocale, se lo usi, è gestito dal browser o dalla dettatura di Claude.</p>
   <div class="row"><button class="btn" data-a="export">${ic('download')} Esporta progressi (JSON)</button><label class="btn">${ic('upload')} Importa da file<input type="file" accept="application/json,.json" class="hide" data-c="importFile"></label><button class="btn" data-a="importPaste">${ic('clipboard-paste')} Importa incollando</button></div>
   <div class="row"><button class="btn" data-a="backup">${ic('archive')} Crea backup</button><button class="btn" data-a="restore">${ic('archive-restore')} Ripristina backup</button><button class="btn bad" data-a="reset">${ic('trash-2')} Azzera i progressi</button></div>
   <div id="ioOut"></div></section>
  ${window.SW_VERSION ? `<p class="sm mu" style="margin-top:16px">Versione dell'app: <b>${esc(window.SW_VERSION)}</b></p>` : ''}
  <section class="card stack" style="margin-top:16px"><h3>Funzioni e limiti, in chiaro</h3><ul class="sm">
   <li><b>Conversazioni</b>: dialoghi ramificati scritti a mano (nessuna IA). ${A.ai ? 'In più c\'è una "Conversazione libera con Claude", chiaramente segnalata, che usa il tuo account Claude.' : 'La conversazione libera con IA appare solo quando l\'app è aperta come artifact di Claude.'}</li>
   <li><b>Pronuncia</b>: registrazione e curva d'intonazione dove il browser lo permette; nessun punteggio di pronuncia inventato.</li>
   <li><b>Contenuti</b>: ${S.phrases.length} espressioni, ${S.dialogues.length} dialoghi, ${A.LS.length} giorni di lezioni. Le voci con l'etichetta "da verificare" vanno confermate da un madrelingua.</li>
   <li><b>Ricerca in inglese</b>: il database è in italiano; per frasi inglesi usa "Come si dice?" con Claude.</li></ul></section>`;
};
}
