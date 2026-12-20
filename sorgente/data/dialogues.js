/* Sawatdee — dialoghi ramificati (scritti a mano, NON generati dall'IA in tempo reale).
   Ogni nodo: npc = varianti della battuta [thai, romanizzazione, italiano] (o id di un'espressione);
   o = risposte possibili: t = [thai, rom, it] o id; q = 2 naturale, 1 accettabile, 0 sbagliata; fb = spiegazione; n = nodo successivo.
   end = fine conversazione. */
SW.dialogues = [];
SW.D = function (d) { SW.dialogues.push(d); };
const D = SW.D;

D({ id: 'vicina', title: 'Saluti con la vicina', who: 'Fai', role: 'Vicina di condominio, 40 anni, gentile', g: 'f', voice: 'airy', place: 'Ascensore del condominio, mattina', lvl: 1, mins: 1,
  nodes: {
    s: { npc: [['สวัสดีค่ะ', 'saL-watL-dii khaF', 'Buongiorno!'], ['หวัดดีค่ะ', 'watL-dii khaF', 'Ciao!']],
      o: [{ t: 'g1', q: 2, fb: 'Perfetto: saluto cortese con la particella maschile.', n: 'a' },
          { t: 'g2', q: 0, fb: '"khâ" è la particella femminile. Tu usa "khráp".', n: 's' },
          { t: 'g11', q: 0, fb: 'Hai detto "grazie", ma lei ti ha salutato.', n: 's' }] },
    a: { npc: [['สบายดีไหมคะ', 'saL-baai dii maiR khaH', 'Come sta?']],
      o: [{ t: 'g9', q: 2, fb: 'Giusto.', n: 'b' },
          { t: ['สบายดีครับ แล้วคุณล่ะครับ', 'saL-baai dii khrapH lɛɛoH khun laF khrapH', 'Bene, e lei?'], q: 2, fb: 'Ottimo, hai rimandato la domanda: la conversazione continua.', n: 'b2' },
          { t: 'x2', q: 1, fb: 'Corretto se stai male: lei si preoccuperà.', n: 'sick' }] },
    b: { npc: [['กินข้าวหรือยังคะ', 'kin khaaoF rʉʉR yang khaH', 'Ha già mangiato?']],
      o: [{ t: 'g22', q: 2, fb: 'Naturale.', n: 'end' }, { t: 'g23', q: 2, fb: 'Naturale e informale.', n: 'end2' }, { t: 'g13', q: 0, fb: '"Mâi pen rai" non risponde alla domanda.', n: 'b' }] },
    b2: { npc: [['สบายดีค่ะ วันนี้ร้อนนะคะ', 'saL-baai dii khaF wan-niiH rɔɔnH naH khaH', 'Bene. Oggi fa caldo, eh?']],
      o: [{ t: ['ร้อนมากครับ', 'rɔɔnH maakF khrapH', 'Caldissimo'], q: 2, fb: 'Bravo, hai seguito il discorso sul tempo.', n: 'end' }, { t: 'na4', q: 1, fb: 'Va bene, ma un po\' secco.', n: 'end' }, { t: 'x15', q: 1, fb: 'Onesto! Lei dirà "rɔ́ɔn" (caldo) con un gesto.', n: 'end' }] },
    sick: { npc: [['เป็นอะไรคะ ไปหาหมอไหม', 'pen aL-rai khaH pai haaR mɔɔR maiR', 'Cos\'ha? Va dal medico?']],
      o: [{ t: ['ไม่เป็นไรครับ แค่เหนื่อย', 'maiF pen rai khrapH khɛɛF nʉaiL', 'Niente, sono solo stanco'], q: 2, fb: 'Perfetto: "khɛ̂ɛ" = solo.', n: 'end' }, { t: 'x8', q: 2, fb: 'Chiaro.', n: 'end' }] },
    end: { npc: [['ดูแลตัวเองนะคะ แล้วเจอกันค่ะ', 'duu-lɛɛ tua-eeng naH khaH lɛɛoH cəə kan khaF', 'Abbia cura di sé, a presto!']], end: true },
    end2: { npc: [['อ้าว ไปกินข้าวก่อนนะคะ แล้วเจอกันค่ะ', 'aaoF pai kin khaaoF kɔɔnL naH khaH lɛɛoH cəə kan khaF', 'Oh! Vada a mangiare, allora. A presto!']], end: true }
  } });

D({ id: 'caffe', title: 'Al bar: ordina un caffè', who: 'Nam', role: 'Barista, 25 anni, sorridente', g: 'f', voice: 'airy', place: 'Caffetteria a Ari', lvl: 1, mins: 1,
  nodes: {
    s: { npc: [['สวัสดีค่ะ รับอะไรดีคะ', 'saL-watL-dii khaF rapH aL-rai dii khaH', 'Ciao, cosa prendi?']],
      o: [{ t: 'r24', q: 2, fb: 'Perfetto: "khɔ̌ɔ + cosa + quantità".', n: 'a' },
          { t: ['ขออเมริกาโน่ร้อนครับ', 'khɔɔR a-mee-riH-kaa-noo rɔɔnH khrapH', 'Un americano caldo, per favore'], q: 2, fb: 'Ottimo.', n: 'b' },
          { t: 'r5', q: 1, fb: 'Va bene! Lei ti consiglierà qualcosa.', n: 'rec' }] },
    rec: { npc: [['ลาเต้เย็นขายดีค่ะ', 'laa-teeF yen khaaiR dii khaF', 'Il latte freddo va molto']],
      o: [{ t: 'r4', q: 2, fb: 'Semplice e naturale.', n: 'a' }, { t: 'na11', q: 1, fb: 'Accettabile, un po\' rassegnato.', n: 'a' }] },
    a: { npc: [['หวานปกติไหมคะ', 'waanR paL-kaL-tiL maiR khaH', 'Dolcezza normale?'], ['เอาหวานเท่าไหร่คะ', 'ao waanR thaoF-raiL khaH', 'Quanto dolce lo vuoi?']],
      o: [{ t: 'r9', q: 2, fb: 'Saggio: il "normale" thai è molto dolce.', n: 'b' }, { t: 'r10', q: 2, fb: 'Chiaro.', n: 'b' }, { t: 'r11', q: 0, fb: '"Mâi phèt" significa non piccante! Per lo zucchero: "wǎan".', n: 'a' }] },
    b: { npc: [['ทานที่นี่หรือรับกลับบ้านคะ', 'thaan thiiF-niiF rʉʉR rapH klapL baanF khaH', 'Qui o da portare via?']],
      o: [{ t: 'r17b', q: 2, fb: 'Bene.', n: 'c' }, { t: 'r17c', q: 2, fb: 'Bene: "klàp bâan" = da asporto.', n: 'c' }, { t: 'x16', q: 1, fb: 'Va benissimo chiedere di ripetere.', n: 'b' }] },
    c: { npc: [['ทั้งหมดแปดสิบห้าบาทค่ะ', 'thangH-motL pɛɛtL-sipL-haaF baatL khaF', 'In tutto 85 baht']],
      o: [{ t: 's8', q: 2, fb: 'Naturale: in Thailandia si paga col QR.', n: 'end' }, { t: 's7', q: 2, fb: 'Bene.', n: 'end' }, { t: 'n4', q: 0, fb: 'Al bar non si tratta sul prezzo.', n: 'c' }] },
    end: { npc: [['ขอบคุณค่ะ รอสักครู่นะคะ', 'khɔɔpL-khun khaF rɔɔ sakL-khruuF naH khaH', 'Grazie, attenda un momento']], end: true }
  } });

