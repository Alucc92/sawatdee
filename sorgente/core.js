/* Sawatdee — nucleo: utilità, romanizzazione, salvataggio, ripetizione spaziata, audio, microfono, numeri. */
window.A = window.A || {};
{
const S = window.SW;
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => dstr(new Date());
const addDays = (ds, n) => { const [y, m, d] = ds.split('-').map(Number); const x = new Date(y, m - 1, d); x.setDate(x.getDate() + n); return dstr(x); };
const daysBetween = (a, b) => { const p = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).getTime(); }; return Math.round((p(b) - p(a)) / 864e5); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
Object.assign(A, { $, esc, today, addDays, daysBetween, shuffle, pick, sleep, dstr });

/* ── Espressioni ── */
const PH = {}; S.phrases.forEach(p => PH[p.id] = p);
A.PH = PH;
/* Parola singola come scheda di ripasso: id "w:" + romanizzazione (vedi scheda.js) */
const WP = {}, wordPh = id => { if (typeof id !== 'string' || !id.startsWith('w:')) return null; const g = GL[id.slice(2)]; return g ? WP[id] || (WP[id] = { id, word: true, r: id.slice(2), th: g.th, it: g.it, sp: /^kha[FH]$/.test(id.slice(2)) ? 'lei' : undefined }) : null; };
A.ph = id => PH[id] || wordPh(id) || (A.st && A.st.custom.find(c => c.id === id)) || null;
A.allPhrases = () => S.phrases.concat(A.st ? A.st.custom : []);
A.line = x => typeof x === 'string' ? (A.ph(x) ? { th: A.ph(x).th, r: A.ph(x).r, it: A.ph(x).it, id: x } : { th: '', r: '', it: x }) : { th: x[0], r: x[1], it: x[2] };

/* ── Romanizzazione ── */
const MARK = { L: '\u0300', F: '\u0302', H: '\u0301', R: '\u030C', M: '' };
const VOW = /[aeiouɛɔʉə]/;
A.TONES = { M: 'medio', L: 'basso', F: 'discendente', H: 'alto', R: 'ascendente' };
A.CURVE = { M: 'M3 10 L27 10', L: 'M3 12 L27 16', F: 'M3 8 Q11 2 27 16', H: 'M3 7 Q17 8 27 2', R: 'M3 12 Q12 19 27 3' };
function parseSyl(s) { const m = s.match(/^(.*?)([LFHR])?$/); return { s: m[1], t: m[2] || 'M' }; }
A.syls = r => String(r || '').split(/[\s-]+/).filter(Boolean).map(parseSyl);
function mark(s, t) { const i = s.search(VOW); if (i < 0 || !MARK[t]) return s; return (s.slice(0, i + 1) + MARK[t] + s.slice(i + 1)).normalize('NFC'); }
A.rom = r => String(r || '').split(' ').map(w => w.split('-').map(x => { const p = parseSyl(x); return mark(p.s, p.t); }).join('-')).join(' ');
function itSyl(s) {
  s = s.replace(/ʉ/g, 'ü').replace(/ə/g, 'ë').replace(/ɛ/g, 'è').replace(/ɔ/g, 'ò');
  s = s.replace(/^ch?(?=[ieèë])/, 'c').replace(/^ch?(?=[aouüòy])/, 'ci');
  return s;
}
A.itp = r => String(r || '').split(' ').map(w => w.split('-').map(x => itSyl(parseSyl(x).s)).join('-')).join(' ');
A.hasTones = r => /[a-zɛɔʉə][LFHR](\s|-|$)/.test(String(r || ''));
A.sylChips = r => A.syls(r).map(x => `<span class="syl t${x.t}" title="Tono ${A.TONES[x.t]}"><b>${esc(itSyl(x.s))}</b><svg viewBox="0 0 30 20" aria-hidden="true"><path d="${A.CURVE[x.t]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><small>${A.TONES[x.t]}</small></span>`).join('');

