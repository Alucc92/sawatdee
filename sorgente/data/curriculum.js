/* Sawatdee — percorso di 90 giorni, laboratorio dei toni e suoni.
   Le lezioni 1–14 sono curate a mano. Dal giorno 15 il percorso si costruisce dalle espressioni
   rimanenti del database (raggruppate per modulo). Aggiungi espressioni o lezioni qui senza toccare l'app. */
SW.lessons = [
  { d: 1, t: 'Primi saluti', goal: 'Salutare chiunque e chiedere come sta', ids: ['g1', 'g17', 'g3', 'g8', 'g9', 'g10', 'g11', 'g13'], dlg: 'vicina', ch: 'Oggi saluta in thai almeno una persona (anche il personale di un ristorante thai in Italia, o in un messaggio a un amico thai).' },
  { d: 2, t: 'Scuse e "non ho capito"', goal: 'Gestire i momenti in cui non capisci', ids: ['g14', 'g15', 'g12', 'x15', 'x16', 'x17', 'x20', 'na1'], dlg: 'straniero', ch: 'Ripeti 5 volte ad alta voce "phûut cháa cháa nɔ̀ɔi dâai mǎi": è la frase che userai di più.' },
  { d: 3, t: 'Hai mangiato?', goal: 'Il saluto più thai che esista e la buonanotte', ids: ['g21', 'g22', 'g23', 'g24', 'g25', 'r27', 'g7', 'g6'], dlg: 'vicina', ch: 'Manda "kin khâao rʉ̌ʉ yang" (o la versione thai) a una persona thai che conosci.' },
  { d: 4, t: 'Mi presento', goal: 'Nome, provenienza, età', ids: ['i1', 'i1b', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7'], dlg: 'fon', ch: 'Registrati mentre ti presenti in 4 frasi: nome, soprannome, nazionalità, età.' },
  { d: 5, t: 'Parlare di me', goal: 'Lavoro, viaggi e il thai che sto imparando', ids: ['i8', 'i9', 'i10', 'i11', 'i12', 'i14', 'i15', 'i19'], dlg: 'fon', ch: 'Prepara la tua "presentazione da 30 secondi" e ripetila 3 volte con lo shadowing.' },
  { d: 6, t: 'Numeri e prezzi', goal: 'Capire un prezzo e trattare', ids: ['n1', 'n2', 'n4', 'n5', 'n3', 'n11', 'n4b', 'n4c'], dlg: 'mercato', numbers: true, ch: 'Fai 3 giri dell\'allenatore prezzi fino a 1.000 baht senza errori.' },
  { d: 7, t: 'Al bar', goal: 'Ordinare caffè e bevande come piace a te', ids: ['r24', 'r9', 'r10', 'r8', 'r7', 'r17', 'r17b', 'r17c'], dlg: 'caffe', ch: 'Immagina il tuo ordine ideale e dillo in thai in una sola frase.' },
  { d: 8, t: 'Street food', goal: 'Ordinare, scegliere il piccante, pagare', ids: ['r4', 'r11', 'r12', 'r13', 'r14', 'r15', 'r19', 'r22'], dlg: 'streetfood', ch: 'Pensa al tuo piatto thai preferito e ordina in thai ad alta voce, con il livello di piccante.' },
  { d: 9, t: '7-Eleven e negozi', goal: 'Rispondere alle domande della cassa', ids: ['s11', 's11b', 's11c', 's9', 's7', 's8', 's6', 's5'], dlg: 'seven', ch: 'Ascolta 5 volte "ùn mǎi khá?" e rispondi senza guardare il testo.' },
  { d: 10, t: 'Taxi e direzioni', goal: 'Dare indicazioni e chiedere il tassametro', ids: ['t1', 't2', 't3', 't4', 't5', 't6', 't8', 't9'], dlg: 'taxi', ch: 'Guarda un percorso su Google Maps e dai le indicazioni in thai: dritto, destra, sinistra, fermati qui.' },
  { d: 11, t: 'Orari e appuntamenti', goal: 'Capire gli orari thai (thûm, bàai, cháao)', ids: ['n7', 'n8', 'n8b', 'e10', 'e11', 'e12', 't10', 't12'], dlg: 'grab', times: true, ch: 'Fai l\'allenatore orari finché riconosci "nʉ̀ng thûm", "bàai sɔ̌ɔng moong" e "thîang".' },
  { d: 12, t: 'Rompere il ghiaccio', goal: 'Complimenti leggeri e primo invito', ids: ['d1', 'd2', 'd3', 'd4', 'd7', 'd8', 'd40', 'd41'], dlg: 'fon', ch: 'Ripassa "lɛ́ɛo-tɛ̀ɛ": è la risposta che sentirai di più quando proponi qualcosa. Cosa rispondi?' },
  { d: 13, t: 'Messaggi affettuosi', goal: 'Le frasi di cura tipiche delle chat thai', ids: ['g18', 'g19', 'g20', 'e1', 'e5', 'd12', 'd15', 'd16'], dlg: 'mint', ch: 'Scrivi (in romanizzazione) un messaggio del mattino e uno della sera come li manderebbe un thai.' },
  { d: 14, t: 'Capire le risposte', goal: 'Le reazioni brevi che senti ovunque', ids: ['na2', 'na3', 'na4', 'na6', 'na7', 'na8', 'na10', 'na11'], dlg: 'bank', ch: 'Fai la verifica settimanale nella sezione Progressi.' }
];

SW.planWeeks = [
  'Settimana 1 — Saluti, sopravvivenza, presentarsi',
  'Settimana 2 — Cibo, negozi, taxi, primi incontri',
  'Settimana 3 — Ristoranti, shopping e hotel',
  'Settimana 4 — Trasporti e vita quotidiana',
  'Settimana 5 — Appuntamenti e relazioni',
  'Settimana 6 — Emergenze e capire i nativi',
  'Settimana 7 — Conversazioni lunghe (1–3 minuti)',
  'Settimana 8 — Ascolto veloce e risposte inattese',
  'Settimana 9 — Dating avanzato e messaggi vocali',
  'Settimana 10 — Giornate intere a Bangkok',
  'Settimana 11 — Conversazioni da 5–10 minuti',
  'Settimana 12 — Indipendenza: argomenti misti',
  'Settimana 13 — Ripasso finale e verifica dei 90 giorni'
];

SW.autoTitles = {
  m1: 'Saluti: ripasso e varianti', m2: 'Conoscere persone', m3: 'Soldi e numeri', m4: 'Al ristorante', m5: 'Shopping',
  m6: 'In hotel', m7: 'Muoversi in città', m8: 'Vita quotidiana', m9: 'Appuntamenti e relazioni', m10: 'Problemi ed emergenze', m11: 'Capire i nativi'
};
SW.autoDialogue = { m1: 'vicina', m2: 'fon', m3: 'mercato', m4: 'ristorante', m5: 'seven', m6: 'hotel', m7: 'taxi', m8: 'bank', m9: 'mint', m10: 'farmacia', m11: 'bank' };

SW.tones = [
  { k: 'M', n: 'Medio', tip: 'Piatto, alla tua altezza di voce normale. Come dire "mmm" annoiato.', ex: ['คา', 'khaa', 'attaccato'] },
  { k: 'L', n: 'Basso', tip: 'Più basso del normale, piatto o in leggera discesa. Voce "seria".', ex: ['ข่า', 'khaaL', 'galanga'] },
  { k: 'F', n: 'Discendente', tip: 'Parte alto e cade deciso, come un "No!" categorico in italiano.', ex: ['ค่า', 'khaaF', 'valore, costo'] },
  { k: 'H', n: 'Alto', tip: 'Alto e teso, sale un po\' alla fine. Come un "eh?" stupito e acuto.', ex: ['ค้า', 'khaaH', 'commerciare'] },
  { k: 'R', n: 'Ascendente', tip: 'Scende un attimo e poi sale, come una domanda italiana: "Davvero?"', ex: ['ขา', 'khaaR', 'gamba'] }
];

/* Coppie e gruppi per l'ascolto contrastivo (tono, lunghezza, soffio, suoni non italiani) */
SW.pairs = [
  { g: 'Tono', tip: 'Cinque parole quasi uguali: cambia solo il tono.', items: [['คา', 'khaa', 'attaccato'], ['ข่า', 'khaaL', 'galanga'], ['ค่า', 'khaaF', 'valore'], ['ค้า', 'khaaH', 'commerciare'], ['ขา', 'khaaR', 'gamba']] },
  { g: 'Tono', tip: '"Vicino" e "lontano" si distinguono solo dal tono.', items: [['ใกล้', 'klaiF', 'vicino'], ['ไกล', 'klai', 'lontano']] },
  { g: 'Tono', tip: '"Nuovo", "no", "seta/domanda".', items: [['ใหม่', 'maiL', 'nuovo'], ['ไม่', 'maiF', 'non'], ['ไหม', 'maiR', '…? (domanda)']] },
  { g: 'Tono', tip: '"Cavallo" e "cane": due toni diversi.', items: [['ม้า', 'maaH', 'cavallo'], ['หมา', 'maaR', 'cane']] },
  { g: 'Lunghezza', tip: 'Vocale corta o lunga cambia la parola: allunga davvero le doppie.', items: [['เขา', 'khaoR', 'lui/lei'], ['ขาว', 'khaaoR', 'bianco']] },
  { g: 'Lunghezza', tip: 'Corta e lunga.', items: [['เข้า', 'khaoF', 'entrare'], ['ข้าว', 'khaaoF', 'riso']] },
  { g: 'Soffio', tip: 'k senza soffio (come l\'italiano "casa") e kh con un piccolo soffio.', items: [['ไก่', 'kaiL', 'pollo'], ['ไข่', 'khaiL', 'uovo']] },
  { g: 'Soffio', tip: 'p italiana contro p con soffio (NON è una "f").', items: [['ปา', 'paa', 'lanciare'], ['พา', 'phaa', 'accompagnare']] },
  { g: 'Soffio', tip: 't italiana contro t con soffio (NON è il "th" inglese).', items: [['ตา', 'taa', 'occhio'], ['ทา', 'thaa', 'spalmare']] },
  { g: 'Suoni nuovi', tip: '"ng" all\'inizio di parola: come il suono di "panca", ma da solo.', items: [['งาน', 'ngaan', 'lavoro'], ['นาน', 'naan', 'a lungo']] },
  { g: 'Suoni nuovi', tip: 'ʉ (ü): di\' "i" e tira indietro la lingua, labbra distese a sorriso.', items: [['มือ', 'mʉʉ', 'mano'], ['มี', 'mii', 'avere'], ['หมู', 'muuR', 'maiale']] },
  { g: 'Suoni nuovi', tip: 'è aperta (ɛ) contro é chiusa (e): come "bène" contro "pésca".', items: [['แม่', 'mɛɛF', 'mamma'], ['เมฆ', 'meekF', 'nuvola']] }
];

SW.soundTips = [
  { t: 'Il soffio (kh, th, ph, ch)', d: 'L\'italiano non ha consonanti "soffiate". Metti un foglio davanti alla bocca: con "kh/th/ph" il foglio si muove, con "k/t/p" no. Attenzione: "th" NON è l\'inglese "think" e "ph" NON è una "f".' },
  { t: 'Vocali lunghe', d: 'Le vocali doppie (aa, ii, uu…) durano circa il doppio. È una differenza di significato, non di stile: khâo (entrare) ≠ khâao (riso).' },
  { t: 'ü (ʉ)', d: 'Non è la ü tedesca: le labbra restano distese. Di\' "i", poi arretra la lingua senza muovere le labbra.' },
  { t: 'ë (ə)', d: 'Una "e" neutra e rilassata, come nel francese "le" o nell\'inglese "the", ma più lunga se doppia.' },
  { t: 'è e ò aperte', d: 'Nel sistema facilitato "è" e "ò" sono aperte come in "bène" e "pòrta". "e" e "o" senza accento sono chiuse.' },
  { t: 'ng all\'inizio', d: 'Dì "fango" senza la "o" finale e tieni il suono "ng": ora mettilo all\'inizio: "ngaan".' },
  { t: 'Finali trattenute', d: 'Le consonanti finali k, t, p non "esplodono": la bocca si chiude e basta. "Ráp" non è "rapp-e".' },
  { t: 'R e L', d: 'A Bangkok la "r" spesso diventa "l" nel parlato veloce: "khráp" → "kháp", "rɔ́ɔn" → "lɔ́ɔn". Capirai entrambe.' },
  { t: 'H si sente', d: 'In thai la "h" si pronuncia sempre, con un soffio leggero: "hâa" (cinque).' },
  { t: 'C italiana', d: 'Nel sistema facilitato "ci/ce" è come in "ciao". Il thai ha due varianti (con e senza soffio): all\'inizio basta la "c" italiana.' }
];