D({ id: 'streetfood', title: 'Street food: pad kra pao', who: 'Lung Chai', role: 'Venditore di strada, 60 anni, scherzoso', g: 'm', voice: 'rounded', place: 'Banchetto a Sukhumvit Soi 38', lvl: 1, mins: 2,
  nodes: {
    s: { npc: [['เอาอะไรครับ', 'ao aL-rai khrapH', 'Cosa vuoi?']],
      o: [{ t: ['ผัดกะเพราหมูสับ ไข่ดาวด้วยครับ', 'phatL kaL-phrao muuR sapL khaiL-daao duaiF khrapH', 'Pad kra pao di maiale tritato, con uovo fritto'], q: 2, fb: 'L\'ordine più thai che esista!', n: 'a' },
          { t: 'r4', q: 1, fb: 'Funziona se indichi il piatto.', n: 'a' },
          { t: 'g15', q: 0, fb: 'Lo hai solo chiamato: ora ordina!', n: 's' }] },
    a: { npc: [['เผ็ดไหม', 'phetL maiR', 'Piccante?'], ['กินเผ็ดได้ไหม', 'kin phetL daiF maiR', 'Riesci col piccante?']],
      o: [{ t: 'r12', q: 2, fb: 'Prudente e naturale.', n: 'b' }, { t: 'r13', q: 2, fb: 'Coraggioso! Lui riderà.', n: 'hot' }, { t: 'r11', q: 2, fb: 'Chiaro.', n: 'b' }] },
    hot: { npc: [['เผ็ดๆ เลยนะ ฝรั่งกินไหวเหรอ', 'phetL phetL ləəi naH faL-rangL kin waiR rəəR', 'Proprio piccante? Uno straniero ce la fa?']],
      o: [{ t: ['ไหวครับ สบายมาก', 'waiR khrapH saL-baai maakF', 'Ce la faccio, tranquillo'], q: 2, fb: '"Wǎi" = farcela. Risposta simpatica.', n: 'b' }, { t: 'r12', q: 1, fb: 'Saggio ripensamento 😄', n: 'b' }] },
    b: { npc: [['กินที่นี่หรือใส่ถุง', 'kin thiiF-niiF rʉʉR saiL thungR', 'Mangi qui o nella busta?']],
      o: [{ t: 'r17b', q: 2, fb: 'Bene.', n: 'c' }, { t: 'r17c', q: 2, fb: 'Bene.', n: 'c' }, { t: 'x20', q: 1, fb: 'Chiedere "come?" è normale.', n: 'b' }] },
    c: { npc: [['ห้าสิบบาทครับ', 'haaF-sipL baatL khrapH', '50 baht'], ['หกสิบครับ', 'hokL-sipL khrapH', '60']],
      o: [{ t: ['อร่อยมากครับ ขอบคุณครับ', 'aL-rɔɔiL maakF khrapH khɔɔpL-khun khrapH', 'Buonissimo, grazie!'], q: 2, fb: 'Il venditore sarà felicissimo.', n: 'end' }, { t: 's7', q: 1, fb: 'Corretto, anche se ovvio al banchetto.', n: 'end' }] },
    end: { npc: [['ขอบคุณครับ มาอีกนะ', 'khɔɔpL-khun khrapH maa iikL naH', 'Grazie, torna ancora!']], end: true }
  } });

D({ id: 'seven', title: 'Al 7-Eleven', who: 'Cassiera', role: 'Cassiera, 20 anni, velocissima', g: 'f', voice: 'glassy', place: '7-Eleven vicino al BTS', lvl: 1, mins: 1,
  nodes: {
    s: { npc: [['สวัสดีค่ะ อุ่นไหมคะ', 'saL-watL-dii khaF unL maiR khaH', 'Buongiorno, glielo scaldo?']],
      o: [{ t: 's11b', q: 2, fb: 'Giusto: il toast va scaldato.', n: 'a' }, { t: 's11c', q: 2, fb: 'Perfetto.', n: 'a' }, { t: 'g1', q: 1, fb: 'Saluto gentile, ma lei aspetta una risposta alla domanda.', n: 's' }] },
    a: { npc: [['มีบัตรออลล์เมมเบอร์ไหมคะ', 'mii batL ɔɔl mem-bəə maiR khaH', 'Ha la carta ALL Member?']],
      o: [{ t: ['ไม่มีครับ', 'maiF mii khrapH', 'No, non ce l\'ho'], q: 2, fb: 'Esatto.', n: 'b' }, { t: 'x15', q: 1, fb: 'Onesto. Lei ripeterà "bàt" (carta).', n: 'a' }] },
    b: { npc: [['ทั้งหมดหกสิบเก้าบาทค่ะ', 'thangH-motL hokL-sipL-kaaoF baatL khaF', 'In tutto 69 baht'], ['ทั้งหมดเจ็ดสิบสี่บาทค่ะ', 'thangH-motL cetL-sipL-siiL baatL khaF', 'In tutto 74 baht']],
      o: [{ t: 's8', q: 2, fb: 'Pratico.', n: 'c' }, { t: 's7', q: 2, fb: 'Bene.', n: 'c' }] },
    c: { npc: [['รับถุงไหมคะ', 'rapH thungR maiR khaH', 'Vuole la busta?']],
      o: [{ t: 's9', q: 2, fb: 'Perfetto e ecologico.', n: 'end' }, { t: 'r26b', q: 2, fb: 'Bene.', n: 'end' }, { t: 's11b', q: 0, fb: 'Quello è "scaldalo". Lei chiedeva della busta ("thǔng").', n: 'c' }] },
    end: { npc: [['ขอบคุณค่ะ', 'khɔɔpL-khun khaF', 'Grazie']], end: true }
  } });

