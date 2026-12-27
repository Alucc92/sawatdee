/* Sawatdee — sincronizzazione tra dispositivi tramite un Gist segreto nell'account GitHub di chi usa l'app.
   Ogni dispositivo ha il suo token (solo permesso Gists), salvato solo lì. Le modifiche si uniscono a tre vie
   (ultima versione condivisa, locale, remota): così chi studia su due dispositivi non perde nulla. */
{
const { esc, ic } = A;
const API = 'https://api.github.com', FILE = 'sawatdee-progressi.json', CK = 'sawatdee.sync', BK = 'sawatdee.sync.base';
const LOCAL = ['voiceF', 'voiceM', 'engine']; /* le voci dipendono dal dispositivo */
const Y = A.gsync = { cfg: null, busy: false, again: false, last: null, err: null, devices: {}, timer: 0, at: 0 };
const clone = x => JSON.parse(JSON.stringify(x));
const stable = x => Array.isArray(x) ? '[' + x.map(stable).join() + ']' : x && typeof x === 'object' ? '{' + Object.keys(x).sort().filter(k => x[k] !== undefined).map(k => JSON.stringify(k) + ':' + stable(x[k])).join() + '}' : JSON.stringify(x);
const eq = (a, b) => stable(a) === stable(b);
const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);

/* ── Unione ── */
A.mergeStates = (base, l, r) => {
  /* "Azzera i progressi" vale ovunque: vince la storia azzerata più di recente, senza unirla a quella vecchia */
  if (base && (l.resetAt || 0) !== (r.resetAt || 0)) {
    const w = clone((l.resetAt || 0) > (r.resetAt || 0) ? l : r); w.settings = Object.assign(A.defState().settings, w.settings);
    LOCAL.forEach(k => { w.settings[k] = (l.settings || {})[k]; }); w.updatedAt = Math.max(l.updatedAt || 0, r.updatedAt || 0); return w;
  }
  const localNewer = (l.updatedAt || 0) >= (r.updatedAt || 0);
  /* Primo collegamento: due storie separate si sommano. Se però una nasce da un file esportato dall'altra, non si conta due volte. */
  const copied = !base && Object.keys(l.days || {}).some(d => l.days[d].sec > 0 && r.days && r.days[d] && eq(l.days[d], r.days[d]));
  const b0 = base || {};
  const num = (b, x, y) => { x = x || 0; y = y || 0; return base ? Math.max(0, x + y - (b || 0)) : copied ? Math.max(x, y) : x + y; };
  const pick3 = (b, x, y) => eq(x, y) || eq(y, b) ? x : eq(x, b) ? y : localNewer ? x : y;
  const map = (b, x, y, f) => {
    const out = {}; b = b || {}; x = x || {}; y = y || {};
    for (const k of new Set([...Object.keys(y), ...Object.keys(x)])) {
      if (has(x, k) && has(y, k)) out[k] = f(b[k], x[k], y[k], k);
      else { const v = has(x, k) ? x[k] : y[k]; if (!has(b, k) || !eq(b[k], v)) out[k] = v; } /* tolta di là e non toccata di qua: resta tolta */
    }
    return out;
  };
  const list = (b, x, y) => { b = b || []; x = x || []; y = y || []; return [...new Set([...y, ...x])].filter(i => x.includes(i) && y.includes(i) || !b.includes(i)); };
  const log = (b, x, y) => { /* registri: si aggiunge ciò che manca, contando i doppioni */
    const take = (arr, it) => { const i = arr.findIndex(z => eq(z, it)); if (i >= 0) arr.splice(i, 1); return i >= 0; };
    const ref = clone(base ? b || [] : y || []), out = clone(y || []); (x || []).forEach(it => { if (!take(ref, it)) out.push(it); });
    if (base) ref.forEach(it => take(out, it));
    return out.map((v, i) => [v, i]).sort((p, q) => (p[0].date || '') < (q[0].date || '') ? -1 : (p[0].date || '') > (q[0].date || '') ? 1 : p[1] - q[1]).map(p => p[0]);
  };
  const card = (b, x, y) => { if (eq(y, b)) return x; if (eq(x, b)) return y; if (x.last !== y.last) return x.last > y.last ? x : y; if (x.r !== y.r) return x.r > y.r ? x : y; return x.due <= y.due ? x : y; };
  const lesson = (b, x, y) => eq(y, b) ? x : eq(x, b) ? y : Object.assign({}, x.date >= y.date ? x : y, { done: !!(x.done || y.done), score: Math.max(x.score || 0, y.score || 0) }, x.ok || y.ok ? { ok: true } : {});
  const nums = (b, x, y) => Array.isArray(x) ? x.map((v, i) => num(b && b[i], v, y && y[i])) : num(b, x, y);
  const out = map(b0, l, r, pick3);
  out.days = map(b0.days, l.days, r.days, (b, x, y) => ({ sec: num(b && b.sec, x.sec, y.sec), n: num(b && b.n, x.n, y.n), ok: num(b && b.ok, x.ok, y.ok), did: map(b && b.did, x.did, y.did, (c, p, q) => p || q) }));
  out.lessons = map(b0.lessons, l.lessons, r.lessons, lesson);
  out.srs = map(b0.srs, l.srs, r.srs, card); out.wsrs = map(b0.wsrs, l.wsrs, r.wsrs, card);
  out.mistakes = map(b0.mistakes, l.mistakes, r.mistakes, num);
  out.stats = map(b0.stats, l.stats, r.stats, nums);
  out.gram = map(b0.gram, l.gram, r.gram, (b, x, y) => Math.max(x, y));
  out.challenges = map(b0.challenges, l.challenges, r.challenges, pick3);
  out.cols = map(b0.cols, l.cols, r.cols, list);
  out.fav = list(b0.fav, l.fav, r.fav);
  const byId = a => Object.fromEntries((a || []).map(c => [c.id, c])); out.custom = Object.values(map(byId(b0.custom), byId(l.custom), byId(r.custom), pick3));
  out.conv = log(b0.conv, l.conv, r.conv); out.weeklyTests = log(b0.weeklyTests, l.weeklyTests, r.weeklyTests);
  out.settings = map(b0.settings || A.defState().settings, l.settings, r.settings, pick3);
  Object.keys(A.defState().settings).forEach(k => { if (!has(out.settings, k)) out.settings[k] = (l.settings || {})[k]; });
  LOCAL.forEach(k => { out.settings[k] = (l.settings || {})[k]; });
  out.created = [l.created, r.created].filter(Boolean).sort()[0]; out.updatedAt = Math.max(l.updatedAt || 0, r.updatedAt || 0); out.v = 1;
  return out;
};
const shared = st => { const s = clone(st); LOCAL.forEach(k => { if (s.settings) delete s.settings[k]; }); return s; };
const core = st => { const s = shared(st); delete s.updatedAt; return s; };

