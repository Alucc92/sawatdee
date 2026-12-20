/* Sawatdee — database delle espressioni.
   Formato romanizzazione: sillabe separate da spazio o "-", tono come lettera MAIUSCOLA finale:
   (nessuna) = medio · L = basso · F = discendente · H = alto · R = ascendente.
   Vocali speciali: ʉ (u senza arrotondare), ə (e "muta"), ɛ (è aperta), ɔ (ò aperta). Vocale doppia = lunga.
   Consonanti: k/t/p/c = senza soffio (come in italiano); kh/th/ph/ch = con soffio.
   Campi extra: c = quando usarla · n = nota di naturalezza · f = registro · tg = tono romantico
   sp = "lei" (detta spesso da donne) o "sentire" (da capire, non da dire) · rep = possibili risposte (id)
   fu = come continuare (id) · v = 1 da far verificare a un madrelingua. */
window.SW = window.SW || {};
SW.phrases = [];
SW.P = function (id, m, th, r, it, x) { SW.phrases.push(Object.assign({ id, m, th, r, it }, x || {})); };
const P = SW.P;

SW.modules = [
  { id: 'm1', n: 1, t: 'Saluti ed espressioni essenziali', icon: 'hand' },
  { id: 'm2', n: 2, t: 'Presentarsi e conoscere persone', icon: 'user-round' },
  { id: 'm3', n: 3, t: 'Numeri, soldi e orari', icon: 'banknote' },
  { id: 'm4', n: 4, t: 'Ristoranti e street food', icon: 'utensils' },
  { id: 'm5', n: 5, t: 'Shopping e 7-Eleven', icon: 'shopping-bag' },
  { id: 'm6', n: 6, t: 'Hotel e alloggio', icon: 'bed-double' },
  { id: 'm7', n: 7, t: 'Muoversi a Bangkok', icon: 'car-taxi-front' },
  { id: 'm8', n: 8, t: 'Conversazioni quotidiane', icon: 'message-circle' },
  { id: 'm9', n: 9, t: 'Appuntamenti, flirt e relazioni', icon: 'heart' },
  { id: 'm10', n: 10, t: 'Problemi ed emergenze', icon: 'siren' },
  { id: 'm11', n: 11, t: 'Capire i thailandesi', icon: 'ear' },
  { id: 'm12', n: 12, t: 'Conversazioni libere', icon: 'messages-square' }
];

/* ───────── MODULO 1 — Saluti ───────── */
P('g1', 'm1', 'สวัสดีครับ', 'saL-watL-dii khrapH', 'Ciao / Buongiorno / Buonasera', { f: 'cortese', c: 'Va bene a qualsiasi ora del giorno, con chiunque. Tu, da uomo, chiudi con "khráp".', n: 'I thailandesi non distinguono "buongiorno" e "buonasera" a voce: si usa sempre sà-wàt-dii.', rep: ['g2', 'g3'], fu: ['g8', 'g21'] });
P('g2', 'm1', 'สวัสดีค่ะ', 'saL-watL-dii khaF', 'Ciao / Buongiorno (detto da una donna)', { f: 'cortese', sp: 'lei', c: 'È la stessa frase, ma le donne chiudono con "khâ". Tu non dirlo: è femminile.', rep: ['g1'] });
P('g3', 'm1', 'หวัดดีครับ', 'watL-dii khrapH', 'Ciao! (informale)', { f: 'informale', c: 'Versione corta tra amici e coetanei. Molto usata anche in chat.', rep: ['g3'], fu: ['na10'] });
P('g4', 'm1', 'อรุณสวัสดิ์ครับ', 'aL-run saL-watL khrapH', 'Buongiorno (scritto, messaggi)', { f: 'formale', c: 'Si vede soprattutto nei messaggi del mattino o nei cartelli. A voce suona un po\' solenne: dal vivo meglio sà-wàt-dii.', n: 'In chat tra persone che si piacciono è carino: "à-run sà-wàt ná".' });
P('g5', 'm1', 'ราตรีสวัสดิ์ครับ', 'raa-trii saL-watL khrapH', 'Buonanotte (formale)', { f: 'formale', c: 'Esiste, ma a voce sembra un libro. Tra amici o con una ragazza si usa "fǎn dii ná".' });
P('g6', 'm1', 'ฝันดีนะครับ', 'fanR dii naH khrapH', 'Sogni d\'oro / Buonanotte', { f: 'amichevole', tg: 'affettuoso', c: 'Il modo naturale per dire buonanotte, a voce o in chat.', rep: ['g6', 'g6b'], fu: ['d17'] });
P('g6b', 'm1', 'ฝันดีเหมือนกันนะ', 'fanR dii mʉanR-kan naH', 'Sogni d\'oro anche a te', { f: 'amichevole', sp: 'sentire' });
P('g7', 'm1', 'ไปนอนแล้วนะครับ', 'pai nɔɔn lɛɛoH naH khrapH', 'Vado a dormire, eh', { f: 'amichevole', c: 'Per chiudere una chat la sera. Molto più naturale di "ràatrii sà-wàt".', rep: ['g6'] });
P('g8', 'm1', 'สบายดีไหมครับ', 'saL-baai dii maiR khrapH', 'Come stai?', { f: 'cortese', c: 'Con qualcuno che non vedi da un po\'. Tra amici si sente di più "pen ngai bâang".', n: 'In conversazione veloce "mǎi" diventa spesso "mái".', rep: ['g9', 'g9b', 'g9c'], fu: ['g10'] });
P('g9', 'm1', 'สบายดีครับ', 'saL-baai dii khrapH', 'Sto bene', { f: 'cortese', fu: ['g10'] });
P('g9b', 'm1', 'สบายดีค่ะ แล้วคุณล่ะคะ', 'saL-baai dii khaF lɛɛoH khun laF khaH', 'Sto bene, e tu?', { f: 'cortese', sp: 'lei' });
P('g9c', 'm1', 'ก็เรื่อยๆ', 'kɔɔF rʉayF rʉayF', 'Così così / Si tira avanti', { f: 'informale', sp: 'sentire', c: 'Risposta molto comune e rilassata. Non significa che va male.' });
P('g10', 'm1', 'แล้วคุณล่ะครับ', 'lɛɛoH khun laF khrapH', 'E tu?', { f: 'neutro', c: 'Per rimandare la domanda. Con una persona più grande puoi dire "lɛ́ɛo phîi lâ".' });
P('g11', 'm1', 'ขอบคุณครับ', 'khɔɔpL-khun khrapH', 'Grazie', { f: 'cortese', rep: ['g13', 'g13b'] });
P('g12', 'm1', 'ขอบใจนะครับ', 'khɔɔpL-cai naH khrapH', 'Grazie (a un amico / a qualcuno più giovane)', { f: 'informale', c: 'Solo con amici intimi o persone più giovani. Con lo staff usa sempre khɔ̀ɔp-khun.' });
P('g13', 'm1', 'ไม่เป็นไรครับ', 'maiF pen rai khrapH', 'Prego / Non fa niente / Nessun problema', { f: 'cortese', c: 'Frase chiave della cultura thai: risponde a grazie, a scusa, e calma ogni situazione.', rep: [] });
P('g13b', 'm1', 'ด้วยความยินดีค่ะ', 'duaiF khwaam-yin-dii khaF', 'È stato un piacere (formale)', { f: 'formale', sp: 'sentire', c: 'Lo senti in hotel o nei negozi eleganti.' });
P('g14', 'm1', 'ขอโทษครับ', 'khɔɔR-thootF khrapH', 'Scusa / Mi scusi', { f: 'cortese', c: 'Per scusarti o per chiedere permesso.', rep: ['g13'] });
P('g15', 'm1', 'พี่ครับ', 'phiiF khrapH', 'Scusi! (per chiamare cameriere o venditore)', { f: 'cortese', c: '"Phîi" = fratello/sorella maggiore. È il modo normale e gentile di chiamare lo staff. Se la persona è chiaramente più giovane: "nɔ́ɔng khráp".' });
P('g16', 'm1', 'เจอกันพรุ่งนี้ครับ', 'cəə kan phrungF-niiH khrapH', 'Ci vediamo domani', { f: 'amichevole', rep: ['g16b'] });
P('g16b', 'm1', 'โอเค เจอกันจ้า', 'oo-khee cəə kan caaF', 'Ok, ci vediamo!', { f: 'informale', sp: 'lei', c: '"Câa" è un "sì" dolce e informale, tipico delle ragazze.' });
P('g17', 'm1', 'แล้วเจอกันครับ', 'lɛɛoH cəə kan khrapH', 'Ci vediamo / A dopo', { f: 'amichevole' });
P('g18', 'm1', 'ดูแลตัวเองนะครับ', 'duu-lɛɛ tua-eeng naH khrapH', 'Abbi cura di te', { f: 'amichevole', tg: 'affettuoso', c: 'Si usa molto, anche tra amici, e con una ragazza suona premuroso.', rep: ['g18b'] });
P('g18b', 'm1', 'เหมือนกันนะ', 'mʉanR-kan naH', 'Anche tu', { f: 'amichevole', sp: 'sentire' });
P('g19', 'm1', 'ทำงานสู้ๆ นะครับ', 'tham-ngaan suuF suuF naH khrapH', 'Buon lavoro! / Forza col lavoro!', { f: 'amichevole', tg: 'affettuoso', c: '"Sûu sûu" = forza, combatti! Tipico messaggio del mattino.', rep: ['g11'] });
P('g20', 'm1', 'พักผ่อนเยอะๆ นะครับ', 'phakH-phɔɔnL yəH yəH naH khrapH', 'Riposati bene', { f: 'amichevole', tg: 'affettuoso', c: 'Quando qualcuno è stanco o malato, o la sera.' });
P('g21', 'm1', 'กินข้าวหรือยังครับ', 'kin khaaoF rʉʉR yang khrapH', 'Hai mangiato?', { f: 'amichevole', c: 'È quasi un saluto: mostra interesse. Non è (sempre) un invito a cena.', n: 'Parlando veloce senti "kin khâao rʉ́ yang" o "kin khâao yang".', rep: ['g22', 'g23', 'g24'], fu: ['g25', 'e9'] });
P('g22', 'm1', 'กินแล้วครับ', 'kin lɛɛoH khrapH', 'Sì, ho già mangiato', { f: 'cortese', fu: ['g10'] });
P('g23', 'm1', 'ยังเลยครับ', 'yang ləəi khrapH', 'Non ancora', { f: 'informale', fu: ['g25'] });
P('g24', 'm1', 'กินแล้ว แล้วเธอล่ะครับ', 'kin lɛɛoH lɛɛoH thəə laF khrapH', 'Sì, e tu?', { f: 'amichevole', c: '"Thəə" = tu, tra amici o con una ragazza. Più intimo di "khun".' });
P('g25', 'm1', 'ไปกินข้าวกันไหมครับ', 'pai kin khaaoF kan maiR khrapH', 'Andiamo a mangiare insieme?', { f: 'amichevole', rep: ['d41', 'd43', 'd40'] });
P('g26', 'm1', 'ขอให้เป็นวันที่ดีนะครับ', 'khɔɔR haiF pen wan thiiF dii naH khrapH', 'Buona giornata', { f: 'cortese', c: 'Più da messaggio che da voce. Dal vivo si dice spesso solo "sûu sûu ná" o "duu-lɛɛ tua-eeng ná".', v: 1 });