D({ id: 'ristorante', title: 'Ristorante: tavolo, ordine e conto', who: 'Mai', role: 'Cameriera, 30 anni, professionale', g: 'f', voice: 'airy', place: 'Ristorante thai a Thonglor', lvl: 1, mins: 3,
  nodes: {
    s: { npc: [['สวัสดีค่ะ กี่ท่านคะ', 'saL-watL-dii khaF kiiL thanF khaH', 'Buonasera, quante persone?']],
      o: [{ t: 'r1', q: 2, fb: 'Perfetto.', n: 'a' }, { t: ['คนเดียวครับ', 'khon diao khrapH', 'Solo io'], q: 2, fb: 'Bene: "khon diao" = una persona.', n: 'a' }, { t: 'n1', q: 0, fb: 'Hai chiesto il prezzo: lei voleva sapere quanti siete.', n: 's' }] },
    a: { npc: [['เชิญทางนี้ค่ะ รับอะไรดีคะ', 'chəən thaang niiH khaF rapH aL-rai dii khaH', 'Da questa parte. Cosa prendete?']],
      o: [{ t: 'r2', q: 2, fb: 'Sempre utile.', n: 'menu' }, { t: 'r5', q: 2, fb: 'Ottimo per scoprire piatti nuovi.', n: 'rec' }] },
    menu: { npc: [['นี่ค่ะ เมนู', 'niiF khaF mee-nuu', 'Ecco il menù']],
      o: [{ t: 'r4', q: 2, fb: 'Indicando il piatto, funziona sempre.', n: 'spicy' }, { t: 'r23', q: 1, fb: 'Domanda utile: lei ti spiegherà gli ingredienti.', n: 'rec' }] },
    rec: { npc: [['ต้มยำกุ้งอร่อยค่ะ ลูกค้าชอบมาก', 'tomF-yam kungF aL-rɔɔiL khaF luukF-khaaH chɔɔpF maakF', 'Il tom yum di gamberi è buono, i clienti lo adorano']],
      o: [{ t: ['เอาอันนั้นครับ', 'ao an-nanH khrapH', 'Prendo quello'], q: 2, fb: 'Naturale.', n: 'spicy' }, { t: 'x7', q: 1, fb: 'Utile se sei allergico: lei suggerirà altro.', n: 'spicy' }] },
    spicy: { npc: [['เผ็ดได้ไหมคะ', 'phetL daiF maiR khaH', 'Va bene piccante?']],
      o: [{ t: 'r14b', q: 2, fb: 'Naturale.', n: 'drink' }, { t: 'r11', q: 2, fb: 'Chiaro.', n: 'drink' }, { t: 'r13', q: 2, fb: 'Da vero intenditore.', n: 'drink' }] },
    drink: { npc: [['ดื่มอะไรดีคะ', 'dʉʉmL aL-rai dii khaH', 'Da bere?']],
      o: [{ t: 'r6', q: 2, fb: 'Perfetto.', n: 'later' }, { t: ['ขอเบียร์ขวดนึงครับ', 'khɔɔR bia khuatL nʉng khrapH', 'Una birra, per favore'], q: 2, fb: 'Bene.', n: 'later' }] },
    later: { npc: [['อาหารเป็นยังไงบ้างคะ', 'aa-haanR pen yang-ngai baangF khaH', 'Com\'è il cibo?']],
      o: [{ t: 'r22', q: 2, fb: 'La risposta che tutti vogliono sentire.', n: 'bill' }, { t: ['เผ็ดไปหน่อยครับ แต่อร่อย', 'phetL pai nɔɔiL khrapH tɛɛL aL-rɔɔiL', 'Un po\' troppo piccante, ma buono'], q: 2, fb: 'Onesto e gentile: "tɛ̀ɛ" = ma.', n: 'bill' }] },
    bill: { npc: [['รับอะไรเพิ่มไหมคะ', 'rapH aL-rai phəəmF maiR khaH', 'Desiderate altro?']],
      o: [{ t: 'r18', q: 2, fb: 'Perfetto.', n: 'pay' }, { t: 'r27', q: 1, fb: 'Lei capirà che hai finito, poi chiedi il conto.', n: 'pay' }] },
    pay: { npc: [['จ่ายรวมหรือแยกคะ', 'caaiL ruam rʉʉR yɛɛkF khaH', 'Pagate insieme o separati?']],
      o: [{ t: 'r21', q: 2, fb: 'Bene.', n: 'end' }, { t: 'r20', q: 2, fb: 'Bene.', n: 'end' }] },
    end: { npc: [['ทั้งหมดสี่ร้อยสามสิบบาทค่ะ ขอบคุณค่ะ', 'thangH-motL siiL-rɔɔiH-saamR-sipL baatL khaF khɔɔpL-khun khaF', 'In tutto 430 baht, grazie']], end: true }
  } });

D({ id: 'taxi', title: 'In taxi col tassametro', who: 'Somchai', role: 'Tassista, 50 anni, chiacchierone', g: 'm', voice: 'rounded', place: 'Taxi rosa a Silom', lvl: 2, mins: 3,
  nodes: {
    s: { npc: [['ไปไหนครับ', 'pai naiR khrapH', 'Dove andiamo?']],
      o: [{ t: 't1', q: 2, fb: 'Perfetto: "pai + luogo".', n: 'a' }, { t: ['ไปอโศกครับ', 'pai aL-sookL khrapH', 'Ad Asok'], q: 2, fb: 'Perfetto.', n: 'a' }, { t: 'e2', q: 0, fb: 'Hai chiesto a lui dove va!', n: 's' }] },
    a: { npc: [['สามร้อยบาทครับ', 'saamR-rɔɔiH baatL khrapH', '300 baht (prezzo fisso)'], ['ไม่กดมิเตอร์นะ สองร้อยห้าสิบ', 'maiF kotL miH-təə naH sɔɔngR-rɔɔiH-haaF-sipL', 'Niente tassametro, 250']],
      o: [{ t: 't2', q: 2, fb: 'Giusto: a Bangkok il tassametro è obbligatorio.', n: 'b' }, { t: 'n5', q: 1, fb: 'Corretto, ma meglio chiedere direttamente il tassametro.', n: 'b' }, { t: 'na6', q: 0, fb: 'Hai accettato un prezzo gonfiato!', n: 'b' }] },
    b: { npc: [['ได้ครับ ขึ้นทางด่วนไหม', 'daiF khrapH khʉnF thaang-duanL maiR', 'Ok. Prendiamo l\'autostrada?']],
      o: [{ t: ['ไม่ขึ้นครับ', 'maiF khʉnF khrapH', 'No, niente autostrada'], q: 2, fb: 'Bene: risparmi il pedaggio.', n: 'c' }, { t: ['ขึ้นครับ', 'khʉnF khrapH', 'Sì, prendiamola'], q: 2, fb: 'Bene: il pedaggio lo paghi tu.', n: 'c' }] },
    c: { npc: [['มาจากไหนครับ', 'maa caakL naiR khrapH', 'Di dove sei?'], ['มาเที่ยวเหรอครับ', 'maa thiaoF rəəR khrapH', 'Sei qui in vacanza?']],
      o: [{ t: 'i5', q: 2, fb: 'Bene.', n: 'd' }, { t: 'i10', q: 1, fb: 'Va bene come risposta a "in vacanza?".', n: 'd' }, { t: 'x17', q: 1, fb: 'Chiedere di rallentare è sempre lecito.', n: 'c' }] },
    d: { npc: [['พูดไทยเก่งนะครับ', 'phuutF thai kengL naH khrapH', 'Parli bene thai!']],
      o: [{ t: 'i19', q: 2, fb: 'Modestia perfetta.', n: 'e' }, { t: 'g11', q: 1, fb: 'Ok, ma i thai apprezzano la modestia.', n: 'e' }] },
    e: { npc: [['ใกล้ถึงแล้ว จอดตรงไหนครับ', 'klaiF thʉngR lɛɛoH cɔɔtL trong naiR khrapH', 'Quasi arrivati, dove mi fermo?']],
      o: [{ t: 't6', q: 2, fb: 'Perfetto.', n: 'end' }, { t: ['เลี้ยวซ้ายแล้วจอดครับ', 'liaoH saaiH lɛɛoH cɔɔtL khrapH', 'Giri a sinistra e si fermi'], q: 2, fb: 'Ottima indicazione.', n: 'end' }, { t: 't5', q: 1, fb: 'Va bene, poi dovrai dire dove fermarsi.', n: 'e' }] },
    end: { npc: [['หนึ่งร้อยสิบเจ็ดบาทครับ', 'nʉngL-rɔɔiH-sipL-cetL baatL khrapH', '117 baht']], end: true }
  } });

