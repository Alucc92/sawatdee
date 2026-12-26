/* Sawatdee — percorso di 12 settimane: pagina del percorso, giorno di pratica, traguardo settimanale, lettore di messaggi. */
{
const S = window.SW, { esc, ic, today } = A;
const PASS = { say: 75, conv: 70 };
const fmt = d => { const [y, m, g] = d.split('-').map(Number); return new Date(y, m - 1, g).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }); };
const rec = d => A.st.lessons[d], isDone = d => !!(rec(d) && rec(d).done);
const daysOf = w => A.LS.filter(l => l.w === w);
const goalOf = w => w * 7;
A.weekGoal = w => { const r = rec(goalOf(w)); return { done: isDone(goalOf(w)), ok: !!(r && r.ok), r, live: !!A.st.challenges[goalOf(w)] }; };
A.curWeek = () => { const l = A.LS.find(l => l.w && !isDone(l.d)); return l ? l.w : null; };
/* A una lezione al giorno: se quella di oggi è già fatta si riparte da domani */
const eta = w => { const n = A.LS.filter(l => l.w && l.w <= w && !isDone(l.d)).length; return A.addDays(today(), Math.max(0, n - 1 + (A.day().did.lesson ? 1 : 0))); };

/* ── Pagina del percorso ── */
const badge = w => { const g = A.weekGoal(w); return g.ok ? `<span class="pill ok">${ic('flag')} Raggiunto</span>` : g.done ? '<span class="pill gd">Da riprovare</span>' : ''; };
const dayRow = l => {
  const r = rec(l.d), next = A.nextLesson(), now = next && next.d === l.d, icon = l.kind === 'traguardo' ? 'flag' : l.kind === 'pratica' ? 'mic' : 'book-open';
  return `<div class="row" style="flex-wrap:nowrap"><button class="li grow" style="${now ? 'border-color:var(--gd)' : ''}" data-a="lesson" data-d="${l.d}">${ic(r && r.done ? 'circle-check' : icon, r && r.done ? '' : 'mu')}<span class="grow"><b>${esc(l.t)}</b><span class="xs mu" style="display:block">Giorno ${l.d} · ${esc(l.goal)}</span></span>${now ? '<span class="pill gd">Ora</span>' : r && r.done && !r.known ? `<span class="sm mu">${r.score}%</span>` : ''}</button>${l.kind ? '' : `<button class="btn icon ghost" data-a="sheet" data-d="${l.d}" aria-label="Scheda del giorno ${l.d}">${ic('file-text')}</button>`}</div>`;
};
const patterns = w => `<div class="list">${w.pat.map(([r, it, id]) => { const p = A.ph(id); return `<div class="li"><button class="btn icon sm" data-a="say" data-th="${esc(p.th)}" data-g="${A.phGender(p)}" aria-label="Ascolta l'esempio">${ic('volume-2')}</button><div class="grow"><b style="color:var(--ac)">${esc(A.rom(r))}</b> <span class="sm">${esc(it)}</span><div class="xs mu">${esc(A.rom(p.r))}: ${esc(p.it)}</div></div></div>`; }).join('')}</div>`;
const liveBox = w => { const d = goalOf(w.w), ok = A.st.challenges[d]; return `<div class="fb info"><b style="color:var(--ink)">${ic('users')} Con una persona vera</b><p style="color:var(--ink);margin:.4em 0">${esc(w.live)}</p><button class="btn sm ${ok ? 'pri' : ''}" data-a="chal" data-d="${d}">${ic(ok ? 'circle-check' : 'circle')} ${ok ? 'Fatto' : 'Segna come fatto'}</button></div>`; };
const weekBody = w => `<div class="stack" style="margin-top:12px"><div class="list">${daysOf(w.w).map(dayRow).join('')}</div><div><h3>Schemi da riusare con parole nuove</h3>${patterns(w)}</div>${liveBox(w)}</div>`;
A.V.lezioni = () => {
  const cur = A.curWeek(), got = S.weeks.filter(w => A.weekGoal(w.w).ok).length, live = S.weeks.filter(w => A.weekGoal(w.w).live).length, extra = A.LS.filter(l => !l.w), cw = cur && S.weeks[cur - 1];
  return `<h1>Il tuo percorso</h1><p class="mu">12 settimane per arrivare a una conversazione semplice di 10 minuti. Ogni settimana: 5 lezioni, un giorno per parlare da solo, un traguardo.</p>
  <section class="card"><div class="row sp"><b>Traguardi raggiunti: ${got} su 12</b><span class="sm mu">Usati con una persona vera: ${live} su 12</span></div>
   <div class="steps" style="margin:12px 0">${S.weeks.map(w => `<i class="${A.weekGoal(w.w).ok ? 'd' : w.w === cur ? 'c' : ''}"></i>`).join('')}</div>
   <p class="sm mu" style="margin:0">${cur ? `Con un giorno di percorso al giorno arrivi in fondo <b style="color:var(--ink)">${esc(fmt(eta(12)))}</b>. Se salti un giorno la data si sposta, non perdi nulla.` : 'Percorso completato. Continua con il ripasso, le lezioni extra e soprattutto le persone.'}</p></section>
  ${cw ? `<section class="card" style="margin-top:14px;border-color:var(--gd)"><div class="row sp"><span class="pill gd">Settimana ${cw.w} di 12</span>${badge(cw.w)}</div><h2 style="margin-top:10px">${esc(cw.t)}</h2><p>${esc(cw.can)}. <span class="mu">Traguardo previsto: ${esc(fmt(eta(cw.w)))}.</span></p>${weekBody(cw)}</section>` : ''}
  <h2 style="margin-top:24px">Tutte le settimane</h2><div class="stack">${S.weeks.filter(w => w.w !== cur).map(w => `<details class="card"><summary><span class="grow" style="flex:1"><span class="xs mu" style="display:block">Settimana ${w.w}</span>${esc(w.t)}<span class="sm mu" style="display:block;font-weight:500">${esc(w.can)}</span></span>${badge(w.w)}</summary>${weekBody(w)}</details>`).join('')}</div>
  ${extra.length ? `<details class="card" style="margin-top:24px"><summary>Lezioni extra (${extra.length}): hotel, negozi, emergenze</summary><p class="sm mu">Non servono per il traguardo: aprile quando ti servono.</p><div class="list">${extra.map(dayRow).join('')}</div></details>` : ''}`;
};