/* ── GitHub ── */
const call = async (path, o = {}, token = Y.cfg && Y.cfg.token) => {
  const bust = o.method ? '' : (path.includes('?') ? '&' : '?') + 't=' + Date.now(); /* mai una copia vecchia: unirla farebbe sembrare cancellati i dati nuovi */
  let res; try { res = await fetch(API + path + bust, { method: o.method || 'GET', cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }, body: o.body ? JSON.stringify(o.body) : undefined }); } catch (e) { throw { code: 'rete' }; }
  if (!res.ok) throw { code: res.status }; return res.json();
};
const read = async g => { const f = g.files[FILE]; if (!f) throw { code: 'file' }; const t = f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content; const d = JSON.parse(t); if (!d || !d.state || !d.state.settings) throw { code: 'file' }; return d; };
const pack = (state, devices) => ({ files: { [FILE]: { content: JSON.stringify({ v: 1, devices, state: shared(state) }) } } });
const me = () => ({ n: Y.cfg.name, at: Date.now() });
const store = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const load = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
Y.errText = c => ({ vecchio: 'GitHub non è ancora aggiornato: riprovo tra poco.', rete: 'Sei offline: sincronizzo appena torna internet.', 401: 'Il token non è valido o è scaduto: scollega e incollane uno nuovo.', 403: 'Il token non ha il permesso "Gists": creane uno nuovo con il pulsante.', 404: 'Non trovo più l\'archivio su GitHub, o il token non può modificarlo.', file: 'L\'archivio su GitHub non è leggibile.' }[c] || 'Sincronizzazione non riuscita (' + c + '). Riprovo da sola.');
Y.deviceName = () => A.mic.ios ? 'iPhone' : /Android/.test(navigator.userAgent) ? 'Telefono' : 'PC';
Y.tokenURL = () => 'https://github.com/settings/personal-access-tokens/new?' + new URLSearchParams({ name: 'Sawatdee ' + Y.deviceName(), description: 'Sincronizza i progressi di Sawatdee', expires_in: 'none', gists: 'write' });