/* ───────── MODULO 2 — Presentarsi ───────── */
P('i1', 'm2', 'ผมชื่ออเลสซานโดรครับ', 'phomR chʉʉF a-les-saan-droo khrapH', 'Mi chiamo Alessandro', { f: 'cortese', c: '"Phǒm" = io (maschile, gentile). Tra amici molti uomini usano "chǎn" o nessun pronome.', n: 'I thailandesi pronunceranno il tuo nome come "A-lét-saan-droo". Le sillabe del nome sono approssimate.', fu: ['i1b', 'i2'] });
P('i1b', 'm2', 'เรียกผมว่าซานโดรก็ได้ครับ', 'riakF phomR waaF saan-droo kɔɔF daiF khrapH', 'Puoi chiamarmi Sandro', { f: 'amichevole', c: 'In Thailandia tutti usano un soprannome corto: proporlo ti fa sembrare uno di loro.' });
P('i2', 'm2', 'คุณชื่ออะไรครับ', 'khun chʉʉF aL-rai khrapH', 'Come ti chiami?', { f: 'cortese', rep: ['i2b', 'i2c'], fu: ['i3', 'i17'] });
P('i2b', 'm2', 'ชื่อฝนค่ะ', 'chʉʉF fonR khaF', 'Mi chiamo Fon', { f: 'cortese', sp: 'lei', c: 'Spesso rispondono solo "chʉ̂ʉ + nome", senza pronome.' });
P('i2c', 'm2', 'เรียกมิ้นท์ก็ได้ค่ะ', 'riakF minH kɔɔF daiF khaF', 'Puoi chiamarmi Mint', { f: 'cortese', sp: 'lei' });
P('i3', 'm2', 'ชื่อเล่นอะไรครับ', 'chʉʉF lenF aL-rai khrapH', 'Qual è il tuo soprannome?', { f: 'amichevole', c: 'Domanda normalissima: quasi tutti i thai hanno un nickname (Fon, Mint, Bank, Ploy…).', rep: ['i2b'] });
P('i4', 'm2', 'มาจากไหนครับ', 'maa caakL naiR khrapH', 'Da dove vieni?', { f: 'cortese', rep: ['i5'], fu: ['i21'] });
P('i5', 'm2', 'ผมเป็นคนอิตาลีครับ', 'phomR pen khon iL-taa-lii khrapH', 'Sono italiano', { f: 'cortese', c: 'Risposta corta e naturale: "maa càak ì-taa-lii khráp" (vengo dall\'Italia).', rep: ['i20', 'i18'] });
P('i6', 'm2', 'ผมอายุสามสิบสี่ปีครับ', 'phomR aa-yuH saamR-sipL-siiL pii khrapH', 'Ho 34 anni', { f: 'neutro', c: 'I thai chiedono l\'età per capire chi è "phîi" (maggiore) e chi è "nɔ́ɔng" (minore).' });
P('i7', 'm2', 'อายุเท่าไหร่ครับ', 'aa-yuH thaoF-raiL khrapH', 'Quanti anni hai?', { f: 'cortese', c: 'Non è maleducato in Thailandia, ma con una donna meglio chiederlo con un sorriso.', rep: ['i7b'] });
P('i7b', 'm2', 'ทายดูสิ', 'thaai duu siL', 'Prova a indovinare!', { f: 'informale', sp: 'lei', tg: 'giocoso', c: 'Risposta giocosa tipica. Indovina sempre qualche anno in meno 😉' });
P('i8', 'm2', 'บ้านอยู่ที่ไหนครับ', 'baanF yuuL thiiF-naiR khrapH', 'Dove abiti?', { f: 'amichevole', c: 'Letteralmente "la casa è dove?". Risposta tipica: un quartiere o una zona.', rep: ['i8b'] });
P('i8b', 'm2', 'อยู่แถวอโศกค่ะ', 'yuuL thɛɛoR aL-sookL khaF', 'Abito in zona Asok', { f: 'cortese', sp: 'lei', c: '"Thɛ̌ɛo" = dalle parti di. Utilissima per capire le zone.' });
P('i9', 'm2', 'ทำงานอะไรครับ', 'tham-ngaan aL-rai khrapH', 'Che lavoro fai?', { f: 'cortese', rep: ['i10', 'i11'] });
P('i10', 'm2', 'ผมทำงานออนไลน์ครับ', 'phomR tham-ngaan ɔɔn-lai khrapH', 'Lavoro online', { f: 'neutro', fu: ['i11'] });
P('i11', 'm2', 'ทำงานที่ไหนก็ได้ครับ', 'tham-ngaan thiiF-naiR kɔɔF daiF khrapH', 'Posso lavorare da qualsiasi posto', { f: 'neutro', c: 'Il modo più naturale per spiegare il lavoro da remoto.' });
P('i12', 'm2', 'ผมเคยมาเมืองไทยแล้วครับ', 'phomR khəəi maa mʉang thai lɛɛoH khrapH', 'Sono già stato in Thailandia', { f: 'neutro', c: '"Khəəi" = aver già fatto un\'esperienza. "Mʉang thai" = la Thailandia (colloquiale).' });
P('i13', 'm2', 'อยู่ที่นี่นานแค่ไหนแล้วครับ', 'yuuL thiiF-niiF naan khɛɛF naiR lɛɛoH khrapH', 'Da quanto tempo vivi qui?', { f: 'neutro', rep: ['i13b'] });
P('i13b', 'm2', 'ประมาณห้าปีแล้ว', 'praL-maan haaF pii lɛɛoH', 'Circa cinque anni', { f: 'neutro', sp: 'sentire', c: '"Prà-maan" = circa. La sentirai ovunque, anche con i prezzi.' });
P('i14', 'm2', 'ผมกำลังเรียนภาษาไทยครับ', 'phomR kam-lang rian phaa-saaR thai khrapH', 'Sto imparando il thai', { f: 'neutro', rep: ['i18'] });
P('i15', 'm2', 'พูดไทยได้นิดหน่อยครับ', 'phuutF thai daiF nitH-nɔɔiL khrapH', 'Parlo un po\' di thai', { f: 'neutro', rep: ['i18'] });
P('i16', 'm2', 'สอนผมหน่อยได้ไหมครับ', 'sɔɔnR phomR nɔɔiL daiF maiR khrapH', 'Mi insegni un po\'?', { f: 'amichevole', tg: 'giocoso', c: 'Ottimo rompighiaccio: ai thai piace insegnare parole nuove.', rep: ['d41'] });
P('i17', 'm2', 'ยินดีที่ได้รู้จักครับ', 'yin-dii thiiF daiF ruuH-cakL khrapH', 'Piacere di conoscerti', { f: 'cortese', c: 'Corretta ma un po\' formale; tra giovani spesso si sorride e basta.' });
P('i18', 'm2', 'พูดไทยเก่งนะ', 'phuutF thai kengL naH', 'Parli bene thai!', { f: 'amichevole', sp: 'sentire', c: 'Te lo diranno anche dopo due parole. Rispondi con modestia.', rep: ['i19'] });
P('i19', 'm2', 'ไม่เก่งหรอกครับ ยังต้องเรียนอีกเยอะ', 'maiF kengL rɔɔkL khrapH yang tɔɔngF rian iikL yəH', 'Ma no, devo ancora imparare tanto', { f: 'cortese', c: 'La modestia è molto apprezzata. "Rɔ̀ɔk" ammorbidisce il "no".' });
P('i20', 'm2', 'คนอิตาลีเหรอ', 'khon iL-taa-lii rəəR', 'Italiano? Davvero?', { f: 'amichevole', sp: 'sentire', c: '"Rə̌ə" esprime sorpresa o curiosità: "ah sì?".', rep: ['na4'] });
P('i21', 'm2', 'ชอบเมืองไทยไหม', 'chɔɔpF mʉang thai maiR', 'Ti piace la Thailandia?', { f: 'amichevole', sp: 'sentire', rep: ['i22'] });
P('i22', 'm2', 'ชอบมากครับ', 'chɔɔpF maakF khrapH', 'Mi piace moltissimo', { f: 'cortese', fu: ['i22b'] });
P('i22b', 'm2', 'คนไทยใจดี อาหารก็อร่อยครับ', 'khon thai cai-dii aa-haanR kɔɔF aL-rɔɔiL khrapH', 'I thai sono gentili e il cibo è buonissimo', { f: 'amichevole', c: 'Un complimento sincero che apre sempre la conversazione.' });