/* ── Riquadro nella schermata iniziale ── */
const dash = A.V.dashboard;
A.weekCard = () => {
  const cur = A.curWeek(); if (!cur) return ''; const w = S.weeks[cur - 1], ds = daysOf(cur), left = ds.filter(l => !isDone(l.d)).length;
  const todo = S.weeks.filter(x => x.w < cur && A.weekGoal(x.w).done && !A.weekGoal(x.w).ok);
  return `<section class="card" style="margin-top:16px;border-color:var(--gd)"><div class="row sp"><span class="pill gd">${ic('flag')} Traguardo della settimana ${cur} di 12</span><span class="sm mu">${left === 1 ? 'manca 1 giorno' : 'mancano ' + left + ' giorni'}</span></div>
   <h2 style="margin:10px 0 4px">${esc(w.can)}</h2><p class="mu sm">Previsto per ${esc(fmt(eta(cur)))}, con un giorno di percorso al giorno.</p>
   <div class="steps">${ds.map(l => `<i class="${isDone(l.d) ? 'd' : A.nextLesson().d === l.d ? 'c' : ''}"></i>`).join('')}</div>
   <div class="row" style="margin-top:14px"><button class="btn" data-a="go" data-v="lezioni">${ic('map')} Vedi il percorso</button>${todo.length ? `<button class="btn" data-a="lesson" data-d="${goalOf(todo[0].w)}">${ic('rotate-ccw')} Riprova il traguardo ${todo[0].w}</button>` : ''}</div></section>`;
};
A.V.dashboard = () => dash().replace('</section>', () => '</section>' + A.weekCard());