/* ── Parola per parola: significato di ogni parola (data/parole.js) ── */
const GL = {}, GN = new Set('suunR nʉngL sɔɔngR saamR siiL haaF hokL cetL pɛɛtL kaaoF sipL etL yiiF rɔɔiH phan mʉʉnL sɛɛnR laanH'.split(' '));
(S.words || []).forEach(w => { GL[w[0]] = { th: w[1], it: w[2] }; });
A.units = (r, id) => {
  const t = String(r || '').split(' ').filter(Boolean), fix = (S.wordFix || {})[id] || {}, out = [];
  for (let i = 0; i < t.length;) {
    let n = Math.min(6, t.length - i); while (n > 1 && !GL[t.slice(i, i + n).join(' ')]) n--;
    const k = t.slice(i, i + n).join(' '), g = GL[k], parts = k.split('-');
    if (g) out.push({ r: k, th: g.th, it: fix[k] || g.it });
    else if (parts.length > 1 && parts.every(x => GN.has(x))) out.push({ r: k, th: parts.map(x => GL[x].th).join(''), it: parts.map(x => GL[x].it.replace(/ \(.*/, '')).join(' · ') });
    else out.push({ r: k, th: '', it: '' });
    i += n;
  }
  return out;
};
A.wordChips = (r, id, g) => {
  const u = A.units(r, id); if (!u.some(x => x.it)) return `<div class="chips" style="margin:8px 0">${A.sylChips(r)}</div>`;
  return `<div class="words">${u.map(x => { const inner = `<span class="chips">${A.sylChips(x.r.replace(/ /g, '-'))}</span><span class="m">${esc(x.it || '—')}</span>`; return x.th ? `<button type="button" class="word" data-a="say" data-th="${esc(x.th)}" data-g="${g || 'm'}" data-slow="1" aria-label="Ascolta ${esc(A.rom(x.r))}: ${esc(x.it)}">${inner}</button>` : `<span class="word">${inner}</span>`; }).join('')}</div>`;
};
A.toneKey = () => `<div class="tkey"><span>Accenti = tono della voce:</span>${[['M', 'a'], ['L', 'à'], ['F', 'â'], ['H', 'á'], ['R', 'ǎ']].map(([k, c]) => `<span class="t${k}"><b>${c}</b> ${A.TONES[k]}</span>`).join('')}<button type="button" class="btn sm ghost" data-a="legend">Cosa significano?</button></div>`;
/* Testo thai riconosciuto → lettere latine. null se contiene parole che non sono nel glossario. */
A.romThai = text => {
  const s = A.cleanTh(text), lex = A.romThai.lex || (A.romThai.lex = Object.entries(GL).map(([k, g]) => [A.cleanTh(g.th), k]).filter(x => x[0]).sort((a, b) => b[0].length - a[0].length));
  const best = Array(s.length + 1).fill(null); best[s.length] = [];
  for (let i = s.length - 1; i >= 0; i--) for (const [th, k] of lex) if (s.startsWith(th, i) && best[i + th.length]) { const c = [k].concat(best[i + th.length]); if (!best[i] || c.length < best[i].length) best[i] = c; }
  return s && best[0] ? best[0].map(A.rom).join(' ') : null;
};

/* ── Confronto risposte (romanizzazione tollerante) ── */
A.norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/ʉ|ü|ue/g, 'u').replace(/ə|ë|oe/g, 'e').replace(/ɛ|è|ae/g, 'e').replace(/ɔ|ò|aw/g, 'o')
  .replace(/bp/g, 'p').replace(/dt/g, 't').replace(/ph/g, 'p').replace(/th/g, 't').replace(/kh/g, 'k').replace(/ch|j|ci(?=[aou])/g, 'c').replace(/g(?!$)/g, 'k')
  .replace(/r/g, 'l').replace(/y/g, 'i').replace(/w/g, 'u').replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
