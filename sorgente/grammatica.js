/* Sawatdee — grammatica: le 7 regole e l'esercizio per costruire le frasi mettendo in ordine le parole.
   Le frasi nascono combinando le tabelle qui sotto; il thai di ogni parola viene dal glossario (data/parole.js). */
{
const S = window.SW, { esc, ic, shuffle } = A;
const U = r => A.units(r)[0], cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/* Nella costruzione alcune parole hanno un significato più preciso che nel glossario */
const MEAN = { maiR: '…? (domanda)', maiF: 'non', caL: 'futuro', lɛɛoH: 'già fatto', 'kam-lang': 'sto …', daiF: 'posso, so', khrapH: 'cortesia', chɔɔpF: 'piacere', 'aL-rai': 'cosa', naiR: 'dove', 'thiiF-naiR': 'dove', yuuL: 'stare, essere (in un posto)' };
const mean = r => MEAN[r] || U(r).it;

/* ── Tabelle ── verbo: [thai, io, tu, infinito, io futuro, participio (ho/sono…), gerundio, complementi, forme ammesse] */
const ALL = 'base neg q fut past prog want can';
const VERBS = [
  ['phuutF', 'parlo', 'parli', 'parlare', 'parlerò', '', 'parlando', [['phaa-saaR thai', 'thai']], 'base neg q prog want can'],
  ['khaoF-cai', 'capisco', 'capisci', 'capire', 'capirò', 'ho già capito', '', [['', '']], 'base neg q past'],
  ['khaoF-cai', 'capisco', 'capisci', 'capire', 'capirò', '', '', [['phaa-saaR thai', 'il thai']], 'base neg q want'],
  ['chɔɔpF', 'mi piace', 'ti piace', '', '', '', '', [['aa-haanR|thai', 'il cibo thai'], ['aa-haanR|phetL', 'il cibo piccante'], ['somF-tam', 'il som tam'], ['kaa-fɛɛ', 'il caffè'], ['thaH-lee', 'il mare'], ['mʉang thai', 'la Thailandia'], ['krung-theepF', 'Bangkok'], ['phleeng|thai', 'la musica thai']], 'base neg q'],
  ['kin', 'mangio', 'mangi', 'mangiare', 'mangerò', 'ho già mangiato', 'mangiando', [['khaaoF', 'riso'], ['aa-haanR|thai', 'cibo thai'], ['aa-haanR|phetL', 'cibo piccante'], ['somF-tam', 'som tam']], ALL],
  ['pai', 'vado', 'vai', 'andare', 'andrò', 'sono già andato', '', [['mʉang thai', 'in Thailandia'], ['krung-theepF', 'a Bangkok'], ['thaH-lee', 'al mare'], ['taL-laatL', 'al mercato']], 'base neg q fut past want can'],
  ['rian', 'studio', 'studi', 'studiare', 'studierò', 'ho già studiato', 'studiando', [['phaa-saaR thai', 'thai']], ALL],
  ['tham-ngaan', 'lavoro', 'lavori', 'lavorare', 'lavorerò', '', 'lavorando', [['', ''], ['ɔɔn-lai', 'online']], 'base neg q fut prog want can'],
  ['yuuL', 'sto', 'stai', 'stare', 'starò', '', '', [['baanF', 'a casa']], 'base neg q fut want'],
  ['duu nangR', 'guardo un film', 'guardi un film', 'guardare un film', 'guarderò un film', 'ho già guardato il film', 'guardando un film', [['', '']], ALL],
  ['fang', 'ascolto', 'ascolti', 'ascoltare', 'ascolterò', '', 'ascoltando', [['phleeng', 'musica'], ['phleeng|thai', 'musica thai']], 'base neg q fut prog want'],
  ['thaaiL ruupF', 'faccio foto', 'fai foto', 'fare foto', 'farò foto', '', 'facendo foto', [['', '']], 'base neg q fut prog want can'],
  ['mii', 'ho', 'hai', 'avere', 'avrò', '', '', [['wee-laa', 'tempo']], 'base neg q fut'],
  ['mii', 'ho', 'hai', '', '', '', '', [['fɛɛn', 'la fidanzata', 'il fidanzato']], 'base neg q']
];
/* Aggettivi e domande con "cosa" e "dove": frase già pronta → parole */
const ADJ = [
  ['Il cibo thai è buono', 'aa-haanR|thai|aL-rɔɔiL'], ['Il cibo thai è molto buono', 'aa-haanR|thai|aL-rɔɔiL|maakF'], ['Il cibo thai è piccante', 'aa-haanR|thai|phetL'], ['Il cibo thai è molto piccante', 'aa-haanR|thai|phetL|maakF'],
  ['Sei bella', 'khun|suayR'], ['Sei molto bella', 'khun|suayR|maakF'], ['Sei carina', 'khun|naaF-rakH'], ['Sei molto carina', 'khun|naaF-rakH|maakF'], ['Sei gentile', 'khun|cai-dii'], ['Sei molto gentile', 'khun|cai-dii|maakF'], ['Sei molto brava', 'khun|kengL|maakF'],
  ['Il mare è bello', 'thaH-lee|suayR'], ['Il mare è molto bello', 'thaH-lee|suayR|maakF'], ['Ho fame', 'phomR|hiuR'], ['Ho molta fame', 'phomR|hiuR|maakF'], ['Sono stanco', 'phomR|nʉaiL'], ['Sono molto stanco', 'phomR|nʉaiL|maakF'],
  ['Il thai è difficile', 'phaa-saaR thai|yaakF'], ['Oggi fa caldo', 'wan-niiH|rɔɔnH'], ['Oggi fa molto caldo', 'wan-niiH|rɔɔnH|maakF']
];
const ADJNEG = [['Il cibo thai non è piccante', 'aa-haanR|thai|maiF|phetL', 'Il cibo thai è piccante'], ['Non ho fame', 'phomR|maiF|hiuR', 'Ho fame'], ['Non sono stanco', 'phomR|maiF|nʉaiL', 'Sono stanco'], ['Il thai non è difficile', 'phaa-saaR thai|maiF|yaakF', 'Il thai è difficile'], ['Oggi non fa caldo', 'wan-niiH|maiF|rɔɔnH', 'Oggi fa caldo']];
const ADJQ = [['Il cibo thai è buono?', 'aa-haanR|thai|aL-rɔɔiL|maiR', 'Il cibo thai è buono'], ['Il cibo thai è piccante?', 'aa-haanR|thai|phetL|maiR', 'Il cibo thai è piccante'], ['Hai fame?', 'khun|hiuR|maiR'], ['Sei stanca?', 'khun|nʉaiL|maiR'], ['Il thai è difficile?', 'phaa-saaR thai|yaakF|maiR', 'Il thai è difficile'], ['Oggi fa caldo?', 'wan-niiH|rɔɔnH|maiR', 'Oggi fa caldo']];
const WH = [['Come ti chiami?', 'khun|chʉʉF|aL-rai'], ['Cosa mangi?', 'khun|kin|aL-rai'], ['Cosa ti piace?', 'khun|chɔɔpF|aL-rai'], ['Cosa fai?', 'khun|tham|aL-rai'], ['Cosa studi?', 'khun|rian|aL-rai'], ['Dove vai?', 'khun|pai|naiR'], ['Dove sei?', 'khun|yuuL|thiiF-naiR'], ['Dove lavori?', 'khun|tham-ngaan|thiiF-naiR'], ['Cosa vuoi mangiare?', 'khun|yaakL|kin|aL-rai'], ['Dove vuoi andare?', 'khun|yaakL|pai|naiR'], ['Cosa mangerai?', 'khun|caL|kin|aL-rai'], ['Dove andrai?', 'khun|caL|pai|naiR']];

const items = [], add = (lv, it, r, from) => items.push({ lv, it, w: r.split('|').filter(Boolean).concat('khrapH'), from });
VERBS.forEach(([v, io, tu, inf, fut, pp, ger, objs, forms]) => objs.forEach(([o, oi, oiTu = oi]) => {
  const f = x => forms.split(' ').includes(x), j = (...p) => cap(p.filter(Boolean).join(' ')), t = (...p) => p.filter(Boolean).join('|');
  const base = { it: j(io, oi), r: t('phomR', v, o) }, you = { it: j(tu, oiTu), r: t('khun', v, o) };
  add('base', base.it, base.r);
  if (f('neg')) add('neg', j('non', io, oi), t('phomR', 'maiF', v, o), base);
  if (f('q')) add('q', j(tu, oiTu) + '?', t('khun', v, o, 'maiR'), you);
  if (f('fut')) { add('time', j(fut, oi), t('phomR', 'caL', v, o), base); add('time', j('non', fut, oi), t('phomR', 'caL', 'maiF', v, o)); }
  if (f('past')) add('time', j(pp, oi), t('phomR', v, o, 'lɛɛoH'), base);
  if (f('prog')) add('time', j('sto', ger, oi), t('phomR', 'kam-lang', v, o), base);
  if (f('want')) { add('want', j('voglio', inf, oi), t('phomR', 'yaakL', v, o), base); add('want', j('non voglio', inf, oi), t('phomR', 'maiF', 'yaakL', v, o)); add('want', j('vuoi', inf, oi) + '?', t('khun', 'yaakL', v, o, 'maiR')); }
  if (f('can')) { const p = /^(phuutF)$/.test(v) ? ['so', 'sai'] : ['posso', 'puoi']; add('want', j(p[0], inf, oi), t('phomR', v, o, 'daiF'), base); add('want', j('non', p[0], inf, oi), t('phomR', v, o, 'maiF', 'daiF')); add('want', j(p[1], inf, oi) + '?', t('khun', v, o, 'daiF', 'maiR')); }
}));
ADJ.forEach(([it, r]) => add('adj', it, r));
[['neg', ADJNEG], ['q', ADJQ]].forEach(([lv, l]) => l.forEach(([it, r, src]) => { const s = src && ADJ.find(x => x[0] === src); add(lv, it, r, s && { it: s[0], r: s[1] }); }));
WH.forEach(([it, r]) => add('wh', it, r));
A.gbItems = items;

/* Si usano le parole delle lezioni fatte, più queste per cominciare */
const START = 'phomR khun khrapH maiF maiR caL lɛɛoH kam-lang daiF yaakL aL-rai naiR phuutF phaa-saaR+thai khaoF-cai chɔɔpF kin khaaoF pai aa-haanR thai mʉang+thai aL-rɔɔiL phetL maakF suayR chʉʉF hiuR'.split(' ').map(x => x.replace('+', ' '));
const known = () => { const k = new Set(START); A.LS.forEach(l => { if (A.st.lessons[l.d] && A.st.lessons[l.d].done) l.ids.forEach(id => A.units(A.ph(id).r, id).forEach(u => k.add(u.r))); }); return k; };
A.gbPool = lv => { const k = known(); return items.filter(x => (!lv || lv === 'mix' || x.lv === lv) && x.w.every(r => k.has(r))); };

/* ── Regole ── */
const RULES = [
  ['Le parole non cambiano mai', 'Niente coniugazioni, niente maschile e femminile, niente plurale. <b>kin</b> vuol dire mangio, mangi, mangiamo, mangiare. Chi parla e quando si capisce dalle altre parole.', [['phomR kin', 'io mangio'], ['khun kin', 'tu mangi']]],
  ['L\'ordine è come in italiano', 'Chi, poi il verbo, poi il resto: <b>io · mangio · riso</b>. "Io" e "tu" si possono togliere quando è chiaro di chi parli.', [['phomR kin khaaoF khrapH', 'Mangio riso'], ['phomR pai mʉang thai khrapH', 'Vado in Thailandia']], 'base'],
  ['L\'aggettivo va dopo, e "essere" sparisce', 'Prima la cosa, poi com\'è. Davanti a un aggettivo non serve "è" o "sei". "Molto" va alla fine.', [['aa-haanR aL-rɔɔiL', 'cibo buono, oppure: il cibo è buono'], ['khun suayR maakF khrapH', 'Sei molto bella']], 'adj'],
  ['Il tempo è una parolina in più', 'Il verbo resta uguale. <b>Prima</b> del verbo: caL per il futuro, kam-lang per quello che stai facendo. <b>Alla fine</b>: lɛɛoH per una cosa già fatta.', [['phomR caL pai khrapH', 'Andrò'], ['phomR kam-lang kin khaaoF khrapH', 'Sto mangiando riso'], ['phomR kin lɛɛoH khrapH', 'Ho già mangiato']], 'time'],
  ['Per dire "non" metti maiF davanti', 'Davanti al verbo o all\'aggettivo, come in italiano. Attenzione al tono: discendente, diverso da quello della domanda.', [['phomR maiF chɔɔpF khrapH', 'Non mi piace'], ['phomR maiF hiuR khrapH', 'Non ho fame']], 'neg'],
  ['Per fare una domanda aggiungi maiR alla fine', 'L\'ordine non cambia. Per rispondere sì ripeti il verbo, per rispondere no metti maiF davanti.', [['khun chɔɔpF maiR khrapH', 'Ti piace?'], ['chɔɔpF khrapH', 'Sì (= mi piace)'], ['maiF chɔɔpF khrapH', 'No (= non mi piace)']], 'q'],
  ['Tu chiudi sempre con khrapH', 'È la parola di cortesia di chi parla da uomo e va per ultima, dopo tutto il resto. Le donne dicono khaF, e khaH nelle domande.', [['khɔɔpL-khun khrapH', 'Grazie']]]
];
const MORE = [
  ['Cosa e dove', 'In italiano aprono la domanda, in thai restano al posto della risposta: "tu mangi cosa?".', [['khun kin aL-rai khrapH', 'Cosa mangi?'], ['khun pai naiR khrapH', 'Dove vai?']], 'wh'],
  ['Voglio e posso', '<b>yaakL</b> (volere) va prima del verbo. <b>daiF</b> (potere, saper fare) va dopo, e la negazione si mette tra i due: "vado non posso".', [['phomR yaakL pai khrapH', 'Voglio andare'], ['phomR pai daiF khrapH', 'Posso andare'], ['phomR pai maiF daiF khrapH', 'Non posso andare']], 'want'],
  ['Quando "essere" serve', 'Davanti a un nome si usa <b>pen</b>: sono italiano, è infermiera. Davanti a un aggettivo no.', [['phomR pen khon iL-taa-lii khrapH', 'Sono italiano']]]
];
const LV = { base: 'Frasi semplici', adj: 'Aggettivi', time: 'Futuro, passato, adesso', neg: 'Negazione', q: 'Domande', wh: 'Cosa e dove', want: 'Voglio e posso', mix: 'Tutto insieme' };
/* Nei testi le parole thai sono scritte come nei dati (caL): qui diventano leggibili (cà) */
const TH = /(^|[^\wɛɔʉə-])((?:kam-lang|caL|lɛɛoH|maiF|maiR|khrapH|khaF|khaH|yaakL|daiF))(?![\wɛɔʉə-])/g;
const nice = s => s.replace(TH, (m, a, r) => a + '<span style="color:var(--ac)">' + A.rom(r) + '</span>');
const thOf = r => A.units(r).map(u => u.th).join('');
const example = ([r, it]) => `<div class="gex"><button class="btn icon sm" data-a="say" data-th="${esc(thOf(r))}" data-g="m" aria-label="Ascolta">${ic('volume-2')}</button><div><b>${esc(A.rom(r))}</b><div class="sm">${esc(it)}</div></div></div>`;
const NEED = 6, best = lv => (A.st.gram || {})[lv] || 0;
const rule = ([t, d, ex, lv], n) => `<section class="card"><h3>${n ? n + '. ' : ''}${nice(esc(t))}</h3><p>${nice(d)}</p>${ex.map(example).join('')}${lv ? `<div class="row sp" style="margin-top:12px"><button class="btn" data-a="gbStart" data-lv="${lv}">${ic('puzzle')} Prova tu</button>${best(lv) ? `<span class="pill ${best(lv) >= NEED ? 'ok' : ''}">Migliore: ${best(lv)} su 8</span>` : ''}</div>` : ''}</section>`;
A.V.grammatica = () => A.GB ? gbHTML() : `<h1>Grammatica</h1><p class="mu">In thai non serve imparare ogni frase a memoria: se sai le parole e il loro ordine, le frasi le costruisci tu.</p>
  <section class="card" style="border-color:var(--gd)"><h2>Costruisci le frasi</h2><p>Con le parole che conosci puoi già formare <b>${A.gbPool().length} frasi</b>. A ogni lezione diventano di più.</p><button class="btn gold big" data-a="gbStart" data-lv="mix">${ic('puzzle')} Costruisci 8 frasi</button></section>
  <h2 style="margin-top:26px">Le 7 regole</h2><div class="stack">${RULES.map((r, i) => rule(r, i + 1)).join('')}</div>
  <h2 style="margin-top:26px">Utili subito dopo</h2><div class="stack">${MORE.map(r => rule(r)).join('')}</div>`;

/* ── Esercizio ── */
const N = 8;
const tilesOf = x => {
  const traps = shuffle(['maiF', 'maiR', 'caL', 'lɛɛoH', 'kam-lang', x.w.includes('khun') ? 'phomR' : 'khun'].filter(r => !x.w.includes(r))).slice(0, 2);
  return shuffle(x.w.concat(traps));
};
const pickItems = lv => {
  const pool = shuffle(A.gbPool(lv)); if (lv !== 'mix') return pool.slice(0, N);
  /* Misto: a turno da ogni regola, così non capitano otto negazioni di fila */
  const by = Object.keys(LV).map(k => pool.filter(x => x.lv === k)), out = []; for (let i = 0; out.length < N && by.some(l => l.length); i++) { const x = by[i % by.length].pop(); if (x) out.push(x); } return out;
};
const load = () => { const G = A.GB, x = G.items[G.i]; G.tiles = x && tilesOf(x); G.sel = []; G.state = ''; G.msg = ''; G.tries = 0; };
const noSubj = w => w[0] === 'phomR' || w[0] === 'khun' ? w.slice(1) : w;
const same = (a, b) => a.join('|') === b.join('|');
/* Vale anche senza "io" e "tu", come fanno i thai */
A.gbCheck = (x, sel) => same(sel, x.w) || same(sel, noSubj(x.w));
const q = r => `<b>${esc(A.rom(r))}</b>`;
/* Un solo consiglio alla volta, legato alla regola */
A.gbWhy = (x, sel) => {
  const w = x.w, has = r => w.includes(r), at = r => sel.indexOf(r), extra = sel.find(r => !has(r)), body = sel.filter(r => r !== 'khrapH');
  if (extra) return `Qui ${q(extra)} (${esc(mean(extra))}) non serve.`;
  const miss = noSubj(w).find(r => !sel.includes(r));
  if (miss === 'khrapH') return `Ci sei quasi: manca ${q('khrapH')} alla fine.`;
  if (miss) return `Manca ${q(miss)} (${esc(mean(miss))}).`;
  if (at('khrapH') !== sel.length - 1) return `${q('khrapH')} va sempre per ultimo.`;
  if (has('maiR') && body[body.length - 1] !== 'maiR') return `${q('maiR')} fa la domanda e va alla fine, subito prima di ${q('khrapH')}.`;
  for (const s of ['phomR', 'khun']) if (at(s) > 0) return `Comincia da chi: ${q(s)} va all'inizio.`;
  if (has('maiF')) { const nx = w[w.indexOf('maiF') + 1]; if (sel[at('maiF') + 1] !== nx) return `${q('maiF')} va subito davanti a quello che neghi: qui davanti a ${q(nx)}.`; }
  for (const r of ['caL', 'kam-lang', 'yaakL']) if (has(r) && sel[at(r) + 1] !== w[w.indexOf(r) + 1]) return `${q(r)} va prima del verbo.`;
  if (has('lɛɛoH') && body[body.length - 1] !== 'lɛɛoH') return `${q('lɛɛoH')} va alla fine, dopo quello che hai fatto.`;
  if (has('daiF') && at('daiF') < body.length - (has('maiR') ? 2 : 1)) return `${q('daiF')} va dopo il verbo e il resto della frase.`;
  if (has('maakF') && body[body.length - 1] !== 'maakF') return `${q('maakF')} (molto) va dopo l'aggettivo.`;
  for (const r of ['aL-rai', 'naiR', 'thiiF-naiR']) if (has(r) && body[body.length - 1] !== r) return `${q(r)} non apre la frase: sta al posto della risposta, dopo il verbo.`;
  return x.lv === 'adj' ? 'Prima la cosa, poi com\'è.' : 'Controlla l\'ordine: chi, verbo, cosa. L\'aggettivo va dopo il nome.';
};
const tile = (r, a, i, dis) => `<button class="gbt" data-a="${a}" data-i="${i}" ${dis ? 'disabled' : ''}><b>${esc(A.rom(r))}</b><span>${esc(mean(r))}</span></button>`;
const gbHTML = () => {
  const G = A.GB, x = G.items[G.i], back = `<button class="btn sm ghost" style="margin-bottom:12px" data-a="gbExit">${ic('arrow-left')} ${G.from === 'ripasso' ? 'Tutto il ripasso' : 'Le regole'}</button>`;
  if (!x) return `${back}<div class="card fade"><h1>${G.ok} su ${G.items.length} al primo colpo</h1><p>${G.ok >= NEED ? 'Queste frasi non le hai imparate a memoria: le hai costruite.' : 'Rileggi la regola e rifai il giro: le frasi cambiano ogni volta.'}</p><div class="row"><button class="btn gold" data-a="gbStart" data-lv="${G.lv}">${ic('rotate-ccw')} Altre 8 frasi</button><button class="btn" data-a="go" data-v="grammatica">${ic('puzzle')} Vai alle regole</button><button class="btn" data-a="go" data-v="dashboard">${ic('house')} Torna a Oggi</button></div></div>`;
  const done = G.state === 'ok' || G.state === 'shown', r = x.w.join(' '), th = x.w.map(w => U(w).th).join(''), from = x.from;
  return `${back}<div class="card" id="gbcard"><div class="row sp"><span class="pill">${esc(LV[G.lv])} · ${G.i + 1}/${G.items.length}</span><span class="pill ok">${G.ok} al primo colpo</span></div>
  <div class="lbl" style="margin-top:14px">Costruisci in thai</div><div style="font-size:26px;font-weight:800;line-height:1.2">${esc(x.it)}</div>
  ${from && !done ? `<p class="sm mu" style="margin-top:8px">Parti da: <b style="color:var(--ink)">${esc(A.rom(from.r.replace(/\|/g, ' ')))}</b> (${esc(from.it.charAt(0).toLowerCase() + from.it.slice(1))})</p>` : ''}
  <div class="gbline ${G.state === 'ok' ? 'ok' : G.state === 'bad' ? 'bad' : ''}" aria-label="La tua frase">${done ? x.w.map(w => tile(w, 'gbSay', x.w.indexOf(w))).join('') : G.sel.length ? G.sel.map((t, i) => tile(G.tiles[t], 'gbDel', i)).join('') : '<span class="sm mu">Tocca le parole qui sotto nell\'ordine giusto. Due sono di troppo.</span>'}</div>
  ${done ? `<div class="fade"><div class="fb ${G.state === 'ok' ? 'ok' : 'info'}">${G.state === 'ok' ? 'Giusta! Ora dilla ad alta voce.' : 'Ecco come si costruisce. Dilla ad alta voce.'}</div><div class="phr" style="margin:12px 0"><div class="rom">${esc(A.rom(r))}</div><div class="itp">${esc(A.itp(r))}</div></div>${A.sayBtns(th, 'm', false)}<button class="btn gold big" style="margin-top:14px" data-a="gbNext">${ic('arrow-right')} Avanti</button></div>`
    : `${G.msg ? `<div class="fb warn" role="status" style="margin-bottom:12px">${G.msg}</div>` : ''}<div class="gbtray">${G.tiles.map((t, i) => tile(t, 'gbAdd', i, G.sel.includes(i))).join('')}</div>
     <div class="row gbgo"><button class="btn pri" data-a="gbTry" ${G.sel.length ? '' : 'disabled'}>${ic('check')} Controlla</button>${G.tries ? `<button class="btn" data-a="gbShow">Mostrami la frase</button>` : ''}</div>`}</div>`;
};
Object.assign(A.pathActs, {
  gbStart: d => { const from = A.GB ? A.GB.from : A.view, l = pickItems(d.lv); A.go('grammatica'); if (!l.length) return A.toast('Servono ancora alcune parole: fai la prossima lezione.'); A.GB = { lv: d.lv, items: l, i: 0, ok: 0, from }; load(); A.render(); },
  gbExit: () => A.go(A.GB && A.GB.from === 'ripasso' ? 'ripasso' : 'grammatica'),
  gbAdd: d => { const G = A.GB, i = +d.i; if (G.sel.includes(i)) return; G.sel.push(i); G.state = G.msg = ''; A.audio.play(U(G.tiles[i]).th, { g: 'm' }); A.render(); },
  gbDel: d => { const G = A.GB; G.sel.splice(+d.i, 1); G.state = G.msg = ''; A.render(); },
  gbSay: d => { const G = A.GB; A.audio.play(U(G.items[G.i].w[+d.i]).th, { g: 'm', slow: true }); },
  gbTry: () => {
    const G = A.GB, x = G.items[G.i], sel = G.sel.map(i => G.tiles[i]);
    if (A.gbCheck(x, sel)) { G.state = 'ok'; if (!G.tries) G.ok++; A.day().n++; A.day().ok++; A.save(); A.render(); return A.audio.play(x.w.map(w => U(w).th).join(''), { g: 'm' }); }
    if (!G.tries) { A.day().n++; A.save(); } G.tries++; G.state = 'bad'; G.msg = A.gbWhy(x, sel); A.render();
  },
  gbShow: () => { const G = A.GB; G.state = 'shown'; A.render(); A.audio.play(G.items[G.i].w.map(w => U(w).th).join(''), { g: 'm' }); },
  gbNext: () => { const G = A.GB; A.audio.stop(); G.i++; if (G.i >= G.items.length) { A.st.gram = A.st.gram || {}; A.st.gram[G.lv] = Math.max(A.st.gram[G.lv] || 0, G.ok); A.save(); } else load(); A.render(); window.scrollTo(0, 0); }
});
}