/* ── Passi speciali ── */
A.kindSteps = {
  pratica: [['review', 'Ripasso'], ['talk', 'Il tuo discorso'], ['recall', 'Richiamo attivo'], ['convo', 'Conversazione'], ['live', 'Con una persona vera']],
  traguardo: [['say', 'Dille a memoria'], ['convo', 'Conversazione'], ['live', 'Con una persona vera']]
};
const W = () => S.weeks[A.LP.l.w - 1], nextBtn = (t, cls = 'pri') => `<button class="btn ${cls}" data-a="lnext">${ic('arrow-right')} ${t}</button>`;
const step = A.lessonStep;
A.lessonStep = k => {
  const P = A.LP, l = P.l;
  if (k === 'talk') {
    const tk = P.tk = P.tk || {};
    return `<div class="card"><h2>Il tuo discorso</h2><p class="mu">Leggi l'italiano e di' tutte le frasi in thai, una dopo l'altra. Scopri una frase solo se non ti viene. Poi rifallo registrandoti: è quello che dirai a una persona vera.</p>
     <div class="list">${l.ids.map((id, i) => { const p = A.ph(id); return `<div class="li"><span class="pill">${i + 1}</span><div class="grow"><b>${esc(p.it)}</b>${tk[i] ? `<div style="color:var(--ac);font-weight:700">${esc(A.rom(p.r))}</div><div class="xs" style="color:var(--gd)">${esc(A.itp(p.r))}</div>` : ''}</div>${tk[i] ? `<button class="btn icon sm" data-a="say" data-th="${esc(p.th)}" data-g="m" aria-label="Ascolta">${ic('volume-2')}</button>` : `<button class="btn sm" data-a="tkShow" data-i="${i}">Scopri</button>`}</div>`; }).join('')}</div>
     <div class="row" style="margin-top:14px"><button class="btn" data-a="tkAll">${ic('play')} Ascolta tutto</button>${A.mic.inClaude ? '' : `<button class="btn pri" data-a="tkRec" id="recBtn">${ic('mic')} Registrati</button>`}</div><div id="tkOut" style="margin-top:10px"></div>
     <div class="row" style="margin-top:14px">${nextBtn('Ho detto tutto il discorso', 'gold')}</div></div>`;
  }
  if (k === 'say') {
    if (P.q.say && !P.q.say.closed) A.F = P.q.say;
    else { A.startFlash(l.ids.slice(), 'Dille a memoria', null, true); const F = A.F; F.dir = 'it'; F.onDone = () => { P.say = Math.round(F.known / F.total * 100); if ((rec(l.d) || {}).conv >= PASS.conv) P.si = P.max = 1; A.lessonNext(); }; P.q.say = F; }
    return `<p class="sm mu">Le 8 frasi chiave della settimana. Per superare questa parte ricordane almeno 6 al primo colpo.</p>${A.flashHTML()}`;
  }
  if (k === 'convo' && l.kind === 'traguardo') {
    if (!P.convStarted) {
      P.convStarted = true;
      if (P.cv && !P.cv.done) A.CV = P.cv;
      else {
        A.convStart(l.dlg, { embed: true, onEnd: () => { const C = A.CV, tot = C.res.tot; P.conv = Math.max(P.conv || 0, C.res.hints > tot / 2 ? Math.min(C.score, PASS.conv - 1) : C.score); } });
        const C = A.CV; C.goal = A.mic.native ? 'voce' : 'scrivi'; C.tab = C.goal; C.showOpts = false; C.diff = l.w < 4 ? 'principiante' : l.w < 10 ? 'intermedio' : 'avanzato';
      }
    }
    return `<p class="sm mu">Leggi cosa devi fare e dillo in thai: per ogni battuta valgono più risposte. Per superarla serve almeno il ${PASS.conv}%, usando gli aiuti in non più di metà delle risposte.</p><div id="convo">${A.convHTML()}</div><div class="row" style="margin-top:12px"><button class="btn" id="cvSkip" data-a="lnext">${ic('skip-forward')} ${A.CV && A.CV.done ? 'Avanti' : 'Salta la conversazione'}</button></div>`;
  }
  if (k === 'live') {
    return `<div class="card stack"><h2>Ora usalo davvero</h2>${liveBox(W())}
     <p class="sm mu">Dove: un insegnante su italki o Preply, oppure uno scambio di lingua su HelloTalk o Tandem. Se non te la senti di chiamare, manda un vocale.</p>
     <div><h3>Frasi pronte da mandare</h3><p class="sm mu">Tocca Copia e incolla in chat: arriva scritta in thai.</p><div class="list">${W().talk.map(id => { const p = A.ph(id); return `<div class="li"><button class="btn icon sm" data-a="say" data-th="${esc(p.th)}" data-g="m" aria-label="Ascolta">${ic('volume-2')}</button><div class="grow"><b class="sm">${esc(p.it)}</b><div class="xs" style="color:var(--ac)">${esc(A.rom(p.r))}</div></div><button class="btn sm" data-a="thCopy" data-th="${esc(p.th)}">${ic('copy')} Copia</button></div>`; }).join('')}</div></div>
     <p class="sm mu">Ti rispondono scrivendo in thai? In "Parla" trovi "Capisci un messaggio": incollalo e lo ascolti con i significati.</p>
     <div class="row">${nextBtn(l.kind === 'traguardo' ? 'Vedi il risultato' : 'Chiudi la giornata', 'gold')}</div></div>`;
  }
  return step(k);
};