A.normRom = r => A.norm(A.syls(r).map(x => x.s).join(' '));
A.lev = (a, b) => { if (a === b) return 0; const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
A.sim = (a, b) => { if (!a && !b) return 1; return 1 - A.lev(a, b) / Math.max(a.length, b.length); };
A.isThai = s => /[\u0E00-\u0E7F]/.test(s);
A.cleanTh = s => String(s || '').replace(/[^\u0E00-\u0E7F]/g, '').replace(/[ๆ]/g, '');
A.matchScore = (input, line, withoutParticle) => {
  if (A.isThai(input)) return A.sim(A.cleanTh(input), A.cleanTh(line.th));
  let a = A.norm(input), b = line.r ? A.normRom(line.r) : A.norm(line.it);
  if (withoutParticle) { const strip = x => x.replace(/(krap|ka|kaa|na)$/g, ''); const s2 = A.sim(strip(a), strip(b)); return Math.max(s2, A.sim(a, b)); }
  return A.sim(a, b);
};

/* ── Numeri e orari in thai ── */
const DG = [['ศูนย์', 'suunR'], ['หนึ่ง', 'nʉngL'], ['สอง', 'sɔɔngR'], ['สาม', 'saamR'], ['สี่', 'siiL'], ['ห้า', 'haaF'], ['หก', 'hokL'], ['เจ็ด', 'cetL'], ['แปด', 'pɛɛtL'], ['เก้า', 'kaaoF']];
function below1e6(n, lead) {
  const units = [['ล้าน', 'laanH'], ['แสน', 'sɛɛnR'], ['หมื่น', 'mʉʉnL'], ['พัน', 'phan'], ['ร้อย', 'rɔɔiH'], ['สิบ', 'sipL']];
  const vals = [1e6, 1e5, 1e4, 1e3, 100, 10];
  let th = [], r = [];
  for (let i = 1; i < vals.length; i++) {
    const v = vals[i], d = Math.floor(n / v) % 10;
    if (!d) continue;
    if (v === 10) { if (d === 1) { th.push('สิบ'); r.push('sipL'); } else if (d === 2) { th.push('ยี่สิบ'); r.push('yiiF-sipL'); } else { th.push(DG[d][0] + 'สิบ'); r.push(DG[d][1] + '-sipL'); } }
    else { th.push(DG[d][0] + units[i][0]); r.push(DG[d][1] + '-' + units[i][1]); }
  }
  const u = n % 10;
  if (u) { if (u === 1 && n > 10) { th.push('เอ็ด'); r.push('etL'); } else { th.push(DG[u][0]); r.push(DG[u][1]); } }
  return { th: th.join(''), r: r.join(' ') };
}
A.num = n => {
  n = Math.floor(n);
  if (n === 0) return { th: DG[0][0], r: DG[0][1] };
  if (n >= 1e6) { const m = Math.floor(n / 1e6), rest = n % 1e6; const a = A.num(m), b = rest ? below1e6(rest) : { th: '', r: '' }; return { th: a.th + 'ล้าน' + b.th, r: a.r + ' laanH' + (b.r ? ' ' + b.r : '') }; }
  return below1e6(n);
};
A.digits = s => ({ th: String(s).split('').map(c => DG[+c][0]).join(' '), r: String(s).split('').map(c => DG[+c][1]).join(' ') });
A.timeTh = (h, half) => {
  let th, r, it = pad(h) + ':' + (half ? '30' : '00');
  if (h === 0 || h === 24) { th = 'เที่ยงคืน'; r = 'thiangF khʉʉn'; }
  else if (h <= 5) { th = 'ตี' + DG[h][0]; r = 'tii ' + DG[h][1]; }
  else if (h <= 11) { const n = A.num(h); th = n.th + 'โมงเช้า'; r = n.r + ' moong chaaoH'; }
  else if (h === 12) { th = 'เที่ยง'; r = 'thiangF'; }
  else if (h === 13) { th = 'บ่ายโมง'; r = 'baaiL moong'; }
  else if (h <= 15) { const n = A.num(h - 12); th = 'บ่าย' + n.th + 'โมง'; r = 'baaiL ' + n.r + ' moong'; }
  else if (h <= 18) { const n = A.num(h - 12); th = n.th + 'โมงเย็น'; r = n.r + ' moong yen'; }
  else { const n = A.num(h - 18); th = n.th + 'ทุ่ม'; r = n.r + ' thumF'; }
  if (half) { th += 'ครึ่ง'; r += ' khrʉngF'; }
  return { th, r, it };
};
A.randPrice = () => { const t = Math.random(); if (t < .3) return 10 + Math.floor(Math.random() * 90); if (t < .6) return pick([100, 120, 150, 180, 199, 250, 290, 350, 450, 590, 650, 890]) + (Math.random() < .3 ? 5 : 0); if (t < .8) return (Math.floor(Math.random() * 9) + 1) * 1000 + pick([0, 0, 250, 490, 500, 900]); if (t < .93) return pick([12000, 15000, 18500, 25000, 45000]); return pick([120000, 350000, 1200000, 2500000]); };

/* ── Stato e salvataggio ── */
const KEY = 'sawatdee.v1';
A.defState = () => ({ v: 1, updatedAt: 0, created: today(),
  settings: { name: 'Alessandro', goal: 20, theme: 'dark', engine: 'auto', voiceF: '', voiceM: '', rateN: 0.95, rateS: 0.6, diff: 'principiante', thai: false, speed: 'auto' },
  days: {}, lessons: {}, srs: {}, wsrs: {}, mistakes: {},
  stats: { listen: [0, 0], recall: [0, 0], numbers: [0, 0], conv: [0, 0], pron: [0, 0], speed: [0, 0], scen: 0 },
  conv: [], fav: [], cols: { 'Bangkok': [], 'Dating': [], 'Messaggi romantici': [], 'Ristoranti': [], 'Hotel': [], 'Espressioni quotidiane': [], 'Numeri': [], 'Sentite da amici thai': [], 'Da memorizzare': [] },
  custom: [], challenges: {}, gram: {}, weeklyTests: [] });
A.st = A.defState();
A.sync = { mode: 'locale', last: null, err: null };
function merge(base, x) { if (!x || typeof x !== 'object') return base; for (const k in base) if (x[k] !== undefined) { if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && typeof x[k] === 'object' && !Array.isArray(x[k])) base[k] = merge(base[k], x[k]); else base[k] = x[k]; } for (const k in x) if (!(k in base)) base[k] = x[k]; /* giorni, lezioni, ripassi: chiavi che lo stato vuoto non ha */ return base; }
A.loadLocal = () => { try { const s = localStorage.getItem(KEY); if (s) A.st = merge(A.defState(), JSON.parse(s)); } catch (e) { } };
let saveT = null, db = null, uid = null, writing = false, dirty = false;
A.persist = () => { try { localStorage.setItem(KEY, JSON.stringify(A.st)); } catch (e) { } };
A.save = () => {
  A.st.updatedAt = Date.now(); A.persist(); if (A.gsync) A.gsync.soon();
  dirty = true; clearTimeout(saveT); saveT = setTimeout(pushRemote, 2500);
};
async function pushRemote() {
  if (!db || !uid || writing || !dirty) return;
  writing = true; dirty = false;
  try { await db.doc('data/users/' + uid + '/main').set(JSON.parse(JSON.stringify(A.st))); A.sync.last = Date.now(); A.sync.err = null; }
  catch (e) { A.sync.err = (e && (e.code || e.message)) || 'errore'; dirty = true; }
  writing = false;
  if (dirty) { clearTimeout(saveT); saveT = setTimeout(pushRemote, 5000); }
}
A.initRemote = async (onChange) => {
  if (!window.claude || !claude.use) return;
  try {
    const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!d || !u) return;
    const id = await u.id();
    if (!id) return;
    db = d; uid = id;
    const snap = await Promise.race([db.doc('data/users/' + uid + '/main').get(), sleep(10000).then(() => null)]);
    A.sync.mode = 'cloud';
    if (snap && snap.exists) {
      const remote = snap.data();
      if ((remote.updatedAt || 0) > (A.st.updatedAt || 0)) { A.st = merge(A.defState(), JSON.parse(JSON.stringify(remote))); try { localStorage.setItem(KEY, JSON.stringify(A.st)); } catch (e) { } onChange && onChange(); }
      else if ((A.st.updatedAt || 0) > (remote.updatedAt || 0)) { dirty = true; pushRemote(); }
    } else if (snap && A.st.updatedAt) { dirty = true; pushRemote(); }
    A.sync.last = Date.now();
  } catch (e) { A.sync.err = (e && (e.code || e.message)) || 'errore'; }
};
A.backupRemote = async () => { if (!db || !uid) return false; await db.doc('data/users/' + uid + '/backup').set({ at: Date.now(), state: JSON.parse(JSON.stringify(A.st)) }); return true; };
A.restoreRemote = async () => { if (!db || !uid) return null; const s = await db.doc('data/users/' + uid + '/backup').get(); return s.exists ? s.data() : null; };
A.hasCloud = () => !!(db && uid);
A.pushNow = () => { dirty = true; return pushRemote(); };