D({ id: 'grab', title: 'Il Grab ti chiama', who: 'Autista Grab', role: 'Autista, 35 anni, parla veloce al telefono', g: 'm', voice: 'rounded', place: 'Telefonata davanti al centro commerciale', lvl: 2, mins: 2,
  nodes: {
    s: { npc: [['ฮัลโหล ครับ อยู่ไหนครับ', 'han-looR khrapH yuuL naiR khrapH', 'Pronto, dove sei?']],
      o: [{ t: 't11', q: 2, fb: 'Chiaro.', n: 'a' }, { t: ['อยู่หน้าเซเว่นครับ', 'yuuL naaF see-wenF khrapH', 'Sono davanti al 7-Eleven'], q: 2, fb: 'Ottimo: "nâa" = davanti a.', n: 'a' }, { t: 'x15', q: 1, fb: 'Lui ripeterà più lentamente.', n: 's' }] },
    a: { npc: [['ผมอยู่ฝั่งตรงข้ามนะครับ', 'phomR yuuL fangL trong-khaamF naH khrapH', 'Io sono dall\'altra parte della strada']],
      o: [{ t: ['เดี๋ยวผมข้ามไปครับ', 'diaoR phomR khaamF pai khrapH', 'Attraversa… ora vengo io'], q: 2, fb: '"Dǐao" = tra un attimo. Molto naturale.', n: 'b' }, { t: 't7', q: 1, fb: 'Gli chiedi di aspettare: ok, ma dovrai raggiungerlo.', n: 'b' }, { t: 'x16', q: 1, fb: 'Va bene chiedere di ripetere.', n: 'a' }] },
    b: { npc: [['รถสีขาว ทะเบียนเก้าเจ็ดหนึ่งสองครับ', 'rotH siiR khaaoR thaH-bian kaaoF cetL nʉngL sɔɔngR khrapH', 'Auto bianca, targa 9712']],
      o: [{ t: ['โอเคครับ เห็นแล้ว', 'oo-khee khrapH henR lɛɛoH', 'Ok, ti vedo'], q: 2, fb: 'Perfetto: "hěn" = vedere.', n: 'end' }, { t: 't13', q: 2, fb: 'Bene.', n: 'end' }] },
    end: { npc: [['ครับ รอนะครับ', 'khrapH rɔɔ naH khrapH', 'Ok, ti aspetto']], end: true }
  } });

D({ id: 'hotel', title: 'Check-in e problemi in camera', who: 'Pim', role: 'Receptionist, 28 anni, molto cortese', g: 'f', voice: 'glassy', place: 'Hotel a Sathorn', lvl: 2, mins: 3,
  nodes: {
    s: { npc: [['สวัสดีค่ะ ยินดีต้อนรับค่ะ', 'saL-watL-dii khaF yin-dii tɔɔnF-rapH khaF', 'Buonasera, benvenuto']],
      o: [{ t: 'h3', q: 2, fb: 'Perfetto.', n: 'a' }, { t: 'h1', q: 2, fb: 'Bene, se non hai prenotato.', n: 'walk' }] },
    walk: { npc: [['มีค่ะ คืนละหนึ่งพันสองร้อยบาทค่ะ', 'mii khaF khʉʉn laH nʉngL-phan-sɔɔngR-rɔɔiH baatL khaF', 'Sì, 1.200 baht a notte']],
      o: [{ t: ['เอาสามคืนครับ', 'ao saamR khʉʉn khrapH', 'Prendo tre notti'], q: 2, fb: 'Bene.', n: 'b' }, { t: 'n4', q: 1, fb: 'In hotel si può provare, con gentilezza.', n: 'b' }] },
    a: { npc: [['ขอดูพาสปอร์ตหน่อยค่ะ', 'khɔɔR duu phaat-sa-pɔɔt nɔɔiL khaF', 'Posso vedere il passaporto?']],
      o: [{ t: ['นี่ครับ', 'niiF khrapH', 'Ecco'], q: 2, fb: 'Breve e perfetto.', n: 'b' }, { t: 'x20', q: 1, fb: 'Lei mostrerà il gesto del passaporto.', n: 'a' }] },
    b: { npc: [['ห้องหกศูนย์สองนะคะ อาหารเช้าหกโมงถึงสิบโมงค่ะ', 'hɔɔngF hokL suunR sɔɔngR naH khaH aa-haanR-chaaoH hokL moong thʉngR sipL moong khaF', 'Camera 602. Colazione dalle 6 alle 10']],
      o: [{ t: 'h6', q: 2, fb: 'Domanda utilissima.', n: 'c' }, { t: ['ห้องเบอร์อะไรนะครับ', 'hɔɔngF bəə aL-rai naH khrapH', 'Che numero di camera, scusi?'], q: 1, fb: 'Bene se non hai capito il numero.', n: 'b' }] },
    c: { npc: [['รหัสอยู่บนการ์ดค่ะ', 'raH-hatL yuuL bon kaatF khaF', 'La password è sulla card']],
      o: [{ t: 'g11', q: 2, fb: 'Bene.', n: 'd' }] },
    d: { npc: [['(Più tardi, al telefono) ฟรอนต์ค่ะ มีอะไรให้ช่วยคะ', 'frɔɔn khaF mii aL-rai haiF chuaiF khaH', 'Reception, come posso aiutarla?']],
      o: [{ t: 'h7', q: 2, fb: 'Chiaro e diretto.', n: 'e' }, { t: 'h8', q: 2, fb: 'Chiaro.', n: 'e' }, { t: 'h5', q: 2, fb: 'Perfetto.', n: 'e' }] },
    e: { npc: [['ขอโทษค่ะ เดี๋ยวส่งช่างไปดูนะคะ', 'khɔɔR-thootF khaF diaoR songL changF pai duu naH khaH', 'Ci scusi, mandiamo subito un tecnico'], ['ได้ค่ะ เดี๋ยวเอาไปให้นะคะ', 'daiF khaF diaoR ao pai haiF naH khaH', 'Certo, glieli portiamo subito']],
      o: [{ t: 'h9', q: 2, fb: 'Ottimo approfittarne!', n: 'end' }, { t: 'g11', q: 2, fb: 'Perfetto.', n: 'end' }] },
    end: { npc: [['ได้ค่ะ ไม่มีปัญหาค่ะ', 'daiF khaF maiF mii pan-haaR khaF', 'Certo, nessun problema']], end: true }
  } });