/* ───────── MODULO 3 — Numeri e soldi ───────── */
P('n1', 'm3', 'อันนี้เท่าไหร่ครับ', 'an-niiH thaoF-raiL khrapH', 'Quanto costa questo?', { f: 'cortese', c: 'Indica l\'oggetto. Risposta tipica: numero + "bàat".', rep: ['n1b'], fu: ['n4', 'n5'] });
P('n1b', 'm3', 'สองร้อยห้าสิบบาทค่ะ', 'sɔɔngR rɔɔiH haaF-sipL baatL khaF', '250 baht', { f: 'cortese', sp: 'sentire' });
P('n2', 'm3', 'ทั้งหมดเท่าไหร่ครับ', 'thangH-motL thaoF-raiL khrapH', 'Quanto è in tutto?', { f: 'neutro' });
P('n3', 'm3', 'มีแบงก์ย่อยไหมคะ', 'mii bɛngH yɔɔiF maiR khaH', 'Ha banconote più piccole?', { f: 'cortese', sp: 'sentire', c: 'Te lo chiederanno quando paghi con 1000 baht.', rep: ['n3b'] });
P('n3b', 'm3', 'ไม่มีครับ ขอโทษครับ', 'maiF mii khrapH khɔɔR-thootF khrapH', 'No, mi dispiace', { f: 'cortese' });
P('n4', 'm3', 'ลดได้ไหมครับ', 'lotH daiF maiR khrapH', 'Può fare uno sconto?', { f: 'cortese', c: 'Nei mercati sì; nei centri commerciali e al 7-Eleven no.', rep: ['n4b', 'n4c'] });
P('n4b', 'm3', 'ได้ค่ะ เหลือสองร้อย', 'daiF khaF lʉaR sɔɔngR rɔɔiH', 'Va bene, 200', { f: 'cortese', sp: 'sentire', c: '"Lʉ̌a" = rimane: indica il prezzo scontato.' });
P('n4c', 'm3', 'ลดไม่ได้แล้วค่ะ', 'lotH maiF daiF lɛɛoH khaF', 'Non posso scontare di più', { f: 'cortese', sp: 'sentire' });
P('n5', 'm3', 'แพงไปหน่อยครับ', 'phɛɛng pai nɔɔiL khrapH', 'È un po\' troppo caro', { f: 'neutro', c: 'Detto con un sorriso, apre la trattativa senza offendere.' });
P('n6', 'm3', 'เบอร์โทรอะไรครับ', 'bəə thoo aL-rai khrapH', 'Qual è il tuo numero?', { f: 'amichevole', c: 'Oggi si chiede più spesso il LINE (vedi modulo 9).' });
P('n7', 'm3', 'ตอนนี้กี่โมงแล้วครับ', 'tɔɔn-niiH kiiL moong lɛɛoH khrapH', 'Che ore sono?', { f: 'neutro' });
P('n8', 'm3', 'เจอกันกี่โมงดีครับ', 'cəə kan kiiL moong dii khrapH', 'A che ora ci vediamo?', { f: 'amichevole', rep: ['n8b'] });
P('n8b', 'm3', 'หนึ่งทุ่มได้ไหม', 'nʉngL thumF daiF maiR', 'Alle sette di sera va bene?', { f: 'amichevole', sp: 'sentire', c: 'Le 19:00 si dicono "nʉ̀ng thûm" (la "prima ora" della sera). Vedi l\'allenatore orari.' });
P('n9', 'm3', 'ห้องเบอร์อะไรครับ', 'hɔɔngF bəə aL-rai khrapH', 'Che numero di stanza?', { f: 'cortese' });
P('n10', 'm3', 'ทอนด้วยครับ', 'thɔɔn duaiF khrapH', 'Il resto, per favore', { f: 'cortese', v: 1, c: 'Raramente serve: il resto arriva da solo. "Mâi tɔ̂ɔng thɔɔn" = tenga il resto.' });
P('n11', 'm3', 'ไม่ต้องทอนครับ', 'maiF tɔɔngF thɔɔn khrapH', 'Tenga il resto', { f: 'neutro' });