/* ── Risultato del traguardo ── */
const finish = A.finishLesson;
A.finishLesson = () => {
  const P = A.LP, l = P.l; if (!l.kind) return finish();
  const prev = rec(l.d) || {};
  if (l.kind === 'pratica') {
    A.st.lessons[l.d] = { done: true, score: 100, date: today() }; A.day().did.lesson = true; A.save(); A.LP = null; A.saveLP();
    document.getElementById('main').innerHTML = `<div class="card fade" style="max-width:640px"><span class="pill ok">${ic('circle-check')} Giornata di pratica completata</span><h1 style="margin-top:12px">Domani c'è il traguardo</h1><p>Ripeti il discorso ancora una volta stasera, senza guardare. Domani dirai le frasi chiave a memoria e farai la conversazione completa.</p><div class="row"><button class="btn pri" data-a="lessonAt" data-d="${l.d}" data-i="1">${ic('mic')} Ripeti il discorso</button><button class="btn" data-a="go" data-v="dashboard">${ic('layout-dashboard')} Dashboard</button></div></div>`;
    return A.icons();
  }
  /* Rifare solo la parte mancante: l'altra resta valida */
  const say = Math.max(P.say || 0, prev.say || 0), conv = Math.max(P.conv || 0, prev.conv || 0), sOk = say >= PASS.say, cOk = conv >= PASS.conv, ok = sOk && cOk, last = l.w === 12;
  A.st.lessons[l.d] = Object.assign({ done: true, score: Math.round((say + conv) / 2), say, conv, date: today() }, ok ? { ok: true } : {});
  A.day().did.lesson = true; A.save(); A.LP = null; A.saveLP();
  const row = (t, v, good, i) => `<div class="li">${ic(good ? 'circle-check' : 'circle')}<span class="grow"><b>${t}</b><span class="xs mu" style="display:block">${v}%</span></span>${good ? '' : `<button class="btn sm pri" data-a="lessonAt" data-d="${l.d}" data-i="${i}">${ic('rotate-ccw')} Rifai solo questa</button>`}</div>`;
  const live = !!A.st.challenges[l.d], nw = S.weeks[l.w];
  document.getElementById('main').innerHTML = `<div class="card fade stack" style="max-width:680px"><span class="pill ${ok ? 'ok' : 'gd'}">${ic('flag')} Settimana ${l.w} di 12</span>
   <h1>${ok ? (last ? 'Ce l\'hai fatta: sai conversare in thai' : 'Traguardo raggiunto') : 'Ci sei quasi'}</h1><p>${ok ? `Adesso sai fare questo: <b>${esc(W0(l).can)}</b>.` : 'Rifai solo la parte che manca, anche domani. Puoi comunque andare avanti con la settimana nuova.'}</p>
   <div class="list">${row('Frasi a memoria', say, sOk, 0)}${row('Conversazione', conv, cOk, 1)}<div class="li">${ic(live ? 'circle-check' : 'circle')}<span class="grow"><b>Con una persona vera</b><span class="xs mu" style="display:block">${live ? 'Fatto' : 'Ancora da fare: è la parte che conta di più'}</span></span></div></div>
   <div class="row">${nw ? `<button class="btn gold" data-a="go" data-v="lezioni">${ic('arrow-right')} Settimana ${nw.w}: ${esc(nw.t)}</button>` : `<button class="btn gold" data-a="go" data-v="conversazioni">${ic('messages-square')} Continua a parlare</button>`}<button class="btn" data-a="go" data-v="dashboard">${ic('layout-dashboard')} Dashboard</button></div></div>`;
  A.icons();
};
const W0 = l => S.weeks[l.w - 1];