D({ id: 'mercato', title: 'Trattare al mercato notturno', who: 'Jeab', role: 'Venditrice di vestiti, 45 anni, abile negoziatrice', g: 'f', voice: 'airy', place: 'Mercato notturno Jodd Fairs', lvl: 2, mins: 3,
  nodes: {
    s: { npc: [['เชิญค่ะ ดูก่อนได้ค่ะ', 'chəən khaF duu kɔɔnL daiF khaF', 'Prego, guardi pure']],
      o: [{ t: 's5', q: 2, fb: 'Perfetto per prendere tempo.', n: 'look' }, { t: 'n1', q: 2, fb: 'Diretto al punto.', n: 'price' }] },
    look: { npc: [['เสื้อตัวนี้สวยนะคะ ผ้าดี', 'sʉaF tua niiH suayR naH khaH phaaF dii', 'Questa maglietta è bella, buon tessuto']],
      o: [{ t: 's2', q: 2, fb: 'Bene.', n: 'color' }, { t: 'n1', q: 2, fb: 'Bene.', n: 'price' }] },
    color: { npc: [['มีสีดำ สีน้ำเงิน สีขาวค่ะ', 'mii siiR dam siiR naamH-ngən siiR khaaoR khaF', 'C\'è nero, blu e bianco']],
      o: [{ t: ['เอาสีดำครับ เท่าไหร่ครับ', 'ao siiR dam khrapH thaoF-raiL khrapH', 'Prendo il nero. Quanto costa?'], q: 2, fb: 'Ottimo.', n: 'price' }] },
    price: { npc: [['สามร้อยห้าสิบบาทค่ะ', 'saamR-rɔɔiH-haaF-sipL baatL khaF', '350 baht'], ['สี่ร้อยค่ะ', 'siiL-rɔɔiH khaF', '400']],
      o: [{ t: 'n5', q: 2, fb: 'Buon inizio di trattativa.', n: 'neg' }, { t: 'n4', q: 2, fb: 'Diretto e gentile.', n: 'neg' }, { t: 'r4', q: 1, fb: 'Hai accettato subito: al mercato si tratta!', n: 'end' }] },
    neg: { npc: [['ได้ค่ะ เหลือสามร้อย', 'daiF khaF lʉaR saamR-rɔɔiH', 'Va bene, 300']],
      o: [{ t: ['สองร้อยห้าสิบได้ไหมครับ', 'sɔɔngR-rɔɔiH-haaF-sipL daiF maiR khrapH', '250 si può?'], q: 2, fb: 'Controproposta perfetta.', n: 'neg2' }, { t: 'r4', q: 2, fb: 'Affare fatto.', n: 'end' }] },
    neg2: { npc: [['ไม่ได้ค่ะ สองร้อยแปดสิบ ราคาสุดท้ายแล้ว', 'maiF daiF khaF sɔɔngR-rɔɔiH-pɛɛtL-sipL raa-khaa sutL-thaaiH lɛɛoH', 'No, 280: ultimo prezzo']],
      o: [{ t: ['โอเคครับ เอาครับ', 'oo-khee khrapH ao khrapH', 'Ok, lo prendo'], q: 2, fb: 'Ottimo compromesso.', n: 'end' }, { t: ['ขอคิดดูก่อนนะครับ', 'khɔɔR khitH duu kɔɔnL naH khrapH', 'Ci penso un attimo'], q: 2, fb: 'Tattica classica: spesso ti richiamano.', n: 'end2' }] },
    end: { npc: [['ขอบคุณค่ะ จ่ายสแกนได้นะคะ', 'khɔɔpL-khun khaF caaiL saL-kɛɛn daiF naH khaH', 'Grazie, può pagare col QR']], end: true },
    end2: { npc: [['เดี๋ยวๆ สองร้อยหกสิบก็ได้ค่ะ', 'diaoR diaoR sɔɔngR-rɔɔiH-hokL-sipL kɔɔF daiF khaF', 'Aspetti! 260 va bene']], end: true }
  } });

D({ id: 'fon', title: 'Conosci Fon in un caffè', who: 'Fon', role: 'Ragazza appena conosciuta, 29 anni, curiosa e solare', g: 'f', voice: 'airy', place: 'Caffetteria a Ekkamai', lvl: 2, mins: 5, romance: true,
  nodes: {
    s: { npc: [['ขอโทษค่ะ ที่นั่งนี้ว่างไหมคะ', 'khɔɔR-thootF khaF thiiF-nangF niiH waangF maiR khaH', 'Scusa, questo posto è libero?']],
      o: [{ t: ['ว่างครับ เชิญครับ', 'waangF khrapH chəən khrapH', 'Sì, prego'], q: 2, fb: 'Gentile e naturale.', n: 'a' }, { t: 'na4', q: 1, fb: 'Va bene ma un po\' secco.', n: 'a' }, { t: 'g11', q: 0, fb: 'Non c\'era niente da ringraziare.', n: 's' }] },
    a: { npc: [['พูดไทยได้ด้วยเหรอคะ', 'phuutF thai daiF duaiF rəəR khaH', 'Parli anche thai?']],
      o: [{ t: 'i15', q: 2, fb: 'Perfetto.', n: 'b' }, { t: 'i14', q: 2, fb: 'Perfetto.', n: 'b' }] },
    b: { npc: [['เก่งจัง มาจากไหนคะ', 'kengL cang maa caakL naiR khaH', 'Bravissimo! Di dove sei?']],
      o: [{ t: 'i5', q: 2, fb: 'Bene.', n: 'c' }, { t: ['มาจากอิตาลีครับ แล้วคุณล่ะ', 'maa caakL iL-taa-lii khrapH lɛɛoH khun laF', 'Dall\'Italia, e tu?'], q: 2, fb: 'Ottimo, hai fatto ripartire la conversazione.', n: 'c2' }] },
    c: { npc: [['อิตาลี! ชอบพิซซ่ามากเลยค่ะ', 'iL-taa-lii chɔɔpF phit-saaF maakF ləəi khaF', 'Italia! Adoro la pizza']],
      o: [{ t: 'i2', q: 2, fb: 'Momento giusto per chiedere il nome.', n: 'd' }, { t: ['ผมทำพิซซ่าเก่งนะครับ', 'phomR tham phit-saaF kengL naH khrapH', 'Io faccio un\'ottima pizza'], q: 2, fb: 'Giocoso: apre a un invito futuro.', n: 'joke' }] },
    c2: { npc: [['ฝนเป็นคนเชียงใหม่ค่ะ แต่ทำงานที่กรุงเทพ', 'fonR pen khon chiang-maiL khaF tɛɛL tham-ngaan thiiF krung-theepF', 'Io (Fon) sono di Chiang Mai, ma lavoro a Bangkok']],
      o: [{ t: ['ชื่อฝนเหรอครับ ชื่อน่ารักนะ', 'chʉʉF fonR rəəR khrapH chʉʉF naaF-rakH naH', 'Ti chiami Fon? Che bel nome'], q: 2, fb: 'Hai capito che si chiama Fon: si presentano spesso in terza persona!', n: 'd2' }, { t: 'i9', q: 2, fb: 'Bene.', n: 'work' }] },
    joke: { npc: [['ขี้โม้ 555', 'khiiF-mooH haaF haaF haaF', 'Fanfarone! Ahah']],
      o: [{ t: 'd27', q: 2, fb: 'Perfetto: stai flirtando con leggerezza.', n: 'd' }, { t: 'd23', q: 2, fb: 'Va bene anche così.', n: 'd' }] },
    d: { npc: [['ชื่อฝนค่ะ แล้วคุณชื่ออะไรคะ', 'chʉʉF fonR khaF lɛɛoH khun chʉʉF aL-rai khaH', 'Mi chiamo Fon. E tu?']],
      o: [{ t: 'i1', q: 2, fb: 'Bene.', n: 'd2' }, { t: 'i1b', q: 2, fb: 'Molto thai: proporre un soprannome.', n: 'd2' }] },
    d2: { npc: [['ยินดีที่ได้รู้จักนะคะ มาเมืองไทยนานยังคะ', 'yin-dii thiiF daiF ruuH-cakL naH khaH maa mʉang thai naan yang khaH', 'Piacere! Sei in Thailandia da tanto?']],
      o: [{ t: 'i12', q: 2, fb: 'Bene.', n: 'work' }, { t: ['ประมาณสองเดือนครับ', 'praL-maan sɔɔngR dʉan khrapH', 'Circa due mesi'], q: 2, fb: 'Perfetto.', n: 'work' }] },
    work: { npc: [['ทำงานอะไรคะ', 'tham-ngaan aL-rai khaH', 'Che lavoro fai?'], ['มาเที่ยวหรือมาทำงานคะ', 'maa thiaoF rʉʉR maa tham-ngaan khaH', 'Sei qui in vacanza o per lavoro?']],
      o: [{ t: 'i10', q: 2, fb: 'Bene.', n: 'e' }, { t: 'i11', q: 2, fb: 'Bene.', n: 'e' }] },
    e: { npc: [['ดีจัง อยากทำงานแบบนั้นบ้าง', 'dii cang yaakL tham-ngaan bɛɛpL nanH baangF', 'Che bello, vorrei lavorare anch\'io così']],
      o: [{ t: 'd2', q: 2, fb: 'Momento perfetto per chiedere il LINE.', n: 'f' }, { t: 'd7', q: 2, fb: 'Invito leggero e naturale.', n: 'f2' }, { t: 'd20', q: 0, fb: 'Troppo, troppo presto!', n: 'e' }] },
    f: { npc: [['ได้ค่ะ สแกนเลย', 'daiF khaF saL-kɛɛn ləəi', 'Certo, scansiona']],
      o: [{ t: ['เดี๋ยวทักไปนะครับ', 'diaoR thakH pai naH khrapH', 'Ti scrivo dopo'], q: 2, fb: '"Thák" = scrivere un messaggio a qualcuno. Molto naturale.', n: 'end' }, { t: 'g11', q: 2, fb: 'Bene.', n: 'end' }] },
    f2: { npc: [['ไว้วันหลังนะคะ วันนี้ต้องไปทำงาน', 'waiH wan langR naH khaH wan-niiH tɔɔngF pai tham-ngaan', 'Un\'altra volta, oggi devo lavorare'], ['ได้สิคะ วันเสาร์ว่างค่ะ', 'daiF siL khaH wan saoR waangF khaF', 'Certo! Sabato sono libera']],
      o: [{ t: 'd2', q: 2, fb: 'Ottimo: mantieni il contatto.', n: 'f' }, { t: 'g18', q: 1, fb: 'Gentile, ma hai perso l\'occasione di chiedere il LINE.', n: 'end' }] },
    end: { npc: [['แล้วคุยกันนะคะ บายค่ะ', 'lɛɛoH khui kan naH khaH baai khaF', 'Ci sentiamo, ciao!']], end: true }
  } });

