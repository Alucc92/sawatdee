/* Sawatdee — avvio, navigazione, gestione degli eventi, tempo di studio. */
{
const S = window.SW, { esc, ic, today, shuffle, pick, $ } = A;
A.view = 'dashboard';
const VIEWS = A.NAV.map(n => n[0]).concat(['lezione', 'ai', 'scheda']);

A.applyTheme = () => { const t = A.st.settings.theme; document.documentElement.style.colorScheme = t === 'auto' ? 'light dark' : t; };
A.navHTML = () => {
  const cur = A.view === 'lezione' || A.view === 'scheda' ? 'lezioni' : A.view === 'ai' ? 'conversazioni' : A.view;
  $('#side').innerHTML = `<div class="brand"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#0f3b44"/><path d="M8 26 V17 l9-7 9 7 v9" fill="none" stroke="#5eead4" stroke-width="2.2"/><path d="M13 17 l4-9 4 9" fill="none" stroke="#e9c46a" stroke-width="2"/></svg><div>Sawatdee<small>My Thai Journey</small></div></div>` +
    A.NAV.map(([k, n, i]) => `<a href="#${k}" data-a="go" data-v="${k}" class="${cur === k ? 'on' : ''}" ${cur === k ? 'aria-current="page"' : ''}>${ic(i)}<span>${n}</span></a>`).join('');
  $('#bottom').innerHTML = A.BOTTOM.map(k => { if (k === 'altro') return `<a href="#" data-a="more" class="${!A.BOTTOM.includes(cur) ? 'on' : ''}">${ic('menu')}<span>Altro</span></a>`; const n = A.NAV.find(x => x[0] === k); return `<a href="#${k}" data-a="go" data-v="${k}" class="${cur === k ? 'on' : ''}" ${cur === k ? 'aria-current="page"' : ''}>${ic(n[2])}<span>${n[1]}</span></a>`; }).join('');
};
const stopMic = () => { if (recogOn || A.mic.rec || A.mic.opening) A.mic.cancel(); recogOn = false; };
A.recIdle = () => { const b = document.getElementById('recBtn'); if (b) { b.innerHTML = ic('mic') + ' Registra di nuovo'; b.classList.remove('bad'); A.icons(); } };
A.render = () => {
  const v = A.V[A.view] ? A.view : 'dashboard';
  const main = $('#main'); stopMic(); if (v !== 'lezione') A.lessonPark();
  try { main.innerHTML = A.V[v](); }
  catch (e) { console.error(e); main.innerHTML = `<div class="card"><h2>Qualcosa è andato storto</h2><p class="mu">${esc(e.message)}</p><button class="btn" data-a="go" data-v="dashboard">Torna a Oggi</button></div>`; }
  if (v === 'lezione') A.saveLP(); else if (!['dashboard', 'lezioni', 'ripasso', 'grammatica'].includes(v)) main.insertAdjacentHTML('afterbegin', A.resumeBar()); /* Oggi e Avanza mostrano già la lezione in corso */
  A.navHTML(); A.icons();
  const ph = $('#phases'), on = ph && ph.querySelector('.on'); if (on) ph.scrollLeft = on.offsetLeft - ph.offsetLeft - 40;
  if (v === 'lezione' && $('#qcard')) { const it = A.Q && A.Q.items[A.Q.i]; if (it && it.th && ['meaning', 'reply', 'number', 'time', 'pair', 'line'].includes(it.type)) A.quizPlay(false); }
};
A.go = v => {
  if (v === 'continue') { const n = A.nextLesson(); if ((A.due().length && !A.day().did.review) || !n) { A.go('ripasso'); setTimeout(() => A.act.r_due && A.due().length && A.act.r_due(), 0); return; } return A.startLesson(n.d); }
  A.audio.stop(); A.view = v; A.Q = A.view === 'lezione' ? A.Q : null; A.F = A.view === 'lezione' ? A.F : null; A.SH = null; A.GB = null;
  const h = v === 'lezione' || v === 'scheda' ? 'lezioni' : v === 'ai' ? 'conversazioni' : v;
  if (location.hash.slice(1) !== h) { A.skipHash = true; location.hash = h; }
  A.render(); window.scrollTo(0, 0); const m = $('#main'); m && m.focus({ preventScroll: true });
};
addEventListener('hashchange', () => { if (A.skipHash) { A.skipHash = false; return; } const h = location.hash.slice(1); if (VIEWS.includes(h) && h !== A.view && !(h === 'lezioni' && ['lezione', 'scheda'].includes(A.view)) && !(h === 'conversazioni' && A.view === 'ai')) { A.view = h; A.Q = null; A.F = null; A.GB = null; A.render(); window.scrollTo(0, 0); } });

/* Sessioni di esercizio fuori dalle lezioni */
const host = () => $('#qhost');
const runQuiz = (items, title) => { items = items.filter(Boolean); if (!items.length) return A.toast('Non ci sono ancora abbastanza espressioni: completa prima una lezione.'); A.startQuiz(items, title, null, false); const h = host(); if (!h) return; h.innerHTML = A.quizHTML(); A.icons(); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); const it = A.Q.items[0]; if (it && it.th && ['meaning', 'reply', 'number', 'time', 'pair', 'line'].includes(it.type)) A.quizPlay(false); };
const showFlash = () => { const h = $('#lstep') || host(); if (!h) return; h.innerHTML = A.flashHTML(); A.icons(); const F = A.F, p = F && F.i < F.ids.length && A.ph(F.ids[F.i]); if (p && !F.flip && A.flashDir(F.ids[F.i]) === 'th') A.audio.play(p.th, { g: A.phGender(p) }); };
const runFlash = (ids, title, dir) => { ids = ids.filter(A.ph); if (!ids.length) return A.toast('Niente da ripassare qui.'); A.startFlash(ids, title, null, false); A.F.dir = dir; showFlash(); host().scrollIntoView({ behavior: 'smooth', block: 'start' }); };
const seenPool = () => { const s = Object.keys(A.st.srs).filter(id => A.ph(id) && A.ph(id).th); return s; };