/* ── Capisci un messaggio: scompone il thai scritto con le parole del glossario ── */
A.readThai = text => {
  const s = A.cleanTh(text), lex = (A.readThai.lex = A.readThai.lex || S.words.map(w => ({ th: A.cleanTh(w[1]), r: w[0], it: w[2] })).filter(x => x.th)), n = s.length, best = Array(n + 1).fill(null); best[n] = { c: 0, l: null };
  for (let i = n - 1; i >= 0; i--) { best[i] = { c: best[i + 1].c + 3, x: { u: s[i] }, l: i + 1 }; for (const x of lex) if (s.startsWith(x.th, i)) { const j = i + x.th.length, c = best[j].c + 1; if (c < best[i].c) best[i] = { c, x, l: j }; } }
  const out = []; for (let i = 0; i < n; i = best[i].l) { const x = best[i].x, z = out[out.length - 1]; if (x.u && z && z.u) z.u += x.u; else out.push(Object.assign({}, x)); } return out;
};
A.readerCard = () => `<section class="card" style="margin-top:14px"><h3>${ic('languages')} Capisci un messaggio</h3><p class="sm mu">Ti hanno scritto in thai? Incolla qui il messaggio: lo ascolti e vedi il significato delle parole che l'app conosce.</p>
  <form data-f="rdForm" class="row"><input type="text" id="rdIn" lang="th" placeholder="Incolla il messaggio in thai" style="flex:1;min-width:200px" aria-label="Messaggio in thai"><button class="btn pri" type="submit">${ic('search')} Leggi</button></form><div id="rdOut" style="margin-top:12px"></div></section>`;
const setup = A.convSetup; A.convSetup = () => setup() + A.readerCard();

/* ── Azioni (main.js le aggiunge alle sue) ── */
const copy = t => navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject();
A.pathActs = {
  tkShow: d => { A.LP.tk[d.i] = true; A.render(); },
  tkAll: async () => { A.audio.stop(); const t = A.audio.token; for (const id of A.LP.l.ids) { if (A.audio.token !== t) return; try { await A.audio.say(A.ph(id).th, { g: 'm' }); } catch (e) { return; } await A.sleep(600); } },
  tkRec: async (d, el) => {
    const out = document.getElementById('tkOut');
    if (A.mic.rec) { const b = await A.mic.stopRec(); el.innerHTML = ic('mic') + ' Registrati di nuovo'; if (b && out) out.innerHTML = `<div class="lbl">Riascoltati</div><audio controls src="${A.mic.setBlob(b)}" style="width:100%"></audio>`; A.st.stats.pron[0]++; A.st.stats.pron[1]++; A.save(); return A.icons(); }
    if (A.mic.opening) return A.mic.cancel();
    try { await A.mic.startRec(); el.innerHTML = ic('square') + ' Ferma'; A.icons(); } catch (e) { if (e && e.name === 'cancelled') return; if (out) out.innerHTML = '<div class="fb warn">Non riesco ad aprire il microfono: controlla il permesso nel browser. Puoi comunque dire il discorso ad alta voce.</div>'; }
  },
  thCopy: d => copy(d.th).then(() => A.toast('Copiata in thai: incollala in chat'), () => A.toast('Copia non riuscita in questo browser'))
};
A.pathForms = {
  rdForm: () => {
    const t = document.getElementById('rdIn').value.trim(), out = document.getElementById('rdOut'); if (!A.isThai(t)) { out.innerHTML = '<div class="fb warn">Qui serve un testo in scrittura thai.</div>'; return; }
    const u = A.readThai(t), un = u.filter(x => x.u).length;
    out.innerHTML = `${A.sayBtns(t, 'f', false)}<div class="words" style="margin-top:12px">${u.map(x => x.u ? `<button type="button" class="word" data-a="say" data-th="${esc(x.u)}" data-g="f"><span class="th">${esc(x.u)}</span><span class="m mu">non la conosco</span></button>` : `<button type="button" class="word" data-a="say" data-th="${esc(x.th)}" data-g="f" data-slow="1"><span class="rw">${esc(A.rom(x.r))}</span><span class="m">${esc(x.it)}</span></button>`).join('')}</div>${un ? '<p class="xs mu">Alcune parole non sono nell\'app: il senso potrebbe essere incompleto.</p>' : ''}`; A.icons();
  }
};
}