D({ id: 'mint', title: 'Organizzare un appuntamento con Mint', who: 'Mint', role: 'Ragazza che stai frequentando, 31 anni, ironica', g: 'f', voice: 'glassy', place: 'Chat e messaggio vocale su LINE', lvl: 2, mins: 5, romance: true,
  nodes: {
    s: { npc: [['ทำอะไรอยู่คะ', 'tham aL-rai yuuL khaH', 'Che stai facendo?']],
      o: [{ t: ['คิดถึงอยู่ครับ 555', 'khitH-thʉngR yuuL khrapH haaF haaF haaF', 'Ti sto pensando ahah'], q: 2, fb: 'Giocoso e affettuoso: perfetto in chat.', n: 'tease' }, { t: ['ทำงานอยู่ครับ แล้วมิ้นท์ล่ะ', 'tham-ngaan yuuL khrapH lɛɛoH minH laF', 'Lavoro, e tu Mint?'], q: 2, fb: 'Naturale. Usare il suo nome al posto di "tu" è molto thai.', n: 'a' }] },
    tease: { npc: [['ปากหวานอีกแล้ว', 'paakL waanR iikL lɛɛoH', 'Di nuovo adulatore!']],
      o: [{ t: 'd27', q: 2, fb: 'Perfetto.', n: 'a' }, { t: 'd23', q: 2, fb: 'Gioco leggero.', n: 'a' }] },
    a: { npc: [['เพิ่งเลิกงานค่ะ เหนื่อยมาก', 'phəngF ləəkF ngaan khaF nʉaiL maakF', 'Ho appena finito di lavorare, stanchissima']],
      o: [{ t: 'g20', q: 2, fb: 'Premuroso.', n: 'b' }, { t: 'g21', q: 2, fb: 'Molto thai: mostra cura.', n: 'eat' }, { t: 'e16', q: 0, fb: 'Non c\'entra con quello che ha detto.', n: 'a' }] },
    eat: { npc: [['ยังเลย หิวมาก', 'yang ləəi hiuR maakF', 'Non ancora, ho una fame…']],
      o: [{ t: 'd10', q: 2, fb: 'Il momento perfetto per invitarla.', n: 'c' }, { t: 'g20', q: 1, fb: 'Gentile, ma hai perso l\'occasione!', n: 'b' }] },
    b: { npc: [['ขอบคุณค่ะ', 'khɔɔpL-khun khaF', 'Grazie']],
      o: [{ t: 'd8', q: 2, fb: 'Bene: proponi di vedervi.', n: 'c' }, { t: 'd34', q: 2, fb: 'Diretto e dolce.', n: 'c' }] },
    c: { npc: [['ได้สิ ไปกินที่ไหนดี', 'daiF siL pai kin thiiF-naiR dii', 'Certo! Dove andiamo a mangiare?'], ['แล้วแต่เลย', 'lɛɛoH-tɛɛL ləəi', 'Decidi tu']],
      o: [{ t: 'd11', q: 2, fb: 'Domanda furba: decide lei, ma hai mostrato interesse.', n: 'd' }, { t: ['ไปร้านอิตาเลียนไหม ผมเลือกเองครับ', 'pai raanH iL-taa-lian maiR phomR lʉakF eeng khrapH', 'Ristorante italiano? Scelgo io'], q: 2, fb: 'Proporre tu è apprezzato, soprattutto dopo "lɛ́ɛo-tɛ̀ɛ".', n: 'd' }] },
    d: { npc: [['ชอบอาหารญี่ปุ่นค่ะ', 'chɔɔpF aa-haanR yiiF-punL khaF', 'Mi piace il giapponese'], ['เอาเลย ตื่นเต้นจัง', 'ao ləəi tʉʉnL-tenF cang', 'Andata! Che emozione']],
      o: [{ t: 'n8', q: 2, fb: 'Ora fissate l\'orario.', n: 'e' }] },
    e: { npc: [['หนึ่งทุ่มได้ไหม', 'nʉngL thumF daiF maiR', 'Alle 19 va bene?'], ['สองทุ่มนะ', 'sɔɔngR thumF naH', 'Alle 20, ok?']],
      o: [{ t: ['ได้ครับ เดี๋ยวไปรับนะ', 'daiF khrapH diaoR pai rapH naH', 'Ok, passo a prenderti'], q: 2, fb: 'Premuroso. "Pai ráp" = passare a prendere.', n: 'end' }, { t: 'na6', q: 2, fb: 'Bene.', n: 'end' }, { t: 'x16', q: 1, fb: 'Normale non capire "thûm" all\'inizio: vedi l\'allenatore orari.', n: 'e' }] },
    end: { npc: [['โอเคค่ะ เจอกันนะ', 'oo-khee khaF cəə kan naH', 'Ok, a dopo!']], end: true }
  } });