let recBusy = false, recogOn = false;
const analyze = async blob => {
  const url = A.mic.setBlob(blob); A.mic.lastBlob = blob;
  ['recPlay', 'recCmp'].forEach(id => { const b = document.getElementById(id); b && b.classList.remove('hide'); });
  A.st.stats.pron[1]++; A.st.stats.pron[0]++; A.save();
  try { const r = await A.mic.pitch(blob); const pr = document.getElementById('practice'); const p = pr && A.ph(pr.dataset.id); if (p) A.drawPitch(r.f0, p.r); }
  catch (e) { const n = document.getElementById('recNote'); n && (n.textContent = 'Non riesco a leggere questo file audio in questo browser. Prova un altro formato (m4a, mp3, wav).'); }
  return url;
};
const recogFeedback = (text, final) => {
  const pr = document.getElementById('practice'), out = document.getElementById('recogOut'); if (!pr || !out) return;
  const p = A.ph(pr.dataset.id); if (!text) { out.innerHTML = '<p class="sm mu">In ascolto…</p>'; return; }
  const th = A.isThai(text); const s = Math.round(A.matchScore(text, p) * 100);
  const hrom = th ? A.romThai(text) : null; let missing = '';
  if (th && final) { const us = A.units(p.r, pr.dataset.id), heard = A.cleanTh(text), has = x => !x.th || heard.includes(A.cleanTh(x.th)); missing = `<div class="words" style="margin-top:10px">${us.map(x => `<button type="button" class="word ${has(x) ? 'ok' : 'no'}" data-a="say" data-th="${esc(x.th || p.th)}" data-g="m" data-slow="1"><span class="rw">${has(x) ? '✓' : '✗'} ${esc(A.rom(x.r))}</span><span class="m">${esc(x.it || '—')}</span></button>`).join('')}</div>` + (us.some(x => !has(x)) ? '<div class="sm">Le parole con ✗ non sono state riconosciute: toccale per riascoltarle.</div>' : '<div class="sm">Tutte le parole attese sono state riconosciute.</div>'); }
  out.innerHTML = `<div class="fb info"><div class="xs">Testo riconosciuto ${final ? '' : '(provvisorio)'}:</div><div class="${th ? 'th' : ''}" style="font-size:18px;color:var(--ink)">${hrom ? `<b>${esc(hrom)}</b> <span class="sm mu">${esc(text)}</span>` : esc(text)}</div></div>
   ${final ? `<div class="fb ${s >= 85 ? 'ok' : s >= 50 ? 'warn' : 'bad'}" style="margin-top:8px">Corrispondenza della frase: <b>${s}%</b> <span class="xs">(somiglianza del testo riconosciuto, non valutazione di pronuncia o toni)</span><div class="sm" style="margin-top:4px">${!th ? 'Il sistema ha trascritto in lettere latine: probabilmente non era in modalità thai, quindi il confronto è solo indicativo. ' : ''}${s >= 85 ? 'La frase è stata riconosciuta: un buon segno che le parole erano comprensibili.' : s >= 50 ? 'Riconosciuta in parte: riascolta la versione lenta, cura le vocali lunghe e le sillabe colorate.' : 'Non riconosciuta: prova più lentamente, più vicino al microfono, e controlla le consonanti con il soffio.'}</div>${missing}</div>` : ''}`;
};