/* ── Diario e statistiche ── */
A.day = (d = today()) => (A.st.days[d] = A.st.days[d] || { sec: 0, n: 0, ok: 0, did: {} });
A.rec = (cat, ok, ms) => {
  const s = A.st.stats[cat]; if (s) { s[1]++; if (ok) s[0]++; }
  const d = A.day(); d.n++; if (ok) d.ok++;
  if (ms && ms < 60000) { A.st.stats.speed[0] += ms; A.st.stats.speed[1]++; }
  A.save();
};
A.pct = a => a && a[1] ? Math.round(a[0] / a[1] * 100) : null;
A.streak = () => { let n = 0, d = today(); const act = x => { const v = A.st.days[x]; return v && (v.sec >= 300 || (v.did && v.did.lesson)); }; if (!act(d)) d = addDays(d, -1); while (act(d)) { n++; d = addDays(d, -1); } return n; };
A.totalMin = () => Math.round(Object.values(A.st.days).reduce((a, d) => a + (d.sec || 0), 0) / 60);

/* ── Ripetizione spaziata (5 livelli) ── */
A.GRADES = ['Non la ricordo', 'Difficile', 'Abbastanza facile', 'Facile', 'Imparata'];
const deck = id => String(id).startsWith('w:') ? A.st.wsrs : A.st.srs; /* parole e frasi: stesse regole, mazzi separati */
A.card = id => deck(id)[id];
A.introduce = id => { if (!deck(id)[id]) { deck(id)[id] = { e: 2.5, i: 0, due: today(), r: 0, l: 0, ok: 0, ko: 0, seen: today(), last: '' }; A.save(); } };
/* Prossimo intervallo in giorni per ogni voto (usato sia per votare sia per mostrarlo sui pulsanti) */
A.nextStep = (c, g) => {
  const early = c.due > today() && c.i > 0; /* rivista prima della scadenza: non allunga l'intervallo */
  if (g === 0) return { i: 0, e: Math.max(1.3, c.e - 0.2) };
  if (g === 1) return { i: Math.max(1, early ? c.i : Math.round((c.i || 1) * 1.2)), e: Math.max(1.3, c.e - 0.15) };
  if (g === 4) return { i: Math.max(c.i ? Math.round(c.i * c.e * 1.6) : 7, 7), e: c.e + 0.15 };
  if (early) return { i: c.i, e: c.e, keep: true };
  if (g === 2) return { i: c.i ? Math.round(c.i * c.e) : 1, e: c.e };
  return { i: c.i ? Math.round(c.i * c.e * 1.3) : 3, e: c.e + 0.1 };
};
A.grade = (id, g) => {
  A.introduce(id); const c = A.card(id), n = A.nextStep(c, g);
  if (g === 0) { c.l++; c.ko++; if (deck(id) === A.st.srs) A.st.mistakes[id] = (A.st.mistakes[id] || 0) + 1; } else c.ok++;
  c.i = n.i; c.e = n.e; c.r++; c.last = today(); if (!n.keep) c.due = addDays(today(), c.i); A.save();
};
A.inDays = n => n <= 0 ? 'oggi' : n === 1 ? 'domani' : 'tra ' + n + ' giorni';
A.dueIn = id => A.inDays(Math.max(0, daysBetween(today(), A.st.srs[id].due)));
/* Riconoscere la risposta tra quattro (active = false) non dimostra di ricordarla: vale per il primo giorno,
   poi solo il richiamo attivo (dirla o scriverla) allunga l'intervallo. */
A.autoGrade = (id, ok, active) => { A.introduce(id); const c = A.st.srs[id]; if (!ok) return A.grade(id, 0); if (c.due <= today() && (active || !c.i)) return A.grade(id, 2); c.ok++; A.save(); };
A.STAGES = [['Da fissare', 'Appena viste o sbagliate: tornano oggi o domani', c => c.i < 2], ['Fresche', 'Le ricordi da qualche giorno', c => c.i < 7], ['Quasi fissate', 'Le ricordi da almeno una settimana', c => c.i < 21], ['Nella memoria lunga', 'Le ricordi dopo tre settimane o più', () => true]];
A.stageOf = c => A.STAGES.findIndex(s => s[2](c));
A.todayIds = () => Object.entries(A.st.srs).filter(([id, c]) => A.ph(id) && A.ph(id).th && c.seen === today()).map(([id]) => id);
A.learned = () => Object.entries(A.st.srs).filter(([, c]) => c.ok >= 1).map(([id]) => id);
A.mastered = () => Object.entries(A.st.srs).filter(([, c]) => c.i >= 21 && c.ok >= 3).map(([id]) => id);
A.due = () => Object.entries(A.st.srs).filter(([, c]) => c.due <= today()).sort((a, b) => (b[1].l - a[1].l) || (a[1].due < b[1].due ? -1 : 1)).map(([id]) => id).filter(id => A.ph(id));
A.wordsKnown = () => { const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('th', { granularity: 'word' }) : null; const set = new Set(); A.learned().forEach(id => { const p = A.ph(id); if (!p || !p.th) return; if (seg) { for (const s of seg.segment(p.th)) if (s.isWordLike) set.add(s.segment); } else p.r.split(' ').forEach(w => set.add(w)); }); return set.size; };