const apply = (snap, merged) => {
  const before = stable(core(A.st)); A.st = eq(snap, A.st) ? merged : A.mergeStates(snap, clone(A.st), merged);
  A.persist(); if (before === stable(core(A.st))) return;
  A.applyTheme(); /* non si ridisegna un esercizio in corso: i dati nuovi ci sono già */
  const act = document.activeElement, idle = ['dashboard', 'lezioni', 'preferiti', 'progressi', 'ripasso', 'impostazioni', 'scheda'].includes(A.view) && !A.F && !A.Q && !document.querySelector('#layer .modal') && !(act && /INPUT|TEXTAREA|SELECT/.test(act.tagName));
  if (idle) A.render();
};
Y.sync = async () => {
  if (!Y.cfg) return; if (Y.busy) { Y.again = true; return; }
  Y.busy = true; Y.again = false; clearTimeout(Y.timer); Y.timer = 0; const cfg = Y.cfg;
  try {
    const snap = clone(A.st), saved = load(BK); let g = await call('/gists/' + cfg.gist), d = await read(g), seen = d.state, ver = g.history[0].version;
    if (saved && saved.gist === cfg.gist && (d.state.updatedAt || 0) < (saved.state.updatedAt || 0)) throw { code: 'vecchio' }; /* GitHub ha risposto con una copia superata */
    let m = A.mergeStates(saved && saved.gist === cfg.gist ? saved.state : null, snap, d.state), devices = d.devices || {}, up = d.state.updatedAt; /* up: data della versione che sta davvero su GitHub */
    for (let i = 0; i < 4 && (!eq(core(m), core(seen)) || !devices[cfg.id]); i++) {
      devices = Object.assign({}, devices, { [cfg.id]: me() });
      const w = await call('/gists/' + cfg.gist, { method: 'PATCH', body: pack(m, devices) }), h = w.history || []; up = m.updatedAt;
      const prev = h[1] && h[1].version; if (!h[0] || h[0].version === ver || !prev || prev === ver) break;
      /* L'altro dispositivo ha scritto tra la nostra lettura e la nostra scrittura: si recupera la sua versione e si riunisce */
      const o = await read(await call('/gists/' + cfg.gist + '/' + prev)); const mine = m;
      m = A.mergeStates(seen, mine, o.state); devices = Object.assign({}, o.devices, devices); seen = shared(mine); ver = h[0].version;
    }
    if (Y.cfg !== cfg) return; store(BK, { gist: cfg.gist, state: Object.assign(shared(m), { updatedAt: up }) }); Y.devices = devices; Y.last = Date.now(); Y.at = Y.last; Y.err = null; apply(snap, m);
  } catch (e) { Y.err = (e && e.code) || (e && e.message) || 'errore'; Y.at = Date.now(); }
  finally { Y.busy = false; Y.paint(); if (Y.again || (Y.cfg && !Y.err && !eq(core(A.st), core((load(BK) || { state: A.st }).state)))) Y.soon(); }
};
/* Dopo ogni salvataggio, ma al massimo una volta ogni 20 secondi */
Y.soon = () => { if (!Y.cfg || Y.timer) return; Y.timer = setTimeout(() => { Y.timer = 0; Y.sync(); }, Math.max(3000, 20000 - (Date.now() - Y.at))); };
Y.connect = async (token, gist) => {
  token = token.trim(); let id = (gist || '').trim().split('/').pop(), found = !!id;
  if (!id) for (let p = 1; p <= 10 && !id; p++) { const l = await call('/gists?per_page=100&page=' + p, {}, token); const g = l.filter(x => x.files && x.files[FILE]).sort((a, b) => a.created_at < b.created_at ? -1 : 1)[0]; if (g) { id = g.id; found = true; } if (l.length < 100) break; }
  const old = load(CK) || load(CK + '.id'), dev = (old && old.id) || Math.random().toString(36).slice(2, 10), cfg = { token, gist: id, id: dev, name: Y.deviceName() };
  if (!id) { const g = await call('/gists', { method: 'POST', body: Object.assign({ description: 'Sawatdee: progressi (creato dall\'app, non modificare)', public: false }, pack(A.st, { [dev]: { n: cfg.name, at: Date.now() } })) }, token); cfg.gist = g.id; store(BK, { gist: g.id, state: shared(A.st) }); }
  Y.cfg = cfg; store(CK, cfg); store(CK + '.id', { id: dev }); await Y.sync(); if (Y.err && Y.err !== 'rete') { const c = Y.err; Y.disconnect(); throw { code: c }; }
  return found;
};
Y.disconnect = () => { clearTimeout(Y.timer); Y.timer = 0; Y.cfg = null; Y.err = null; Y.last = null; Y.devices = {}; store(CK, null); };
Y.init = () => {
  if (A.mic.inClaude) return; Y.cfg = load(CK); const wake = () => { if (document.visibilityState === 'visible') Y.sync(); else if (Y.timer) Y.sync(); };
  document.addEventListener('visibilitychange', wake); addEventListener('online', wake); addEventListener('pageshow', e => e.persisted && wake());
  setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - Y.at > 60000) Y.sync(); }, 15000); Y.sync();
};