/* ───────── MODULO 4 — Ristoranti ───────── */
P('r1', 'm4', 'สองคนครับ', 'sɔɔngR khon khrapH', 'Siamo in due', { f: 'cortese', c: 'Appena entri, il cameriere chiede quanti siete: "kìi thân khá?".' });
P('r2', 'm4', 'ขอเมนูหน่อยครับ', 'khɔɔR mee-nuu nɔɔiL khrapH', 'Il menù, per favore', { f: 'cortese', c: 'Schema d\'oro: "khɔ̌ɔ + cosa + nɔ̀ɔi" = posso avere… per favore.' });
P('r3', 'm4', 'รับอะไรดีคะ', 'rapH aL-rai dii khaH', 'Cosa prende?', { f: 'cortese', sp: 'sentire', rep: ['r4', 'r5'] });
P('r4', 'm4', 'เอาอันนี้ครับ', 'ao an-niiH khrapH', 'Prendo questo', { f: 'neutro', c: '"Ao" = voglio/prendo. Indica il piatto sul menù. Naturale, non scortese.' });
P('r5', 'm4', 'มีอะไรอร่อยแนะนำไหมครับ', 'mii aL-rai aL-rɔɔiL nɛH-nam maiR khrapH', 'Cosa mi consigli di buono?', { f: 'amichevole', c: 'Piace molto allo staff, e spesso ti porta al piatto migliore.' });
P('r6', 'm4', 'ขอน้ำเปล่าขวดนึงครับ', 'khɔɔR naamH-plaaoL khuatL nʉng khrapH', 'Una bottiglia d\'acqua naturale', { f: 'neutro', n: '"Nʉng" (uno) dopo il nome è la forma parlata di "nʉ̀ng".' });
P('r7', 'm4', 'ขอน้ำแข็งด้วยครับ', 'khɔɔR naamH-khɛngR duaiF khrapH', 'Anche del ghiaccio, per favore', { f: 'cortese' });
P('r8', 'm4', 'ไม่ใส่น้ำแข็งครับ', 'maiF saiL naamH-khɛngR khrapH', 'Senza ghiaccio', { f: 'neutro', c: '"Mâi sài…" = senza (non mettere). Funziona con tutto.' });
P('r9', 'm4', 'หวานน้อยครับ', 'waanR nɔɔiH khrapH', 'Poco zucchero', { f: 'neutro', c: 'Fondamentale per caffè e tè thai, che sono MOLTO dolci.' });
P('r10', 'm4', 'ไม่หวานครับ', 'maiF waanR khrapH', 'Senza zucchero', { f: 'neutro' });
P('r11', 'm4', 'ไม่เผ็ดครับ', 'maiF phetL khrapH', 'Non piccante', { f: 'neutro', c: 'Attenzione: "non piccante" in Thailandia può essere comunque piccante per un italiano.' });
P('r12', 'm4', 'เผ็ดนิดหน่อยครับ', 'phetL nitH-nɔɔiL khrapH', 'Un po\' piccante', { f: 'neutro' });
P('r13', 'm4', 'เอาเผ็ดๆครับ', 'ao phetL phetL khrapH', 'Lo voglio bello piccante', { f: 'informale', c: 'Fa sorridere i venditori: sembri uno del posto.' });
P('r14', 'm4', 'กินเผ็ดได้ไหมคะ', 'kin phetL daiF maiR khaH', 'Riesci a mangiare piccante?', { f: 'cortese', sp: 'sentire', rep: ['r14b', 'r12'] });
P('r14b', 'm4', 'ได้นิดหน่อยครับ', 'daiF nitH-nɔɔiL khrapH', 'Un pochino sì', { f: 'cortese' });
P('r15', 'm4', 'ไม่ใส่ผักชีครับ', 'maiF saiL phakL-chii khrapH', 'Senza coriandolo', { f: 'neutro' });
P('r16', 'm4', 'เอาอีกจานนึงครับ', 'ao iikL caan nʉng khrapH', 'Un altro piatto (ancora uno)', { f: 'neutro' });
P('r17', 'm4', 'ทานที่นี่หรือกลับบ้านคะ', 'thaan thiiF-niiF rʉʉR klapL baanF khaH', 'Mangia qui o porta via?', { f: 'cortese', sp: 'sentire', rep: ['r17b', 'r17c'] });
P('r17b', 'm4', 'กินที่นี่ครับ', 'kin thiiF-niiF khrapH', 'Mangio qui', { f: 'cortese' });
P('r17c', 'm4', 'กลับบ้านครับ', 'klapL baanF khrapH', 'Da portare via', { f: 'cortese', c: 'Letteralmente "torno a casa". Si dice così anche se vai in hotel.' });
P('r18', 'm4', 'เช็คบิลด้วยครับ', 'chekH bin duaiF khrapH', 'Il conto, per favore', { f: 'cortese', c: 'Nei locali di strada si dice anche "kèp taŋ dûai khráp".' });
P('r19', 'm4', 'เก็บตังค์ด้วยครับ', 'kepL tang duaiF khrapH', 'Posso pagare? (street food)', { f: 'informale', c: 'Più colloquiale di "chék bin". Perfetta nei banchetti.' });
P('r20', 'm4', 'แยกจ่ายครับ', 'yɛɛkF caaiL khrapH', 'Paghiamo separatamente', { f: 'cortese' });
P('r21', 'm4', 'จ่ายรวมครับ', 'caaiL ruam khrapH', 'Paghiamo insieme', { f: 'cortese' });
P('r22', 'm4', 'อร่อยมากครับ', 'aL-rɔɔiL maakF khrapH', 'Buonissimo!', { f: 'neutro', c: 'Dillo al venditore: farai un amico. Variante entusiasta: "à-rɔ̀ɔi mâak mâak".' });
P('r23', 'm4', 'อันนี้มีอะไรบ้างครับ', 'an-niiH mii aL-rai baangF khrapH', 'Cosa c\'è dentro questo?', { f: 'neutro' });
P('r24', 'm4', 'ขอกาแฟเย็นแก้วนึงครับ', 'khɔɔR kaa-fɛɛ yen kɛɛoF nʉng khrapH', 'Un caffè freddo, per favore', { f: 'neutro', fu: ['r9'] });
P('r25', 'm4', 'รอสักครู่นะคะ', 'rɔɔ sakL-khruuF naH khaH', 'Attenda un momento', { f: 'cortese', sp: 'sentire' });
P('r26', 'm4', 'ใส่ถุงไหมคะ', 'saiL thungR maiR khaH', 'Glielo metto in una busta?', { f: 'cortese', sp: 'sentire', rep: ['s12', 'r26b'] });
P('r26b', 'm4', 'ใส่ถุงด้วยครับ', 'saiL thungR duaiF khrapH', 'Sì, in una busta', { f: 'cortese' });
P('r27', 'm4', 'อิ่มแล้วครับ', 'imL lɛɛoH khrapH', 'Sono pieno', { f: 'neutro', c: 'Per rifiutare con gentilezza altro cibo.' });

/* ───────── MODULO 5 — Shopping ───────── */
P('s1', 'm5', 'ขอดูอันนั้นหน่อยครับ', 'khɔɔR duu an-nanH nɔɔiL khrapH', 'Posso vedere quello?', { f: 'cortese' });
P('s2', 'm5', 'มีสีอื่นไหมครับ', 'mii siiR ʉʉnL maiR khrapH', 'Avete altri colori?', { f: 'neutro', rep: ['s2b'] });
P('s2b', 'm5', 'มีสีดำกับสีขาวค่ะ', 'mii siiR dam kapL siiR khaaoR khaF', 'Ci sono nero e bianco', { f: 'cortese', sp: 'sentire' });
P('s3', 'm5', 'มีไซส์ใหญ่กว่านี้ไหมครับ', 'mii sai yaiL kwaaL niiH maiR khrapH', 'Avete una taglia più grande?', { f: 'neutro' });
P('s4', 'm5', 'ลองได้ไหมครับ', 'lɔɔng daiF maiR khrapH', 'Posso provarlo?', { f: 'cortese' });
P('s5', 'm5', 'ดูเฉยๆ ครับ', 'duu chəəiR chəəiR khrapH', 'Sto solo guardando', { f: 'cortese', c: 'Perfetta quando un commesso ti segue.' });
P('s6', 'm5', 'จ่ายบัตรได้ไหมครับ', 'caaiL batL daiF maiR khrapH', 'Posso pagare con carta?', { f: 'neutro', rep: ['na6', 'na7'] });
P('s7', 'm5', 'จ่ายเงินสดครับ', 'caaiL ngən-sotL khrapH', 'Pago in contanti', { f: 'cortese' });
P('s8', 'm5', 'สแกนจ่ายได้ไหมครับ', 'saL-kɛɛn caaiL daiF maiR khrapH', 'Posso pagare con il QR?', { f: 'neutro', c: 'In Thailandia quasi tutti pagano col QR (PromptPay).' });
P('s9', 'm5', 'ไม่เอาถุงครับ', 'maiF ao thungR khrapH', 'Non serve la busta', { f: 'cortese' });
P('s10', 'm5', 'ไม่เอาใบเสร็จครับ', 'maiF ao bai-setL khrapH', 'Non serve lo scontrino', { f: 'cortese' });
P('s11', 'm5', 'อุ่นไหมคะ', 'unL maiR khaH', 'Glielo scaldo?', { f: 'cortese', sp: 'sentire', c: 'La domanda classica del 7-Eleven per toast e piatti pronti.', rep: ['s11b', 's11c'] });
P('s11b', 'm5', 'อุ่นด้วยครับ', 'unL duaiF khrapH', 'Sì, lo scaldi', { f: 'cortese' });
P('s11c', 'm5', 'ไม่ต้องครับ', 'maiF tɔɔngF khrapH', 'Non serve, grazie', { f: 'cortese', c: 'Utilissima: "non è necessario". Va bene per busta, cannuccia, scontrino…' });
P('s12', 'm5', 'ไม่ต้องใส่ถุงครับ', 'maiF tɔɔngF saiL thungR khrapH', 'Non serve la busta', { f: 'cortese' });
P('s13', 'm5', 'มีบัตรเซเว่นไหมคะ', 'mii batL see-wenF maiR khaH', 'Ha la carta 7-Eleven?', { f: 'cortese', sp: 'sentire', v: 1, c: 'Ti chiedono se hai la tessera fedeltà. Basta rispondere "mâi mii khráp".', rep: ['n3b'] });
P('s14', 'm5', 'เอาอันนี้ครับ', 'ao an-niiH khrapH', 'Prendo questo', { f: 'neutro' });