/* ── Audio thai ── */
const AU = A.audio = { voices: [], th: [], tts: null, busy: false, token: 0, status: 'Controllo voci…' };
AU.loadVoices = () => { if (!('speechSynthesis' in window)) return; AU.voices = speechSynthesis.getVoices(); AU.th = AU.voices.filter(v => /^th(-|_|$)/i.test(v.lang)); };
AU.init = () => {
  try { if ('speechSynthesis' in window) { AU.loadVoices(); speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', () => { AU.loadVoices(); A.onVoices && A.onVoices(); }) : (speechSynthesis.onvoiceschanged = AU.loadVoices); } } catch (e) { }
  if (window.claude && claude.use) claude.use('tts').then(t => { AU.tts = t; A.onVoices && A.onVoices(); }).catch(() => { });
};
AU.engine = () => { const e = A.st.settings.engine; if (e === 'browser') return AU.th.length ? 'browser' : null; if (e === 'claude') return AU.tts ? 'claude' : null; return AU.th.length ? 'browser' : (AU.tts ? 'claude' : null); };
AU.voiceFor = g => { const s = A.st.settings; const want = g === 'm' ? s.voiceM : s.voiceF; return AU.th.find(v => v.voiceURI === want) || AU.th.find(v => v.voiceURI === (g === 'm' ? s.voiceF : s.voiceM)) || AU.th[0]; };
AU.stop = () => { AU.token++; try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch (e) { } try { AU.tts && AU.tts.stop(); } catch (e) { } };
AU.say = (th, o = {}) => new Promise((res, rej) => {
  const eng = AU.engine();
  if (!th) return res();
  if (!eng) { A.toast('Nessuna voce thai disponibile. Apri Impostazioni → Audio per attivarla.'); return rej('novoice'); }
  const rate = o.slow ? A.st.settings.rateS : (o.rate || A.st.settings.rateN);
  if (eng === 'browser') {
    try {
      const u = new SpeechSynthesisUtterance(th); u.lang = 'th-TH'; const v = AU.voiceFor(o.g); if (v) u.voice = v; u.rate = rate;
      u.onend = () => res(); u.onerror = e => (e.error === 'interrupted' || e.error === 'canceled') ? res() : rej(e.error);
      speechSynthesis.speak(u);
    } catch (e) { rej(e); }
  } else {
    const voices = { f: ['airy', 'glassy'], m: ['rounded', 'buttery'] };
    const voice = o.voice || (o.g ? voices[o.g][0] : undefined);
    AU.tts.speak(th, { language: 'th', rate: Math.min(1.5, Math.max(0.7, rate)), voice }).then(res, e => { if (e && e.code === 'not_granted') { AU.tts = null; A.toast('La voce Claude è stata disattivata nel browser.'); } (e && (e.code === 'viewer_stopped' || e.code === 'interrupted')) ? res() : rej(e); });
  }
});
AU.play = async (th, o = {}) => { AU.stop(); const t = AU.token; try { if (AU.engine() === 'browser') await sleep(40); if (t !== AU.token) return; await AU.say(th, o); } catch (e) { if (e !== 'novoice') console.warn('audio', e); } };
AU.repeat = async (th, o = {}) => { AU.stop(); const t = AU.token; for (let i = 0; i < 3; i++) { if (t !== AU.token) return; try { await AU.say(th, o); } catch (e) { return; } await sleep(700); } };
AU.words = th => { if (typeof Intl === 'undefined' || !Intl.Segmenter) return null; const w = [...new Intl.Segmenter('th', { granularity: 'word' }).segment(th)].filter(s => s.isWordLike).map(s => s.segment); return w.length > 1 ? w : null; };
AU.byWord = async (th, o = {}) => { const w = AU.words(th); if (!w) return; AU.stop(); const t = AU.token; for (const x of w) { if (t !== AU.token) return; try { await AU.say(x, Object.assign({}, o, { slow: true })); } catch (e) { return; } await sleep(450); } };

/* ── Microfono: registrazione locale, analisi del tono, riconoscimento ── */
const MIC = A.mic = { rec: null, chunks: [], url: null, dict: null, native: window.SpeechRecognition || window.webkitSpeechRecognition || null };
MIC.inClaude = !!(window.claude && claude.use);
if (MIC.inClaude) claude.use('dictation').then(d => { MIC.dict = d; }).catch(() => { });
MIC.ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
/* Ogni uso apre il microfono da capo e lo richiude. Il livello in tempo reale dice se arriva davvero suono:
   se la linea è muta si riapre da sola, e se resta muta si dice quale microfono è in uso e si può cambiarlo. */
const MK = 'sawatdee.mic', VOICE = 0.03;
MIC.gen0 = 0; MIC.line = null; MIC.opening = false; MIC.label = '';
MIC.device = id => { try { if (id === undefined) return localStorage.getItem(MK) || ''; id ? localStorage.setItem(MK, id) : localStorage.removeItem(MK); } catch (e) { } return id || ''; };
MIC.close = () => { MIC.gen0++; MIC.opening = false; const l = MIC.line; MIC.line = null; if (l) l.close(); MIC.pill(null); };
MIC.pill = (txt, level, warn) => {
  let el = document.getElementById('micPill'); if (txt == null) { el && el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'micPill'; el.setAttribute('role', 'status'); el.innerHTML = '<div class="row sp"><b></b><span class="row"><button type="button" class="btn sm pick" data-a="micPick">Cambia microfono</button><button type="button" class="btn sm" data-a="micStop">Ferma</button></span></div><div class="bar"><i></i></div>'; document.body.appendChild(el); }
  el.querySelector('.bar').classList.toggle('hide', level == null); const b = el.querySelector('b'); if (b.textContent !== txt) b.textContent = txt;
  el.classList.toggle('warn', !!warn); el.querySelector('.pick').classList.toggle('hide', !warn); el.querySelector('.bar i').style.width = Math.min(100, Math.round(Math.sqrt(level || 0) * 140)) + '%';
};
const grab = async () => {
  const base = MIC.ios ? {} : { echoCancellation: false, noiseSuppression: false, autoGainControl: true }, id = MIC.device();
  if (id) { try { return await navigator.mediaDevices.getUserMedia({ audio: Object.assign({ deviceId: { exact: id } }, base) }); } catch (e) { if (e && e.name === 'NotAllowedError') throw e; MIC.device(null); } }
  return navigator.mediaDevices.getUserMedia({ audio: MIC.ios ? true : base });
};
/* onStream riceve lo stream all'apertura e di nuovo se la linea viene riaperta */
MIC.open = async (onStream, msg = 'Parla ora') => {
  A.audio.stop(); MIC.close(); const gen = MIC.gen0; MIC.opening = true; MIC.pill('Apro il microfono…', 0);
  const connect = async () => {
    const stream = await grab(); if (gen !== MIC.gen0) { stream.getTracks().forEach(t => t.stop()); throw { name: 'cancelled' }; }
    const track = stream.getAudioTracks()[0], l = { stream, track, peak: 0, max: 0, t0: Date.now(), voiceAt: 0 }; MIC.label = track.label || 'predefinito';
    let ctx = null, an = null, buf = null;
    if (!MIC.ios) try { ctx = new (window.AudioContext || window.webkitAudioContext)(); an = ctx.createAnalyser(); an.fftSize = 8192; l.src = ctx.createMediaStreamSource(stream); l.src.connect(an); buf = new Float32Array(8192); ctx.resume && ctx.resume().catch(() => { }); } catch (e) { an = null; }
    l.close = () => { clearInterval(l.t); stream.getTracks().forEach(t => t.stop()); try { ctx && ctx.close(); } catch (e) { } };
    l.t = setInterval(() => {
      if (MIC.line !== l) return; const ms = Date.now() - l.t0, live = an && ctx.state === 'running';
      if (live) { an.getFloatTimeDomainData(buf); l.peak = buf.reduce((m, x) => Math.max(m, Math.abs(x)), 0); l.max = Math.max(l.max, l.peak); if (l.peak > VOICE && !l.voiceAt) l.voiceAt = Date.now(); }
      if (track.readyState === 'ended' || (track.muted && ms > 1500) || (live && l.max === 0 && ms > 1500)) { if (!MIC.reopened) { MIC.reopened = true; l.close(); MIC.pill('Il microfono era muto: lo riapro…', 0); connect().catch(() => { if (gen === MIC.gen0) MIC.pill('Il microfono non risponde', 0, true); }); return; } }
      const mute = live && l.max < 0.01 && ms > 4000;
      MIC.pill(mute ? 'Non ti sento da: ' + MIC.label : msg, live ? l.peak : null, mute); l.tick && l.tick();
    }, 100);
    MIC.line = l; MIC.opening = false; MIC.pill(msg, 0); onStream(stream, l); return l;
  };
  MIC.reopened = false;
  try { return await connect(); } catch (e) { if (gen === MIC.gen0) MIC.close(); throw e; }
};
MIC.startRec = async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) throw new Error('unsupported');
  if (MIC.sess) MIC.sess.kill();
  await MIC.open(stream => {
    const chunks = MIC.chunks = [], r = MIC.rec = new MediaRecorder(stream);
    r.ondataavailable = e => { if (e.data.size) chunks.push(e.data); }; r.start(250);
  }, 'Ti registro: parla ora');
};
MIC.stopRec = () => new Promise(res => {
  const r = MIC.rec, chunks = MIC.chunks; if (!r) { MIC.close(); return res(null); }
  MIC.rec = null; MIC.recMax = MIC.line ? MIC.line.max : 1; let done = false;
  const fin = () => { if (done) return; done = true; res(chunks.length ? new Blob(chunks, { type: r.mimeType || 'audio/webm' }) : null); };
  r.onstop = fin; setTimeout(fin, 1500); try { r.stop(); } catch (e) { fin(); }
  MIC.close();
});
MIC.setBlob = b => { if (MIC.url) URL.revokeObjectURL(MIC.url); MIC.url = URL.createObjectURL(b); return MIC.url; };
MIC.pitch = async blob => {
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext; const ctx = new OC(1, 44100, 44100); /* solo per decodificare: non tocca l'audio del telefono */
  const buf = await new Promise((res, rej) => { blob.arrayBuffer().then(ab => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); }, rej); });
  const x = buf.getChannelData(0), sr = buf.sampleRate, hop = Math.round(sr * 0.01), win = Math.round(sr * 0.04);
  const minL = Math.floor(sr / 400), maxL = Math.floor(sr / 70), out = [];
  let peak = 0; for (let i = 0; i < x.length; i += 50) peak = Math.max(peak, Math.abs(x[i]));
  for (let s = 0; s + win + maxL < x.length; s += hop) {
    let e = 0; for (let i = 0; i < win; i++) e += x[s + i] * x[s + i]; e = Math.sqrt(e / win);
    if (e < peak * 0.08) { out.push(null); continue; }
    let best = 0, bl = 0;
    for (let L = minL; L <= maxL; L++) { let c = 0, n1 = 0, n2 = 0; for (let i = 0; i < win; i += 2) { const a = x[s + i], b = x[s + i + L]; c += a * b; n1 += a * a; n2 += b * b; } const r = c / Math.sqrt(n1 * n2 + 1e-9); if (r > best) { best = r; bl = L; } }
    out.push(best > 0.55 ? sr / bl : null);
  }
  return { f0: out, dur: buf.duration };
};
MIC.recognize = (onText, onState) => {
  if (MIC.inClaude) {
    if (!MIC.dict) return false;
    const gen = MIC.gen = (MIC.gen || 0) + 1, live = f => (...a) => { if (MIC.gen === gen) f(...a); }; onText = live(onText); onState = live(onState); A.audio.stop();
    let txt = ''; MIC.dict.onFinal(({ text }) => { txt += (txt ? ' ' : '') + text; onText(txt, true); }); MIC.dict.onPartial(({ text }) => onText((txt ? txt + ' ' : '') + text, false)); let tries = 0;
    const start = () => MIC.gen === gen && MIC.dict.start().catch(e => state('error', (e && (e.code || e.message)) || 'error'));
    const state = (st, reason) => { if (reason === 'aborted' && !txt && tries < 2) { tries++; setTimeout(start, 400 * tries); } else onState(st, reason); };
    MIC.dict.onState(({ state: st, reason }) => state(st, reason)); start();
    return 'dictation';
  }
  if (!MIC.native) return false;
  if (MIC.ios) return MIC.recogIOS(onText, onState);
  /* Una sola sessione alla volta. Da Chrome/Edge 135 su computer il riconoscimento usa la linea aperta e controllata da noi
     (start con audioTrack); altrove, o se così non capisce, usa il microfono scelto dal browser. */
  A.audio.stop(); if (MIC.rec) { MIC.stopRec(); A.recIdle && A.recIdle(); }
  const prev = MIC.sess; if (prev) prev.kill();
  const ver = +(navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1] || 0, canTrack = ver >= 135 && !/Mobile|Android/.test(navigator.userAgent) && !!navigator.mediaDevices;
  const s = MIC.sess = { over: false, stopped: false, tries: 0, r: null, text: '', final: false };
  const end = (state, reason) => {
    if (s.over) return; s.over = true; clearTimeout(s.t); clearTimeout(s.w); if (MIC.sess === s) MIC.sess = null; MIC.close();
    if (state === 'idle' && s.text && !s.final) onText(s.text, true); /* Safari a volte non manda il risultato finale */
    onState(state, reason);
  };
  const drop = () => { const r = s.r; s.r = null; clearTimeout(s.w); try { r && r.abort(); } catch (e) { } };
  s.kill = () => { s.over = true; clearTimeout(s.t); drop(); if (MIC.sess === s) MIC.sess = null; MIC.close(); };
  s.stop = () => { s.stopped = true; clearTimeout(s.t); if (!s.r) return end('idle', 'stopped'); try { s.r.stop(); } catch (e) { } s.t = setTimeout(() => { drop(); end('idle', 'stopped'); }, 2500); };
  const again = code => { if (s.over) return; if (s.stopped || s.text) return end('idle', 'stopped'); if (s.tries >= 3) return end('error', code); s.tries++; drop(); clearTimeout(s.t); s.t = setTimeout(go, 250 * s.tries); };
  const begin = track => {
    drop(); const r = s.r = new MIC.native(); let err = null; const mine = () => !s.over && s.r === r;
    /* La voce arriva ma il servizio tace: si passa al microfono del browser e si chiede di ripetere */
    const deaf = () => { if (!track || MIC.noTrack) return false; MIC.noTrack = true; s.repeat = true; again('no-speech'); return true; };
    r.lang = 'th-TH'; r.interimResults = true; r.maxAlternatives = 3;
    r.onresult = e => { if (!mine()) return; let t = ''; for (const res of e.results) t += res[0].transcript; if (!t) return; s.text = t; s.final = e.results[e.results.length - 1].isFinal; onText(t, s.final); };
    r.onerror = e => { if (mine()) err = e.error || 'error'; };
    r.onend = () => {
      if (!mine()) return; const heard = MIC.line && MIC.line.voiceAt; s.r = null; clearTimeout(s.w);
      if (s.text || s.stopped) return end('idle', 'stopped');
      if (err === 'aborted') return again(err);
      if (track && (err === 'audio-capture' || heard) && err !== 'network' && err !== 'not-allowed' && deaf()) return;
      end('error', err || 'no-speech');
    };
    if (track && MIC.line) MIC.line.tick = () => { const l = MIC.line; if (mine() && !s.text && !s.stopped && l && l.voiceAt && Date.now() - l.voiceAt > 7000) deaf(); };
    else s.w = setTimeout(() => { if (mine() && !s.text && !s.stopped) { if (s.tries) { drop(); end('error', 'no-speech'); } else { s.repeat = true; again('no-speech'); } } }, 15000);
    try { track ? r.start(track) : r.start(); } catch (e) { r.onend = null; if (track) MIC.noTrack = true; again('aborted'); }
  };
  const go = () => {
    if (s.over) return; if (s.stopped) return end('idle', 'stopped');
    if (canTrack && !MIC.noTrack) MIC.open((stream, l) => { if (!s.over) begin(l.track); }).catch(e => { const n = e && e.name; if (s.over || n === 'cancelled') return; if (n === 'NotAllowedError') return end('error', 'not-allowed'); if (n === 'NotFoundError') return end('error', 'audio-capture'); again('aborted'); });
    else { MIC.close(); MIC.pill(s.repeat ? 'Non ho capito: ripeti ora' : 'Parla ora'); begin(null); }
  };
  onState('listening'); go(); return 'native';
};
/* iPhone e iPad. Difetto di iOS 27 (bugs.webkit.org 321436): dopo la prima volta il riconoscimento apre il microfono ma non
   sente più nulla. Funziona se ogni sessione segue una breve frase detta dal telefono e se non viene mai interrotta con
   stop()/abort(): quindi qui si dice "Parla", si ascolta, e una sessione lasciata a metà si lascia finire da sola. */
