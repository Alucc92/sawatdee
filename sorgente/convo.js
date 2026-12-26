/* Sawatdee — "Parla con un thailandese": dialoghi ramificati scritti a mano + conversazione libera opzionale con Claude. */
{
const S = window.SW, { esc, ic, today, shuffle, pick } = A;
A.CS = { char: 'caffe', diff: null, speed: 'auto', tr: null, hints: true, len: 1, romance: false };
A.CV = null;
const CONFUSE = { f: [['อะไรนะคะ', 'aL-rai naH khaH', 'Come, scusa?'], ['ไม่เข้าใจค่ะ', 'maiF khaoF-cai khaF', 'Non ho capito'], ['หมายความว่ายังไงคะ', 'maaiR-khwaam waaF yang-ngai khaH', 'Cosa intendi?']], m: [['อะไรนะครับ', 'aL-rai naH khrapH', 'Come, scusa?'], ['ไม่เข้าใจครับ', 'maiF khaoF-cai khrapH', 'Non ho capito'], ['ว่าไงนะ', 'waaF ngai naH', 'Cosa hai detto?']] };

A.V.conversazioni = () => A.CV && !A.CV.embed ? `<div id="convo">${A.convHTML()}</div>` : A.convSetup();
A.convSetup = () => {
  const c = A.CS, diff = c.diff || A.st.settings.diff;
  const list = S.dialogues.filter(d => !d.mission && (!c.romance || d.romance)), goals = S.dialogues.filter(d => d.mission);
  const tile = d => `<button class="lesson-day ${c.char === d.id ? 'next' : ''}" data-a="cvSel" data-v="${d.id}" aria-pressed="${c.char === d.id}"><span class="row sp"><b>${esc(d.who)}</b><span class="pill">${['', 'facile', 'medio', 'avanzato'][d.lvl]}</span></span><span class="sm">${esc(d.title)}</span><span class="xs mu">${esc(d.role)} · ${esc(d.place)}</span></button>`;
  return `<h1>Parla con un thailandese</h1>
  <p class="mu">Dialoghi ramificati scritti a mano: il personaggio reagisce a ciò che scegli, scrivi o dici, ma <b>non è un'intelligenza artificiale</b> e riconosce solo le risposte previste dal dialogo (con molte varianti di scrittura accettate).</p>
  <section class="card"><div class="row sp"><h3>1 · Scegli personaggio e situazione</h3><button class="btn sm ${c.romance ? 'pri' : ''}" data-a="cvRomance">${ic('heart')} Solo appuntamenti e relazioni</button></div>
   <div class="grid g3" style="margin-top:8px">${list.map(tile).join('')}</div><details style="margin-top:12px"><summary>Conversazioni dei traguardi settimanali (${goals.length})</summary><div class="grid g3">${goals.map(tile).join('')}</div></details></section>
  <section class="card stack" style="margin-top:14px"><h3>2 · Impostazioni</h3>
   <div><span class="f">Difficoltà</span><div class="seg">${[['principiante', 'Principiante'], ['intermedio', 'Intermedio'], ['avanzato', 'Avanzato']].map(([k, n]) => `<button class="${diff === k ? 'on' : ''}" data-a="cvDiff" data-v="${k}">${n}</button>`).join('')}</div>
   <p class="xs mu">${diff === 'principiante' ? 'Traduzioni e romanizzazione visibili, audio lento, risposte suggerite, aiuti illimitati.' : diff === 'intermedio' ? 'Traduzioni a richiesta, audio naturale, le scelte non mostrano l\'italiano, battute più varie.' : 'Prima l\'audio: niente testo automatico, velocità naturale, opzioni nascoste (mostrarle conta come aiuto), battute imprevedibili.'}</p></div>
   <div><span class="f">Velocità della voce</span><div class="seg">${[['auto', 'In base alla difficoltà'], ['lenta', 'Lenta'], ['naturale', 'Naturale']].map(([k, n]) => `<button class="${c.speed === k ? 'on' : ''}" data-a="cvSpeed" data-v="${k}">${n}</button>`).join('')}</div></div>
   <div><span class="f">Traduzioni</span><div class="seg">${[['auto', 'In base alla difficoltà'], ['si', 'Sempre visibili'], ['no', 'Nascoste']].map(([k, n]) => `<button class="${(c.tr || 'auto') === k ? 'on' : ''}" data-a="cvTr" data-v="${k}">${n}</button>`).join('')}</div></div>
   <div><span class="f">Suggerimenti</span><div class="seg">${[[true, 'Disponibili'], [false, 'Disattivati']].map(([k, n]) => `<button class="${c.hints === k ? 'on' : ''}" data-a="cvHints" data-v="${k}">${n}</button>`).join('')}</div></div>
   <div><span class="f">Durata</span><div class="seg">${[[1, '1 scena (~1–5 min)'], [3, '3 scene (~10 min)'], [5, '5 scene (~15 min)']].map(([k, n]) => `<button class="${c.len === k ? 'on' : ''}" data-a="cvLen" data-v="${k}">${n}</button>`).join('')}</div><p class="xs mu">Con più scene, dopo quella scelta arrivano scenari a sorpresa: non sai in anticipo cosa ti diranno.</p></div>
   <div class="row"><button class="btn pri big" data-a="cvStart">${ic('play')} Inizia la conversazione</button><button class="btn big" data-a="r_bkk">${ic('building-2')} Modalità Bangkok (10 scene)</button></div></section>
  ${A.ai ? `<section class="card" style="margin-top:14px"><div class="row sp"><h3>${ic('sparkles')} Conversazione libera con Claude</h3><span class="pill gd">IA · facoltativa</span></div>
   <p class="sm mu">Qui Claude genera le battute in tempo reale e reagisce a qualsiasi risposta. Usa il tuo account Claude; i testi possono contenere errori: le espressioni verificate restano quelle dei dialoghi sopra. Il personaggio è quello selezionato.</p>
   <button class="btn" data-a="aiStart">${ic('sparkles')} Inizia con ${esc((S.dialogues.find(d => d.id === c.char) || S.dialogues[0]).who)}</button></section>` : `<section class="card flat" style="margin-top:14px"><h3>Conversazione libera con IA</h3><p class="sm mu">Non disponibile qui: compare solo quando l'app è aperta come artifact di Claude con il tuo account. I dialoghi ramificati sopra funzionano sempre, anche offline.</p></section>`}`;
};

A.convStart = (id, o = {}) => {
  const d = S.dialogues.find(x => x.id === id) || S.dialogues[0];
  const diff = A.CS.diff || A.st.settings.diff;
  A.CV = { d, node: 's', log: [], diff, embed: !!o.embed, onEnd: o.onEnd, chain: o.chain || [], chainIdx: o.chainIdx || 0, chainTitle: o.chainTitle, done: false,
    res: { pts: 0, tot: 0, good: [], bad: [], alts: [], understood: 0, lines: 0, hints: 0 }, tab: diff === 'avanzato' ? 'scrivi' : 'scelte', showOpts: diff !== 'avanzato', firstTry: true };
  A.cvNpc('s');
};
A.cvTr = () => { const t = A.CS.tr || 'auto'; if (t === 'si') return true; if (t === 'no') return false; return A.CV.diff === 'principiante'; };
A.cvSlow = () => { const s = A.CS.speed; if (s === 'lenta') return true; if (s === 'naturale') return false; return A.CV.diff === 'principiante'; };
A.cvNpc = (nid, extraLine) => {
  const C = A.CV, n = C.d.nodes[nid]; C.node = nid; C.firstTry = true;
  if (C.goal) { C.tab = C.goal; C.showOpts = false; } /* nei traguardi ogni risposta parte senza aiuti */
  const variants = n.npc;
  const L = A.line(C.diff === 'principiante' ? variants[0] : pick(variants));
  C.log.push({ who: 'npc', L, rev: false, nid });
  C.res.lines++;
  if (n.end) A.cvFinish();
};
A.cvPlayLast = () => { const C = A.CV; if (!C) return; const last = [...C.log].reverse().find(x => x.who === 'npc'); if (last && last.L.th) A.audio.play(last.L.th, { g: C.d.g, slow: A.cvSlow() }); };
A.convHTML = () => {
  const C = A.CV; if (!C) return '';
  const tr = A.cvTr(), n = C.d.nodes[C.node];
  const bub = (x, i) => {
    if (x.who === 'fb') return `<div class="fb ${x.q === 2 ? 'ok' : x.q === 1 ? 'warn' : 'bad'} sm" style="max-width:560px">${x.q === 2 ? 'Naturale. ' : x.q === 1 ? 'Accettabile. ' : 'Non funziona qui. '}${esc(x.t)}</div>`;
    const me = x.who === 'me', L = x.L, showR = me || C.diff !== 'avanzato' || x.rev, showIt = me ? (tr || C.diff === 'principiante') : (tr || x.rev);
    return `<div class="bub ${me ? 'me' : ''}"><div class="row sp"><span class="who">${me ? esc(A.st.settings.name) : esc(C.d.who)}${x.via ? ' · ' + esc(x.via) : ''}</span>${L.th ? `<button class="btn icon sm ghost" data-a="cvPlay" data-i="${i}" aria-label="Ascolta">${ic('volume-2')}</button>` : ''}</div>
     ${showR ? `<div class="r">${esc(A.hasTones(L.r) ? A.rom(L.r) : L.r)}</div>` : `<div class="mu sm">${ic('ear')} Solo audio</div>`}
     ${showR && L.r && A.hasTones(L.r) ? `<div class="xs" style="color:var(--gd)">${esc(A.itp(L.r))}</div>` : ''}
     ${showIt ? `<div class="sm">${esc(L.it)}</div>` : (!me ? `<button class="btn sm ghost" data-a="cvTrans" data-i="${i}">${ic('languages')} ${C.diff === 'avanzato' ? 'Mostra testo e traduzione (aiuto)' : 'Traduci'}</button>` : '')}</div>`;
  };
  const head = `<div class="row sp"><div><span class="pill gd">${esc(C.chainTitle || C.d.title)}</span><div class="sm mu" style="margin-top:6px">${esc(C.d.who)} — ${esc(C.d.role)} · ${esc(C.d.place)}</div></div>${C.embed ? '' : `<button class="btn sm ghost" data-a="cvExit">${ic('x')} Esci</button>`}</div>
   <p class="xs mu" style="margin:6px 0 0">Dialogo ramificato preparato a mano · difficoltà ${esc(C.diff)}${C.chain.length ? ` · scena ${C.chainIdx + 1} di ${C.chain.length}` : ''}</p>`;
  const chat = `<div class="chat" style="margin-top:14px" id="chatlog">${C.log.map(bub).join('')}</div>`;
  if (C.done) return `<div class="card">${head}${chat}</div>${A.cvSummary()}`;
  const opts = n.o || [];
  const tabs = [['scelte', 'Scelte'], ['scrivi', 'Scrivi'], ['voce', 'Voce'], ['aiuto', 'Aiuto in italiano']];
  let area = '';
  if (C.tab === 'scelte') {
    if (!C.showOpts) area = `<button class="btn" data-a="cvShowOpts">${ic('eye')} Mostra le opzioni (conta come aiuto)</button>`;
    else area = `<div class="list">${shuffleStable(opts, C.node + C.log.length).map(({ o, i }) => { const L = A.line(o.t); return `<button class="opt" data-a="cvOpt" data-i="${i}"><b style="color:var(--ac)">${esc(A.rom(L.r))}</b>${C.diff === 'principiante' ? `<small>${esc(A.itp(L.r))} · ${esc(L.it)}</small>` : ''}</button>`; }).join('')}</div>`;
  } else if (C.tab === 'scrivi') {
    area = `<form data-f="cvType" class="row"><input type="text" id="cvin" placeholder="Scrivi in thai con lettere latine, es. pai siam khrap" autocapitalize="off" autocomplete="off" spellcheck="false" style="flex:1;min-width:200px"><button class="btn pri" type="submit">${ic('send')} Rispondi</button></form><p class="xs mu">Accetto ortografie diverse (khrap/krap, ʉ/ue/u…), senza accenti né toni.</p>`;
  } else if (C.tab === 'voce') {
    const ok = A.mic.inClaude ? !!A.mic.dict : !!A.mic.native;
    area = ok ? `<button class="btn pri" data-a="cvVoice" id="cvVoiceBtn">${ic('mic')} Parla</button><div id="cvVoiceOut" class="sm mu" style="margin-top:8px">${A.mic.inClaude ? 'La dettatura di Claude potrebbe trascrivere in lettere latine: provo comunque a riconoscere la risposta.' : 'Riconoscimento vocale thai del browser (th-TH).'}</div>` : '<p class="sm mu">Riconoscimento vocale non disponibile in questo browser. Usa "Scrivi" o "Scelte".</p>';
  } else {
    area = A.CS.hints ? `<p class="sm mu">Scegli cosa vuoi dire in italiano: ti mostro come dirlo, poi ripetilo ad alta voce.</p><div class="list">${opts.map((o, i) => `<button class="opt" data-a="cvHelp" data-i="${i}">${esc(A.line(o.t).it)}</button>`).join('')}</div>` : '<p class="sm mu">Suggerimenti disattivati nelle impostazioni della conversazione.</p>';
  }
  return `<div class="card">${head}${chat}
   <div style="margin-top:16px;border-top:1px solid var(--ln);padding-top:14px">${n.cue ? `<div class="fb warn" style="margin-bottom:12px">Tocca a te: ${esc(n.cue)}</div>` : ''}<div class="row sp"><div class="seg">${tabs.map(([k, l]) => `<button class="${C.tab === k ? 'on' : ''}" data-a="cvTab" data-v="${k}">${l}</button>`).join('')}</div><button class="btn sm" data-a="cvPlayLast">${ic('rotate-ccw')} Riascolta</button></div>
   <div style="margin-top:12px" id="cvArea">${area}</div><div id="cvMsg" style="margin-top:10px"></div></div></div>`;
};
function shuffleStable(arr, seed) { let h = 0; for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) | 0; return arr.map((o, i) => ({ o, i, k: Math.sin(h + i * 99) })).sort((a, b) => a.k - b.k); }
A.cvChoose = (i, via, hinted, said) => {
  const C = A.CV, n = C.d.nodes[C.node], o = n.o[i], L = A.line(o.t);
  C.log.push({ who: 'me', L, via: said ? via + ': «' + said + '»' : via });
  C.log.push({ who: 'fb', q: o.q, t: o.fb || '' });
  C.res.tot++; C.res.pts += o.q === 2 ? 1 : o.q === 1 ? 0.6 : 0;
  if (hinted) C.res.hints++;
  const lastNpc = [...C.log].reverse().find(x => x.who === 'npc');
  if (o.q >= 1 && C.firstTry && lastNpc && !lastNpc.rev) C.res.understood++;
  A.rec('conv', o.q >= 1);
  if (typeof o.t === 'string') A.autoGrade(o.t, o.q >= 1);
  if (o.q === 2) C.res.good.push(L); else if (o.q === 0) C.res.bad.push({ said: L, better: n.o.filter(x => x.q === 2).map(x => A.line(x.t)) });
  n.o.forEach((x, j) => { if (j !== i && x.q === 2) C.res.alts.push(A.line(x.t)); });
  if (o.q === 0) { C.firstTry = false; const cf = pick(CONFUSE[C.d.g]); C.log.push({ who: 'npc', L: { th: cf[0], r: cf[1], it: cf[2] }, rev: false }); }
  else A.cvNpc(o.n);
  A.cvRender(true);
};
A.cvRender = play => {
  const host = document.getElementById('convo'); if (!host) return;
  host.innerHTML = A.convHTML(); A.icons();
  const cl = document.getElementById('chatlog'); if (cl) { const last = cl.lastElementChild; last && last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  if (play) A.cvPlayLast();
  const sk = document.getElementById('cvSkip'); if (sk && A.CV && A.CV.done) { sk.className = 'btn gold'; sk.textContent = 'Avanti'; }
};
A.cvMatch = text => {
  const C = A.CV, n = C.d.nodes[C.node]; let best = -1, bs = 0;
  n.o.forEach((o, i) => { const L = A.line(o.t); const s = A.matchScore(text, L, true); if (s > bs) { bs = s; best = i; } });
  return { i: best, s: bs };
};
A.cvFinish = () => {
  const C = A.CV; C.done = true;
  const score = Math.round(C.res.pts / Math.max(1, C.res.tot) * 100);
  C.score = score;
  A.st.conv.push({ id: C.d.id, date: today(), score, diff: C.diff, tot: C.res.tot });
  if (A.st.conv.length > 200) A.st.conv = A.st.conv.slice(-200);
  A.st.stats.scen++; A.day().did.conv = true; A.save();
  C.onEnd && C.onEnd();
};
A.cvSummary = () => {
  const C = A.CV, r = C.res, sc = C.score;
  const rev = [...new Set(r.bad.flatMap(b => b.better).concat(r.alts).map(L => L.id).filter(Boolean))];
  const next = C.chain.length && C.chainIdx < C.chain.length - 1;
  return `<section class="card fade" style="margin-top:14px"><div class="row sp"><h2>Com'è andata</h2><span class="pill ${sc >= 80 ? 'ok' : sc >= 50 ? 'gd' : 'bad'}">${sc}%</span></div>
  <p>${sc >= 80 ? 'Conversazione gestita bene: risposte naturali e al momento giusto.' : sc >= 50 ? 'Ce l\'hai fatta: qualche risposta poteva essere più naturale.' : 'Conversazione difficile: è proprio così che si impara. Ripassa le espressioni qui sotto e riprova.'} ${r.hints ? `Hai usato ${r.hints} aiut${r.hints === 1 ? 'o' : 'i'}.` : ''}</p>
  <div class="grid g2"><div><div class="lbl">Cosa hai capito al primo colpo</div><p>${r.understood} battute su ${r.lines - 1 > 0 ? r.lines - 1 : r.lines}</p>
   <div class="lbl">Risposte naturali (${r.good.length})</div>${r.good.length ? `<ul class="sm">${r.good.map(L => `<li>${esc(A.rom(L.r))} — <span class="mu">${esc(L.it)}</span></li>`).join('')}</ul>` : '<p class="sm mu">—</p>'}</div>
   <div><div class="lbl">Dove hai avuto difficoltà</div>${r.bad.length ? `<ul class="sm">${r.bad.map(b => `<li>Hai detto <b>${esc(A.rom(b.said.r))}</b>; meglio: ${b.better.map(L => esc(A.rom(L.r))).join(' / ')}</li>`).join('')}</ul>` : '<p class="sm mu">Nessuna risposta sbagliata.</p>'}
   <div class="lbl">Alternative altrettanto naturali</div>${r.alts.length ? `<ul class="sm">${[...new Map(r.alts.map(L => [L.r, L])).values()].slice(0, 6).map(L => `<li>${esc(A.rom(L.r))} — <span class="mu">${esc(L.it)}</span></li>`).join('')}</ul>` : '<p class="sm mu">—</p>'}</div></div>
  <div class="row" style="margin-top:12px">${rev.length ? `<button class="btn" data-a="cvAddReview" data-ids="${esc(rev.join(','))}">${ic('calendar-plus')} Metti in ripasso (${rev.length})</button>` : ''}<button class="btn" data-a="cvReplay">${ic('play')} Riascolta tutta la conversazione</button>
   ${next ? `<button class="btn gold" data-a="cvNext">${ic('arrow-right')} Scena successiva</button>` : C.embed ? '' : `<button class="btn pri" data-a="cvExit">${ic('check')} Fine</button><button class="btn" data-a="cvAgain">${ic('rotate-ccw')} Riprova</button>`}</div></section>`;
};
A.cvReplay = async () => { const C = A.CV; A.audio.stop(); const t = A.audio.token; for (const x of C.log) { if (A.audio.token !== t) return; if (x.who === 'fb' || !x.L.th) continue; try { await A.audio.say(x.L.th, { g: x.who === 'me' ? 'm' : C.d.g }); } catch (e) { return; } await A.sleep(500); } };

/* Modalità Bangkok e catene */
A.bangkok = () => { const ch = S.bangkokDay.map(x => x.d); A.convStart(ch[0], { chain: ch, chainIdx: 0, chainTitle: 'Modalità Bangkok — ' + S.bangkokDay[0].t }); A.go('conversazioni'); };
A.cvNextScene = () => { const C = A.CV; const i = C.chainIdx + 1; const title = C.chainTitle && C.chainTitle.startsWith('Modalità Bangkok') ? 'Modalità Bangkok — ' + S.bangkokDay[i].t : 'Scena a sorpresa'; A.convStart(C.chain[i], { chain: C.chain, chainIdx: i, chainTitle: title }); A.render(); A.cvPlayLast(); };

/* Conversazione libera con Claude (IA facoltativa) */
A.AIC = null;
A.aiStart = () => { const d = S.dialogues.find(x => x.id === A.CS.char) || S.dialogues[0]; A.AIC = { d, msgs: [], log: [], busy: false, err: null }; A.go('ai'); A.aiTurn(null); };
A.V.ai = () => {
  const X = A.AIC; if (!X) return A.convSetup();
  return `<div class="card"><div class="row sp"><div><span class="pill gd">${ic('sparkles')} Conversazione libera con Claude (IA)</span><div class="sm mu" style="margin-top:6px">${esc(X.d.who)} — ${esc(X.d.role)}</div></div><button class="btn sm ghost" data-a="aiExit">${ic('x')} Esci</button></div>
  <p class="xs mu">Battute generate in tempo reale da Claude: possono contenere imprecisioni. Non è un madrelingua.</p>
  <div class="chat" id="chatlog" style="margin-top:12px">${X.log.map((x, i) => `<div class="bub ${x.me ? 'me' : ''}"><div class="row sp"><span class="who">${x.me ? esc(A.st.settings.name) : esc(X.d.who)}</span>${x.th ? `<button class="btn icon sm ghost" data-a="aiPlay" data-i="${i}" aria-label="Ascolta">${ic('volume-2')}</button>` : ''}</div>${x.r ? `<div class="r">${esc(A.hasTones(x.r) ? A.rom(x.r) : x.r)}</div>` : ''}${x.r && A.hasTones(x.r) ? `<div class="xs" style="color:var(--gd)">${esc(A.itp(x.r))}</div>` : ''}${x.it ? `<div class="sm">${esc(x.it)}</div>` : ''}${x.fb ? `<div class="fb info xs" style="margin-top:6px">${esc(x.fb)}</div>` : ''}${x.sug && x.sug.length ? `<div class="xs mu" style="margin-top:6px">Potresti rispondere: ${x.sug.map(s => esc(s)).join(' · ')}</div>` : ''}</div>`).join('')}
  ${X.busy ? '<div class="bub"><span class="mu">Sta scrivendo…</span></div>' : ''}</div>
  ${X.err ? `<div class="fb bad" style="margin-top:10px">${esc(X.err)}</div>` : ''}
  <form data-f="aiForm" class="row" style="margin-top:14px"><input type="text" id="aiin" placeholder="Rispondi in thai romanizzato (o in italiano se sei bloccato)" autocomplete="off" style="flex:1;min-width:200px" ${X.busy ? 'disabled' : ''}><button class="btn pri" type="submit" ${X.busy ? 'disabled' : ''}>${ic('send')} Invia</button></form></div>`;
};
A.aiTurn = async userText => {
  const X = A.AIC; if (!X || !A.ai) return;
  if (userText) { X.log.push({ me: true, r: userText }); X.msgs.push({ role: 'user', content: userText }); }
  X.busy = true; X.err = null; A.render();
  const d = X.d, lv = A.st.settings.diff;
  const sys = `Sei ${d.who}, ${d.role}. Scena: ${d.place}. Parli con Alessandro, italiano di 34 anni che impara il thai parlato di Bangkok (livello: ${lv}). Rispondi SEMPRE con un oggetto JSON e nient'altro:
{"th":"tua battuta in thai naturale di Bangkok (1-2 frasi brevi, particelle adatte al tuo genere ${d.g === 'f' ? 'femminile (ค่ะ/คะ/นะคะ)' : 'maschile (ครับ)'})","rom":"romanizzazione: sillabe separate da spazio o trattino, tono con lettera MAIUSCOLA finale (L basso, F discendente, H alto, R ascendente, nessuna = medio), vocali ʉ ə ɛ ɔ, vocali lunghe doppie, consonanti aspirate kh th ph ch; es. 'kin khaaoF rʉʉR yang'","it":"traduzione italiana naturale","feedback":"breve commento in italiano sull'ultima risposta di Alessandro (naturalezza, errori, versione più naturale in romanizzazione); vuoto al primo turno","suggestions":["2-3 possibili risposte brevi per Alessandro, in romanizzazione semplice con traduzione tra parentesi"]}
Se Alessandro scrive in italiano, capisci e rispondi in thai comunque, e nel feedback mostragli come dirlo in thai. Resta nel personaggio, frasi corte e realistiche. Nessun contenuto inappropriato.`;
  const convo = X.msgs.length ? X.msgs : [{ role: 'user', content: '(Inizia tu la conversazione con una prima battuta adatta alla scena.)' }];
  const input = [{ role: 'user', content: sys + '\n\nConversazione finora (ultima battuta di Alessandro in fondo):\n' + convo.map(m => (m.role === 'user' ? 'Alessandro: ' : d.who + ': ') + m.content).join('\n') }];
  try {
    const v = await A.ai.json(input, { modelTier: 'default' });
    if (!v || !v.th) throw new Error('risposta vuota');
    X.log.push({ th: String(v.th), r: String(v.rom || ''), it: String(v.it || ''), fb: String(v.feedback || ''), sug: Array.isArray(v.suggestions) ? v.suggestions.map(String).slice(0, 3) : [] });
    X.msgs.push({ role: 'assistant', content: String(v.th) + ' (' + String(v.it || '') + ')' });
    X.busy = false; A.render(); A.audio.play(String(v.th), { g: d.g });
  } catch (e) {
    X.busy = false; X.err = e && e.code === 'not_granted' ? 'Accesso a Claude non concesso: la conversazione libera non è disponibile.' : e && e.code === 'rate_limited' ? 'Troppe richieste: aspetta un minuto e riprova.' : 'Claude non ha risposto correttamente. Riprova.'; A.render();
  }
};
A.csdAI = async q => {
  const out = document.getElementById('csdOut');
  out.insertAdjacentHTML('beforeend', '<p class="mu sm" id="csdWait">Chiedo a Claude…</p>');
  try {
    const v = await A.ai.json(`Traduci in thai parlato naturale di Bangkok, come lo direbbe un uomo (Alessandro, 34 anni), la frase: "${q}". Non tradurre parola per parola: usa ciò che direbbe davvero un thailandese. Rispondi SOLO con JSON: {"th":"thai","rom":"romanizzazione: sillabe separate da spazio o trattino, tono con lettera MAIUSCOLA finale (L basso, F discendente, H alto, R ascendente, nessuna = medio), vocali ʉ ə ɛ ɔ, lunghe doppie, aspirate kh th ph ch","it":"significato letterale/naturale in italiano","note":"quando usarla e registro (cortese/amichevole/romantico…), max 2 frasi","alt":"una variante più informale in romanizzazione, oppure vuoto"}`, { modelTier: 'default' });
    const w = document.getElementById('csdWait'); w && w.remove();
    if (!v || !v.th) throw new Error('x');
    const tmp = { id: 'ai_' + Date.now(), m: 'custom', th: String(v.th), r: String(v.rom || ''), it: q, c: String(v.note || ''), n: v.alt ? 'Variante informale: ' + String(v.alt) : '', custom: true, ai: true };
    A.lastAI = tmp;
    out.insertAdjacentHTML('beforeend', `<div class="card flat phr" style="margin-top:10px"><span class="pill gd">${ic('sparkles')} Generato da Claude: verifica con un madrelingua</span><div class="lbl">Thai romanizzato</div><div class="rom">${esc(A.hasTones(tmp.r) ? A.rom(tmp.r) : tmp.r)}</div>${A.hasTones(tmp.r) ? `<div class="lbl">Pronuncia facilitata</div><div class="itp">${esc(A.itp(tmp.r))}</div><div class="chips" style="margin-top:8px">${A.sylChips(tmp.r)}</div>` : ''}<div class="lbl">Significato</div><p>${esc(v.it || q)}</p>${tmp.c ? `<p class="sm mu">${esc(tmp.c)}</p>` : ''}${tmp.n ? `<p class="sm mu">${esc(tmp.n)}</p>` : ''}${A.sayBtns(tmp.th, 'm', false)}<button class="btn sm" style="margin-top:8px" data-a="saveAI">${ic('save')} Salva nel mio dizionario</button></div>`);
    A.icons();
  } catch (e) { const w = document.getElementById('csdWait'); w && w.remove(); out.insertAdjacentHTML('beforeend', `<div class="fb bad">${e && e.code === 'rate_limited' ? 'Troppe richieste, riprova tra poco.' : 'Claude non è disponibile in questo momento.'}</div>`); }
};
}