/* ───────── MODULO 6 — Hotel ───────── */
P('h1', 'm6', 'มีห้องว่างไหมครับ', 'mii hɔɔngF waangF maiR khrapH', 'Avete camere libere?', { f: 'cortese', rep: ['h1b'] });
P('h1b', 'm6', 'มีค่ะ กี่คืนคะ', 'mii khaF kiiL khʉʉn khaH', 'Sì, per quante notti?', { f: 'cortese', sp: 'sentire' });
P('h2', 'm6', 'คืนละเท่าไหร่ครับ', 'khʉʉn laH thaoF-raiL khrapH', 'Quanto costa a notte?', { f: 'neutro' });
P('h3', 'm6', 'ผมจองไว้แล้วครับ', 'phomR cɔɔng waiH lɛɛoH khrapH', 'Ho una prenotazione', { f: 'cortese', rep: ['h3b'] });
P('h3b', 'm6', 'ขอดูพาสปอร์ตหน่อยค่ะ', 'khɔɔR duu phaat-sa-pɔɔt nɔɔiL khaF', 'Posso vedere il passaporto?', { f: 'cortese', sp: 'sentire', v: 1 });
P('h4', 'm6', 'ขอเช็คเอาท์ครับ', 'khɔɔR chekH-ao khrapH', 'Vorrei fare il check-out', { f: 'cortese' });
P('h5', 'm6', 'ขอผ้าเช็ดตัวเพิ่มหน่อยครับ', 'khɔɔR phaaF-chetH-tua phəəmF nɔɔiL khrapH', 'Potrei avere altri asciugamani?', { f: 'cortese' });
P('h6', 'm6', 'รหัสไวไฟอะไรครับ', 'raH-hatL wai-fai aL-rai khrapH', 'Qual è la password del Wi-Fi?', { f: 'cortese' });
P('h7', 'm6', 'แอร์เสียครับ', 'ɛɛ siaR khrapH', 'L\'aria condizionata è rotta', { f: 'cortese', c: '"Sǐa" = rotto, guasto. Funziona per tutto: "thii-wii sǐa" (la TV è rotta).' });
P('h8', 'm6', 'น้ำไม่ร้อนครับ', 'naamH maiF rɔɔnH khrapH', 'L\'acqua calda non funziona', { f: 'cortese' });
P('h9', 'm6', 'เช็คเอาท์ช้าได้ไหมครับ', 'chekH-ao chaaH daiF maiR khrapH', 'Posso fare il check-out più tardi?', { f: 'cortese' });
P('h10', 'm6', 'ขออยู่ต่ออีกคืนนึงครับ', 'khɔɔR yuuL tɔɔL iikL khʉʉn nʉng khrapH', 'Vorrei restare un\'altra notte', { f: 'cortese' });
P('h11', 'm6', 'ช่วยทำความสะอาดห้องหน่อยครับ', 'chuaiF tham khwaam-saL-aatL hɔɔngF nɔɔiL khrapH', 'Potete pulire la camera?', { f: 'cortese', c: '"Chûai … nɔ̀ɔi" = per favore aiutami a… La struttura più utile per chiedere favori.' });
P('h12', 'm6', 'มีบริการซักผ้าไหมครับ', 'mii bɔɔ-riH-kaan sakH-phaaF maiR khrapH', 'Avete il servizio lavanderia?', { f: 'neutro' });
P('h13', 'm6', 'ขอน้ำเปล่าเพิ่มอีกสองขวดครับ', 'khɔɔR naamH-plaaoL phəəmF iikL sɔɔngR khuatL khrapH', 'Altre due bottiglie d\'acqua, per favore', { f: 'cortese' });

/* ───────── MODULO 7 — Trasporti ───────── */
P('t1', 'm7', 'ไปสยามครับ', 'pai saL-yaamR khrapH', 'Al Siam, per favore', { f: 'cortese', c: 'In taxi basta "pai + luogo + khráp".', rep: ['t1b'] });
P('t1b', 'm7', 'ขึ้นทางด่วนไหมครับ', 'khʉnF thaang-duanL maiR khrapH', 'Prendiamo l\'autostrada (a pedaggio)?', { f: 'cortese', sp: 'sentire', c: 'Se dici sì, il pedaggio lo paghi tu.' });
P('t2', 'm7', 'เปิดมิเตอร์ด้วยครับ', 'pəətL miH-təə duaiF khrapH', 'Accenda il tassametro, per favore', { f: 'cortese', v: 1 });
P('t3', 'm7', 'เลี้ยวซ้ายครับ', 'liaoH saaiH khrapH', 'Gira a sinistra', { f: 'neutro' });
P('t4', 'm7', 'เลี้ยวขวาครับ', 'liaoH khwaaR khrapH', 'Gira a destra', { f: 'neutro' });
P('t5', 'm7', 'ตรงไปครับ', 'trong pai khrapH', 'Vai dritto', { f: 'neutro' });
P('t6', 'm7', 'จอดตรงนี้ครับ', 'cɔɔtL trong-niiH khrapH', 'Si fermi qui', { f: 'cortese' });
P('t7', 'm7', 'รอตรงนี้แป๊บนึงนะครับ', 'rɔɔ trong-niiH pɛpH nʉng naH khrapH', 'Aspetta qui un attimo', { f: 'cortese' });
P('t8', 'm7', 'ไกลไหมครับ', 'klai maiR khrapH', 'È lontano?', { f: 'neutro', rep: ['t8b', 't8c'] });
P('t8b', 'm7', 'ไม่ไกล ใกล้ๆ', 'maiF klai klaiF klaiF', 'No, è vicino', { f: 'neutro', sp: 'sentire', c: 'Attenzione ai toni: "klai" (lontano, medio) e "klâi" (vicino, discendente)!' });
P('t8c', 'm7', 'ไกลนิดนึง', 'klai nitH nʉng', 'Un po\' lontano', { f: 'neutro', sp: 'sentire' });
P('t9', 'm7', 'ใช้เวลานานไหมครับ', 'chaiH wee-laa naan maiR khrapH', 'Ci vuole tanto?', { f: 'neutro' });
P('t10', 'm7', 'อยู่ไหนครับ', 'yuuL naiR khrapH', 'Dove sei?', { f: 'cortese', c: 'Il Grab ti chiamerà: lui dirà "yùu nǎi khráp?".' });
P('t11', 'm7', 'ผมรออยู่ข้างนอกครับ', 'phomR rɔɔ yuuL khaangF-nɔɔkF khrapH', 'Ti aspetto fuori', { f: 'neutro' });
P('t12', 'm7', 'ถึงแล้วครับ', 'thʉngR lɛɛoH khrapH', 'Sono arrivato', { f: 'cortese' });
P('t13', 'm7', 'กำลังไปครับ', 'kam-lang pai khrapH', 'Sto arrivando', { f: 'cortese' });
P('t14', 'm7', 'สถานีบีทีเอสอยู่ไหนครับ', 'saL-thaaR-nii bii-thii-et yuuL naiR khrapH', 'Dov\'è la stazione BTS?', { f: 'cortese' });
P('t15', 'm7', 'ไปทางไหนครับ', 'pai thaang naiR khrapH', 'Da che parte?', { f: 'cortese' });
P('t16', 'm7', 'อีกห้านาทีถึงครับ', 'iikL haaF naa-thii thʉngR khrapH', 'Arrivo tra cinque minuti', { f: 'neutro' });