MIC.drain = null;
MIC.recogIOS = (onText, onState) => {
  if (MIC.rec) { MIC.stopRec(); A.recIdle && A.recIdle(); }
  if (MIC.sess) MIC.sess.kill();
  const s = MIC.sess = { over: false, text: '', tries: 0 }; let quiet, dog;
  const end = (state, reason) => { if (s.over) return; s.over = true; clearTimeout(quiet); clearTimeout(dog); if (MIC.sess === s) MIC.sess = null; MIC.pill(null); if (s.text) onText(s.text, true); onState(s.text ? 'idle' : state, s.text ? 'stopped' : reason); };
  s.kill = () => { s.over = true; clearTimeout(quiet); clearTimeout(dog); if (MIC.sess === s) MIC.sess = null; MIC.pill(null); };
  s.stop = () => end('idle', 'stopped');
  const wait = async () => { while (MIC.drain && !s.over) { if (Date.now() - MIC.drain.t0 > 20000) { try { MIC.drain.r.abort(); } catch (e) { } MIC.drain = null; } await sleep(100); } };
  const cue = () => new Promise(res => {
    if (!('speechSynthesis' in window)) return res(); let done = false; const fin = () => { if (!done) { done = true; setTimeout(res, 400); } };
    A.audio.stop(); const u = MIC.cueU = new SpeechSynthesisUtterance('Parla'); u.lang = 'it-IT'; u.rate = 1.1; u.onend = u.onerror = fin; setTimeout(fin, 3000); speechSynthesis.speak(u);
  });
  const go = async () => {
    MIC.pill('Aspetta il segnale…'); if (MIC.drain) await wait(); if (s.over) return; await cue(); if (s.over) return;
    const r = new MIC.native(), me = MIC.drain = { r, t0: Date.now() }; let err = null;
    r.lang = 'th-TH'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 3;
    r.onresult = e => {
      if (s.over) return; let t = ''; for (const x of e.results) t += x[0].transcript; if (!t) return;
      s.text = t; onText(t, false); MIC.pill('Sento: ' + (A.romThai(t) || t)); clearTimeout(dog); clearTimeout(quiet); quiet = setTimeout(() => end('idle', 'stopped'), 3000);
    };
    r.onerror = e => { err = e.error || 'error'; };
    r.onend = () => {
      if (MIC.drain === me) MIC.drain = null; if (s.over) return;
      if (!s.text && err === 'aborted' && s.tries < 1) { s.tries++; return go(); }
      end('error', !err || err === 'aborted' ? 'no-speech' : err);
    };
    MIC.pill('Parla ora'); dog = setTimeout(() => end('error', 'ios-deaf'), 12000);
    try { r.start(); } catch (e) { MIC.drain = null; if (s.tries < 1) { s.tries++; clearTimeout(dog); return go(); } end('error', 'ios-deaf'); }
  };
  onState('listening'); go(); return 'native';
};
MIC.stopRecognize = () => { try { MIC.dict && MIC.dict.stop(); } catch (e) { } if (MIC.sess) MIC.sess.stop(); };
/* Cambio pagina: chiude il microfono e scarta il risultato */
MIC.cancel = () => { MIC.gen = (MIC.gen || 0) + 1; try { MIC.dict && MIC.dict.stop(); } catch (e) { } if (MIC.sess) MIC.sess.kill(); if (MIC.rec) MIC.stopRec(); MIC.close(); };
MIC.errText = code => ({
  'ios-deaf': 'Il telefono ha aperto il microfono ma non passa la voce all\'app: è un difetto di iOS. Chiudi del tutto l\'app (scorri verso l\'alto e lanciala via), riaprila e riprova. Il punto della lezione resta salvato.',
  aborted: 'Il microfono era occupato e non si è liberato. Chiudi altre app o schede che lo usano, poi riprova.',
  'no-speech': 'Non ho sentito parole.' + (MIC.label ? ' Sto usando il microfono «' + MIC.label + '»: se non è quello giusto, cambialo.' : '') + ' Tocca il pulsante e parla quando leggi "Parla ora".',
  'not-allowed': 'Il browser non ha il permesso di usare il microfono: consentilo per questa pagina, poi riprova.',
  'service-not-allowed': 'Il riconoscimento vocale è bloccato. Su iPhone attiva Siri e Dettatura nelle Impostazioni, poi riprova.',
  'audio-capture': 'Non trovo un microfono: controlla che sia collegato e attivo.',
  network: 'Il riconoscimento vocale ha bisogno di internet: controlla la connessione e riprova.',
  'language-not-supported': 'Questo browser non riconosce il thai: prova con Chrome.'
}[code] || 'Il riconoscimento vocale si è interrotto (' + (code || 'errore') + '). Riprova.');

/* ── IA opzionale (Claude) ── */
A.ai = null;
if (window.claude && claude.use) claude.use('sample').then(s => { A.ai = s; A.onAI && A.onAI(); }).catch(() => { });
A.dl = null;
if (window.claude && claude.use) claude.use('downloads').then(d => { A.dl = d; }).catch(() => { });

/* ── Interfaccia comune ── */
A.toast = msg => { const t = document.createElement('div'); t.className = 'toast fade'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3600); };
A.icons = () => { try { window.lucide && lucide.createIcons(); } catch (e) { } };
A.ic = (n, cls = '') => `<i data-lucide="${n}" class="${cls}"></i>`;
A.modal = (html, onBind) => { const l = $('#layer'); l.innerHTML = `<div class="modal" data-a="modalBg"><div class="card fade" role="dialog" aria-modal="true">${html}</div></div>`; A.icons(); onBind && onBind(l); const f = l.querySelector('input,button'); f && f.focus(); };
A.closeModal = () => { $('#layer').innerHTML = ''; };
}