D({ id: 'ploy', title: 'Buonanotte con Ploy (relazione)', who: 'Ploy', role: 'La tua ragazza, 30 anni, dolce ma permalosa', g: 'f', voice: 'airy', place: 'Videochiamata la sera', lvl: 3, mins: 5, romance: true,
  nodes: {
    s: { npc: [['ถึงบ้านยังคะ', 'thʉngR baanF yang khaH', 'Sei arrivato a casa?']],
      o: [{ t: 't12', q: 2, fb: 'Bene.', n: 'a' }, { t: ['ถึงแล้วครับ ตัวเองล่ะ', 'thʉngR lɛɛoH khrapH tua-eeng laF', 'Sì, e tu amore?'], q: 2, fb: '"Tua-eeng": vezzeggiativo di coppia, perfetto qui.', n: 'a' }] },
    a: { npc: [['ทำไมไม่ทักมาเลย งอนแล้ว', 'tham-mai maiF thakH maa ləəi ngɔɔn lɛɛoH', 'Perché non mi hai scritto? Sono offesa']],
      o: [{ t: ['ขอโทษนะ งานยุ่งมาก คิดถึงนะครับ', 'khɔɔR-thootF naH ngaan yungF maakF khitH-thʉngR naH khrapH', 'Scusa, lavoro pieno… mi sei mancata'], q: 2, fb: 'Perfetto: scusa + affetto. Con il "ngɔɔn" funziona la dolcezza.', n: 'b' }, { t: 'd31', q: 1, fb: 'Va bene se detto con tenerezza, ma prima scusati.', n: 'a2' }, { t: 'na17', q: 0, fb: 'Minimizzare la peggiora: lei vuole attenzione.', n: 'a2' }] },
    a2: { npc: [['ใช่ งอน', 'chaiF ngɔɔn', 'Sì, sono offesa']],
      o: [{ t: 'd30', q: 2, fb: 'Bene, con dolcezza.', n: 'b' }, { t: 'd28', q: 2, fb: 'Scuse chiare.', n: 'b' }] },
    b: { npc: [['ก็ได้ หายงอนแล้ว วันนี้เหนื่อยไหม', 'kɔɔF daiF haaiR ngɔɔn lɛɛoH wan-niiH nʉaiL maiR', 'Va bene, non sono più offesa. Sei stanco oggi?']],
      o: [{ t: ['เหนื่อยนิดหน่อย แต่ได้ยินเสียงแล้วหายเหนื่อยครับ', 'nʉaiL nitH-nɔɔiL tɛɛL daiF-yin siangR lɛɛoH haaiR nʉaiL khrapH', 'Un po\', ma sentendo la tua voce mi passa'], q: 2, fb: 'Romantico e naturale.', n: 'c' }, { t: 'e6', q: 1, fb: 'Hai rimandato la domanda senza rispondere.', n: 'c' }] },
    c: { npc: [['ปากหวาน ดึกแล้วนะ พรุ่งนี้ทำงานไหม', 'paakL waanR dʉkL lɛɛoH naH phrungF-niiH tham-ngaan maiR', 'Adulatore. È tardi, domani lavori?']],
      o: [{ t: ['ทำงานครับ ตัวเองก็นอนได้แล้วนะ', 'tham-ngaan khrapH tua-eeng kɔɔF nɔɔn daiF lɛɛoH naH', 'Sì. Anche tu vai a dormire, amore'], q: 2, fb: 'Premuroso.', n: 'd' }, { t: 'd39', q: 2, fb: 'Bene.', n: 'd' }] },
    d: { npc: [['ฝันดีนะคะ รักนะ', 'fanR dii naH khaH rakH naH', 'Sogni d\'oro, ti amo']],
      o: [{ t: ['รักเหมือนกันนะ ฝันดีครับ', 'rakH mʉanR-kan naH fanR dii khrapH', 'Ti amo anch\'io, sogni d\'oro'], q: 2, fb: 'La risposta perfetta.', n: 'end' }, { t: 'd17', q: 2, fb: 'Dolce e giocoso.', n: 'end' }, { t: 'g5', q: 0, fb: 'Troppo formale per la tua ragazza!', n: 'd' }] },
    end: { npc: [['จุ๊บๆ บายค่ะ', 'cupH cupH baai khaF', 'Bacini, ciao!']], end: true }
  } });

D({ id: 'bank', title: 'Weekend con l\'amico Bank', who: 'Bank', role: 'Amico thai, 33 anni, appassionato di moto e palestra', g: 'm', voice: 'rounded', place: 'Messaggio vocale e poi al bar', lvl: 2, mins: 5,
  nodes: {
    s: { npc: [['เฮ้ย เป็นไงบ้าง', 'həəiH pen ngai baangF', 'Ehi, come va?']],
      o: [{ t: ['สบายดีครับ แล้วแบงก์ล่ะ', 'saL-baai dii khrapH lɛɛoH bɛngH laF', 'Bene, e tu Bank?'], q: 2, fb: 'Sicuro e amichevole: usare il nome al posto di "tu".', n: 'a' }, { t: ['ก็เรื่อยๆ ครับ', 'kɔɔF rʉayF rʉayF khrapH', 'Così così, si tira avanti'], q: 2, fb: 'Molto naturale tra amici.', n: 'a' }] },
    a: { npc: [['เสาร์อาทิตย์นี้ว่างไหม ไปขี่มอเตอร์ไซค์กัน', 'saoR aa-thitH niiH waangF maiR pai khiiL mɔɔ-təə-sai kan', 'Sei libero questo weekend? Andiamo in moto']],
      o: [{ t: ['ว่าง ไปไหนดีครับ', 'waangF pai naiR dii khrapH', 'Libero! Dove andiamo?'], q: 2, fb: 'Naturale.', n: 'b' }, { t: ['เสาร์ไม่ว่าง อาทิตย์ได้ครับ', 'saoR maiF waangF aa-thitH daiF khrapH', 'Sabato no, domenica sì'], q: 2, fb: 'Preciso.', n: 'b' }] },
    b: { npc: [['ไปเขาใหญ่ไหม ประมาณสามชั่วโมง', 'pai khaoR-yaiL maiR praL-maan saamR chuaF-moong', 'Khao Yai? Circa tre ore']],
      o: [{ t: ['ไปสิ ผมเอากล้องไปด้วยครับ', 'pai siL phomR ao klɔɔngF pai duaiF khrapH', 'Andiamo! Porto la macchina fotografica'], q: 2, fb: 'Bello collegare i tuoi interessi.', n: 'c' }, { t: 't9', q: 1, fb: 'Lui ha già detto "tre ore" (sǎam chûa-moong).', n: 'b' }] },
    c: { npc: [['เออ ดี ช่วงนี้ยังเข้ายิมอยู่ไหม', 'əə dii chuangF niiH yang khaoF yim yuuL maiR', 'Ottimo. Vai ancora in palestra in questo periodo?']],
      o: [{ t: 'e18', q: 2, fb: 'Bene.', n: 'd' }, { t: ['ช่วงนี้ขี้เกียจ 555ครับ', 'chuangF niiH khiiF-kiatL haaF haaF haaF khrapH', 'Ultimamente sono pigro, ahah'], q: 2, fb: '"Khîi-kìat" = pigro. Onesto e simpatico.', n: 'd' }] },
    d: { npc: [['หิวยัง ไปกินหมูกระทะกัน', 'hiuR yang pai kin muuR-kraL-thaH kan', 'Hai fame? Andiamo a mangiare mookata']],
      o: [{ t: ['ไปๆ หิวมากครับ', 'pai pai hiuR maakF khrapH', 'Andiamo, ho una fame!'], q: 2, fb: 'Perfetto.', n: 'end' }, { t: 'r27', q: 1, fb: 'Ok, ma rinunci al mookata!', n: 'end' }] },
    end: { npc: [['โอเค เจอกันหน้าร้านนะ', 'oo-khee cəə kan naaF raanH naH', 'Ok, ci vediamo davanti al locale']], end: true }
  } });