/* ───────── MODULO 8 — Quotidiano ───────── */
P('e1', 'm8', 'ทำอะไรอยู่ครับ', 'tham aL-rai yuuL khrapH', 'Che stai facendo?', { f: 'amichevole', c: 'Il messaggio più comune in Thailandia per iniziare una chat.', rep: ['e1b', 'e1c'], fu: ['e7'] });
P('e1b', 'm8', 'ดูหนังอยู่', 'duu nangR yuuL', 'Sto guardando un film', { f: 'amichevole', sp: 'sentire' });
P('e1c', 'm8', 'ไม่ได้ทำอะไร ว่างๆ', 'maiF daiF tham aL-rai waangF waangF', 'Niente, sono libera', { f: 'amichevole', sp: 'sentire' });
P('e2', 'm8', 'จะไปไหนครับ', 'caL pai naiR khrapH', 'Dove vai?', { f: 'amichevole', c: 'Spesso è solo un saluto, come "dove vai di bello?".', rep: ['e2b'] });
P('e2b', 'm8', 'ไปเที่ยวครับ', 'pai thiaoF khrapH', 'Vado a fare un giro / a divertirmi', { f: 'amichevole' });
P('e3', 'm8', 'วันนี้ทำอะไรบ้างครับ', 'wan-niiH tham aL-rai baangF khrapH', 'Cosa hai fatto oggi?', { f: 'amichevole' });
P('e4', 'm8', 'วันนี้เป็นยังไงบ้างครับ', 'wan-niiH pen yang-ngai baangF khrapH', 'Com\'è andata oggi?', { f: 'amichevole', rep: ['e4b', 'e4c'] });
P('e4b', 'm8', 'เหนื่อยมาก งานเยอะ', 'nʉaiL maakF ngaan yəH', 'Stanchissima, tanto lavoro', { f: 'amichevole', sp: 'sentire', fu: ['g20'] });
P('e4c', 'm8', 'ก็ดีนะ', 'kɔɔF dii naH', 'Bene, dai', { f: 'amichevole', sp: 'sentire' });
P('e5', 'm8', 'นอนหลับสบายไหมครับ', 'nɔɔn lapL saL-baai maiR khrapH', 'Hai dormito bene?', { f: 'amichevole', tg: 'affettuoso' });
P('e6', 'm8', 'เหนื่อยไหมครับ', 'nʉaiL maiR khrapH', 'Sei stanca/o?', { f: 'amichevole' });
P('e7', 'm8', 'หิวไหมครับ', 'hiuR maiR khrapH', 'Hai fame?', { f: 'amichevole' });
P('e8', 'm8', 'ยุ่งไหมครับ', 'yungF maiR khrapH', 'Sei occupata/o?', { f: 'amichevole' });
P('e9', 'm8', 'กินอะไรอยู่ครับ', 'kin aL-rai yuuL khrapH', 'Cosa stai mangiando?', { f: 'amichevole' });
P('e10', 'm8', 'เลิกงานกี่โมงครับ', 'ləəkF ngaan kiiL moong khrapH', 'A che ora finisci di lavorare?', { f: 'amichevole', rep: ['e10b'] });
P('e10b', 'm8', 'หกโมงเย็นค่ะ', 'hokL moong yen khaF', 'Alle sei di sera', { f: 'cortese', sp: 'sentire' });
P('e11', 'm8', 'พรุ่งนี้ทำงานไหมครับ', 'phrungF-niiH tham-ngaan maiR khrapH', 'Lavori domani?', { f: 'amichevole' });
P('e12', 'm8', 'เสาร์อาทิตย์นี้ทำอะไรครับ', 'saoR aa-thitH niiH tham aL-rai khrapH', 'Cosa fai questo weekend?', { f: 'amichevole' });
P('e13', 'm8', 'วันนี้ร้อนมากครับ', 'wan-niiH rɔɔnH maakF khrapH', 'Oggi fa caldissimo', { f: 'neutro', c: 'L\'argomento universale in Thailandia.' });
P('e14', 'm8', 'ฝนตกหนักครับ', 'fonR tokL nakL khrapH', 'Piove forte', { f: 'neutro' });
P('e15', 'm8', 'ชอบทำอะไรตอนว่างครับ', 'chɔɔpF tham aL-rai tɔɔn waangF khrapH', 'Cosa ti piace fare nel tempo libero?', { f: 'amichevole' });
P('e16', 'm8', 'ผมชอบถ่ายรูปครับ', 'phomR chɔɔpF thaaiL ruupF khrapH', 'Mi piace fotografare', { f: 'neutro' });
P('e17', 'm8', 'ผมชอบขี่มอเตอร์ไซค์ครับ', 'phomR chɔɔpF khiiL mɔɔ-təə-sai khrapH', 'Mi piace andare in moto', { f: 'neutro' });
P('e18', 'm8', 'ผมเข้ายิมเกือบทุกวันครับ', 'phomR khaoF yim kʉapL thukH wan khrapH', 'Vado in palestra quasi ogni giorno', { f: 'neutro' });
P('e19', 'm8', 'ผมด้วยครับ', 'phomR duaiF khrapH', 'Anch\'io', { f: 'neutro' });
P('e20', 'm8', 'จริงเหรอครับ', 'cing rəəR khrapH', 'Davvero?', { f: 'amichevole' });
P('e21', 'm8', 'ชอบฟังเพลงแนวไหนครับ', 'chɔɔpF fang phleeng nɛɛo naiR khrapH', 'Che musica ti piace?', { f: 'amichevole' });
P('e22', 'm8', 'ที่บ้านมีกี่คนครับ', 'thiiF baanF mii kiiL khon khrapH', 'In quanti siete in famiglia?', { f: 'amichevole' });