A.act = {
  go: d => A.go(d.v), continue: () => A.go('continue'), lesson: d => A.startLesson(d.d),
  more: () => A.modal(`<div class="row sp"><h3>Altre sezioni</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div><div class="list">${A.NAV.filter(x => !A.BOTTOM.includes(x[0])).map(([k, n, i]) => `<button class="li" data-a="goClose" data-v="${k}">${ic(i)}<span class="grow">${n}</span>${ic('chevron-right', 'mu')}</button>`).join('')}</div>`),
  goClose: d => { A.closeModal(); A.go(d.v); },
  say: d => A.audio.play(d.th, { slow: !!d.slow, g: d.g }), say3: d => A.audio.repeat(d.th, { g: d.g }), sayw: d => A.audio.byWord(d.th, { g: d.g }),
  open: d => A.openPhrase(d.id), closeModal: () => A.closeModal(), modalBg: (d, el, e) => { if (e.target === el) A.closeModal(); },
  fav: (d, el) => { const f = A.st.fav, i = f.indexOf(d.id); i < 0 ? f.push(d.id) : f.splice(i, 1); A.save(); el.setAttribute('aria-pressed', i < 0); el.innerHTML = ic('star', i < 0 ? 'fill' : ''); A.icons(); A.toast(i < 0 ? 'Aggiunta ai preferiti' : 'Tolta dai preferiti'); },
  colPick: d => A.modal(`<div class="row sp"><h3>Aggiungi a una raccolta</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div><div class="list">${Object.entries(A.st.cols).map(([n, ids]) => `<button class="li" data-a="colAdd" data-c="${esc(n)}" data-id="${esc(d.id)}">${ic(ids.includes(d.id) ? 'folder-check' : 'folder')}<span class="grow">${esc(n)}</span><span class="mu sm">${ids.length}</span></button>`).join('')}</div>`),
  colAdd: d => { const c = A.st.cols[d.c]; if (c && !c.includes(d.id)) c.push(d.id); A.save(); A.closeModal(); A.toast('Aggiunta a «' + d.c + '»'); },
  colRemove: d => { const c = A.st.cols[d.c]; if (c) c.splice(c.indexOf(d.id), 1); A.save(); A.render(); },
  toReview: d => { A.introduce(d.id); A.st.srs[d.id].due = today(); A.save(); A.toast('In ripasso da oggi'); },
  gradeCard: (d, el) => { A.grade(d.id, +d.g); A.rec('recall', +d.g >= 2); A.toast('Prossimo ripasso: ' + (A.st.srs[d.id].due === today() ? 'oggi' : A.st.srs[d.id].due)); },
  reveal: (d, el) => { const t = el.parentElement.querySelector('.thbox'); t.classList.toggle('hide'); el.setAttribute('aria-expanded', !t.classList.contains('hide')); },
  practice: d => { A.closeModal(); A.PR = { tab: 'pratica', id: d.id }; A.go('pronuncia'); },
  lgo: d => A.lessonGo(+d.i), litem: d => { A.audio.stop(); A.LP.li = +d.i; A.render(); }, lresume: () => A.go('lezione'), lessonAt: d => { A.LP = null; A.startLesson(d.d, +d.i); },
  lknown: () => { A.markKnown(A.LP.l.d); A.go('dashboard'); A.toast('Lezione segnata come fatta: le sue frasi sono nel ripasso di oggi'); },
  ldrop: () => { A.LP = null; A.saveLP(); A.render(); },
  legend: () => A.modal(`<div class="row sp"><h3>Cosa significano gli accenti?</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div>
   <p>L'accento <b>non cambia la lettera</b>: ti dice come muovere la voce su quella sillaba. In thai la stessa sillaba con un tono diverso è un'altra parola.</p>
   <div class="list">${S.tones.map(t => `<div class="li t${t.k}"><b style="font-size:22px;min-width:52px">${esc(A.rom(t.ex[1]))}</b><svg viewBox="0 0 30 20" width="42" height="28" aria-hidden="true"><path d="${A.CURVE[t.k]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><div class="grow sm" style="color:var(--ink)"><b>${t.n}</b> · vuol dire "${esc(t.ex[2])}"<div class="xs mu">${esc(t.tip)}</div></div><button class="btn icon sm" data-a="say" data-th="${esc(t.ex[0])}" data-g="f" data-slow="1" aria-label="Ascolta">${ic('volume-2')}</button></div>`).join('')}</div>
   <h3 style="margin-top:16px">Le lettere insolite</h3><ul class="sm"><li><b>ʉ</b>: una "u" detta con le labbra tirate, come per sorridere</li><li><b>ə</b>: "e" neutra, come nel napoletano "mammə"</li><li><b>ɛ</b>: "è" aperta · <b>ɔ</b>: "ò" aperta</li><li><b>aa, ii, ɔɔ…</b>: vocale doppia = tienila lunga</li><li><b>kh, ph, th</b>: k, p, t con un soffio d'aria (ph non è "f")</li></ul>
   <p class="sm mu">La riga dorata è la pronuncia semplificata per italiani, senza accenti.</p>`),
  lnext: () => A.lessonNext(), lnextItem: () => { A.audio.stop(); A.LP.li++; A.render(); }, lprev: () => { A.audio.stop(); A.LP.li = Math.max(0, A.LP.li - 1); A.render(); },
  qplay: d => A.quizPlay(d.slow), qans: (d, el) => { const it = A.Q.items[A.Q.i]; if (A.Q.answered) { const o = it.opts[+d.i]; if (o && o.th) A.audio.play(o.th, { g: o.g }); return; } const ok = +d.i === it.ans; el.classList.add(ok ? 'right' : 'wrong'); if (!ok) { const r = document.querySelectorAll('#qopts .opt')[it.ans]; r && r.classList.add('right'); } A.quizAnswer(ok); },
  qskip: () => A.quizAnswer(false, true), qnext: () => A.quizNext(),
  quizDone: () => { const Q = A.Q, r = { ok: Q.ok, tot: Q.items.length }; Q.closed = true; A.Q = null; if (Q.weekly) { A.st.weeklyTests.push({ date: today(), score: Math.round(r.ok / Math.max(1, r.tot) * 100) }); A.save(); } if (Q.onDone) Q.onDone(r); else { const h = host(); h && (h.innerHTML = ''); if (Q.weekly) A.render(); } },
  quizAgain: () => { const Q = A.Q; A.Q = null; (A.lastRun || (() => { }))(); },
  flashFlip: () => { const F = A.F, id = F.ids[F.i], p = A.ph(id); stopMic(); F.flip = true; showFlash(); if (A.flashDir(id) === 'it') A.audio.play(p.th, { g: A.phGender(p) }); },
  flashHint: () => { stopMic(); A.F.hint = true; showFlash(); },
  flashVoice: (d, el) => {
    if (recogOn) { A.mic.stopRecognize(); return; }
    const F = A.F, i = F.i, p = A.ph(F.ids[i]), out = t => { const o = $('#flashOut'); o && (o.textContent = t); }; let heard = '';
    const mode = A.mic.recognize(t => { heard = t; out('Sento: ' + (A.romThai(t) || t)); }, (state, reason) => {
      recogOn = state === 'listening'; el.innerHTML = recogOn ? ic('square') + ' Ho finito' : ic('mic') + ' Dilla'; A.icons();
      if (recogOn) return out('Ti ascolto: dilla in thai.');
      if (!heard) return out(state === 'error' ? A.mic.errText(reason) : 'Non ho sentito nulla: riprova o mostra la risposta.');
      if (A.F !== F || F.i !== i || F.flip) return;
      F.heard = { t: heard, s: A.matchScore(heard, p) }; A.act.flashFlip();
    });
    if (!mode) A.toast('Riconoscimento vocale non disponibile qui.');
  },
  flashGrade: d => {
    const F = A.F, id = F.ids[F.i], g = +d.g, again = F.again.includes(id);
    if (g || !again) { A.grade(id, g); A.rec('recall', g >= 2); }
    if (g === 0) { if (!again) F.again.push(id); F.ids.splice(Math.min(F.i + 4, F.ids.length), 0, id); } /* torna dopo tre schede, finché non la ricordi */
    else if (!again) F.known++;
    F.i++; F.flip = false; F.hint = false; F.heard = null; if (F.i >= F.ids.length && F.dir === 'mix') { A.day().did[F.words ? 'words' : 'review'] = true; A.save(); } showFlash();
  },
  flashDone: () => { const F = A.F; F.closed = true; A.F = null; if (F.onDone) F.onDone(); else A.render(); },
  r_due: () => { A.lastRun = A.act.r_due; runFlash(A.due().slice(0, 20), 'Ripasso di oggi', 'mix'); },
  r_words: () => { if (A.view !== 'ripasso') A.go('ripasso'); A.lastRun = A.act.r_words; runFlash(A.wordsDue(), 'Parole singole', 'mix'); if (A.F) A.F.words = true; },
  sheet: d => { A.SD = +d.d; A.go('scheda'); },
  r_today: () => { A.lastRun = A.act.r_today; runFlash(shuffle(A.todayIds()), 'Le frasi di oggi', 'it'); },
  reviewGo: () => { A.go('ripasso'); A.act.r_due(); }, todayGo: () => { A.go('ripasso'); A.act.r_today(); },
  r_type: () => { A.lastRun = A.act.r_type; runQuiz(shuffle(seenPool()).slice(0, 10).map(A.mk.typeRom), 'Italiano → Thai'); },
  r_toit: () => { A.lastRun = A.act.r_toit; runFlash(shuffle(seenPool()).slice(0, 12), 'Thai → Italiano', 'th'); },
  r_quiz: () => { A.lastRun = A.act.r_quiz; const mk = [A.mk.toThai, A.mk.meaning, A.mk.toIt, A.mk.reply]; runQuiz(shuffle(seenPool()).slice(0, 10).map((id, i) => mk[i % 4](id) || A.mk.toThai(id)), 'Quiz misto'); },
  r_timed: () => { A.lastRun = A.act.r_timed; const ids = shuffle(seenPool()); const items = []; for (let i = 0; i < 40; i++) items.push((i % 2 ? A.mk.toIt : A.mk.toThai)(ids[i % ids.length])); runQuiz(items, 'Sfida a tempo'); if (!A.Q) return; A.Q.autoplay = false; A.Q.deadline = Date.now() + 60000; clearInterval(A.timedT); A.timedT = setInterval(() => { if (!A.Q || !A.Q.deadline) return clearInterval(A.timedT); const left = Math.max(0, Math.ceil((A.Q.deadline - Date.now()) / 1000)); const c = $('#qcard .pill'); c && (c.textContent = 'Sfida a tempo · ' + left + ' s'); if (!left) { clearInterval(A.timedT); A.Q.items.length = A.Q.i + (A.Q.answered ? 1 : 0); A.Q.i = A.Q.items.length; A.Q.title = 'Tempo scaduto! Risposte giuste'; A.rerenderQuiz(); } }, 500); },
  r_mist: () => { A.lastRun = A.act.r_mist; runFlash(Object.entries(A.st.mistakes).sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 20), 'I miei errori', 'it'); },
  r_surv: () => { A.lastRun = A.act.r_surv; const ids = shuffle(S.phrases.filter(p => p.m === 'm10' || ['x15', 'x16', 'x17', 'x19', 'n1', 't6', 'r18'].includes(p.id)).map(p => p.id)); runQuiz([A.mk.number(), ...ids.slice(0, 4).map(A.mk.toThai), A.mk.time(), ...ids.slice(4, 8).map(A.mk.meaning), A.mk.number('phone')], 'Sfida di sopravvivenza'); },
  r_randconv: () => { const d = pick(S.dialogues.filter(x => !x.mission)); A.CS.char = d.id; A.convStart(d.id, {}); A.go('conversazioni'); A.cvPlayLast(); },
  r_bkk: () => { A.bangkok(); A.cvPlayLast(); },
  l_num: () => { A.lastRun = A.act.l_num; runQuiz(Array.from({ length: 10 }, () => A.mk.number('price')), 'Prezzi e numeri'); },
  l_phone: () => { A.lastRun = A.act.l_phone; runQuiz(Array.from({ length: 6 }, (_, i) => A.mk.number(i % 2 ? 'phone' : 'room')), 'Telefoni e stanze'); },
  l_time: () => { A.lastRun = A.act.l_time; runQuiz(Array.from({ length: 10 }, () => A.mk.time()), 'Orari thai'); },
  l_mean: () => { A.lastRun = A.act.l_mean; runQuiz(shuffle(A.listenPool()).slice(0, 10).map(A.mk.meaning), 'Significato'); },
  l_reply: () => { A.lastRun = A.act.l_reply; const qs = shuffle(S.phrases.filter(p => p.rep && p.rep.length && (A.st.srs[p.id] || A.learned().length < 6)).map(p => p.id)); runQuiz(qs.slice(0, 10).map(A.mk.reply), 'La risposta giusta'); },
  l_pair: () => { A.lastRun = A.act.l_pair; runQuiz(Array.from({ length: 10 }, () => A.mk.pair()), 'Coppie simili'); },
  l_line: () => { A.lastRun = A.act.l_line; runQuiz(Array.from({ length: 10 }, () => A.mk.line()), 'Thai veloce'); },
  l_mix: () => { A.lastRun = A.act.l_mix; const ids = shuffle(A.listenPool()); runQuiz([A.mk.number(), A.mk.meaning(ids[0]), A.mk.time(), A.mk.pair(), A.mk.meaning(ids[1]), A.mk.line(), A.mk.number(), A.mk.reply(ids[2]) || A.mk.meaning(ids[3]), A.mk.pair(), A.mk.line()], 'Mix di ascolto'); },
  l_shadow: () => { A.SH = { ids: shuffle(A.listenPool()).filter(id => A.ph(id).th).slice(0, 8), i: 0 }; const h = host(); h.innerHTML = A.shadowHTML(); A.icons(); h.scrollIntoView({ behavior: 'smooth' }); },
  shPlay: () => { const p = A.ph(A.SH.ids[A.SH.i]); A.audio.repeat(p.th, { g: A.phGender(p), slow: A.st.settings.diff === 'principiante' }); A.st.stats.pron[1]++; A.st.stats.pron[0]++; A.save(); },
  shDone: () => A.act.shGo({ i: A.SH.i + 1 }), shPrev: () => A.act.shGo({ i: A.SH.i - 1 }),
  shGo: d => { A.audio.stop(); A.SH.i = Math.max(0, +d.i); host().innerHTML = A.shadowHTML(); A.icons(); },
  prGo: d => { const id = A.practiceIds()[+d.i]; if (id) { A.audio.stop(); A.PR.id = id; A.render(); } },
  prTab: d => { A.PR.tab = d.v; A.render(); },
  toneSeq: async () => { A.audio.stop(); const t = A.audio.token; for (const x of S.tones) { if (t !== A.audio.token) return; try { await A.audio.say(x.ex[0], { slow: true, g: 'f' }); } catch (e) { return; } await A.sleep(500); } },
  recStart: async (d, el) => {
    const M = A.mic;
    if (M.rec) {
      const b = await M.stopRec(); A.recIdle(); if (b) analyze(b);
      const n = document.getElementById('recNote'); if (n) n.innerHTML = b && (M.ios || M.recMax >= 0.01) ? 'Registrazione fatta: tocca "Riascoltami". Resta solo in questa pagina.' : `<span class="fb warn" style="display:block">La registrazione è quasi muta. Microfono in uso: ${esc(M.label)}. Se non è quello giusto, tocca "Scegli il microfono".</span>`;
      return;
    }
    if (M.opening) { M.close(); A.recIdle(); return; }
    if (recBusy) return; recBusy = true; if (recogOn) stopMic();
    try { await M.startRec(); el.innerHTML = ic('square') + ' Ferma registrazione'; el.classList.add('bad'); A.icons(); }
    catch (e) { const n = document.getElementById('recNote'); n && !(e && e.name === 'cancelled') && (n.innerHTML = `<span class="fb warn" style="display:block">Il microfono non è disponibile qui (${esc(e && e.name || 'bloccato')}). ${M.inClaude ? 'Dentro Claude la registrazione diretta non è consentita: registra un memo vocale e caricalo con il pulsante accanto, oppure usa la versione standalone.' : 'Consenti il microfono nelle impostazioni del browser per questa pagina e riprova.'}</span>`); }
    recBusy = false;
  },
  recPlay: () => { if (A.mic.url) new Audio(A.mic.url).play().catch(() => { }); },
  recCompare: async () => { const pr = document.getElementById('practice'), p = A.ph(pr.dataset.id); await A.audio.play(p.th, { g: A.phGender(p) }); await A.sleep(400); if (A.mic.url) new Audio(A.mic.url).play().catch(() => { }); },
  recog: (d, el) => {
    if (recogOn) { A.mic.stopRecognize(); return; }
    const pid = document.getElementById('practice').dataset.id; /* se nel frattempo si cambia frase, il risultato vecchio non va mostrato */
    const mode = A.mic.recognize((t, fin) => { const pr = document.getElementById('practice'); if (pr && pr.dataset.id === pid) recogFeedback(t, fin); }, (state, reason) => {
      recogOn = state === 'listening';
      el.innerHTML = recogOn ? ic('square') + ' Ferma' : ic('audio-lines') + ' Parla: cosa capisce il computer?'; A.icons();
      if (state === 'error' || (state === 'idle' && reason && reason !== 'stopped' && reason !== 'viewer_stopped')) { const o = document.getElementById('recogOut'); if (o) { o.innerHTML = `<div class="fb warn">${esc(A.mic.errText(reason))}</div><button class="btn" style="margin-top:8px" data-a="recogRetry">${ic('rotate-ccw')} Riprova</button>${navigator.mediaDevices && !A.mic.inClaude && !A.mic.ios ? ` <button class="btn" style="margin-top:8px" data-a="micPick">${ic('mic')} Scegli il microfono</button>` : ''}`; A.icons(); } return; }
      if (!recogOn) { A.st.stats.pron[1]++; A.st.stats.pron[0]++; A.save(); }
    });
    if (!mode) A.toast('Riconoscimento vocale non disponibile qui.');
  },
  micPick: async () => {
    stopMic(); A.recIdle(); let list = [];
    try { const s = await navigator.mediaDevices.getUserMedia({ audio: true }); s.getTracks().forEach(t => t.stop()); list = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput' && d.deviceId && !['default', 'communications'].includes(d.deviceId)); } catch (e) { return A.toast(A.mic.errText(e && e.name === 'NotAllowedError' ? 'not-allowed' : 'audio-capture')); }
    const cur = A.mic.device();
    A.modal(`<div class="row sp"><h3>Scegli il microfono</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div><div class="list">${[{ deviceId: '', label: 'Quello predefinito del computer' }].concat(list).map(d => `<button class="li" data-a="micSet" data-id="${esc(d.deviceId)}">${ic(cur === d.deviceId ? 'circle-check' : 'circle')}<span class="grow">${esc(d.label || 'Microfono')}</span></button>`).join('')}</div><p class="sm mu">Dopo la scelta riprova: la barra deve muoversi mentre parli.</p>`);
  },
  micSet: d => { A.mic.device(d.id || null); A.mic.noTrack = false; A.closeModal(); A.toast('Microfono scelto: ora riprova'); },
  micStop: () => { const b = document.getElementById('recBtn'); if (A.mic.sess) A.mic.stopRecognize(); else if (b && (A.mic.rec || A.mic.opening)) b.click(); else A.mic.close(); },
  recogRetry: () => { const b = document.getElementById('recogBtn'); b && b.click(); },
  pronDone: () => { A.st.stats.pron[1]++; A.st.stats.pron[0]++; A.save(); A.toast('Esercizio di pronuncia registrato'); },
  syncNow: async () => { await A.gsync.sync(); A.toast(A.gsync.err ? A.gsync.errText(A.gsync.err) : 'Progressi sincronizzati'); },
  syncOff: () => { A.gsync.disconnect(); A.render(); A.toast('Dispositivo scollegato: i progressi restano qui'); },
  addCustom: () => A.customForm(),
  saveAI: () => { const x = A.lastAI; if (!x) return; if (!A.st.custom.find(c => c.id === x.id)) { A.st.custom.push(x); A.introduce(x.id); A.st.srs[x.id].due = today(); } A.save(); A.toast('Salvata nel dizionario e messa in ripasso'); },
  studyList: d => { const ids = d.l === 'fav' ? A.st.fav : (A.st.cols[d.l] || []); A.go('ripasso'); runFlash(ids.slice(), d.l === 'fav' ? 'Preferiti' : d.l, 'it'); },
  weeklyTest: () => { const pool = shuffle(seenPool()); const mk = [A.mk.meaning, A.mk.toThai, A.mk.typeRom, A.mk.toIt, A.mk.reply]; const items = pool.slice(0, 13).map((id, i) => mk[i % 5](id) || A.mk.meaning(id)); items.push(A.mk.number(), A.mk.time()); runQuiz(items, 'Verifica settimanale'); A.Q && (A.Q.weekly = true); },
  chal: d => { A.st.challenges[d.d] = !A.st.challenges[d.d]; A.save(); A.render(); },
  setGoal: d => { A.st.settings.goal = +d.v; A.save(); A.render(); }, setTheme: d => { A.st.settings.theme = d.v; A.applyTheme(); A.save(); A.render(); },
  setThai: d => { A.st.settings.thai = d.v === 'true'; A.save(); A.render(); }, setEngine: d => { A.st.settings.engine = d.v; A.save(); A.render(); },
  export: async () => {
    const json = JSON.stringify(A.st, null, 1), fn = 'sawatdee-progressi-' + today() + '.json';
    const out = $('#ioOut');
    if (A.dl) { try { await A.dl.save({ filename: fn, data: json }); A.toast('File di esportazione pronto'); return; } catch (e) { } }
    if (!A.mic.inClaude) { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = fn; a.click(); return; } catch (e) { } }
    out.innerHTML = `<p class="sm mu">Il download non è disponibile qui: copia il testo e salvalo in un file .json.</p><textarea readonly id="exTxt">${esc(json)}</textarea><button class="btn sm" data-a="copyEx">${ic('copy')} Copia</button>`; A.icons();
  },
  copyEx: () => { const t = $('#exTxt'); navigator.clipboard.writeText(t.value).then(() => A.toast('Copiato'), () => { t.select(); A.toast('Seleziona e copia manualmente'); }); },
  importPaste: () => A.modal(`<div class="row sp"><h3>Importa progressi</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div><form data-f="importForm" class="stack"><label class="f" for="imTxt">Incolla qui il contenuto del file JSON esportato</label><textarea id="imTxt" required></textarea><p class="sm" style="color:var(--bad)">Attenzione: sostituisce tutti i progressi attuali.</p><button class="btn pri" type="submit">${ic('upload')} Importa</button></form>`),
  backup: async () => { try { localStorage.setItem('sawatdee.backup', JSON.stringify({ at: Date.now(), state: A.st })); } catch (e) { } let cloud = false; try { cloud = await A.backupRemote(); } catch (e) { } A.toast(cloud ? 'Backup creato (nel tuo spazio Claude e in questo browser)' : 'Backup creato in questo browser'); },
  restore: async () => { let b = null; try { b = await A.restoreRemote(); } catch (e) { } if (!b) { try { b = JSON.parse(localStorage.getItem('sawatdee.backup') || 'null'); } catch (e) { } } if (!b) return A.toast('Nessun backup trovato'); A.pendingRestore = b.state; A.modal(`<h3>Ripristinare il backup?</h3><p>Backup del ${esc(new Date(b.at).toLocaleString('it-IT'))}. I progressi attuali verranno sostituiti.</p><div class="row"><button class="btn pri" data-a="doRestore">${ic('archive-restore')} Ripristina</button><button class="btn" data-a="closeModal">Annulla</button></div>`); },
  doRestore: () => { A.st = Object.assign(A.defState(), A.pendingRestore, { resetAt: A.st.resetAt }); A.save(); A.closeModal(); A.applyTheme(); A.render(); A.toast('Backup ripristinato'); },
  reset: () => A.modal(`<h3>Azzerare tutti i progressi?</h3><p>Lezioni, ripassi, statistiche, preferiti ed espressioni personali verranno cancellati${A.hasCloud() ? ' anche dal salvataggio nel tuo account Claude' : ''}. Esporta prima un backup se vuoi tenerli.</p><form data-f="resetForm" class="stack"><label class="f" for="rsTxt">Scrivi AZZERA per confermare</label><input type="text" id="rsTxt" autocomplete="off"><div class="row"><button class="btn bad" type="submit">${ic('trash-2')} Azzera</button><button class="btn" type="button" data-a="closeModal">Annulla</button></div></form>`),
  cvRomance: () => { A.CS.romance = !A.CS.romance; A.render(); }, cvSel: d => { A.CS.char = d.v; A.render(); }, cvDiff: d => { A.CS.diff = d.v; A.st.settings.diff = d.v; A.save(); A.render(); },
  cvSpeed: d => { A.CS.speed = d.v; A.render(); }, cvTr: d => { A.CS.tr = d.v; A.render(); }, cvHints: d => { A.CS.hints = d.v === 'true'; A.render(); }, cvLen: d => { A.CS.len = +d.v; A.render(); },
  cvStart: () => { const chain = A.CS.len > 1 ? [A.CS.char].concat(shuffle(S.dialogues.filter(x => !x.mission && x.id !== A.CS.char).map(x => x.id)).slice(0, A.CS.len - 1)) : []; A.convStart(A.CS.char, chain.length ? { chain, chainIdx: 0 } : {}); A.render(); A.cvPlayLast(); },
  cvExit: () => { A.CV = null; A.audio.stop(); A.render(); }, cvAgain: () => { const id = A.CV.d.id; A.convStart(id, {}); A.render(); A.cvPlayLast(); },
  cvOpt: d => A.cvChoose(+d.i, A.CV.diff === 'principiante' ? '' : 'scelta'),
  cvTab: d => { A.CV.tab = d.v; A.cvRender(false); }, cvShowOpts: () => { A.CV.showOpts = true; A.CV.res.hints++; A.cvRender(false); },
  cvTrans: d => { const x = A.CV.log[+d.i]; x.rev = true; if (A.CV.diff !== 'principiante') A.CV.res.hints++; A.cvRender(false); },
  cvPlay: d => { const x = A.CV.log[+d.i]; A.audio.play(x.L.th, { g: x.who === 'me' ? 'm' : A.CV.d.g, slow: A.cvSlow() }); },
  cvPlayLast: () => A.cvPlayLast(),
  cvHelp: d => { const o = A.CV.d.nodes[A.CV.node].o[+d.i], L = A.line(o.t); A.CV.res.hints++; $('#cvArea').innerHTML = `<div class="card flat phr"><div class="lbl">Si dice così</div><div class="rom">${esc(A.rom(L.r))}</div><div class="itp">${esc(A.itp(L.r))}</div>${A.wordChips(L.r, null, 'm')}${A.sayBtns(L.th, 'm', false)}<p class="sm mu">Ripetilo ad alta voce, poi conferma.</p><button class="btn pri" data-a="cvHelpGo" data-i="${d.i}">${ic('send')} L'ho detto</button></div>`; A.icons(); A.audio.play(L.th, { g: 'm', slow: true }); },
  cvHelpGo: d => A.cvChoose(+d.i, 'con aiuto', true),
  cvVoice: (d, el) => {
    if (recogOn) { A.mic.stopRecognize(); return; }
    let lastT = '';
    const mode = A.mic.recognize((t, fin) => { lastT = t; const o = $('#cvVoiceOut'); o && (o.textContent = 'Capito: ' + t); }, (state, reason) => {
      recogOn = state === 'listening'; el.innerHTML = recogOn ? ic('square') + ' Ho finito' : ic('mic') + ' Parla'; A.icons();
      if (!recogOn && state !== 'error' && lastT) { const m = A.cvMatch(lastT); if (m.s >= 0.55) A.cvChoose(m.i, 'riconosciuto', false, lastT); else { const o = $('#cvVoiceOut'); o && (o.innerHTML = `Ho sentito «${esc(lastT)}», ma non corrisponde a nessuna risposta prevista da questo dialogo. Riprova o usa "Scrivi".`); } }
      if (state === 'error') { const o = $('#cvVoiceOut'); o && (o.textContent = A.mic.errText(reason)); }
    });
    if (!mode) A.toast('Riconoscimento vocale non disponibile qui.');
  },
  cvAddReview: d => { d.ids.split(',').forEach(id => { if (A.ph(id)) { A.introduce(id); A.st.srs[id].due = today(); } }); A.save(); A.toast('Espressioni aggiunte al ripasso di oggi'); },
  cvReplay: () => A.cvReplay(), cvNext: () => A.cvNextScene(),
  aiStart: () => A.aiStart(), aiExit: () => { A.AIC = null; A.go('conversazioni'); }, aiPlay: d => { const x = A.AIC.log[+d.i]; A.audio.play(x.th, { g: A.AIC.d.g }); }
};
A.forms = {
  qtype: () => { const it = A.Q.items[A.Q.i], v = $('#qin').value.trim(); if (!v || A.Q.answered) return; if (it.type === 'number') { const ok = v.replace(/\D/g, '') === String(it.ans); A.quizAnswer(ok); } else { const p = A.ph(it.id); const s = A.matchScore(v, p, true); A.quizAnswer(s >= 0.72); } },
  csd: () => { const q = $('#csdq').value.trim(), out = $('#csdOut'); if (!q) return; const r = A.searchPh(q).slice(0, 4); out.innerHTML = (r.length ? `<div class="lbl">Dal database dell'app (verificato)</div><div class="list">${r.map(p => A.miniPh(p.id)).join('')}</div>` : '<p class="sm mu">Nessuna espressione simile nel database.</p>') + (A.ai ? `<button class="btn sm" style="margin-top:10px" data-a="csdAI" data-q="${esc(q)}">${ic('sparkles')} Chiedi a Claude una traduzione naturale</button>` : '<p class="xs mu" style="margin-top:8px">La traduzione libera con IA è disponibile solo quando l\'app è aperta come artifact di Claude.</p>'); A.icons(); },
  custom: () => { const it = $('#cu_it').value.trim(), r = $('#cu_r').value.trim(); if (!it || !r) return; const id = 'c' + Date.now(); A.st.custom.push({ id, m: 'custom', it, r, th: $('#cu_th').value.trim(), c: $('#cu_c').value.trim(), custom: true }); const col = $('#cu_col').value; if (A.st.cols[col]) A.st.cols[col].push(id); A.introduce(id); A.save(); A.closeModal(); A.render(); A.toast('Espressione salvata e messa in ripasso'); },
  newcol: () => { const n = $('#newcol').value.trim(); if (!n || A.st.cols[n]) return; A.st.cols[n] = []; A.save(); A.render(); },
  cvType: () => { const v = $('#cvin').value.trim(); if (!v) return; const m = A.cvMatch(v); if (m.s >= 0.62) A.cvChoose(m.i, 'hai scritto', false, v); else { const n = A.CV.d.nodes[A.CV.node], L = m.i >= 0 ? A.line(n.o[m.i].t) : null; $('#cvMsg').innerHTML = `<div class="fb warn">Non riconosco questa risposta tra quelle previste dal dialogo.${L ? ` La più vicina è <b>${esc(A.rom(L.r))}</b> (${esc(L.it)}).` : ''} Riprova o usa le scelte.</div>`; } },
  aiForm: () => { const v = $('#aiin').value.trim(); if (v) A.aiTurn(v); },
  syncForm: async () => {
    const out = $('#syOut'), t = $('#syTok').value.trim(); if (!t) return; out.innerHTML = '<p class="sm mu">Mi collego a GitHub…</p>';
    try { const found = await A.gsync.connect(t, $('#syGist').value); A.render(); A.toast(found ? 'Collegato: progressi uniti' : 'Collegato: ora fai lo stesso sull\'altro dispositivo'); }
    catch (e) { const o = $('#syOut') || out; o.innerHTML = `<div class="fb warn">${esc(A.gsync.errText((e && e.code) || (e && e.message) || 'errore'))}</div>`; }
  },
  importForm: () => { try { const o = JSON.parse($('#imTxt').value); if (!o || !o.settings || !o.srs) throw 0; A.st = Object.assign(A.defState(), o, { resetAt: A.st.resetAt }); A.save(); A.closeModal(); A.applyTheme(); A.render(); A.toast('Progressi importati'); } catch (e) { A.toast('File non valido: non sembra un\'esportazione di Sawatdee.'); } },
  resetForm: () => { if ($('#rsTxt').value.trim().toUpperCase() !== 'AZZERA') return A.toast('Scrivi AZZERA per confermare'); A.st = A.defState(); A.st.rec12 = 1; A.LP = null; A.saveLP(); if (A.gsync.cfg) A.st.resetAt = Date.now(); A.st.updatedAt = 0; A.save(); A.pushNow(); A.closeModal(); A.applyTheme(); A.go('dashboard'); A.toast('Progressi azzerati'); }
};
A.act.csdAI = d => A.csdAI(d.q);
Object.assign(A.act, A.pathActs); Object.assign(A.forms, A.pathForms);
A.changes = {
  prSel: el => { A.PR.id = el.value; A.render(); }, dzmod: el => { A.DZ.mod = el.value === 'custom' ? '' : el.value; A.DZ.q = ''; if (el.value === 'custom') { A.DZ.q = ''; } A.render(); },
  recFile: el => { const f = el.files && el.files[0]; if (f) analyze(f); },
  setName: el => { A.st.settings.name = el.value.trim() || 'Alessandro'; A.save(); }, setVF: el => { A.st.settings.voiceF = el.value; A.save(); }, setVM: el => { A.st.settings.voiceM = el.value; A.save(); },
  setRN: el => { A.st.settings.rateN = +el.value; A.save(); el.previousElementSibling && (el.previousElementSibling.textContent = el.value); }, setRS: el => { A.st.settings.rateS = +el.value; A.save(); el.previousElementSibling && (el.previousElementSibling.textContent = el.value); },
  importFile: el => { const f = el.files && el.files[0]; if (!f) return; f.text().then(t => { A.modal(`<div class="row sp"><h3>Importa progressi</h3><button class="btn icon sm ghost" data-a="closeModal" aria-label="Chiudi">${ic('x')}</button></div><form data-f="importForm" class="stack"><textarea id="imTxt">${esc(t)}</textarea><p class="sm" style="color:var(--bad)">Sostituisce tutti i progressi attuali.</p><button class="btn pri" type="submit">${ic('upload')} Importa</button></form>`); }); }
};

/* Eventi delegati */
let lastAct = Date.now();
document.addEventListener('click', e => {
  lastAct = Date.now();
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a; if (!A.act[a]) return;
  if (el.tagName === 'A') e.preventDefault();
  if (a === 'modalBg' && e.target !== el) return;
  try { A.act[a](el.dataset, el, e); } catch (err) { console.error(err); A.toast('Errore: ' + err.message); }
});
document.addEventListener('submit', e => { const f = e.target.closest('[data-f]'); if (!f) return; e.preventDefault(); lastAct = Date.now(); try { A.forms[f.dataset.f] && A.forms[f.dataset.f](); } catch (err) { console.error(err); A.toast('Errore: ' + err.message); } });
document.addEventListener('change', e => { const c = e.target.dataset && e.target.dataset.c; if (c && A.changes[c] && c !== 'dzq') A.changes[c](e.target); });
let dzT;
document.addEventListener('input', e => { lastAct = Date.now(); if (e.target.dataset && e.target.dataset.c === 'dzq') { clearTimeout(dzT); const v = e.target.value; dzT = setTimeout(() => { A.DZ.q = v; const res = v ? A.searchPh(v) : A.allPhrases().filter(p => !A.DZ.mod || p.m === A.DZ.mod); const l = $('#dzlist'); if (l) { l.innerHTML = res.slice(0, 120).map(p => A.miniPh(p.id)).join('') || '<p class="mu">Nessun risultato. Prova "Come si dice?" qui sopra.</p>'; A.icons(); } }, 180); } });
document.addEventListener('keydown', e => { lastAct = Date.now(); if (e.key === 'Escape' && $('#layer').innerHTML) A.closeModal(); });
document.addEventListener('pointerdown', () => { lastAct = Date.now(); }, { passive: true });

/* Tempo di studio: conta solo quando la pagina è visibile e stai interagendo */
let tick = 0;
setInterval(() => { if (document.visibilityState !== 'visible' || Date.now() - lastAct > 90000) return; A.day().sec += 5; tick++; if (tick % 6 === 0) A.save(); }, 5000);
addEventListener('pagehide', () => A.save());

/* Avvio */
A.loadLocal();
A.LS = A.buildLessons();
A.applyTheme();
A.audio.init();
A.onVoices = () => { if (A.view === 'impostazioni') A.render(); };
A.onAI = () => { if (['conversazioni', 'dizionario', 'impostazioni'].includes(A.view)) A.render(); };
const h0 = location.hash.slice(1); A.view = VIEWS.includes(h0) && h0 !== 'lezione' && h0 !== 'scheda' && h0 !== 'ai' ? h0 : 'dashboard';
A.loadLP();
const recover = () => { if (A.recoverLessons()) { A.render(); A.toast('Lezioni 1 e 2 segnate come fatte: le frasi sono nel ripasso di oggi'); } };
if (!A.mic.inClaude) A.recoverLessons();
A.render();
A.gsync.init();
A.initRemote(() => { A.applyTheme(); A.render(); A.toast('Progressi sincronizzati dal tuo account'); }).then(() => { if (A.hasCloud() && !A.sync.err) recover(); if (A.view === 'impostazioni') A.render(); });
}