D({ id: 'farmacia', title: 'In farmacia', who: 'Farmacista', role: 'Farmacista, 40 anni, precisa', g: 'f', voice: 'glassy', place: 'Farmacia a Silom', lvl: 2, mins: 2,
  nodes: {
    s: { npc: [['เป็นอะไรคะ', 'pen aL-rai khaH', 'Che problema ha?']],
      o: [{ t: 'x8', q: 2, fb: 'Chiaro.', n: 'a' }, { t: 'x9', q: 2, fb: 'Chiaro.', n: 'b' }, { t: 'x2', q: 1, fb: 'Generico: lei chiederà dettagli.', n: 's2' }] },
    s2: { npc: [['ไม่สบายตรงไหนคะ', 'maiF saL-baai trong naiR khaH', 'Dove si sente male?']],
      o: [{ t: 'x8', q: 2, fb: 'Bene.', n: 'a' }, { t: 'x9', q: 2, fb: 'Bene.', n: 'b' }] },
    a: { npc: [['เป็นมากี่วันแล้วคะ', 'pen maa kiiL wan lɛɛoH khaH', 'Da quanti giorni?']],
      o: [{ t: ['ตั้งแต่เมื่อวานครับ', 'tangF-tɛɛL mʉaF-waan khrapH', 'Da ieri'], q: 2, fb: 'Bene.', n: 'c' }, { t: ['สองวันครับ', 'sɔɔngR wan khrapH', 'Due giorni'], q: 2, fb: 'Bene.', n: 'c' }] },
    b: { npc: [['กินอะไรผิดสำแดงไหมคะ', 'kin aL-rai phitL samR-dɛɛng maiR khaH', 'Ha mangiato qualcosa che le ha fatto male?']],
      o: [{ t: ['กินส้มตำเผ็ดมากครับ', 'kin somF-tam phetL maakF khrapH', 'Ho mangiato un som tam piccantissimo'], q: 2, fb: 'Classico!', n: 'c' }, { t: 'x15', q: 1, fb: 'Normale: "phìt sǎm-dɛɛng" è un\'espressione difficile.', n: 'c' }] },
    c: { npc: [['แพ้ยาอะไรไหมคะ', 'phɛɛH yaa aL-rai maiR khaH', 'È allergico a qualche farmaco?']],
      o: [{ t: ['ไม่แพ้ครับ', 'maiF phɛɛH khrapH', 'No, nessuna allergia'], q: 2, fb: 'Bene.', n: 'end' }, { t: 'x6', q: 2, fb: 'Importante dirlo!', n: 'end' }] },
    end: { npc: [['กินยานี้หลังอาหาร วันละสามครั้งนะคะ', 'kin yaa niiH langR aa-haanR wan laH saamR khrangH naH khaH', 'Prenda questo dopo i pasti, tre volte al giorno']], end: true }
  } });

D({ id: 'straniero', title: 'Uno sconosciuto ti chiede la strada', who: 'Passante', role: 'Uomo thai, 45 anni, di fretta', g: 'm', voice: 'rounded', place: 'Uscita della stazione BTS Asok', lvl: 2, mins: 1,
  nodes: {
    s: { npc: [['ขอโทษครับ เทอร์มินอล 21 ไปทางไหนครับ', 'khɔɔR-thootF khrapH thəə-miH-nɔɔn yiiF-sipL-etL pai thaang naiR khrapH', 'Scusi, il Terminal 21 da che parte è?']],
      o: [{ t: ['ตรงไปแล้วเลี้ยวขวาครับ', 'trong pai lɛɛoH liaoH khwaaR khrapH', 'Dritto e poi a destra'], q: 2, fb: 'Indicazione chiara.', n: 'a' }, { t: ['ขอโทษครับ ไม่ทราบครับ', 'khɔɔR-thootF khrapH maiF saapF khrapH', 'Mi scusi, non lo so'], q: 2, fb: '"Mâi sâap" = non so (cortese).', n: 'end2' }, { t: 'x17', q: 1, fb: 'Va bene!', n: 's' }] },
    a: { npc: [['ไกลไหมครับ', 'klai maiR khrapH', 'È lontano?']],
      o: [{ t: ['ไม่ไกลครับ เดินห้านาที', 'maiF klai khrapH dəən haaF naa-thii', 'No, cinque minuti a piedi'], q: 2, fb: 'Perfetto.', n: 'end' }, { t: ['ไม่ไกลครับ ใกล้ๆ', 'maiF klai khrapH klaiF klaiF', 'No, è vicino'], q: 2, fb: 'Bene: attenzione ai toni di klai (lontano) e klâi (vicino).', n: 'end' }] },
    end: { npc: [['ขอบคุณมากครับ', 'khɔɔpL-khun maakF khrapH', 'Grazie mille']], end: true },
    end2: { npc: [['ไม่เป็นไรครับ', 'maiF pen rai khrapH', 'Non fa niente']], end: true }
  } });

SW.bangkokDay = [
  { d: 'vicina', t: 'Ti svegli e saluti la vicina' },
  { d: 'caffe', t: 'Colazione al bar' },
  { d: 'seven', t: 'Spesa veloce al 7-Eleven' },
  { d: 'taxi', t: 'Prendi un taxi' },
  { d: 'straniero', t: 'Qualcuno ti chiede la strada' },
  { d: 'streetfood', t: 'Pranzo street food' },
  { d: 'bank', t: 'Chiacchieri con un amico' },
  { d: 'mint', t: 'Organizzi un appuntamento' },
  { d: 'ristorante', t: 'Cena e conto al ristorante' },
  { d: 'ploy', t: 'Buonanotte' }
];