/* ───────── MODULO 9 — Appuntamenti e relazioni ───────── */
P('d1', 'm9', 'ขอทำความรู้จักได้ไหมครับ', 'khɔɔR tham khwaam-ruuH-cakL daiF maiR khrapH', 'Posso conoscerti?', { f: 'cortese', tg: 'flirt', c: 'Educato e diretto: si capisce che ti interessa, senza essere pesante.', rep: ['d41', 'd1b'] });
P('d1b', 'm9', 'ได้ค่ะ', 'daiF khaF', 'Certo', { f: 'cortese', sp: 'lei' });
P('d2', 'm9', 'ขอไลน์หน่อยได้ไหมครับ', 'khɔɔR lai nɔɔiL daiF maiR khrapH', 'Mi dai il tuo LINE?', { f: 'amichevole', tg: 'flirt', c: 'In Thailandia si chiede il LINE, non il numero.', rep: ['d41', 'd2b'] });
P('d2b', 'm9', 'สแกนคิวอาร์เลย', 'saL-kɛɛn khiu-aa ləəi', 'Scansiona il mio QR', { f: 'informale', sp: 'lei' });
P('d3', 'm9', 'ยิ้มสวยนะครับ', 'yimH suayR naH khrapH', 'Hai un bel sorriso', { f: 'amichevole', tg: 'flirt', c: 'Complimento leggero e sicuro: funziona quasi sempre.', rep: ['d24', 'd26'] });
P('d4', 'm9', 'น่ารักจังครับ', 'naaF-rakH cang khrapH', 'Che carina!', { f: 'amichevole', tg: 'giocoso', c: '"Nâa-rák" = carino/a, adorabile. Il complimento più usato in Thailandia, anche per oggetti e animali.', rep: ['d24', 'd26'] });
P('d5', 'm9', 'สวยมากครับ', 'suayR maakF khrapH', 'Sei bellissima', { f: 'neutro', tg: 'flirt', c: 'Più intenso di "nâa-rák". Dal vivo, meglio dopo un po\' di conversazione.' });
P('d6', 'm9', 'วันนี้แต่งตัวสวยจังครับ', 'wan-niiH tɛngL-tua suayR cang khrapH', 'Oggi sei vestita benissimo', { f: 'amichevole', tg: 'flirt' });
P('d7', 'm9', 'ไปกินกาแฟกันไหมครับ', 'pai kin kaa-fɛɛ kan maiR khrapH', 'Andiamo a prendere un caffè?', { f: 'amichevole', tg: 'flirt', c: 'Il primo invito ideale: leggero, di giorno.', rep: ['d41', 'd43', 'd42'] });
P('d8', 'm9', 'ว่างวันไหนครับ', 'waangF wan naiR khrapH', 'Che giorno sei libera?', { f: 'amichevole', tg: 'amichevole', rep: ['d8b', 'd40'] });
P('d8b', 'm9', 'ว่างวันเสาร์', 'waangF wan saoR', 'Sono libera sabato', { f: 'amichevole', sp: 'lei' });
P('d9', 'm9', 'คืนนี้ว่างไหมครับ', 'khʉʉn-niiH waangF maiR khrapH', 'Sei libera stasera?', { f: 'amichevole', tg: 'flirt', rep: ['d42', 'd41'] });
P('d10', 'm9', 'ไปกินข้าวเย็นด้วยกันไหมครับ', 'pai kin khaaoF yen duaiF-kan maiR khrapH', 'Ceniamo insieme?', { f: 'amichevole', tg: 'flirt', rep: ['d41', 'd43'] });
P('d11', 'm9', 'ชอบกินอะไรครับ', 'chɔɔpF kin aL-rai khrapH', 'Cosa ti piace mangiare?', { f: 'amichevole', c: 'Perfetta per organizzare l\'appuntamento.', rep: ['d40', 'd11b'] });
P('d11b', 'm9', 'ชอบอาหารญี่ปุ่น', 'chɔɔpF aa-haanR yiiF-punL', 'Mi piace il cibo giapponese', { f: 'amichevole', sp: 'lei' });
P('d12', 'm9', 'คิดถึงนะครับ', 'khitH-thʉngR naH khrapH', 'Mi manchi', { f: 'amichevole', tg: 'affettuoso', c: 'In thai è più leggero che in italiano: si dice anche tra amici e dopo pochi giorni di frequentazione.', rep: ['d12b', 'd26'] });
P('d12b', 'm9', 'คิดถึงเหมือนกัน', 'khitH-thʉngR mʉanR-kan', 'Mi manchi anche tu', { f: 'amichevole', sp: 'lei', tg: 'affettuoso' });
P('d13', 'm9', 'คิดถึงจังเลยครับ', 'khitH-thʉngR cang ləəi khrapH', 'Mi manchi tantissimo', { f: 'amichevole', tg: 'romantico' });
P('d14', 'm9', 'เป็นห่วงนะครับ', 'pen huangL naH khrapH', 'Mi preoccupo per te / Ci tengo a te', { f: 'amichevole', tg: 'affettuoso', c: 'Molto apprezzato: mostra cura, non gelosia.' });
P('d15', 'm9', 'ถึงบ้านแล้วบอกด้วยนะครับ', 'thʉngR baanF lɛɛoH bɔɔkL duaiF naH khrapH', 'Quando arrivi a casa avvisami', { f: 'amichevole', tg: 'affettuoso', c: 'Gesto premuroso tipico dopo un appuntamento.' });
P('d16', 'm9', 'ถึงบ้านยังครับ', 'thʉngR baanF yang khrapH', 'Sei arrivata a casa?', { f: 'amichevole', tg: 'affettuoso', rep: ['d16b', 'd16c'] });
P('d16b', 'm9', 'ถึงแล้วค่ะ', 'thʉngR lɛɛoH khaF', 'Sì, sono arrivata', { f: 'cortese', sp: 'lei' });
P('d16c', 'm9', 'ยังเลย รถติด', 'yang ləəi rotH titL', 'Non ancora, c\'è traffico', { f: 'informale', sp: 'lei', c: '"Rót tìt" = traffico. La scusa più vera di Bangkok.' });
P('d17', 'm9', 'ฝันถึงผมด้วยนะครับ', 'fanR thʉngR phomR duaiF naH khrapH', 'Sognami', { f: 'amichevole', tg: 'romantico', c: 'Dolce e un po\' scherzoso. Solo quando c\'è già feeling.', rep: ['d26', 'd22'] });
P('d18', 'm9', 'ตื่นยังครับ', 'tʉʉnL yang khrapH', 'Sei sveglia?', { f: 'amichevole', tg: 'affettuoso', c: 'Tipico messaggio del mattino.' });
P('d19', 'm9', 'ชอบคุณนะครับ', 'chɔɔpF khun naH khrapH', 'Mi piaci', { f: 'neutro', tg: 'romantico', c: 'Dichiarazione chiara ma non pesante. Molto più adatta di "rák" all\'inizio.', rep: ['d24', 'd19b'] });
P('d19b', 'm9', 'จริงเหรอ', 'cing rəəR', 'Davvero?', { f: 'amichevole', sp: 'lei' });
P('d20', 'm9', 'รักนะครับ', 'rakH naH khrapH', 'Ti amo / Ti voglio bene', { f: 'amichevole', tg: 'coppia', c: 'Solo in una relazione. Detto troppo presto sembra poco sincero ("pàak wǎan").' });
P('d21', 'm9', 'ขี้โม้', 'khiiF-mooH', 'Fanfarone! / Esageri!', { f: 'informale', sp: 'lei', tg: 'giocoso', c: 'Se te lo dice ridendo, sta giocando con te: è un buon segno.' });
P('d22', 'm9', 'บ้าเหรอ', 'baaF rəəR', 'Sei matto?', { f: 'informale', sp: 'lei', tg: 'giocoso', c: 'Tra amici o flirtando è scherzoso. Dipende tutto dal tono e dal sorriso.' });
P('d23', 'm9', 'ล้อเล่นน่าครับ', 'lɔɔH-lenF naaF khrapH', 'Sto scherzando, dai!', { f: 'informale', tg: 'giocoso' });
P('d24', 'm9', 'เขินนะ', 'khəənR naH', 'Mi fai arrossire', { f: 'informale', sp: 'lei', tg: 'giocoso', c: '"Khə̌ən" = imbarazzo timido e contento. Ottimo segnale!' });
P('d25', 'm9', 'หล่อจัง', 'lɔɔL cang', 'Che bello sei!', { f: 'informale', sp: 'lei', tg: 'flirt', c: '"Lɔ̀ɔ" = bello (per un uomo). Rispondi con modestia e un sorriso.' });
P('d26', 'm9', 'ปากหวาน', 'paakL waanR', 'Sei un adulatore (lett. "bocca dolce")', { f: 'informale', sp: 'lei', tg: 'giocoso', c: 'Ti sta dicendo che i complimenti sono troppi… ma spesso le fa piacere.', rep: ['d27'] });
P('d27', 'm9', 'พูดจริงนะครับ', 'phuutF cing naH khrapH', 'Dico sul serio', { f: 'amichevole', tg: 'flirt' });
P('d28', 'm9', 'ขอโทษนะ ผมไม่ได้ตั้งใจครับ', 'khɔɔR-thootF naH phomR maiF daiF tangF-cai khrapH', 'Scusa, non l\'ho fatto apposta', { f: 'amichevole', tg: 'coppia' });
P('d29', 'm9', 'เข้าใจผิดแล้วครับ', 'khaoF-cai phitL lɛɛoH khrapH', 'Hai frainteso / È un malinteso', { f: 'neutro', c: 'Detto con calma e "ná" alla fine: "khâo-cai phìt lɛ́ɛo ná".' });
P('d30', 'm9', 'อย่าโกรธนะครับ', 'yaaL krootL naH khrapH', 'Non arrabbiarti', { f: 'amichevole', tg: 'coppia' });
P('d31', 'm9', 'งอนเหรอครับ', 'ngɔɔn rəəR khrapH', 'Ti sei offesa? (mi tieni il broncio?)', { f: 'informale', tg: 'coppia', c: '"Ngɔɔn" = fare l\'offesa per farsi coccolare. Concetto tipicamente thai: rispondi con dolcezza, non con logica.' });
P('d32', 'm9', 'ค่อยๆ เป็นค่อยๆ ไปนะครับ', 'khɔɔiF khɔɔiF pen khɔɔiF khɔɔiF pai naH khrapH', 'Andiamo piano, passo dopo passo', { f: 'amichevole', tg: 'affettuoso', c: 'Per mettere un limite in modo gentile, o rassicurare che non c\'è fretta.' });
P('d33', 'm9', 'ไม่ต้องรีบนะครับ', 'maiF tɔɔngF riipF naH khrapH', 'Non c\'è fretta', { f: 'amichevole' });
P('d34', 'm9', 'อยากเจออีกครับ', 'yaakL cəə iikL khrapH', 'Voglio rivederti', { f: 'amichevole', tg: 'flirt', rep: ['d41', 'd12b'] });
P('d35', 'm9', 'มีแฟนยังครับ', 'mii fɛɛn yang khrapH', 'Sei fidanzata?', { f: 'informale', tg: 'flirt', c: 'Diretta ma comune in Thailandia. Lett. "hai già un fidanzato?".', rep: ['d36', 'd35b'] });
P('d35b', 'm9', 'มีแล้ว', 'mii lɛɛoH', 'Sì, ce l\'ho', { f: 'neutro', sp: 'lei' });
P('d36', 'm9', 'ยังโสดครับ', 'yang sootL khrapH', 'Sono single', { f: 'neutro' });
P('d37', 'm9', 'ตัวเอง', 'tua-eeng', 'Amore (lett. "te stesso"): vezzeggiativo di coppia', { f: 'informale', tg: 'coppia', c: 'Le coppie si chiamano "tua-eeng". Usalo solo in una relazione.' });
P('d38', 'm9', 'ที่รัก', 'thiiF-rakH', 'Tesoro / Amore', { f: 'neutro', tg: 'coppia' });
P('d39', 'm9', 'ดึกแล้ว นอนได้แล้วนะครับ', 'dʉkL lɛɛoH nɔɔn daiF lɛɛoH naH khrapH', 'È tardi, vai a dormire', { f: 'amichevole', tg: 'affettuoso' });
P('d40', 'm9', 'แล้วแต่', 'lɛɛoH-tɛɛL', 'Come vuoi tu / Decidi tu', { f: 'neutro', sp: 'lei', c: 'Risposta frequentissima. Spesso significa "proponi tu qualcosa".' });
P('d41', 'm9', 'ได้สิ', 'daiF siL', 'Certo!', { f: 'amichevole', sp: 'lei' });
P('d42', 'm9', 'ไม่ว่างอะ', 'maiF waangF aL', 'Non sono libera', { f: 'informale', sp: 'lei', fu: ['d8'] });
P('d43', 'm9', 'ไว้วันหลังนะ', 'waiH wan langR naH', 'Magari un\'altra volta', { f: 'amichevole', sp: 'lei', c: 'Può essere sincero o un "no" gentile. Se lo ripete spesso, rallenta.' });
P('d44', 'm9', 'ห้าห้าห้า', 'haaF haaF haaF', '"555" = ahahah', { f: 'informale', sp: 'sentire', c: 'Nei messaggi "555" significa risata, perché 5 si dice "hâa".' });
P('d45', 'm9', 'คุณทำให้ผมยิ้มได้ทุกวันครับ', 'khun tham haiF phomR yimH daiF thukH wan khrapH', 'Mi fai sorridere ogni giorno', { f: 'neutro', tg: 'romantico' });
P('d46', 'm9', 'อยู่ด้วยแล้วมีความสุขครับ', 'yuuL duaiF lɛɛoH mii khwaam-sukL khrapH', 'Quando sono con te sono felice', { f: 'neutro', tg: 'romantico' });
P('d47', 'm9', 'เราคิดยังไงกับเรื่องของเราครับ', 'rao khitH yang-ngai kapL rʉangF khɔɔngR rao khrapH', 'Cosa pensi di noi due?', { f: 'neutro', tg: 'coppia', v: 1, c: 'Per parlare di aspettative. Tema delicato: meglio a voce, con calma.' });
P('d48', 'm9', 'จ้า', 'caaF', 'Sì (dolce, informale)', { f: 'informale', sp: 'lei', c: 'Un "sì" affettuoso. Le ragazze lo usano molto in chat.' });
P('d49', 'm9', 'ไม่รู้สิ', 'maiF ruuH siL', 'Mah, non so…', { f: 'informale', sp: 'lei' });
P('d50', 'm9', 'ส่งข้อความเสียงมาหน่อยครับ', 'songL khɔɔF-khwaam siangR maa nɔɔiL khrapH', 'Mandami un messaggio vocale', { f: 'amichevole', tg: 'affettuoso' });
P('d51', 'm9', 'อยากได้ยินเสียงครับ', 'yaakL daiF-yin siangR khrapH', 'Voglio sentire la tua voce', { f: 'amichevole', tg: 'romantico' });