/* ── Impostazioni ── */
Y.html = () => {
  if (A.mic.inClaude) return '';
  if (Y.cfg) { const dv = Object.entries(Y.devices); return `<div class="fb ${Y.err ? 'warn' : 'ok'}">${Y.err ? esc(Y.errText(Y.err)) : Y.last ? 'Sincronizzazione attiva. Ultima: ' + new Date(Y.last).toLocaleTimeString('it-IT') + '.' : 'Mi collego…'}</div>
   ${dv.length ? `<p class="sm">Dispositivi collegati: <b>${dv.map(([id, x]) => esc(x.n) + (id === Y.cfg.id ? ' (questo)' : '')).join(', ')}</b></p>${dv.length < 2 ? '<p class="sm mu">Ora apri le Impostazioni sull\'altro dispositivo e fai lo stesso collegamento.</p>' : ''}` : ''}
   <div class="row"><button class="btn" data-a="syncNow">${ic('refresh-cw')} Sincronizza ora</button><button class="btn ghost" data-a="syncOff">${ic('unlink')} Scollega questo dispositivo</button></div>
   <details><summary class="sm">Codice dell'archivio</summary><p class="sm mu">Serve solo se l'altro dispositivo non trova l'archivio da solo: <b style="user-select:all;overflow-wrap:anywhere">${esc(Y.cfg.gist)}</b></p></details>`; }
  return `<p class="mu">Collega telefono e PC una volta sola: poi lezioni, ripassi e preferiti si aggiornano da soli su entrambi. I progressi stanno nel tuo account GitHub.</p>
   <ol class="sm"><li>Tocca "Crea il token", accedi a GitHub e in fondo alla pagina premi <b>Generate token</b>.</li><li>Copia il codice che inizia con <b>github_pat_</b>.</li><li>Incollalo qui e tocca "Collega". Poi ripeti sull'altro dispositivo.</li></ol>
   <a class="btn" href="${esc(Y.tokenURL())}" target="_blank" rel="noopener">${ic('key-round')} Crea il token</a>
   <form data-f="syncForm" class="stack"><div><label class="f" for="syTok">Token</label><input type="password" id="syTok" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" required></div>
   <details><summary class="sm">Ho un codice dell'archivio</summary><input type="text" id="syGist" autocomplete="off" autocapitalize="off" aria-label="Codice dell'archivio"></details>
   <button class="btn pri" type="submit">${ic('link')} Collega</button><div id="syOut" role="status"></div></form>
   <p class="xs mu">Il token resta solo su questo dispositivo e permette soltanto di gestire i tuoi Gist. L'archivio è un Gist segreto: non compare in elenchi pubblici, ma chi ne avesse il link potrebbe leggerlo.</p>`;
};
Y.paint = () => { const el = document.getElementById('syncBox'); if (el && !(Y.cfg == null && document.getElementById('syTok'))) { el.innerHTML = Y.html(); A.icons(); } };
}