/* ───────── MODULO 10 — Emergenze ───────── */
P('x1', 'm10', 'ช่วยด้วยครับ', 'chuaiF duaiF khrapH', 'Aiuto!', { f: 'neutro' });
P('x2', 'm10', 'ไม่สบายครับ', 'maiF saL-baai khrapH', 'Non sto bene', { f: 'neutro' });
P('x3', 'm10', 'ต้องไปหาหมอครับ', 'tɔɔngF pai haaR mɔɔR khrapH', 'Devo andare dal medico', { f: 'neutro' });
P('x4', 'm10', 'โรงพยาบาลอยู่ที่ไหนครับ', 'roong-phaH-yaa-baan yuuL thiiF-naiR khrapH', 'Dov\'è l\'ospedale?', { f: 'neutro' });
P('x5', 'm10', 'ร้านขายยาอยู่ไหนครับ', 'raanH khaaiR yaa yuuL naiR khrapH', 'Dov\'è la farmacia?', { f: 'neutro' });
P('x6', 'm10', 'ผมเป็นหอบหืดครับ', 'phomR pen hɔɔpL-hʉʉtL khrapH', 'Ho l\'asma', { f: 'neutro' });
P('x7', 'm10', 'ผมแพ้ถั่วครับ', 'phomR phɛɛH thuaL khrapH', 'Sono allergico alle arachidi', { f: 'neutro', c: '"Phɛ́ɛ + cosa" = allergico a… Esempi: "phɛ́ɛ kûng" (gamberi), "phɛ́ɛ yaa" (farmaci).' });
P('x8', 'm10', 'ปวดหัวครับ', 'puatL huaR khrapH', 'Ho mal di testa', { f: 'neutro' });
P('x9', 'm10', 'ปวดท้องครับ', 'puatL thɔɔngH khrapH', 'Ho mal di pancia', { f: 'neutro' });
P('x10', 'm10', 'โทรศัพท์หายครับ', 'thoo-raH-sapL haaiR khrapH', 'Ho perso il telefono', { f: 'neutro', c: '"Hǎai" = sparito, perso. Vale per ogni oggetto.' });
P('x11', 'm10', 'กระเป๋าตังค์หายครับ', 'kraL-paoR tang haaiR khrapH', 'Ho perso il portafoglio', { f: 'neutro' });
P('x12', 'm10', 'พาสปอร์ตหายครับ', 'phaat-sa-pɔɔt haaiR khrapH', 'Ho perso il passaporto', { f: 'neutro', v: 1 });
P('x13', 'm10', 'ช่วยเรียกรถพยาบาลหน่อยครับ', 'chuaiF riakF rotH-phaH-yaa-baan nɔɔiL khrapH', 'Chiamate un\'ambulanza, per favore', { f: 'neutro', c: 'Numero emergenze sanitarie in Thailandia: 1669. Polizia turistica: 1155.' });
P('x14', 'm10', 'ช่วยเรียกตำรวจหน่อยครับ', 'chuaiF riakF tam-ruatL nɔɔiL khrapH', 'Chiamate la polizia, per favore', { f: 'neutro' });
P('x15', 'm10', 'ไม่เข้าใจครับ', 'maiF khaoF-cai khrapH', 'Non capisco', { f: 'cortese', fu: ['x17'] });
P('x16', 'm10', 'พูดอีกทีได้ไหมครับ', 'phuutF iikL thii daiF maiR khrapH', 'Puoi ripetere?', { f: 'neutro' });
P('x17', 'm10', 'พูดช้าๆ หน่อยได้ไหมครับ', 'phuutF chaaH chaaH nɔɔiL daiF maiR khrapH', 'Puoi parlare più lentamente?', { f: 'neutro' });
P('x18', 'm10', 'แปลว่าอะไรครับ', 'plɛɛ waaF aL-rai khrapH', 'Cosa significa?', { f: 'neutro' });
P('x19', 'm10', 'ภาษาไทยพูดว่าอะไรครับ', 'phaa-saaR thai phuutF waaF aL-rai khrapH', 'Come si dice in thai?', { f: 'neutro', c: 'Indica l\'oggetto e chiedi. Il modo più veloce per imparare.' });
P('x20', 'm10', 'อะไรนะครับ', 'aL-rai naH khrapH', 'Come? Cosa hai detto?', { f: 'amichevole' });
P('x21', 'm10', 'มียาแก้ปวดไหมครับ', 'mii yaa kɛɛF puatL maiR khrapH', 'Avete un antidolorifico?', { f: 'neutro' });

/* ───────── MODULO 11 — Capire i nativi ───────── */
P('na1', 'm11', 'นะ', 'naH', '"ná": ammorbidisce, "eh / ok?"', { f: 'neutro', c: 'Rende la frase più gentile o affettuosa. Senza "ná" alcune frasi sembrano ordini.' });
P('na2', 'm11', 'เหรอ', 'rəəR', 'Ah sì? / Davvero?', { f: 'informale' });
P('na3', 'm11', 'อ๋อ', 'ɔɔR', 'Ah, ho capito!', { f: 'informale', c: 'Quando finalmente capisci qualcosa. Ascendente e allungato: "ɔ̌ɔɔɔ".' });
P('na4', 'm11', 'ใช่ครับ', 'chaiF khrapH', 'Sì, esatto', { f: 'neutro' });
P('na5', 'm11', 'ไม่ใช่ครับ', 'maiF chaiF khrapH', 'No, non è così', { f: 'neutro' });
P('na6', 'm11', 'ได้ครับ', 'daiF khrapH', 'Si può / Ok', { f: 'neutro', c: 'Il "sì" più pratico: risponde alle domande con "… dâai mǎi?".' });
P('na7', 'm11', 'ไม่ได้ครับ', 'maiF daiF khrapH', 'Non si può', { f: 'neutro' });
P('na8', 'm11', 'เดี๋ยวก่อนครับ', 'diaoR kɔɔnL khrapH', 'Aspetta un attimo', { f: 'informale' });
P('na9', 'm11', 'แป๊บนึงครับ', 'pɛpH nʉng khrapH', 'Un attimo', { f: 'informale' });
P('na10', 'm11', 'เป็นไงบ้างครับ', 'pen ngai baangF khrapH', 'Come va?', { f: 'informale', c: 'Versione accorciata di "pen yang-ngai bâang". Tra amici.', rep: ['g9c', 'e4c'] });
P('na11', 'm11', 'ก็ได้ครับ', 'kɔɔF daiF khrapH', 'Va bene (anche così)', { f: 'neutro', c: 'Accettazione un po\' rassegnata: "ok, se proprio".' });
P('na12', 'm11', 'จริงดิครับ', 'cing diL khrapH', 'Ma dai, davvero!', { f: 'informale' });
P('na13', 'm11', 'สบายๆครับ', 'saL-baai saL-baai khrapH', 'Tranquillo, rilassato', { f: 'informale', c: 'Filosofia thai in due parole.' });
P('na14', 'm11', 'แบบ…', 'bɛɛpL', '"Tipo…" (riempitivo)', { f: 'informale', c: 'Lo senti in ogni frase dei giovani, esattamente come "tipo" in italiano.' });
P('na15', 'm11', 'เนี่ย', 'niaF', '"Questo qui / ecco" (riempitivo)', { f: 'informale' });
P('na16', 'm11', 'งั้นก็ได้ครับ', 'nganH kɔɔF daiF khrapH', 'Allora va bene', { f: 'informale' });
P('na17', 'm11', 'ไม่เป็นไรหรอกครับ', 'maiF pen rai rɔɔkL khrapH', 'Ma figurati, non fa niente', { f: 'amichevole' });
P('na18', 'm11', 'เข้าใจไหม', 'khaoF-cai maiR', 'Hai capito?', { f: 'neutro', sp: 'sentire', rep: ['na19', 'x15'] });
P('na19', 'm11', 'เข้าใจแล้วครับ', 'khaoF-cai lɛɛoH khrapH', 'Ho capito', { f: 'neutro' });
P('na20', 'm11', 'โอเคครับ', 'oo-khee khrapH', 'Ok', { f: 'neutro' });
P('na21', 'm11', 'ไม่แน่ใจครับ', 'maiF nɛɛF-cai khrapH', 'Non sono sicuro', { f: 'neutro' });
P('na22', 'm11', 'เดี๋ยวค่อยว่ากันครับ', 'diaoR khɔɔiF waaF kan khrapH', 'Ne riparliamo dopo', { f: 'informale' });
