/* Sawatdee — percorso di 12 settimane (84 giorni) verso la conversazione.
   Ogni settimana: 5 lezioni, 1 giorno di pratica, 1 traguardo. Le lezioni 1–5 restano quelle già iniziate.
   Va caricato dopo phrases, dialogues, curriculum e parole. */
{
const S = window.SW;

/* ───────── Frasi nuove ─────────
   id | modulo | chi la dice (vuoto = tu, lei, sentire) | thai | romanizzazione | italiano | risposte possibili | quando usarla */
`
k1|m2||เรียนหรือทำงานครับ|rian rʉʉR tham-ngaan khrapH|Studi o lavori?|k2,k3,k4|Domanda facile per far parlare lei.
k2|m2|lei|ทำงานที่ออฟฟิศค่ะ|tham-ngaan thiiF ɔɔpH-fitH khaF|Lavoro in ufficio
k3|m2|lei|เป็นพยาบาลค่ะ|pen phaH-yaa-baan khaF|Faccio l'infermiera
k4|m2|lei|ขายของออนไลน์ค่ะ|khaaiR khɔɔngR ɔɔn-lai khaF|Vendo cose online
k5|m2||งานสนุกไหมครับ|ngaan saL-nukL maiR khrapH|Il lavoro è divertente?|k6,k8|"Sà-nùk" (divertente) è una delle parole più usate in Thailandia.
k6|m2||สนุกดีครับ|saL-nukL dii khrapH|È divertente
k7|m2||งานหนักไหมครับ|ngaan nakL maiR khrapH|È un lavoro pesante?|k8,k6
k8|m2|lei|ก็หนักนิดนึงค่ะ|kɔɔF nakL nitH nʉng khaF|Un po' pesante, sì
k9|m2||ชอบเหมือนกันครับ|chɔɔpF mʉanR-kan khrapH|Piace anche a me||Quando scopri un gusto in comune: crea subito vicinanza.
k10|m8||น่าสนใจนะครับ|naaF-sonR-cai naH khrapH|Interessante!||Reazione che mostra ascolto. Poi fai una domanda.
k11|m8||ทำไมครับ|tham-mai khrapH|Perché?||Da sola può suonare secca: sorridi e usa un tono curioso.
k12|m8||แล้วยังไงต่อครับ|lɛɛoH yang-ngai tɔɔL khrapH|E poi?||Per far continuare un racconto.
k13|m8||เล่าให้ฟังหน่อยครับ|laoF haiF fang nɔɔiL khrapH|Raccontami un po'||Invita lei a parlare più a lungo.
k14|m2||เป็นคนที่ไหนครับ|pen khon thiiF-naiR khrapH|Di dove sei?|k15,k16|Per un thai significa: di quale città o provincia sei?
k15|m2|lei|เป็นคนเชียงใหม่ค่ะ|pen khon chiang-maiL khaF|Sono di Chiang Mai
k16|m2|lei|บ้านเกิดอยู่อีสานค่ะ|baanF kəətL yuuL ii-saanR khaF|Il mio paese è nell'Isan
k17|m2||ผมเคยไปครับ|phomR khəəi pai khrapH|Ci sono stato
k18|m2||ผมยังไม่เคยไปครับ|phomR yang maiF khəəi pai khrapH|Non ci sono mai stato
k19|m2||ที่นั่นเป็นยังไงครับ|thiiF-nanF pen yang-ngai khrapH|Com'è lì?|k20|Dopo che ti ha detto da dove viene.
k20|m2|lei|สวยมากค่ะ อากาศดี|suayR maakF khaF aa-kaatL dii|Bellissimo, e il clima è buono
k21|m4||ชอบอาหารไทยมากครับ|chɔɔpF aa-haanR thai maakF khrapH|Mi piace molto il cibo thai
k22|m4||อาหารไทยที่ชอบที่สุดคืออะไรครับ|aa-haanR thai thiiF chɔɔpF thiiF-sutL khʉʉ aL-rai khrapH|Qual è il tuo piatto thai preferito?|k23
k23|m4|lei|ชอบส้มตำที่สุดค่ะ|chɔɔpF somF-tam thiiF-sutL khaF|Il mio preferito è il som tam
k24|m4||เคยกินอาหารอิตาลีไหมครับ|khəəi kin aa-haanR iL-taa-lii maiR khrapH|Hai mai mangiato italiano?|k25|Il tuo argomento forte: porta la conversazione dove sai parlare.
k25|m4|lei|เคยค่ะ ชอบพิซซ่า|khəəi khaF chɔɔpF phit-saaF|Sì, mi piace la pizza
k26|m4||ผมทำอาหารเก่งครับ|phomR tham aa-haanR kengL khrapH|Cucino bene
k27|m4||เดี๋ยวผมทำให้กินครับ|diaoR phomR tham haiF kin khrapH|Un giorno cucino per te
k28|m4||อยากลองครับ|yaakL lɔɔng khrapH|Voglio provarlo
k29|m4||หิวแล้วครับ|hiuR lɛɛoH khrapH|Ho fame
k30|m4||กินอะไรดีครับ|kin aL-rai dii khrapH|Cosa mangiamo?|d40|"…dii" in fondo a una domanda chiede un consiglio.
k31|m4||ร้านนี้อร่อยไหมครับ|raanH niiH aL-rɔɔiL maiR khrapH|È buono questo locale?|k32
k32|m4|lei|ร้านนี้ดังมากค่ะ|raanH niiH dang maakF khaF|Questo locale è famosissimo
k33|m4||ลองชิมดูไหมครับ|lɔɔng chim duu maiR khrapH|Vuoi assaggiare?||In Thailandia i piatti si condividono: offrire un assaggio è normale.
k34|m4||เผ็ดไปหน่อยครับ|phetL pai nɔɔiL khrapH|È un po' troppo piccante
k35|m4||สั่งอีกไหมครับ|sangL iikL maiR khrapH|Ordiniamo altro?
k36|m8||ตื่นกี่โมงครับ|tʉʉnL kiiL moong khrapH|A che ora ti svegli?
k37|m8||ผมตื่นเจ็ดโมงครับ|phomR tʉʉnL cetL moong khrapH|Mi sveglio alle sette
k38|m8||นอนดึกไหมครับ|nɔɔn dʉkL maiR khrapH|Vai a dormire tardi?|k39
k39|m8|lei|นอนเที่ยงคืนค่ะ|nɔɔn thiangF khʉʉn khaF|Vado a dormire a mezzanotte
k40|m8||ทำงานกี่วันครับ|tham-ngaan kiiL wan khrapH|Quanti giorni lavori?
k41|m8||หยุดวันไหนครับ|yutL wan naiR khrapH|Che giorno sei di riposo?|k42|Domanda utile prima di un invito.
k42|m8|lei|หยุดวันอาทิตย์ค่ะ|yutL wan aa-thitH khaF|Sono di riposo la domenica
k43|m8||วันนี้อารมณ์ดีครับ|wan-niiH aa-rom dii khrapH|Oggi sono di buon umore
k44|m8||เบื่อนิดหน่อยครับ|bʉaL nitH-nɔɔiL khrapH|Mi annoio un po'
k45|m8||ง่วงแล้วครับ|nguangF lɛɛoH khrapH|Ho sonno
k46|m8||เครียดเรื่องงานครับ|khriatF rʉangF ngaan khrapH|Sono stressato per il lavoro
k47|m8||เป็นอะไรหรือเปล่าครับ|pen aL-rai rʉʉR plaaoL khrapH|C'è qualcosa che non va?|k48|Quando la vedi strana o silenziosa.
k48|m8|lei|ไม่มีอะไรค่ะ|maiF mii aL-rai khaF|Niente (ma forse qualcosa c'è)
k50|m8||ใจเย็นๆ นะครับ|cai-yen cai-yen naH khrapH|Con calma / Tranquilla
k51|m8||เมื่อคืนฝนตกครับ|mʉaF-khʉʉn fonR tokL khrapH|Ieri notte ha piovuto
k52|m8||ที่อิตาลีตอนนี้หนาวมากครับ|thiiF iL-taa-lii tɔɔn-niiH naaoR maakF khrapH|In Italia adesso fa molto freddo
k53|m8|lei|ไม่ชอบอากาศร้อนค่ะ|maiF chɔɔpF aa-kaatL rɔɔnH khaF|Non mi piace il caldo
k54|m8||ผมชอบทะเลครับ|phomR chɔɔpF thaH-lee khrapH|Mi piace il mare
k55|m8||ชอบทะเลหรือภูเขาครับ|chɔɔpF thaH-lee rʉʉR phuu-khaoR khrapH|Ti piace il mare o la montagna?|k56|Le domande con "rʉ̌ʉ" (oppure) sono le più facili a cui rispondere.
k56|m8|lei|ชอบทะเลมากกว่าค่ะ|chɔɔpF thaH-lee maakF kwaaL khaF|Preferisco il mare
k57|m9||เจอกันที่ไหนดีครับ|cəə kan thiiF-naiR dii khrapH|Dove ci vediamo?|k58
k58|m9||เจอกันที่สถานีบีทีเอสนะครับ|cəə kan thiiF saL-thaaR-nii bii-thii-et naH khrapH|Ci vediamo alla stazione BTS
k59|m9||ไปดูหนังกันไหมครับ|pai duu nangR kan maiR khrapH|Andiamo a vedere un film?|d41,d42,d43
k60|m9||อยากไปไหนครับ|yaakL pai naiR khrapH|Dove vuoi andare?|d40
k61|m9||ไปเดินเล่นกันไหมครับ|pai dəən lenF kan maiR khrapH|Andiamo a fare una passeggiata?|d41,d43
k62|m9||ไปตลาดกลางคืนกันครับ|pai taL-laatL klaang-khʉʉn kan khrapH|Andiamo al mercato notturno|d41|Idea leggera e informale per un primo incontro.
k63|m9||ผมไปรับได้นะครับ|phomR pai rapH daiF naH khrapH|Posso venire a prenderti
k64|m9||วันนี้ไม่สะดวกครับ|wan-niiH maiF saL-duakL khrapH|Oggi non mi è comodo||Un no gentile, senza spiegazioni.
k65|m9||เลื่อนเป็นพรุ่งนี้ได้ไหมครับ|lʉanF pen phrungF-niiH daiF maiR khrapH|Possiamo spostare a domani?
k66|m9||ผมมาช้านิดนึงนะครับ|phomR maa chaaH nitH nʉng naH khrapH|Arrivo un po' in ritardo
k67|m9||รอนานไหมครับ|rɔɔ naan maiR khrapH|Hai aspettato tanto?|k68|La prima frase quando arrivi e lei è già lì.
k68|m9|lei|ไม่นานค่ะ|maiF naan khaF|No, poco
k69|m9||ดีใจที่ได้เจอครับ|dii-cai thiiF daiF cəə khrapH|Sono felice di vederti
k70|m9||คุณตลกดีครับ|khun taL-lokL dii khrapH|Sei simpatica, mi fai ridere
k71|m9||คุณก็น่ารักเหมือนกันครับ|khun kɔɔF naaF-rakH mʉanR-kan khrapH|Anche tu sei carina||Risposta pronta quando ti fa un complimento.
k72|m9||ผมเลี้ยงเองครับ|phomR liangH eeng khrapH|Offro io||Al primo appuntamento chi invita di solito paga.
k73|m9||วันนี้สนุกมากครับ|wan-niiH saL-nukL maakF khrapH|Oggi mi sono divertito molto
k74|m9||เดี๋ยวไปส่งนะครับ|diaoR pai songL naH khrapH|Ti accompagno
k75|m9||ขอถ่ายรูปด้วยกันได้ไหมครับ|khɔɔR thaaiL ruupF duaiF-kan daiF maiR khrapH|Possiamo fare una foto insieme?|d41
k76|m9||ขอจับมือได้ไหมครับ|khɔɔR capL mʉʉ daiF maiR khrapH|Posso prenderti la mano?|d41,d24|Chiedere è sempre meglio che dare per scontato, soprattutto in pubblico.
k77|m9||ถ้าไม่สบายใจบอกได้นะครับ|thaaF maiF saL-baai-cai bɔɔkL daiF naH khrapH|Se non sei a tuo agio, dimmelo pure
k78|m8||เมื่อวานทำอะไรครับ|mʉaF-waan tham aL-rai khrapH|Cosa hai fatto ieri?|k80|Per il passato il verbo non cambia: basta dire quando.
k79|m8||เมื่อวานผมไปทะเลมาครับ|mʉaF-waan phomR pai thaH-lee maa khrapH|Ieri sono stato al mare||"Pai … maa" = sono andato e tornato.
k80|m8|lei|เมื่อวานอยู่บ้านทั้งวันค่ะ|mʉaF-waan yuuL baanF thangH wan khaF|Ieri sono stata a casa tutto il giorno
k81|m8||ไปกับใครครับ|pai kapL khrai khrapH|Con chi sei andata?|k82
k82|m8|lei|ไปกับเพื่อนค่ะ|pai kapL phʉanF khaF|Con un'amica
k83|m8||สนุกไหมครับ|saL-nukL maiR khrapH|Ti sei divertita?
k84|m8||ยังไม่ได้ทำครับ|yang maiF daiF tham khrapH|Non l'ho ancora fatto
k85|m8||ทำเสร็จแล้วครับ|tham setL lɛɛoH khrapH|Ho finito
k86|m2||เคยไปยุโรปไหมครับ|khəəi pai yuH-roopL maiR khrapH|Sei mai stata in Europa?|k87
k87|m2|lei|ยังไม่เคยค่ะ|yang maiF khəəi khaF|Mai, per ora
k88|m2||เคยไปครั้งนึงครับ|khəəi pai khrangH nʉng khrapH|Ci sono stato una volta
k89|m2||ผมเคยอยู่กรุงเทพหลายเดือนครับ|phomR khəəi yuuL krung-theepF laaiR dʉan khrapH|Ho vissuto a Bangkok per diversi mesi
k90|m2|sentire|มาเมืองไทยกี่ครั้งแล้วคะ|maa mʉang thai kiiL khrangH lɛɛoH khaH|Quante volte sei venuto in Thailandia?|k91
k91|m2||สองครั้งแล้วครับ|sɔɔngR khrangH lɛɛoH khrapH|Già due volte
k92|m2||ครั้งแรกคือปีที่แล้วครับ|khrangH rɛɛkF khʉʉ pii thiiF-lɛɛoH khrapH|La prima volta è stata l'anno scorso
k93|m8||ตอนแรกไม่ชอบ แต่ตอนนี้ชอบมากครับ|tɔɔn-rɛɛkF maiF chɔɔpF tɛɛL tɔɔn-niiH chɔɔpF maakF khrapH|All'inizio non mi piaceva, ma adesso mi piace molto||Schema perfetto per raccontare: all'inizio… ma adesso…
k94|m8||หลังจากนั้นก็กลับบ้านครับ|langR-caakL-nanH kɔɔF klapL baanF khrapH|Dopo sono tornato a casa
k95|m8||วันนั้นฝนตกหนักมากครับ|wan nanH fonR tokL nakL maakF khrapH|Quel giorno pioveva fortissimo
k96|m8||ผมหลงทางครับ|phomR longR thaang khrapH|Mi sono perso
k97|m8||แล้วเจอคนใจดีช่วยครับ|lɛɛoH cəə khon cai-dii chuaiF khrapH|Poi ho trovato una persona gentile che mi ha aiutato
k98|m8||จำได้ไหมครับ|cam daiF maiR khrapH|Ti ricordi?
k99|m8||จำไม่ได้ครับ|cam maiF daiF khrapH|Non mi ricordo
k100|m8||ลืมแล้วครับ|lʉʉm lɛɛoH khrapH|Me ne sono dimenticato
k101|m2||ตอนเด็กๆ อยู่ที่ไหนครับ|tɔɔn dekL dekL yuuL thiiF-naiR khrapH|Dove vivevi da piccola?|k16
k102|m2||ตอนเด็กผมชอบเตะบอลครับ|tɔɔn dekL phomR chɔɔpF teL bɔɔn khrapH|Da piccolo mi piaceva giocare a calcio
k103|m2||เรียนจบหรือยังครับ|rian copL rʉʉR yang khrapH|Hai finito gli studi?|k104
k104|m2|lei|เรียนจบแล้วค่ะ|rian copL lɛɛoH khaF|Sì, ho finito
k105|m2||เคยอยู่ต่างประเทศไหมครับ|khəəi yuuL taangL-praL-theetF maiR khrapH|Hai mai vissuto all'estero?|k87
k106|m2||รู้จักกันมานานแค่ไหนครับ|ruuH-cakL kan maa naan khɛɛF naiR khrapH|Da quanto vi conoscete?
k107|m9||เมื่อคืนนอนกี่โมงครับ|mʉaF-khʉʉn nɔɔn kiiL moong khrapH|A che ora hai dormito ieri notte?
k108|m9||ถึงโรงแรมแล้วครับ|thʉngR roong-rɛɛm lɛɛoH khrapH|Sono arrivato in hotel
k109|m8||มีพี่น้องไหมครับ|mii phiiF-nɔɔngH maiR khrapH|Hai fratelli o sorelle?|k110
k110|m8|lei|มีน้องสาวคนนึงค่ะ|mii nɔɔngH-saaoR khon nʉng khaF|Ho una sorella minore
k111|m8||ครอบครัวผมอยู่ที่อิตาลีครับ|khrɔɔpF-khrua phomR yuuL thiiF iL-taa-lii khrapH|La mia famiglia è in Italia
k112|m8||คิดถึงครอบครัวครับ|khitH-thʉngR khrɔɔpF-khrua khrapH|Mi manca la mia famiglia
k113|m8||สนิทกับแม่ไหมครับ|saL-nitL kapL mɛɛF maiR khrapH|Sei legata a tua mamma?|k114|La famiglia è un tema centrale: chiedere fa buona impressione.
k114|m8|lei|สนิทมากค่ะ|saL-nitL maakF khaF|Molto legata
k115|m8||พ่อแม่ทำงานอะไรครับ|phɔɔF mɛɛF tham-ngaan aL-rai khrapH|Che lavoro fanno i tuoi genitori?
k116|m8||คิดว่ายังไงครับ|khitH waaF yang-ngai khrapH|Cosa ne pensi?|k120
k117|m8||ผมคิดว่าดีครับ|phomR khitH waaF dii khrapH|Penso che vada bene
k118|m8||ผมเห็นด้วยครับ|phomR henR duaiF khrapH|Sono d'accordo
k119|m8||ผมไม่ค่อยเห็นด้วยครับ|phomR maiF khɔɔiF henR duaiF khrapH|Non sono tanto d'accordo||"Mâi khɔ̂ɔi" (non tanto) ammorbidisce qualsiasi no.
k120|m8|lei|แล้วแต่คนค่ะ|lɛɛoH-tɛɛL khon khaF|Dipende dalle persone
k121|m8||ก็จริงนะครับ|kɔɔF cing naH khrapH|In effetti è vero
k122|m8||ไม่ค่อยชอบครับ|maiF khɔɔiF chɔɔpF khrapH|Non mi piace tanto
k123|m8||เพราะคนไทยใจดีครับ|phrɔH khon thai cai-dii khrapH|Perché i thailandesi sono gentili
k124|m8|sentire|ทำไมถึงเรียนภาษาไทยคะ|tham-mai thʉngR rian phaa-saaR thai khaH|Perché studi il thai?|k125,k123|Te lo chiederanno tutti: prepara la risposta.
k125|m8||เพราะอยากคุยกับคนไทยครับ|phrɔH yaakL khui kapL khon thai khrapH|Perché voglio parlare con i thailandesi
k126|m8||ทำไมถึงชอบครับ|tham-mai thʉngR chɔɔpF khrapH|Perché ti piace?|k127
k127|m8|lei|เพราะสวยและเงียบค่ะ|phrɔH suayR lɛH ngiapF khaF|Perché è bello e silenzioso
k128|m8||อันไหนดีกว่าครับ|an-naiR dii kwaaL khrapH|Qual è meglio?
k129|m8||กรุงเทพสนุกกว่าครับ|krung-theepF saL-nukL kwaaL khrapH|Bangkok è più divertente
k130|m8||ดูซีรีส์ไหมครับ|duu sii-riiF maiR khrapH|Guardi serie TV?|k131
k131|m8|lei|ชอบซีรีส์เกาหลีค่ะ|chɔɔpF sii-riiF kao-liiR khaF|Mi piacciono le serie coreane
k132|m8||เล่นกีฬาอะไรครับ|lenF kii-laa aL-rai khrapH|Che sport fai?
k133|m8||ผมเล่นไม่เป็นครับ|phomR lenF maiF pen khrapH|Non so giocare||"Mâi pen" dopo un verbo = non sono capace, non ho imparato.
k134|m8||ร้องเพลงเก่งไหมครับ|rɔɔngH phleeng kengL maiR khrapH|Canti bene?|k135|Il karaoke è un classico.
k135|m8|lei|ร้องไม่เก่งเลยค่ะ|rɔɔngH maiF kengL ləəi khaF|Canto malissimo
k136|m8||ว่างๆ ชอบอ่านหนังสือครับ|waangF waangF chɔɔpF aanL nangR-sʉʉR khrapH|Quando sono libero mi piace leggere
k137|m8||เลี้ยงแมวไหมครับ|liangH mɛɛo maiR khrapH|Hai un gatto?
k138|m8||เพื่อนผมตลกมากครับ|phʉanF phomR taL-lokL maakF khrapH|Il mio amico è molto divertente
k139|m8||คุณเป็นคนยังไงครับ|khun pen khon yang-ngai khrapH|Che tipo di persona sei?|k140
k140|m8|lei|เป็นคนขี้อายค่ะ|pen khon khiiF-aai khaF|Sono timida
k141|m8||ผมเป็นคนใจเย็นครับ|phomR pen khon cai-yen khrapH|Sono una persona calma||"Cai-yen" (cuore fresco) è un gran complimento in Thailandia.
k142|m8||ขี้อายเหรอ ไม่น่าเชื่อเลยครับ|khiiF-aai rəəR maiF naaF chʉaF ləəi khrapH|Timida tu? Non ci credo!
k143|m9||ชอบคนแบบไหนครับ|chɔɔpF khon bɛɛpL naiR khrapH|Che tipo di persona ti piace?|k144
k144|m9|lei|ชอบคนจริงใจค่ะ|chɔɔpF khon cing-cai khaF|Mi piacciono le persone sincere
k145|m9||แซวเล่นครับ|sɛɛo lenF khrapH|Ti prendevo in giro
k146|m9|lei|งอนแล้วนะ|ngɔɔn lɛɛoH naH|Guarda che mi sono offesa (scherzoso)|d30,d31
k147|m9||ยิ้มอยู่คนเดียวเลยครับ|yimH yuuL khon diao ləəi khrapH|Sto sorridendo da solo
k148|m9||นึกถึงผมบ้างไหมครับ|nʉkH thʉngR phomR baangF maiR khrapH|Mi pensi ogni tanto?|k149
k149|m9|lei|นึกถึงทุกวันเลย|nʉkH thʉngR thukH wan ləəi|Ti penso ogni giorno
k150|m9||อย่าหัวเราะนะครับ|yaaL huaR-rɔH naH khrapH|Non ridere, eh
k151|m9||เพิ่งเห็นข้อความครับ|phəəngF henR khɔɔF-khwaam khrapH|Ho appena visto il messaggio
k152|m9||ขอโทษที่ตอบช้านะครับ|khɔɔR-thootF thiiF tɔɔpL chaaH naH khrapH|Scusa se rispondo tardi
k153|m9||โทรหาได้ไหมครับ|thoo haaR daiF maiR khrapH|Posso chiamarti?|d41
k154|m9||วิดีโอคอลกันไหมครับ|wiH-dii-oo khɔɔn kan maiR khrapH|Facciamo una videochiamata?|d41,d42
k155|m9||เดี๋ยวโทรกลับนะครับ|diaoR thoo klapL naH khrapH|Ti richiamo tra poco
k156|m9||ไม่ได้ยินเลยครับ|maiF daiF-yin ləəi khrapH|Non ti sento per niente
k157|m9||สัญญาณไม่ดีครับ|sanR-yaan maiF dii khrapH|La linea non è buona
k158|m9||พิมพ์ไทยไม่เก่ง ส่งเสียงได้ไหมครับ|phim thai maiF kengL songL siangR daiF maiR khrapH|Non scrivo bene in thai, posso mandarti un vocale?|d41|La frase che ti salva in chat: sposta tutto sui messaggi vocali.
k159|m9||อยู่กับคุณแล้วสบายใจครับ|yuuL kapL khun lɛɛoH saL-baai-cai khrapH|Con te sto bene
k160|m9||อยากรู้จักคุณมากกว่านี้ครับ|yaakL ruuH-cakL khun maakF kwaaL niiH khrapH|Vorrei conoscerti meglio
k161|m9||เราคุยกันถูกคอนะครับ|rao khui kan thuukL khɔɔ naH khrapH|Andiamo proprio d'accordo a parlare
k162|m9|lei|ค่อยๆ รู้จักกันนะคะ|khɔɔiF khɔɔiF ruuH-cakL kan naH khaH|Conosciamoci con calma
k163|m9||ผมผิดเองครับ|phomR phitL eeng khrapH|È colpa mia
k164|m9||ไม่ได้หมายความว่าอย่างนั้นครับ|maiF daiF maaiR-khwaam waaF yaangL nanH khrapH|Non intendevo quello||Utilissima quando una parola sbagliata crea confusione.
k165|m9||หายโกรธหรือยังครับ|haaiR krootL rʉʉR yang khrapH|Ti è passata l'arrabbiatura?|k166
k166|m9|lei|หายแล้วค่ะ|haaiR lɛɛoH khaF|Sì, mi è passata
k167|m9||ช่วยอธิบายหน่อยได้ไหมครับ|chuaiF aL-thiH-baai nɔɔiL daiF maiR khrapH|Me lo puoi spiegare?
k168|m9||ผมรู้สึกดีครับ|phomR ruuH-sʉkL dii khrapH|Mi sento bene
k169|m9||รู้สึกยังไงครับ|ruuH-sʉkL yang-ngai khrapH|Come ti senti?|k170
k170|m9|lei|เสียใจนิดหน่อยค่ะ|siaR-cai nitH-nɔɔiL khaF|Ci sono rimasta un po' male
k171|m9||ผมตื่นเต้นครับ|phomR tʉʉnL-tenF khrapH|Sono emozionato
k172|m9||กังวลเรื่องอะไรครับ|kang-won rʉangF aL-rai khrapH|Cosa ti preoccupa?
k173|m9||ไม่ต้องกังวลนะครับ|maiF tɔɔngF kang-won naH khrapH|Non preoccuparti
k174|m9||ผมอยู่ตรงนี้นะครับ|phomR yuuL trong-niiH naH khrapH|Io sono qui
k175|m9||เราเป็นแฟนกันไหมครับ|rao pen fɛɛn kan maiR khrapH|Ci mettiamo insieme?|k176|Solo quando vi frequentate davvero da un po'.
k176|m9|lei|ขอคิดดูก่อนนะคะ|khɔɔR khitH duu kɔɔnL naH khaH|Fammici pensare||Di solito è un forse: non insistere.
k177|m9||ผมจริงจังครับ|phomR cing-cang khrapH|Faccio sul serio
k178|m9||ผมเข้าใจ ไม่ต้องรีบตอบนะครับ|phomR khaoF-cai maiF tɔɔngF riipF tɔɔpL naH khrapH|Capisco, non devi rispondere subito
k179|m9||ไม่สบายเหรอครับ|maiF saL-baai rəəR khrapH|Non stai bene?
k180|m9||กินยาหรือยังครับ|kin yaa rʉʉR yang khrapH|Hai preso la medicina?
k181|m9||อยากให้ผมช่วยอะไรไหมครับ|yaakL haiF phomR chuaiF aL-rai maiR khrapH|Vuoi che ti aiuti in qualcosa?|k48
k182|m9|lei|ดีขึ้นแล้วค่ะ|dii khʉnF lɛɛoH khaF|Va già meglio
k183|m9||ผมไม่สะดวกใจครับ|phomR maiF saL-duakL cai khrapH|Non me la sento||Un no gentile ma chiaro.
k184|m9||ขอเป็นวันอื่นได้ไหมครับ|khɔɔR pen wan ʉʉnL daiF maiR khrapH|Possiamo fare un altro giorno?
k185|m9|lei|เป็นเพื่อนกันได้ไหมคะ|pen phʉanF kan daiF maiR khaH|Possiamo essere amici?|k186
k186|m9||ได้ครับ ไม่มีปัญหาครับ|daiF khrapH maiF mii pan-haaR khrapH|Certo, nessun problema||Accettare un no con eleganza lascia sempre una buona impressione.
k187|m9||ไม่มีเงินให้ยืมครับ|maiF mii ngən haiF yʉʉm khrapH|Non ho soldi da prestare||Se qualcuno conosciuto online ti chiede soldi, fermati qui.
k188|m8||พรุ่งนี้จะทำอะไรครับ|phrungF-niiH caL tham aL-rai khrapH|Cosa farai domani?||"Cà" prima del verbo = futuro. Tutto qui.
k189|m7||ผมจะไปเชียงใหม่ครับ|phomR caL pai chiang-maiL khrapH|Andrò a Chiang Mai
k190|m7||เดือนหน้าจะกลับไทยครับ|dʉan naaF caL klapL thai khrapH|Il mese prossimo torno in Thailandia
k191|m7|sentire|จะอยู่กี่วันคะ|caL yuuL kiiL wan khaH|Quanti giorni resterai?|k192
k192|m7||อยู่สองอาทิตย์ครับ|yuuL sɔɔngR aa-thitH khrapH|Resto due settimane
k193|m8||มีแผนอะไรไหมครับ|mii phɛɛnR aL-rai maiR khrapH|Hai programmi?
k194|m9||อาทิตย์หน้าว่างไหมครับ|aa-thitH naaF waangF maiR khrapH|Sei libera la settimana prossima?|d41,d42
k195|m9||ไปเที่ยวทะเลด้วยกันไหมครับ|pai thiaoF thaH-lee duaiF-kan maiR khrapH|Andiamo insieme al mare?|d41,d43
k196|m7||ไปยังไงดีครับ|pai yang-ngai dii khrapH|Come ci andiamo?|k197
k197|m7|lei|ไปรถไฟก็ได้ค่ะ|pai rotH-fai kɔɔF daiF khaF|Va bene anche in treno
k198|m6||จองโรงแรมหรือยังครับ|cɔɔng roong-rɛɛm rʉʉR yang khrapH|Hai già prenotato l'hotel?
k199|m6||เดี๋ยวผมจองให้ครับ|diaoR phomR cɔɔng haiF khrapH|Prenoto io
k200|m7||ใช้เวลากี่ชั่วโมงครับ|chaiH wee-laa kiiL chuaF-moong khrapH|Quante ore ci vogliono?
k201|m8||ผมอยากอยู่เมืองไทยครับ|phomR yaakL yuuL mʉang thai khrapH|Vorrei vivere in Thailandia
k202|m8||ความฝันของคุณคืออะไรครับ|khwaam-fanR khɔɔngR khun khʉʉ aL-rai khrapH|Qual è il tuo sogno?|k203|Una domanda che apre conversazioni lunghe.
k203|m8|lei|อยากเปิดร้านกาแฟค่ะ|yaakL pəətL raanH kaa-fɛɛ khaF|Vorrei aprire una caffetteria
k204|m8||อยากมีครอบครัวไหมครับ|yaakL mii khrɔɔpF-khrua maiR khrapH|Vorresti una famiglia?
k205|m8||ขอให้ฝันเป็นจริงนะครับ|khɔɔR haiF fanR pen cing naH khrapH|Ti auguro che il tuo sogno si avveri
k206|m8||ผมเชื่อว่าคุณทำได้ครับ|phomR chʉaF waaF khun tham daiF khrapH|Credo che tu ce la possa fare
k207|m8||ถ้าฝนตก เราไปคาเฟ่กันครับ|thaaF fonR tokL rao pai khaa-feeF kan khrapH|Se piove, andiamo in un caffè
k208|m8||ถ้าว่างบอกผมนะครับ|thaaF waangF bɔɔkL phomR naH khrapH|Se sei libera dimmelo
k209|m9||ถ้ามาอิตาลี ผมจะพาเที่ยวครับ|thaaF maa iL-taa-lii phomR caL phaa thiaoF khrapH|Se vieni in Italia, ti porto in giro
k210|m9|lei|อยากไปอิตาลีจังค่ะ|yaakL pai iL-taa-lii cang khaF|Che voglia di andare in Italia!|k209
k211|m8||เมื่อไหร่ครับ|mʉaF-raiL khrapH|Quando?|k212
k212|m8||เร็วๆ นี้ครับ|reo reo niiH khrapH|Presto
k213|m8||อยากเจอเพื่อนคุณครับ|yaakL cəə phʉanF khun khrapH|Vorrei conoscere i tuoi amici
k214|m8||นี่เพื่อนผมครับ|niiF phʉanF phomR khrapH|Questo è un mio amico
k215|m8||คุณแม่ สวัสดีครับ|khun mɛɛF saL-watL-dii khrapH|Buongiorno, signora (alla mamma di lei)||Con i genitori: mani giunte (wâi), leggero inchino, voce bassa.
k216|m8|sentire|กินเยอะๆ นะลูก|kin yəH yəH naH luukF|Mangia tanto, figliolo|k217
k217|m8||อาหารคุณแม่อร่อยมากครับ|aa-haanR khun mɛɛF aL-rɔɔiL maakF khrapH|Signora, il suo cibo è buonissimo
k218|m8||ขอบคุณที่ชวนผมมานะครับ|khɔɔpL-khun thiiF chuan phomR maa naH khrapH|Grazie di avermi invitato
k219|m8|sentire|คบกันนานหรือยัง|khopH kan naan rʉʉR yang|State insieme da molto?
k220|m11||ขอคิดแป๊บนึงครับ|khɔɔR khitH pɛpH nʉng khrapH|Fammi pensare un attimo||Meglio di un silenzio: ti dà tempo e resti in thai.
k221|m11||เรียกว่าอะไรนะครับ|riakF waaF aL-rai naH khrapH|Com'è che si chiama?
k222|m11||หมายถึงอะไรครับ|maaiR-thʉngR aL-rai khrapH|Cosa intendi?
k223|m11||ผมพูดถูกไหมครับ|phomR phuutF thuukL maiR khrapH|L'ho detto giusto?|na4
k224|m11||ถ้าพูดผิดบอกนะครับ|thaaF phuutF phitL bɔɔkL naH khrapH|Se sbaglio, dimmelo
k225|m11||เข้าใจครึ่งนึงครับ|khaoF-cai khrʉngF nʉng khrapH|Ho capito a metà
k226|m11||ประมาณนั้นครับ|praL-maan nanH khrapH|Più o meno così
k227|m11||ว่าแต่ วันนี้กินอะไรมาครับ|waaF-tɛɛL wan-niiH kin aL-rai maa khrapH|A proposito, cos'hai mangiato oggi?||"Wâa-tɛ̀ɛ" cambia argomento senza stacchi.
k228|m11||เปลี่ยนเรื่องดีกว่าครับ|plianL rʉangF dii kwaaL khrapH|Meglio cambiare argomento
k229|m11||ขอถามอะไรหน่อยได้ไหมครับ|khɔɔR thaamR aL-rai nɔɔiL daiF maiR khrapH|Posso chiederti una cosa?|k230
k230|m11|lei|ถามได้เลยค่ะ|thaamR daiF ləəi khaF|Chiedi pure
k231|m11||เรื่องนี้ตลกมากครับ|rʉangF niiH taL-lokL maakF khrapH|Questa storia fa troppo ridere
k232|m11||ไม่อยากเชื่อเลยครับ|maiF yaakL chʉaF ləəi khrapH|Non ci posso credere
k233|m2||ผมเรียนภาษาไทยมาสามเดือนแล้วครับ|phomR rian phaa-saaR thai maa saamR dʉan lɛɛoH khrapH|Studio il thai da tre mesi
k234|m2||ภาษาไทยยากแต่สนุกครับ|phaa-saaR thai yaakF tɛɛL saL-nukL khrapH|Il thai è difficile ma divertente
k235|m2||ผมอยากพูดให้เก่งกว่านี้ครับ|phomR yaakL phuutF haiF kengL kwaaL niiH khrapH|Vorrei parlarlo meglio di così
k236|m2||ขอบคุณที่คุยกับผมนะครับ|khɔɔpL-khun thiiF khui kapL phomR naH khrapH|Grazie di aver parlato con me
k237|m2||คุยกับคุณสนุกมากครับ|khui kapL khun saL-nukL maakF khrapH|È bellissimo parlare con te
k238|m2||ผมพูดไทยได้แล้วครับ|phomR phuutF thai daiF lɛɛoH khrapH|Adesso so parlare thai
`.trim().split('\n').forEach(l => { const [id, m, sp, th, r, it, rep, c] = l.split('|'); const x = {}; if (sp) x.sp = sp; if (rep) x.rep = rep.split(','); if (c) x.c = c; S.P(id, m, th, r, it, x); });

/* ───────── Parole nuove (stesso formato di parole.js) ───────── */
S.words = S.words.concat(`
ɔɔpH-fitH|ออฟฟิศ|ufficio
phaH-yaa-baan|พยาบาล|infermiera
khaaiR|ขาย|vendere
khɔɔngR ɔɔn-lai|ของออนไลน์|cose online
saL-nukL|สนุก|divertente, divertirsi
nakL|หนัก|pesante, forte
naaF-sonR-cai|น่าสนใจ|interessante
tham-mai|ทำไม|perché?
tham-mai thʉngR|ทำไมถึง|perché mai…?
yang-ngai tɔɔL|ยังไงต่อ|come continua
laoF|เล่า|raccontare
baanF kəətL|บ้านเกิด|paese natale
ii-saanR|อีสาน|Isan (nord-est)
chiang-maiL|เชียงใหม่|Chiang Mai
thiiF-nanF|ที่นั่น|lì
aa-kaatL|อากาศ|clima, aria
thiiF-sutL|ที่สุด|di più, il più
khʉʉ|คือ|è (= cioè)
somF-tam|ส้มตำ|som tam (insalata di papaya)
phit-saaF|พิซซ่า|pizza
chim|ชิม|assaggiare
dang|ดัง|famoso
sangL|สั่ง|ordinare
cetL moong|เจ็ดโมง|le sette
hokL moong|หกโมง|le sei
yutL|หยุด|essere di riposo, fermarsi
aa-thitH|อาทิตย์|domenica, settimana
wan aa-thitH|วันอาทิตย์|domenica
aa-thitH naaF|อาทิตย์หน้า|la settimana prossima
dʉan naaF|เดือนหน้า|il mese prossimo
aa-rom|อารมณ์|umore
bʉaL|เบื่อ|annoiarsi
nguangF|ง่วง|avere sonno
khriatF|เครียด|stressato
rʉʉR plaaoL|หรือเปล่า|o no?
cai-yen cai-yen|ใจเย็นๆ|con calma
cai-yen|ใจเย็น|calmo (cuore fresco)
mʉaF-khʉʉn|เมื่อคืน|ieri notte
mʉaF-waan|เมื่อวาน|ieri
tokL|ตก|cadere
fonR tokL|ฝนตก|piove
naaoR|หนาว|freddo (clima)
thaH-lee|ทะเล|mare
phuu-khaoR|ภูเขา|montagna
maakF kwaaL|มากกว่า|di più
duu nangR|ดูหนัง|guardare un film
dəən lenF|เดินเล่น|passeggiare
taL-laatL|ตลาด|mercato
klaang-khʉʉn|กลางคืน|notte, notturno
saL-duakL|สะดวก|comodo
saL-duakL cai|สะดวกใจ|sentirsela
lʉanF|เลื่อน|spostare, rimandare
dii-cai|ดีใจ|felice, contento
thiiF daiF|ที่ได้|di aver potuto
taL-lokL|ตลก|divertente, buffo
liangH|เลี้ยง|offrire, allevare
eeng|เอง|io stesso, da solo
capL mʉʉ|จับมือ|tenere la mano
thaaF|ถ้า|se
saL-baai-cai|สบายใจ|a proprio agio, sereno
thangH wan|ทั้งวัน|tutto il giorno
khrai|ใคร|chi
phʉanF|เพื่อน|amico/a
tham setL|ทำเสร็จ|finire di fare
yang maiF daiF|ยังไม่ได้|non ancora
yuH-roopL|ยุโรป|Europa
khrangH nʉng|ครั้งนึง|una volta
khrangH rɛɛkF|ครั้งแรก|la prima volta
khrangH|ครั้ง|volta
laaiR|หลาย|molti, diversi
dʉan|เดือน|mese
krung-theepF|กรุงเทพ|Bangkok
pii thiiF-lɛɛoH|ปีที่แล้ว|l'anno scorso
thiiF-lɛɛoH|ที่แล้ว|scorso, fa
tɔɔn-rɛɛkF|ตอนแรก|all'inizio
tɛɛL|แต่|ma
langR-caakL-nanH|หลังจากนั้น|dopo di che
nanH|นั้น|quello
longR thaang|หลงทาง|perdersi
cam|จำ|ricordare
lʉʉm|ลืม|dimenticare
tɔɔn dekL dekL|ตอนเด็กๆ|da piccoli
tɔɔn dekL|ตอนเด็ก|da bambino
dekL dekL|เด็กๆ|bambini
teL bɔɔn|เตะบอล|giocare a calcio
rian copL|เรียนจบ|finire gli studi
taangL-praL-theetF|ต่างประเทศ|estero
ruuH-cakL|รู้จัก|conoscere
naan khɛɛF naiR|นานแค่ไหน|da quanto tempo
roong-rɛɛm|โรงแรม|hotel
phiiF-nɔɔngH|พี่น้อง|fratelli e sorelle
nɔɔngH-saaoR|น้องสาว|sorella minore
khrɔɔpF-khrua|ครอบครัว|famiglia
saL-nitL|สนิท|legato, intimo
mɛɛF|แม่|mamma
khun mɛɛF|คุณแม่|signora (mamma)
phɔɔF|พ่อ|papà
henR duaiF|เห็นด้วย|essere d'accordo
henR|เห็น|vedere
maiF khɔɔiF|ไม่ค่อย|non tanto
phrɔH|เพราะ|perché (risposta)
khui|คุย|chiacchierare
lɛH|และ|e
ngiapF|เงียบ|silenzioso
an-naiR|อันไหน|quale
kwaaL|กว่า|più (di)
kwaaL niiH|กว่านี้|più di così
sii-riiF|ซีรีส์|serie TV
kao-liiR|เกาหลี|Corea
lenF|เล่น|giocare, suonare
kii-laa|กีฬา|sport
rɔɔngH|ร้อง|cantare
rɔɔngH phleeng|ร้องเพลง|cantare
aanL nangR-sʉʉR|อ่านหนังสือ|leggere
mɛɛo|แมว|gatto
khiiF-aai|ขี้อาย|timido/a
naaF chʉaF|น่าเชื่อ|credibile
chʉaF|เชื่อ|credere
bɛɛpL naiR|แบบไหน|di che tipo
bɛɛpL nanH|แบบนั้น|così, in quel modo
cing-cai|จริงใจ|sincero/a
sɛɛo lenF|แซวเล่น|prendere in giro
khon diao|คนเดียว|da solo
nʉkH thʉngR|นึกถึง|pensare a
huaR-rɔH|หัวเราะ|ridere
phəəngF|เพิ่ง|appena, da poco
khɔɔF-khwaam|ข้อความ|messaggio
tɔɔpL|ตอบ|rispondere
thoo haaR|โทรหา|telefonare a
thoo klapL|โทรกลับ|richiamare
wiH-dii-oo khɔɔn|วิดีโอคอล|videochiamata
sanR-yaan|สัญญาณ|segnale, linea
phim|พิมพ์|scrivere (tastiera)
thuukL khɔɔ|ถูกคอ|in sintonia
thuukL|ถูก|giusto (anche: economico)
phitL|ผิด|sbagliato, in torto
maaiR-khwaam|หมายความ|intendere
yaangL nanH|อย่างนั้น|in quel modo
haaiR krootL|หายโกรธ|smettere di essere arrabbiato
haaiR lɛɛoH|หายแล้ว|passato, guarito
aL-thiH-baai|อธิบาย|spiegare
ruuH-sʉkL|รู้สึก|sentire, provare
siaR-cai|เสียใจ|dispiaciuto, triste
tʉʉnL-tenF|ตื่นเต้น|emozionato
kang-won|กังวล|preoccuparsi
cing-cang|จริงจัง|serio
khitH duu|คิดดู|pensarci
dii khʉnF|ดีขึ้น|migliorare
pan-haaR|ปัญหา|problema
ngən|เงิน|soldi
yʉʉm|ยืม|prendere in prestito
phɛɛnR|แผน|programma, piano
rotH-fai|รถไฟ|treno
cɔɔng|จอง|prenotare
chuaF-moong|ชั่วโมง|ora (durata)
khwaam-fanR|ความฝัน|sogno
pen cing|เป็นจริง|diventare vero
khaa-feeF|คาเฟ่|caffetteria
phaa thiaoF|พาเที่ยว|portare in giro
mʉaF-raiL|เมื่อไหร่|quando
reo reo niiH|เร็วๆ นี้|presto
niiF|นี่|questo qui, ecco
luukF|ลูก|figlio/a
chuan|ชวน|invitare
khopH kan|คบกัน|stare insieme (coppia)
maaiR-thʉngR|หมายถึง|voler dire
khrʉngF nʉng|ครึ่งนึง|metà
praL-maan nanH|ประมาณนั้น|più o meno così
waaF-tɛɛL|ว่าแต่|a proposito
plianL|เปลี่ยน|cambiare
thaamR|ถาม|chiedere
yaakF|ยาก|difficile
chookF-dii|โชคดี|fortunato
phatL thai|ผัดไทย|pad thai
dʉʉmL|ดื่ม|bere
pɛpH diao|แป๊บเดียว|solo un attimo
sanR-yaa|สัญญา|promettere
khrʉangF-bin|เครื่องบิน|aereo
thuaF lookF|ทั่วโลก|in tutto il mondo
chəən|เชิญ|prego
cing cing|จริงๆ|davvero
nangF|นั่ง|sedersi
khruu|ครู|insegnante
phuu-ketL|ภูเก็ต|Phuket
khraao naaF|คราวหน้า|la prossima volta
han-looR|ฮัลโหล|pronto? (telefono)
thangH sɔɔngR yaangL|ทั้งสองอย่าง|entrambe le cose
`.trim().split('\n').map(l => l.split('|')));
Object.assign(S.wordFix, {
  k34: { pai: 'troppo' }, k158: { thai: 'thai' }, k190: { thai: 'Thailandia' }, k191: { yuuL: 'restare' }, k192: { yuuL: 'restare', 'aa-thitH': 'settimane' },
  k30: { dii: 'è meglio?' }, k57: { dii: 'è meglio?' }, k196: { dii: 'è meglio?' }, k137: { liangH: 'allevare, avere (animali)' }, k72: { liangH: 'offrire' },
  k147: { yuuL: '(in questo momento)' }, k79: { maa: '(e tornare)' }, k106: { maa: '(fino a ora)' }, k227: { maa: '(prima di ora)' }, k233: { maa: '(fino a ora)' },
  k12: { 'lɛɛoH': 'e' }, k97: { 'lɛɛoH': 'e poi' }, k159: { 'lɛɛoH': 'e così' }, k228: { dii: 'meglio' }, k133: { pen: 'essere capace' }, k235: { haiF: 'in modo da' }, k199: { haiF: '(per te)' }, k27: { haiF: '(per te)' }, k13: { haiF: '(a me)' }, k187: { haiF: 'da dare' }, k124: { 'maiR': '?' }
});

/* ───────── Conversazioni-traguardo ─────────
   Turni in fila: [battuta di lei, cosa devi fare tu, risposte [frase, qualità, commento]]. L'ultima riga chiude. */
const M = (id, title, who, role, place, lvl, mins, turns) => {
  const nodes = {}, key = i => i ? 't' + i : 's';
  turns.forEach((t, i) => { nodes[key(i)] = t.length === 1 ? { npc: [t[0]], end: true } : { npc: [t[0]], cue: t[1], o: t[2].map(o => ({ t: o[0], q: o[1], fb: o[2] || (o[1] === 2 ? 'Ottimo.' : ''), n: o[1] ? key(i + 1) : key(i) })) }; });
  S.D({ id, title, who, role, g: 'f', voice: 'airy', place, lvl, mins, romance: true, mission: true, nodes });
};
M('m01', 'Traguardo 1: prima chiacchierata', 'Nok', 'Ragazza conosciuta su un\'app di scambio lingue, 28 anni', 'Prima chiamata', 1, 2, [
  ['g2', 'Salutala.', [['g1', 2], ['g3', 2, 'Informale, va bene tra coetanei.'], ['g11', 0, 'Hai detto "grazie", ma lei ti ha salutato.']]],
  [['ชื่ออะไรคะ', 'chʉʉF aL-rai khaH', 'Come ti chiami?'], 'Dille il tuo nome.', [['i1', 2], ['i1b', 2, 'Molto thai: proporre un nome corto.'], ['i5', 0, 'Questa è la nazionalità: lei ha chiesto il nome.']]],
  [['ชื่อนกค่ะ มาจากไหนคะ', 'chʉʉF nokH khaF maa caakL naiR khaH', 'Io sono Nok. Da dove vieni?'], 'Dille da dove vieni.', [['i5', 2], [['มาจากอิตาลีครับ', 'maa caakL iL-taa-lii khrapH', 'Vengo dall\'Italia'], 2], ['i10', 0, 'Questo è il lavoro: lei ha chiesto da dove vieni.']]],
  [['อายุเท่าไหร่คะ', 'aa-yuH thaoF-raiL khaH', 'Quanti anni hai?'], 'Dille la tua età.', [['i6', 2], [['สามสิบสี่ครับ', 'saamR-sipL-siiL khrapH', 'Trentaquattro'], 2, 'Risposta corta, naturalissima.'], ['g22', 0, 'Hai detto che hai già mangiato!']]],
  [['เคยมาเมืองไทยไหมคะ', 'khəəi maa mʉang thai maiR khaH', 'Sei mai stato in Thailandia?'], 'Dille che ci sei già stato.', [['i12', 2], [['เคยครับ', 'khəəi khrapH', 'Sì, ci sono stato'], 2, 'Per dire sì si ripete il verbo della domanda.'], ['g23', 0, '"Yang ləəi" vuol dire "non ancora".']]],
  [['พูดไทยเก่งจังเลย', 'phuutF thai kengL cang ləəi', 'Parli benissimo thai!'], 'Rispondi con modestia.', [['i15', 2], ['i19', 2, 'Perfetto: la modestia piace molto.'], ['i14', 2]]],
  [['กินข้าวหรือยังคะ', 'kin khaaoF rʉʉR yang khaH', 'Hai mangiato?'], 'Rispondi: sì o non ancora.', [['g22', 2], ['g23', 2], ['g24', 2, 'E le hai rimandato la domanda.'], ['g13', 0, '"Mâi pen rai" non risponde alla domanda.']]],
  [['กินแล้วค่ะ ต้องไปแล้วนะคะ', 'kin lɛɛoH khaF tɔɔngF pai lɛɛoH naH khaH', 'Io sì. Ora devo andare'], 'Salutala.', [['g17', 2], [['แล้วคุยกันนะครับ', 'lɛɛoH khui kan naH khrapH', 'Ci sentiamo'], 2], ['g14', 0, 'Non c\'è niente di cui scusarsi: basta un saluto.']]],
  [['แล้วเจอกันนะคะ', 'lɛɛoH cəə kan naH khaH', 'A presto!']]]);
M('m02', 'Traguardo 2: scopri chi è lei', 'Praew', 'Impiegata, 30 anni, curiosa', 'Caffetteria a Bangkok', 1, 3, [
  [['สวัสดีค่ะ ชื่อแพรวค่ะ', 'saL-watL-dii khaF chʉʉF phrɛɛo khaF', 'Ciao, mi chiamo Praew'], 'Presentati o dille che è un piacere.', [['i17', 2], ['i1', 2], ['g17', 0, 'Questo è un arrivederci: avete appena iniziato!']]],
  [['ยินดีที่ได้รู้จักค่ะ', 'yin-dii thiiF daiF ruuH-cakL khaF', 'Piacere mio'], 'Chiedile di dove è.', [['k14', 2, 'È proprio così che lo chiedono i thai.'], ['i4', 2], ['n7', 0, 'Le hai chiesto che ore sono.']]],
  [['เป็นคนเชียงใหม่ค่ะ เคยไปไหมคะ', 'pen khon chiang-maiL khaF khəəi pai maiR khaH', 'Sono di Chiang Mai. Ci sei mai stato?'], 'Rispondi: ci sei stato oppure no.', [['k17', 2], ['k18', 2], ['i5', 0, 'Hai detto che sei italiano, ma ha chiesto se ci sei stato.']]],
  [['ดีจังค่ะ', 'dii cang khaF', 'Che bello'], 'Chiedile com\'è lì.', [['k19', 2, 'Domanda aperta: la fai parlare.'], ['x18', 0, 'Le hai chiesto cosa significa.']]],
  ['k20', 'Chiedile se studia o lavora.', [['k1', 2], ['i9', 2]]],
  ['k2', 'Fai una domanda sul suo lavoro.', [['k5', 2], ['k7', 2], ['i10', 1, 'Va bene, ma così hai spostato il discorso su di te.']]],
  [['หนักนิดนึง แต่สนุกดีค่ะ', 'nakL nitH nʉng tɛɛL saL-nukL dii khaF', 'Un po\' pesante, ma divertente'], 'Chiedile cosa le piace fare, mangiare o ascoltare.', [['e15', 2], ['d11', 2], ['e21', 2]]],
  [['ชอบเพลงกับอาหารค่ะ แล้วคุณล่ะคะ', 'chɔɔpF phleeng kapL aa-haanR khaF lɛɛoH khun laF khaH', 'Musica e cibo. E tu?'], 'Dille cosa piace a te.', [['k9', 2, 'Un gusto in comune: ottimo gancio.'], ['e18', 2], ['e16', 2], ['e17', 2]]],
  [['น่าสนใจนะคะ ชอบเมืองไทยไหมคะ', 'naaF-sonR-cai naH khaH chɔɔpF mʉang thai maiR khaH', 'Interessante! Ti piace la Thailandia?'], 'Rispondi e, se riesci, spiega perché.', [['i22', 2], ['i22b', 2, 'Hai dato anche il motivo: così la conversazione continua.'], ['na5', 0, 'Hai detto "no, non è così".']]],
  [['ดีจังเลยค่ะ ไว้คุยกันอีกนะคะ', 'dii cang ləəi khaF waiH khui kan iikL naH khaH', 'Che bello! Risentiamoci']]]);
M('m03', 'Traguardo 3: a cena con lei', 'Ning', 'Amica appena conosciuta, 29 anni, golosa', 'Ristorante isan', 1, 4, [
  [['หิวหรือยังคะ', 'hiuR rʉʉR yang khaH', 'Hai già fame?'], 'Dille che hai fame.', [['k29', 2], [['หิวมากครับ', 'hiuR maakF khrapH', 'Ho molta fame'], 2], ['r27', 0, 'Hai detto che sei pieno!']]],
  [['กินอะไรดีคะ', 'kin aL-rai dii khaH', 'Cosa mangiamo?'], 'Chiedi un consiglio o lascia scegliere lei.', [['r5', 2], [['แล้วแต่คุณเลยครับ', 'lɛɛoH-tɛɛL khun ləəi khrapH', 'Decidi tu'], 2]]],
  [['ส้มตำอร่อยมากค่ะ กินเผ็ดได้ไหมคะ', 'somF-tam aL-rɔɔiL maakF khaF kin phetL daiF maiR khaH', 'Il som tam è buonissimo. Mangi piccante?'], 'Dille quanto piccante vuoi.', [['r14b', 2], ['r12', 2], ['r11', 1, 'Va bene, ma il som tam senza peperoncino la farà sorridere.'], ['r9', 0, 'Questo è "poco zucchero".']]],
  [['ดื่มอะไรดีคะ', 'dʉʉmL aL-rai dii khaH', 'Cosa beviamo?'], 'Ordina da bere.', [['r6', 2], ['r24', 2], ['r7', 1, 'Il ghiaccio va bene, ma manca la bevanda!']]],
  [['อาหารมาแล้วค่ะ ลองชิมดูนะคะ', 'aa-haanR maa lɛɛoH khaF lɔɔng chim duu naH khaH', 'Ecco il cibo. Assaggia!'], 'Di\' com\'è.', [['r22', 2], ['k34', 2, 'Onesto! Lei riderà.']]],
  [['ชอบอาหารไทยไหมคะ', 'chɔɔpF aa-haanR thai maiR khaH', 'Ti piace il cibo thai?'], 'Rispondi, poi le parlerai di te.', [['k21', 2], [['ชอบผัดไทยที่สุดครับ', 'chɔɔpF phatL thai thiiF-sutL khrapH', 'Il mio preferito è il pad thai'], 2]]],
  [['ดีจังค่ะ', 'dii cang khaF', 'Che bello'], 'Chiedile se conosce il cibo italiano.', [['k24', 2], ['k22', 2, 'Bene anche chiedere il suo piatto preferito.']]],
  [['ชอบพิซซ่ามากค่ะ ทำเป็นไหมคะ', 'chɔɔpF phit-saaF maakF khaF tham pen maiR khaH', 'Adoro la pizza! La sai fare?'], 'Vantati un po\' o promettile una cena.', [['k26', 2], ['k27', 2, 'Hai appena preparato il prossimo invito.']]],
  [['จริงเหรอคะ', 'cing rəəR khaH', 'Davvero?'], 'Conferma.', [[['จริงครับ', 'cing khrapH', 'Davvero'], 2], ['k27', 2]]],
  [['อิ่มแล้วค่ะ', 'imL lɛɛoH khaF', 'Sono piena'], 'Chiedi il conto.', [['r18', 2], ['r19', 2], ['k35', 1, 'Lei ha appena detto che è piena: però è un gesto gentile.']]],
  [['อร่อยมากเลย ขอบคุณนะคะ', 'aL-rɔɔiL maakF ləəi khɔɔpL-khun naH khaH', 'Buonissimo, grazie!']]]);
M('m04', 'Traguardo 4: la telefonata della sera', 'Bee', 'Ragazza con cui ti scrivi, 27 anni', 'Chiamata su LINE, dopo cena', 2, 4, [
  [['ทำอะไรอยู่คะ', 'tham aL-rai yuuL khaH', 'Che stai facendo?'], 'Dille cosa stai facendo.', [[['อยู่บ้านครับ', 'yuuL baanF khrapH', 'Sono a casa'], 2], [['กำลังกินข้าวครับ', 'kam-lang kin khaaoF khrapH', 'Sto mangiando'], 2, '"Kam-lang" + verbo = sto facendo.'], [['กำลังเรียนภาษาไทยครับ', 'kam-lang rian phaa-saaR thai khrapH', 'Sto studiando thai'], 2, 'Punti extra.'], ['g21', 1, 'Naturale, ma non hai risposto alla sua domanda.']]],
  [['วันนี้เป็นยังไงบ้างคะ', 'wan-niiH pen yang-ngai baangF khaH', 'Com\'è andata oggi?'], 'Raccontale come stai.', [['k43', 2], [['เหนื่อยนิดหน่อยครับ', 'nʉaiL nitH-nɔɔiL khrapH', 'Un po\' stanco'], 2], [['ก็ดีครับ', 'kɔɔF dii khrapH', 'Bene, dai'], 2]]],
  [['วันนี้งานเยอะไหมคะ', 'wan-niiH ngaan yəH maiR khaH', 'Avevi tanto lavoro oggi?'], 'Parlale del lavoro.', [[['งานเยอะมากครับ', 'ngaan yəH maakF khrapH', 'Tantissimo lavoro'], 2], [['ไม่เยอะครับ', 'maiF yəH khrapH', 'Non tanto'], 2], ['k46', 2]]],
  [['สู้ๆ นะคะ', 'suuF suuF naH khaH', 'Forza!'], 'Ringrazia e chiedi di lei.', [[['ขอบคุณครับ แล้วคุณล่ะครับ', 'khɔɔpL-khun khrapH lɛɛoH khun laF khrapH', 'Grazie, e tu?'], 2, 'Hai ringraziato e rilanciato: perfetto.'], ['g10', 2], ['g11', 1, 'Gentile, ma così la palla resta ferma.']]],
  [['วันนี้เหนื่อยมากค่ะ', 'wan-niiH nʉaiL maakF khaF', 'Oggi sono stanchissima'], 'Mostrale che ci tieni.', [['g20', 2], ['k47', 2], ['k6', 0, 'Hai detto "è divertente": non adesso!']]],
  [['พรุ่งนี้ต้องตื่นเช้าค่ะ', 'phrungF-niiH tɔɔngF tʉʉnL chaaoH khaF', 'Domani devo svegliarmi presto'], 'Chiedile a che ora si sveglia.', [['k36', 2], ['e11', 2, 'Bene: chiedi se domani lavora.']]],
  [['หกโมงเช้าค่ะ ต้องไปทำงาน', 'hokL moong chaaoH khaF tɔɔngF pai tham-ngaan', 'Alle sei di mattina, devo lavorare'], 'Chiedile quando è di riposo.', [['k41', 2, 'Ora sai quando invitarla.'], ['k40', 2]]],
  [['หยุดวันอาทิตย์ค่ะ ที่นั่นอากาศเป็นยังไงคะ', 'yutL wan aa-thitH khaF thiiF-nanF aa-kaatL pen yang-ngai khaH', 'La domenica. Lì che tempo fa?'], 'Dille che tempo fa.', [['k52', 2], ['e13', 2], ['e14', 2]]],
  [['ง่วงแล้วค่ะ', 'nguangF lɛɛoH khaF', 'Ho sonno'], 'Dalle la buonanotte.', [['g6', 2], ['g7', 2, 'Dolce: andate a dormire insieme, a distanza.'], ['k45', 1, 'Anche tu hai sonno: aggiungi "fǎn dii ná".']]],
  [['ฝันดีนะคะ', 'fanR dii naH khaH', 'Sogni d\'oro']]]);
M('m05', 'Traguardo 5: invitala a uscire', 'Fah', 'Grafica, 29 anni, allegra e impegnata', 'Chiamata, poi il giorno dell\'appuntamento', 2, 4, [
  [['สวัสดีค่ะ เป็นไงบ้างคะ', 'saL-watL-dii khaF pen ngai baangF khaH', 'Ciao, come va?'], 'Dille come stai.', [['g9', 2], ['k43', 2]]],
  [['ดีจังเลยค่ะ', 'dii cang ləəi khaF', 'Che bello'], 'Invitala: caffè, cena, film o passeggiata.', [['d7', 2], ['d10', 2], ['k59', 2], ['k61', 2], ['d20', 0, 'Troppo presto per un "ti amo"!']]],
  [['ก็น่าสนใจนะคะ', 'kɔɔF naaF-sonR-cai naH khaH', 'Mmh, interessante'], 'Chiedile quando è libera o proponi un giorno.', [['d8', 2], [['วันเสาร์ดีไหมครับ', 'wan saoR dii maiR khrapH', 'Sabato va bene?'], 2]]],
  [['วันเสาร์ไม่ว่างค่ะ วันอาทิตย์ได้ไหมคะ', 'wan saoR maiF waangF khaF wan aa-thitH daiF maiR khaH', 'Sabato non posso. Domenica va bene?'], 'Accetta domenica.', [['na6', 2], [['วันอาทิตย์ได้ครับ', 'wan aa-thitH daiF khrapH', 'Domenica va bene'], 2, 'Ripetere il giorno evita malintesi.'], ['k64', 1, 'Corretto se non puoi, ma avevi quasi l\'appuntamento!']]],
  [['กี่โมงดีคะ', 'kiiL moong dii khaH', 'A che ora?'], 'Proponi un orario.', [[['หนึ่งทุ่มดีไหมครับ', 'nʉngL thumF dii maiR khrapH', 'Alle sette di sera va bene?'], 2], [['หกโมงเย็นดีไหมครับ', 'hokL moong yen dii maiR khrapH', 'Alle sei di sera va bene?'], 2], ['n8', 1, 'Le rimandi la domanda: funziona, ma proponi tu.']]],
  [['ได้ค่ะ เจอกันที่ไหนคะ', 'daiF khaF cəə kan thiiF-naiR khaH', 'Ok, dove ci vediamo?'], 'Proponi un posto o offriti di passare a prenderla.', [['k58', 2], ['k63', 2]]],
  [['โอเคค่ะ มีไลน์ไหมคะ', 'oo-khee khaF mii lai maiR khaH', 'Ok. Hai LINE?'], 'Scambiatevi il LINE.', [['d2', 2], [['มีครับ สแกนเลยครับ', 'mii khrapH saL-kɛɛn ləəi khrapH', 'Sì, scansiona pure'], 2]]],
  [['(วันอาทิตย์) อยู่ไหนแล้วคะ', 'yuuL naiR lɛɛoH khaH', '(Domenica sera, al telefono) Dove sei?'], 'Dille che stai arrivando.', [['t13', 2], ['t16', 2], ['k66', 2], ['g7', 0, 'Hai detto che vai a dormire!']]],
  [['โอเคค่ะ แล้วเจอกันนะคะ', 'oo-khee khaF lɛɛoH cəə kan naH khaH', 'Ok, a tra poco!']]]);
M('m06', 'Traguardo 6: il primo appuntamento', 'Fah', 'Grafica, 29 anni: finalmente dal vivo', 'Ristorante sul fiume, domenica sera', 2, 5, [
  [['ขอโทษที่มาช้านะคะ', 'khɔɔR-thootF thiiF maa chaaH naH khaH', 'Scusa il ritardo'], 'Rassicurala o dille che sei felice di vederla.', [['g13', 2], ['k69', 2, 'Molto carino.']]],
  [['รอนานไหมคะ', 'rɔɔ naan maiR khaH', 'Hai aspettato tanto?'], 'Dille di no.', [[['ไม่นานครับ', 'maiF naan khrapH', 'No, poco'], 2], [['แป๊บเดียวครับ', 'pɛpH diao khrapH', 'Solo un attimo'], 2]]],
  [['วันนี้หล่อจังเลย', 'wan-niiH lɔɔL cang ləəi', 'Come sei bello oggi'], 'Ricambia il complimento.', [['k71', 2], ['d6', 2], ['g11', 1, 'Va bene, ma puoi ricambiare.']]],
  [['ปากหวานนะคะ', 'paakL waanR naH khaH', 'Che adulatore'], 'Stai al gioco.', [['d27', 2], ['d23', 2], ['k70', 2]]],
  [['มีแฟนหรือยังคะ', 'mii fɛɛn rʉʉR yang khaH', 'Hai la ragazza?'], 'Dille che sei single.', [['d36', 2], [['ยังไม่มีครับ แล้วคุณล่ะครับ', 'yang maiF mii khrapH lɛɛoH khun laF khrapH', 'Non ancora. E tu?'], 2, 'Risposta e rilancio: perfetto.'], ['d20', 0, 'Le hai detto "ti amo": un passo alla volta!']]],
  [['โสดเหมือนกันค่ะ', 'sootL mʉanR-kan khaF', 'Anch\'io sono single'], 'Reagisci con un sorriso.', [[['ดีใจจังครับ', 'dii-cai cang khrapH', 'Che bella notizia'], 2], [['โชคดีจังครับ', 'chookF-dii cang khrapH', 'Che fortuna'], 2], ['d3', 2]]],
  [['ถ่ายรูปกันไหมคะ', 'thaaiL ruupF kan maiR khaH', 'Facciamo una foto?'], 'Accetta.', [['na6', 2], [['ได้เลยครับ', 'daiF ləəi khrapH', 'Certo, volentieri'], 2]]],
  [['อิ่มแล้วค่ะ เช็คบิลไหมคะ', 'imL lɛɛoH khaF chekH bin maiR khaH', 'Sono piena. Chiediamo il conto?'], 'Offri tu.', [['k72', 2], ['r21', 2], ['r20', 1, 'Si può, ma se l\'hai invitata tu di solito offri tu.']]],
  [['ขอบคุณนะคะ วันนี้สนุกมากค่ะ', 'khɔɔpL-khun naH khaH wan-niiH saL-nukL maakF khaF', 'Grazie, oggi è stato bellissimo'], 'Dille che è stato bello anche per te.', [['k73', 2], ['d34', 2, 'Chiaro e dolce.']]],
  [['ดึกแล้ว ต้องกลับบ้านค่ะ', 'dʉkL lɛɛoH tɔɔngF klapL baanF khaF', 'È tardi, devo tornare a casa'], 'Accompagnala o chiedile di avvisarti.', [['k74', 2], ['d15', 2]]],
  [['ถึงบ้านแล้วจะบอกนะคะ', 'thʉngR baanF lɛɛoH caL bɔɔkL naH khaH', 'Quando arrivo ti avviso']]]);
M('m07', 'Traguardo 7: racconta una storia', 'Mind', 'Fotografa, 31 anni, viaggiatrice', 'Caffetteria, pomeriggio di pioggia', 2, 5, [
  ['k90', 'Dille quante volte sei venuto.', [['k91', 2], [['หลายครั้งแล้วครับ', 'laaiR khrangH lɛɛoH khrapH', 'Già diverse volte'], 2], ['k92', 2]]],
  [['ชอบกรุงเทพไหมคะ', 'chɔɔpF krung-theepF maiR khaH', 'Ti piace Bangkok?'], 'Rispondi. Prova "all\'inizio… ma adesso…".', [['k93', 2, 'Una frase lunga e naturale: bravissimo.'], ['i22', 2]]],
  [['ทำไมถึงชอบคะ', 'tham-mai thʉngR chɔɔpF khaH', 'Perché ti piace?'], 'Spiega il motivo.', [['i22b', 2], [['คนใจดีครับ', 'khon cai-dii khrapH', 'La gente è gentile'], 2]]],
  [['มีเรื่องสนุกๆ ไหมคะ เล่าให้ฟังหน่อย', 'mii rʉangF saL-nukL saL-nukL maiR khaH laoF haiF fang nɔɔiL', 'Hai qualche storia divertente? Racconta!'], 'Inizia: ti sei perso, oppure quel giorno pioveva.', [['k96', 2], ['k95', 2]]],
  [['จริงเหรอ แล้วยังไงต่อคะ', 'cing rəəR lɛɛoH yang-ngai tɔɔL khaH', 'Davvero? E poi?'], 'Continua: hai trovato qualcuno di gentile, poi sei tornato a casa.', [['k97', 2], ['k94', 2]]],
  [['โชคดีจังเลย', 'chookF-dii cang ləəi', 'Che fortuna!'], 'Ora chiedi a lei cosa ha fatto ieri.', [['k78', 2], ['g10', 2]]],
  [['เมื่อวานไปทะเลมาค่ะ', 'mʉaF-waan pai thaH-lee maa khaF', 'Ieri sono stata al mare'], 'Fai una domanda sulla gita.', [['k81', 2], ['k83', 2], ['k13', 2, 'Perfetto per farla raccontare.']]],
  [['ไปกับเพื่อนค่ะ สนุกมาก เคยไปภูเก็ตไหมคะ', 'pai kapL phʉanF khaF saL-nukL maakF khəəi pai phuu-ketL maiR khaH', 'Con un\'amica, bellissimo. Sei mai stato a Phuket?'], 'Rispondi: una volta, sì o mai.', [['k88', 2], ['k17', 2], ['k18', 2]]],
  [['คุณเล่าสนุกมากค่ะ', 'khun laoF saL-nukL maakF khaF', 'Racconti benissimo'], 'Ringrazia o sii modesto.', [['g11', 2], ['i19', 2]]],
  [['วันหลังเล่าอีกนะคะ', 'wan langR laoF iikL naH khaH', 'La prossima volta raccontami ancora']]]);
M('m08', 'Traguardo 8: famiglia e opinioni', 'Kwan', 'Insegnante, 32 anni, riflessiva', 'Parco Lumphini', 2, 6, [
  [['ครอบครัวอยู่ที่ไหนคะ', 'khrɔɔpF-khrua yuuL thiiF-naiR khaH', 'Dove vive la tua famiglia?'], 'Dille dov\'è la tua famiglia.', [['k111', 2], [['อยู่ที่อิตาลีครับ', 'yuuL thiiF iL-taa-lii khrapH', 'In Italia'], 2]]],
  [['คิดถึงไหมคะ', 'khitH-thʉngR maiR khaH', 'Ti mancano?'], 'Rispondi con sincerità.', [['k112', 2], [['คิดถึงมากครับ', 'khitH-thʉngR maakF khrapH', 'Molto'], 2]]],
  [['น่ารักจังค่ะ', 'naaF-rakH cang khaF', 'Che dolce'], 'Chiedile della sua famiglia.', [['k109', 2], ['e22', 2], ['k115', 2]]],
  [['มีน้องสาวคนนึงค่ะ สนิทกันมาก', 'mii nɔɔngH-saaoR khon nʉng khaF saL-nitL kan maakF', 'Ho una sorella, siamo molto legate'], 'Reagisci o chiedi ancora.', [['k10', 2], ['k113', 2], [['ดีจังครับ', 'dii cang khrapH', 'Che bello'], 2]]],
  [['ทำไมถึงเรียนภาษาไทยคะ', 'tham-mai thʉngR rian phaa-saaR thai khaH', 'Perché studi il thai?'], 'Spiega con "phrɔ́" (perché).', [['k125', 2], ['k123', 2]]],
  [['กรุงเทพกับเชียงใหม่ อันไหนดีกว่าคะ', 'krung-theepF kapL chiang-maiL an-naiR dii kwaaL khaH', 'Bangkok o Chiang Mai: qual è meglio?'], 'Di\' la tua.', [['k129', 2], [['เชียงใหม่ดีกว่าครับ', 'chiang-maiL dii kwaaL khrapH', 'Meglio Chiang Mai'], 2]]],
  [['กวางคิดว่าเชียงใหม่ดีกว่าค่ะ เงียบดี', 'kwaang khitH waaF chiang-maiL dii kwaaL khaF ngiapF dii', 'Per me è meglio Chiang Mai: è tranquilla'], 'Di\' se sei d\'accordo.', [['k118', 2], ['k119', 2, 'Disaccordo gentile: perfetto.'], ['k121', 2]]],
  [['คุณเป็นคนยังไงคะ', 'khun pen khon yang-ngai khaH', 'Che tipo di persona sei?'], 'Descriviti.', [['k141', 2], [['ผมเป็นคนขี้อายครับ', 'phomR pen khon khiiF-aai khrapH', 'Sono timido'], 2], [['ผมเป็นคนตลกครับ', 'phomR pen khon taL-lokL khrapH', 'Sono uno che fa ridere'], 2]]],
  [['555 จริงเหรอคะ', 'haaF haaF haaF cing rəəR khaH', 'Ahah, davvero?'], 'Conferma, scherza o chiedi che tipo è lei.', [['d27', 2], ['d23', 2], ['k139', 2]]],
  [['คุยสนุกมากเลยค่ะ', 'khui saL-nukL maakF ləəi khaF', 'È stato bello parlare con te']]]);
M('m09', 'Traguardo 9: messaggi e flirt', 'Nan', 'Ragazza che frequenti da qualche settimana, 30 anni', 'Vocali su LINE, poi chiamata', 2, 6, [
  [['หายไปไหนมาคะ', 'haaiR pai naiR maa khaH', 'Dove eri sparito?'], 'Scusati per il ritardo.', [['k152', 2], ['k151', 2]]],
  ['k146', 'Fai pace scherzando.', [['d30', 2], ['d31', 2], ['k6', 0, 'Le hai detto "è divertente": rischioso!']]],
  [['ล้อเล่นค่ะ 555 คิดถึงไหมคะ', 'lɔɔH-lenF khaF haaF haaF haaF khitH-thʉngR maiR khaH', 'Scherzo, ahah. Ti sono mancata?'], 'Dille che ti è mancata.', [['d12', 2], ['d13', 2]]],
  [['คิดถึงเหมือนกันค่ะ', 'khitH-thʉngR mʉanR-kan khaF', 'Anche tu mi sei mancato'], 'Proponi una chiamata.', [['k153', 2], ['k154', 2], ['d51', 2, 'Molto romantico.']]],
  [['ฮัลโหล ได้ยินไหมคะ', 'han-looR daiF-yin maiR khaH', '(Al telefono) Pronto, mi senti?'], 'Rispondi: la senti oppure no.', [[['ได้ยินครับ', 'daiF-yin khrapH', 'Sì, ti sento'], 2], ['k156', 2], ['k157', 2]]],
  [['ตอนนี้ทำอะไรอยู่คะ', 'tɔɔn-niiH tham aL-rai yuuL khaH', 'Cosa stai facendo adesso?'], 'Rispondi in modo dolce.', [['k147', 2], [['คิดถึงคุณอยู่ครับ', 'khitH-thʉngR khun yuuL khrapH', 'Ti sto pensando'], 2]]],
  [['ปากหวานอีกแล้ว', 'paakL waanR iikL lɛɛoH', 'Di nuovo adulatore'], 'Stai al gioco.', [['d27', 2], ['k145', 2]]],
  [['วันนี้เหนื่อยมากเลยค่ะ', 'wan-niiH nʉaiL maakF ləəi khaF', 'Oggi sono stanchissima'], 'Prenditi cura di lei.', [['g20', 2], ['d14', 2], ['g18', 2]]],
  [['คุยกับคุณแล้วสบายใจค่ะ', 'khui kapL khun lɛɛoH saL-baai-cai khaF', 'Parlare con te mi fa stare bene'], 'Dille che è lo stesso per te.', [['k159', 2], ['d46', 2], ['k161', 2]]],
  [['ต้องนอนแล้วค่ะ', 'tɔɔngF nɔɔn lɛɛoH khaF', 'Devo andare a dormire'], 'Dalle una buonanotte dolce.', [['d17', 2], ['g6', 2]]],
  [['ฝันดีนะคะ จ้า', 'fanR dii naH khaH caaF', 'Sogni d\'oro']]]);
M('m10', 'Traguardo 10: chiarire un malinteso', 'Nan', 'È un po\' fredda: ieri non le hai risposto', 'Chiamata, la sera dopo', 3, 6, [
  [['ไม่มีอะไรค่ะ', 'maiF mii aL-rai khaF', 'Niente. (tono freddo)'], 'Capisci che qualcosa non va: chiediglielo.', [['k47', 2], ['d31', 2], ['na20', 0, '"Ok" e basta peggiora le cose: chiedile cos\'ha.']]],
  [['เมื่อวานทำไมไม่ตอบคะ', 'mʉaF-waan tham-mai maiF tɔɔpL khaH', 'Perché ieri non hai risposto?'], 'Scusati.', [['d28', 2], ['k163', 2], ['k152', 2]]],
  [['คิดว่าคุณไม่อยากคุยแล้ว', 'khitH waaF khun maiF yaakL khui lɛɛoH', 'Pensavo che non volessi più parlarmi'], 'Spiega che è un malinteso.', [['d29', 2], ['k164', 2]]],
  [['แนนเสียใจนะคะ', 'nɛɛn siaR-cai naH khaH', 'Ci sono rimasta male'], 'Mostrale che capisci.', [[['ขอโทษจริงๆ ครับ', 'khɔɔR-thootF cing cing khrapH', 'Mi dispiace davvero'], 2], ['k163', 2], ['d30', 2]]],
  [['เมื่อวานเป็นอะไรคะ', 'mʉaF-waan pen aL-rai khaH', 'Cosa avevi ieri?'], 'Dalle il motivo: non stavi bene o avevi tanto lavoro.', [['x2', 2], [['งานเยอะมากครับ', 'ngaan yəH maakF khrapH', 'Avevo tantissimo lavoro'], 2], ['k46', 2]]],
  [['อ้าว ตอนนี้ดีขึ้นหรือยังคะ', 'aaoF tɔɔn-niiH dii khʉnF rʉʉR yang khaH', 'Oh! E adesso va meglio?'], 'Rassicurala.', [[['ดีขึ้นแล้วครับ', 'dii khʉnF lɛɛoH khrapH', 'Va meglio'], 2], ['k173', 2]]],
  [['คราวหน้าบอกกันนะคะ', 'khraao naaF bɔɔkL kan naH khaH', 'La prossima volta dimmelo'], 'Prometti.', [[['สัญญาครับ', 'sanR-yaa khrapH', 'Promesso'], 2], [['ผมจะบอกครับ', 'phomR caL bɔɔkL khrapH', 'Te lo dirò'], 2], ['na6', 2]]],
  [['โอเคค่ะ', 'oo-khee khaF', 'Va bene'], 'Chiedile se le è passata.', [['k165', 2], ['k169', 2]]],
  [['หายแล้วค่ะ แล้วคุณคิดยังไงกับแนนคะ', 'haaiR lɛɛoH khaF lɛɛoH khun khitH yang-ngai kapL nɛɛn khaH', 'Mi è passata. E tu cosa pensi di me?'], 'Dille cosa provi.', [['d19', 2], ['k177', 2], ['k160', 2]]],
  [['ชอบเหมือนกันค่ะ', 'chɔɔpF mʉanR-kan khaF', 'Anche tu mi piaci']]]);
M('m11', 'Traguardo 11: progetti insieme', 'Fah', 'Vi frequentate da un po\'', 'Terrazza, al tramonto', 3, 7, [
  [['เดือนหน้ามีแผนอะไรไหมคะ', 'dʉan naaF mii phɛɛnR aL-rai maiR khaH', 'Hai programmi per il mese prossimo?'], 'Parla dei tuoi programmi di viaggio.', [['k190', 2], ['k189', 2]]],
  ['k191', 'Dille quanto resti.', [['k192', 2], ['na21', 2]]],
  [['ดีใจจังเลยค่ะ', 'dii-cai cang ləəi khaF', 'Che felicità!'], 'Proponile una gita al mare.', [['k195', 2], ['k194', 2]]],
  [['ไปค่ะ ไปยังไงดีคะ', 'pai khaF pai yang-ngai dii khaH', 'Andiamo! Come ci andiamo?'], 'Proponi un mezzo.', [[['ไปรถไฟดีไหมครับ', 'pai rotH-fai dii maiR khrapH', 'In treno va bene?'], 2], [['ไปเครื่องบินดีไหมครับ', 'pai khrʉangF-bin dii maiR khrapH', 'In aereo va bene?'], 2]]],
  [['แล้วโรงแรมล่ะคะ', 'lɛɛoH roong-rɛɛm laF khaH', 'E l\'hotel?'], 'Pensaci tu.', [['k199', 2], [['ผมจองแล้วครับ', 'phomR cɔɔng lɛɛoH khrapH', 'Ho già prenotato'], 2]]],
  [['ถ้าฝนตกล่ะคะ', 'thaaF fonR tokL laF khaH', 'E se piove?'], 'Proponi un\'alternativa con "thâa" (se).', [['k207', 2], ['g13', 2, 'Molto thai: non fa niente!']]],
  [['อยากอยู่เมืองไทยไหมคะ', 'yaakL yuuL mʉang thai maiR khaH', 'Ti piacerebbe vivere in Thailandia?'], 'Rispondi.', [['k201', 2], [['อยากครับ', 'yaakL khrapH', 'Sì, mi piacerebbe'], 2]]],
  [['ฟ้าก็อยากให้อยู่ค่ะ', 'faaH kɔɔF yaakL haiF yuuL khaF', 'Anch\'io vorrei che restassi'], 'Chiedile del suo sogno.', [['k202', 2], ['k204', 2]]],
  ['k203', 'Incoraggiala.', [['k206', 2], ['k205', 2]]],
  ['k210', 'Invitala in Italia.', [['k209', 2]]],
  [['จริงนะคะ', 'cing naH khaH', 'Davvero, eh?'], 'Conferma.', [['d27', 2], [['จริงครับ', 'cing khrapH', 'Davvero'], 2]]],
  [['สัญญานะคะ', 'sanR-yaa naH khaH', 'Promesso, eh!']]]);
M('m12', 'Traguardo finale: conversazione completa', 'Aom', 'Una sconosciuta simpatica, 30 anni: nessun copione', 'Caffetteria affollata, dal vivo', 3, 10, [
  [['นั่งตรงนี้ได้ไหมคะ', 'nangF trong-niiH daiF maiR khaH', 'Posso sedermi qui?'], 'Falla accomodare.', [['na6', 2], [['ได้ครับ เชิญครับ', 'daiF khrapH chəən khrapH', 'Certo, prego'], 2]]],
  [['พูดไทยเก่งจังเลย เรียนนานหรือยังคะ', 'phuutF thai kengL cang ləəi rian naan rʉʉR yang khaH', 'Parli benissimo! Studi da tanto?'], 'Dille da quanto studi.', [['k233', 2], ['i19', 2]]],
  [['ภาษาไทยยากไหมคะ', 'phaa-saaR thai yaakF maiR khaH', 'Il thai è difficile?'], 'Di\' cosa ne pensi.', [['k234', 2], ['k235', 2]]],
  [['ชื่อออมค่ะ เป็นคนภูเก็ต', 'chʉʉF ɔɔm khaF pen khon phuu-ketL', 'Mi chiamo Aom, sono di Phuket'], 'Presentati o parla della sua città.', [['i1', 2], ['i17', 2], ['k17', 2], ['k18', 2], ['k19', 2]]],
  [['มาเที่ยวหรือมาทำงานคะ', 'maa thiaoF rʉʉR maa tham-ngaan khaH', 'Sei qui in vacanza o per lavoro?'], 'Rispondi.', [['i10', 2], [['มาเที่ยวครับ', 'maa thiaoF khrapH', 'In vacanza'], 2], [['ทั้งสองอย่างครับ', 'thangH sɔɔngR yaangL khrapH', 'Tutte e due'], 2]]],
  [['ดีจังค่ะ', 'dii cang khaF', 'Che bello'], 'Chiedile del suo lavoro.', [['i9', 2], ['k1', 2]]],
  [['เป็นครูค่ะ สอนเด็กๆ', 'pen khruu khaF sɔɔnR dekL dekL', 'Faccio la maestra'], 'Mostra interesse.', [['k10', 2], ['k5', 2], ['k13', 2]]],
  [['สนุกแต่เหนื่อยค่ะ เสาร์อาทิตย์ชอบทำอะไรคะ', 'saL-nukL tɛɛL nʉaiL khaF saoR aa-thitH chɔɔpF tham aL-rai khaH', 'Divertente ma stancante. Nel weekend cosa ti piace fare?'], 'Racconta cosa ti piace.', [['k54', 2], ['e16', 2], ['e17', 2], ['e18', 2], ['k136', 2]]],
  [['เมื่อวานไปทะเลกับน้องสาวมาค่ะ รถติดสุดๆ เลย กว่าจะถึงก็ค่ำ', 'mʉaF-waan pai thaH-lee kapL nɔɔngH-saaoR maa khaF rotH titL sutL sutL ləəi kwaaL caL thʉngR kɔɔF khamF', 'Ieri sono andata al mare con mia sorella: un traffico assurdo, siamo arrivate che era sera'], 'Parla veloce! Chiedi di ripetere, oppure reagisci.', [['x16', 2, 'Chiedere di ripetere è da persona che sa conversare.'], ['x17', 2], ['k225', 2], ['k83', 2, 'Hai seguito tutto: complimenti.'], ['e20', 2]]],
  [['ไปทะเลมาค่ะ รถติดมาก', 'pai thaH-lee maa khaF rotH titL maakF', 'Sono stata al mare, c\'era molto traffico'], 'Cambia argomento: chiedile se ha fame o cosa le piace mangiare.', [['e7', 2], ['d11', 2], ['k227', 2]]],
  [['ชอบส้มตำค่ะ หิวแล้วด้วย', 'chɔɔpF somF-tam khaF hiuR lɛɛoH duaiF', 'Mi piace il som tam. E ho pure fame'], 'Invitala a mangiare.', [['g25', 2], ['d10', 2], [['ไปกินด้วยกันไหมครับ', 'pai kin duaiF-kan maiR khrapH', 'Andiamo a mangiare insieme?'], 2]]],
  [['ไปค่ะ วันไหนดีคะ', 'pai khaF wan naiR dii khaH', 'Sì! Che giorno?'], 'Proponi un giorno.', [[['วันเสาร์ดีไหมครับ', 'wan saoR dii maiR khrapH', 'Sabato va bene?'], 2], [['วันนี้เลยดีไหมครับ', 'wan-niiH ləəi dii maiR khrapH', 'Oggi stesso va bene?'], 2], ['d8', 2]]],
  [['ได้เลยค่ะ', 'daiF ləəi khaF', 'Volentieri'], 'Chiedile il LINE.', [['d2', 2]]],
  [['สแกนเลยค่ะ', 'saL-kɛɛn ləəi khaF', 'Scansiona pure'], 'Chiudi bene: dille che è stato bello parlare con lei.', [['k237', 2], ['k236', 2], ['i17', 2]]],
  [['คุยสนุกมากค่ะ แล้วเจอกันนะคะ', 'khui saL-nukL maakF khaF lɛɛoH cəə kan naH khaH', 'È stato bellissimo parlare con te. A presto!']]]);

/* ───────── Le 12 settimane ─────────
   can = cosa saprai fare · les = [titolo, obiettivo, frasi, dialogo, sfida] · pat = schemi di frase [thai romanizzato, italiano, frase d'esempio]
   talk = il tuo discorso (frasi in ordine) · key = frasi da dire a memoria al traguardo · dlg = conversazione del giorno di pratica · live = missione con una persona vera */
const W = (t, can, les, pat, talk, key, dlg, live) => S.weeks.push({ w: S.weeks.length + 1, t, can, les, pat, talk: talk.split(' '), key: key.split(' '), dlg, mission: 'm' + String(S.weeks.length + 1).padStart(2, '0'), live });
S.weeks = [];
const L = (t, goal, ids, dlg, ch, x) => Object.assign({ t, goal, ids: ids.split(' '), dlg, ch }, x || {});
const old = S.lessons, O = (d, x) => Object.assign({}, old[d - 1], x || {});

W('Rompi il ghiaccio', 'Ti presenti e reggi la tua prima chiacchierata di 1–2 minuti', [O(1), O(2), O(3), O(4), O(5, { ids: old[4].ids.concat('i17') })],
  [['phomR chʉʉF …', 'Mi chiamo…', 'i1'], ['phomR pen …', 'Sono…', 'i5'], ['… rʉʉR yang', 'Hai già…?', 'g21'], ['lɛɛoH khun laF', 'E tu?', 'g10']],
  'g1 i1 i5 i6 i10 i14 i15 g10', 'g8 g9 i1 i5 i2 i15 x17 i17', 'vicina', 'Mandale un vocale di presentazione: nome, da dove vieni, che lavoro fai, che studi il thai. Va bene anche a un insegnante nella prima lezione.');
W('Scopri chi è lei', 'Fai domande su di lei e tieni viva la conversazione per 3 minuti', [
  L('Da quanto sei qui?', 'Parlare della Thailandia e di quanto ti piace', 'i13 i13b i20 i21 i22 i22b i18', 'straniero', 'Prepara la risposta a "Ti piace la Thailandia?": dilla tre volte ad alta voce.'),
  L('Che lavoro fa?', 'Chiedere del lavoro e capire la risposta', 'k1 k2 k3 k4 k5 k6 k7 k8', 'fon', 'Chiedi a qualcuno in thai se il suo lavoro è divertente.'),
  L('Gusti in comune', 'Scoprire cosa le piace e dire cosa piace a te', 'e15 e16 e17 e18 d11 d11b e19 e21 k9', 'fon', 'Di\' ad alta voce tre cose che ti piacciono, con "phǒm chɔ̂ɔp…".'),
  L('Non far morire la conversazione', 'Reagire, chiedere perché, passare ai vocali', 'e20 na3 k10 k11 k12 k13 x18 x19 k158', 'bank', 'Usa "phaa-sǎa thai phûut wâa àrai" (come si dice in thai?) per tre oggetti che hai davanti.'),
  L('Di dove è?', 'Parlare della sua città', 'k14 k15 k16 k17 k18 k19 k20 i16', 'fon', 'Cerca Chiang Mai e Isan su una mappa: ne parlerete spesso.')],
  [['chɔɔpF … maiR', 'Ti piace…?', 'i21'], ['pen khon …', 'Sono di… / Sono una persona…', 'k14'], ['khəəi …', 'Ho già fatto… (nella vita)', 'k17'], ['… mʉanR-kan', '…anche io', 'k9']],
  'i17 k14 k19 k1 k5 e15 k9 k158', 'k14 k18 k19 k1 k5 e15 k9 k13', 'fon', 'Scopri tre cose di lei: di dove è, che lavoro fa, cosa le piace. Fai almeno tre domande in thai.');
W('Cibo, il tema che unisce', 'Mangi fuori con lei: scegli, ordini, commenti e paghi in thai', [
  O(7), O(8),
  L('Al ristorante in due', 'Dal tavolo al conto', 'r1 r2 r5 r3 r6 r16 r14b r18', 'ristorante', 'Ordina in thai una cena immaginaria per due, dall\'inizio alla fine.'),
  L('Parlare di cibo', 'Piatti preferiti e cucina italiana', 'k21 k22 k23 k24 k25 k26 k27 k28', 'ristorante', 'Manda la foto di quello che mangi a una persona thai e chiedi se le piace.'),
  L('Decidere insieme', 'Scegliere il posto, assaggiare, ordinare altro', 'e7 k29 k30 k31 k32 k33 k34 k35', 'streetfood', 'Cerca un ristorante thai vicino a te e di\' ad alta voce cosa ordineresti.')],
  [['khɔɔR … nɔɔiL', 'Vorrei…, per favore', 'r2'], ['… thiiF-sutL', 'Il più… / preferito', 'k23'], ['… pai nɔɔiL', 'Un po\' troppo…', 'k34'], ['… dii', 'Cosa è meglio…?', 'k30']],
  'k21 k24 k26 k27 k22 k29 k30', 'k21 k22 k24 k27 k30 r5 r22 r18', 'ristorante', 'Parla di cibo con una persona thai: chiedile il piatto preferito e parlale della cucina italiana. Se puoi, ordina in thai in un ristorante thai.');
W('La vita di tutti i giorni', 'Tieni una telefonata serale: com\'è andata, il lavoro, gli orari, il tempo', [
  L('Che stai facendo?', 'Le domande che aprono ogni chat', 'e1 e1b e1c e2 e2b e3 e4', 'bank', 'Manda "tham àrai yùu" a qualcuno.'),
  L('Com\'è andata oggi?', 'Stanchezza, lavoro, incoraggiamento', 'e4b e4c e5 e6 e8 e10 e10b e11 g19', 'mint', 'Stasera racconta a te stesso la tua giornata in 3 frasi thai.'),
  L('Orari e giorni liberi', 'Sapere quando è libera', 'n7 k36 k37 k38 k39 k40 k41 k42', 'grab', 'Di\' ad alta voce a che ora ti svegli e a che ora vai a dormire.', { times: true }),
  L('Come ti senti?', 'Umore, noia, sonno, stress', 'k43 k44 k45 k46 k47 k48 g20 k50', 'ploy', 'Per tutto il giorno, quando cambi umore, dillo in thai.'),
  L('Tempo, mare e montagna', 'Gli argomenti leggeri che funzionano sempre', 'e13 e14 k51 k52 k53 k54 k55 k56', 'bank', 'Guarda fuori e descrivi il tempo in thai.')],
  [['… yuuL', 'Sto facendo…', 'e1'], ['… kiiL moong', 'A che ora…?', 'k36'], ['… rʉʉR …', '…oppure…?', 'k55'], ['… nitH-nɔɔiL', 'Un po\'…', 'k44']],
  'e4 k43 k46 k37 k41 k52 k55 g6', 'e1 e4 k36 k41 k47 g20 k52 k55', 'bank', 'Fai una chiamata o uno scambio di vocali di 5 minuti la sera: chiedile com\'è andata e racconta la tua giornata.');
W('Invitala a uscire', 'Proponi un\'uscita e fissi giorno, ora e posto', [
  L('Il primo passo', 'Chiedere il LINE e invitare', 'd1 d1b d2 d2b d7 d8 d8b d40', 'mint', 'Ripeti l\'invito al caffè finché ti esce senza pensarci.'),
  L('Quando e dove', 'Fissare ora e luogo', 'n8 n8b e12 t10 t12 d9 k57 k58', 'mint', 'Fissa un appuntamento immaginario: giorno, ora, posto.', { times: true }),
  L('Idee per uscire', 'Proporre e capire un sì, un forse e un no', 'd10 d41 d42 d43 k59 k60 k61 k62', 'mint', 'Scegli due uscite che ti piacerebbero e proponile ad alta voce.'),
  L('Cambi di programma', 'Confermare, spostare, avvisare del ritardo', 'na6 na16 k63 k64 k65 k66 t13 t16', 'grab', 'Di\' in thai che arrivi in ritardo, poi che sei arrivato.'),
  O(6)],
  [['pai … kan maiR', 'Andiamo a…?', 'd7'], ['… dii maiR', '…va bene?', 'k57'], ['… daiF maiR', 'Posso / puoi…?', 'k65'], ['yaakL …', 'Voglio, vorrei…', 'k60']],
  'g8 k41 d10 d8 n8 k57 k63', 'd2 d8 d10 k59 n8 k58 k63 k66', 'mint', 'Proponi a una persona thai un\'uscita o una videochiamata, con giorno e ora precisi.');
W('Il primo appuntamento', 'Gestisci un appuntamento intero, dall\'arrivo al saluto', [
  L('Arrivo e primi complimenti', 'Iniziare con il piede giusto', 'k67 k68 k69 d3 d4 d6 d24 d26', 'mint', 'Prepara il complimento che ti viene più naturale e ripetilo 5 volte.'),
  L('Botta e risposta', 'Complimenti, prese in giro e risposte pronte', 'd5 d25 d22 d21 d23 d27 k70 k71', 'mint', 'Ascolta "pàak wǎan" e "khîi-móo" finché li riconosci al volo.'),
  O(10),
  L('Offrire, ringraziare, rivedersi', 'La fine della serata', 'k72 r20 r21 k73 d34 d15 d16b k74', 'ristorante', 'Di\' ad alta voce le tre frasi di fine serata, nell\'ordine giusto.'),
  L('Rispetto e chiarezza', 'Chiedere prima, capire se è single, andare piano', 'k75 k76 k77 d33 d32 d35 d35b d36', 'ploy', 'Impara bene "Se non sei a tuo agio, dimmelo pure".')],
  [['khɔɔR … daiF maiR', 'Posso…?', 'k75'], ['… maakF', 'Molto…', 'k73'], ['dii-cai thiiF …', 'Sono felice di…', 'k69'], ['thaaF …', 'Se…', 'k77']],
  'k67 k69 d6 k70 k73 k72 d34 d15', 'k67 k69 d3 k71 k72 k73 d34 d15', 'm05', 'Esci con una persona thai o fai una videochiamata di 10 minuti. Usa almeno un complimento e chiudi dicendo che vuoi rivederla.');
W('Racconta una storia', 'Parli del passato e racconti un episodio dall\'inizio alla fine', [
  L('Ieri', 'Dire e chiedere cosa si è fatto', 'k78 k79 k80 k81 k82 k83 k84 k85', 'bank', 'Racconta in 2 frasi cosa hai fatto ieri.'),
  L('Esperienze', 'Hai mai…? Quante volte?', 'k86 k87 k88 k89 k90 k91 k92', 'fon', 'Di\' quante volte sei stato in Thailandia e quando è stata la prima.'),
  L('Unire le frasi', 'All\'inizio, poi, ma adesso', 'k93 k94 k95 k96 k97 k98 k99 k100', 'straniero', 'Racconta di quando ti sei perso, anche inventando.'),
  L('Da piccolo', 'Infanzia, studi, estero', 'k101 k102 k103 k104 k105 k106 na19', 'fon', 'Di\' una cosa che ti piaceva da bambino.'),
  L('Dopo l\'appuntamento', 'Avvisare, dare il buongiorno, essere presenti', 'd16 d16c d18 d39 k107 k108 g18', 'ploy', 'Manda un messaggio del mattino a una persona thai.')],
  [['mʉaF-waan …', 'Ieri…', 'k79'], ['khəəi … maiR', 'Hai mai…?', 'k86'], ['tɔɔn-rɛɛkF … tɛɛL tɔɔn-niiH …', 'All\'inizio… ma adesso…', 'k93'], ['yang maiF daiF …', 'Non ho ancora…', 'k84']],
  'k89 k92 k93 k95 k96 k97 k94', 'k78 k79 k81 k86 k89 k93 k96 k97', 'm06', 'Racconta a voce una storia vera di almeno 4 frasi, poi chiedi "E tu cosa hai fatto ieri?".');
W('Famiglia, gusti, opinioni', 'Esprimi la tua opinione e parli di famiglia, con i perché', [
  L('La famiglia', 'Fratelli, genitori, quanto siete legati', 'e22 k109 k110 k111 k112 k113 k114 k115', 'fon', 'Descrivi la tua famiglia in 3 frasi.'),
  L('Cosa ne pensi?', 'Essere d\'accordo o no, con gentilezza', 'k116 k117 k118 k119 k120 k121 k122 na21', 'bank', 'Di\' la tua su un film, con "phǒm khít wâa…".'),
  L('Il perché delle cose', 'Spiegare i motivi e confrontare', 'k123 k124 k125 k126 k127 k128 k129', 'fon', 'Prepara la tua risposta a "Perché studi il thai?".'),
  L('Serie, sport, musica', 'Il tempo libero nei dettagli', 'k130 k131 k132 k133 k134 k135 k136 k137', 'bank', 'Guarda 10 minuti di una serie thai e annota 2 parole riconosciute.'),
  L('Che tipo sei?', 'Descrivere te stesso e gli altri', 'k138 k139 k140 k141 k142 k143 k144', 'mint', 'Descrivi un tuo amico in 2 frasi.')],
  [['phomR khitH waaF …', 'Penso che…', 'k117'], ['phrɔH …', 'Perché… (risposta)', 'k125'], ['… kwaaL', 'Più… di', 'k129'], ['maiF khɔɔiF …', 'Non… tanto', 'k122']],
  'k111 k112 k141 k125 k123 k129 k139', 'k109 k111 k116 k117 k119 k125 k139 k141', 'm07', 'Parla per 10 minuti di famiglia e gusti con una persona thai e chiedi almeno due volte "Perché?".');
W('Messaggi e flirt', 'Flirti con naturalezza tra chat, vocali e chiamate', [
  L('Mi manchi', 'Le frasi d\'affetto della chat', 'd12 d12b d13 d14 d50 d51 d17', 'mint', 'Registra un vocale della buonanotte e riascoltalo.'),
  L('Scherzare', 'Prendersi in giro senza offendere', 'd44 k145 k146 d30 d31 k147 k148 k149 k150', 'mint', 'Impara a riconoscere quando "ngɔɔn" è uno scherzo.'),
  L('Vocali e chiamate', 'Rispondere tardi, richiamare, linea che cade', 'k151 k152 k153 k154 k155 k156 k157', 'ploy', 'Simula una telefonata con la linea disturbata.'),
  L('Dire che ti piace', 'Farlo capire con tatto', 'd19 d19b d45 d46 k159 k160 k161 k162', 'ploy', 'Scegli la frase che ti somiglia di più e imparala bene.'),
  L('Le paroline dei nativi', 'Riempitivi e risposte rapide', 'na14 na15 na17 na22 na8 na9 na13 d48 d49', 'bank', 'Ascolta un video thai e conta quante volte senti "bɛ̀ɛp".')],
  [['khitH-thʉngR …', 'Mi manca…', 'd12'], ['khɔɔR-thootF thiiF …', 'Scusa se…', 'k152'], ['yaaL …', 'Non… (non farlo)', 'k150'], ['yuuL kapL … lɛɛoH …', 'Quando sto con… mi sento…', 'k159']],
  'k152 d12 k148 d45 k159 k160 d17', 'k152 k153 d12 d50 k145 k159 k160 d17', 'm08', 'Scambia almeno 6 vocali in thai con la stessa persona nella stessa giornata.');
W('Sentimenti e malintesi', 'Ti scusi, chiarisci un malinteso e parli di ciò che provi', [
  L('Chiedere scusa bene', 'Rimediare a un errore', 'd28 d29 k163 k164 k165 k166 k167', 'ploy', 'Ripeti "Non intendevo quello" finché è automatica.'),
  L('Emozioni', 'Dire e chiedere come ci si sente', 'k168 k169 k170 k171 k172 k173 k174', 'ploy', 'Di\' in thai tre emozioni provate oggi.'),
  L('Parlare di noi', 'Il discorso serio', 'd47 d20 d37 d38 k175 k176 k177 k178', 'ploy', 'Rifletti: quale di queste frasi useresti davvero, e quando?'),
  L('Se sta male', 'Prendersi cura di lei', 'k179 k180 k181 k182 x2 x8 x9 x3', 'farmacia', 'Simula: lei ha mal di testa. Cosa le dici?'),
  L('Dire di no con garbo', 'Rifiutare, accettare un no, proteggersi', 'k183 k184 k185 k186 k187 na7 na11', 'bank', 'Prepara il tuo no gentile preferito.')],
  [['ruuH-sʉkL …', 'Mi sento…', 'k168'], ['maiF daiF …', 'Non ho… (non l\'ho fatto)', 'k164'], ['maiF tɔɔngF …', 'Non devi…', 'k173'], ['yaakL haiF …', 'Vorrei che…', 'k181']],
  'k163 d28 k164 k171 k168 k177 k178', 'd28 d29 k163 k164 k169 k173 k181 k177', 'm09', 'Chiedi a una persona thai come si sente e perché. Se non capisci, chiedile di spiegarti.');
W('Progetti insieme', 'Parli di futuro, viaggi e sogni per 7 minuti', [
  L('Farò…', 'Il futuro con una sola parola', 'k188 k189 k190 k191 k192 k193 k194', 'mint', 'Di\' tre cose che farai domani, con "cà".'),
  L('Un viaggio in due', 'Organizzare una gita', 'k195 k196 k197 k198 k199 k200 h1', 'hotel', 'Organizza a voce un weekend al mare: mezzo, hotel, ore di viaggio.'),
  L('Sogni', 'Le domande che aprono discorsi lunghi', 'k201 k202 k203 k204 k205 k206', 'fon', 'Di\' il tuo sogno in una frase, con "phǒm yàak…".'),
  L('Se…', 'Ipotesi e promesse', 'k207 k208 k209 k210 k211 k212', 'mint', 'Inventa due frasi che iniziano con "thâa".'),
  L('Conoscere i suoi', 'Amici e genitori', 'k213 k214 k215 k216 k217 k218 k219', 'vicina', 'Prova il saluto alla mamma, con le mani giunte.')],
  [['phomR caL …', 'Farò…', 'k189'], ['thaaF … phomR caL …', 'Se… allora…', 'k209'], ['phomR yaakL …', 'Vorrei…', 'k201'], ['diaoR phomR … haiF', 'Ci penso io a…', 'k199']],
  'k190 k192 k201 k195 k207 k209 k202', 'k188 k190 k192 k195 k199 k201 k202 k209', 'm10', 'Racconta i tuoi programmi a una persona thai e chiedile qual è il suo sogno.');
W('Conversare davvero', 'Reggi una conversazione amichevole di 10 minuti, imprevisti compresi', [
  L('Guadagnare tempo', 'Pensare e farsi correggere restando in thai', 'k220 k221 k222 k223 k224 k225 k226', 'straniero', 'Oggi, ogni volta che ti blocchi, di\' "khɔ̌ɔ khít pɛ́p nʉng".'),
  L('Cambiare argomento', 'Passare da un tema all\'altro', 'k227 k228 k229 k230 k231 k232 na12', 'bank', 'Passa da "cibo" a "viaggi" in due frasi.'),
  L('La tua storia con il thai', 'Raccontare il percorso fatto', 'k233 k234 k235 k236 k237 k238', 'fon', 'Registra 1 minuto in cui parli solo thai.'),
  L('In giro insieme', 'Muoversi e fare acquisti con lei', 't7 t11 t14 t15 s5 s6 s8 s4', 'mercato', 'Immagina di guidarla fino a casa tua: dai le indicazioni.'),
  L('Il tuo racconto di 2 minuti', 'Mettere insieme tutto quello che sai su di te', 'i1 k89 k93 k125 k141 k54 k201 k160', 'fon', 'Dì il racconto intero senza guardare.')],
  [['khɔɔR khitH …', 'Fammi pensare…', 'k220'], ['waaF-tɛɛL …', 'A proposito…', 'k227'], ['… maa … lɛɛoH', 'Da… (tempo) ormai', 'k233'], ['khɔɔpL-khun thiiF …', 'Grazie di…', 'k236']],
  'i1 k233 k234 k89 k125 k141 k201 k237', 'k220 k222 k224 k227 k229 k233 k234 k237', 'm11', 'Dieci minuti di conversazione in thai con una persona vera, senza passare all\'inglese.');

/* Le settimane diventano i giorni 1–84; il resto del database resta come lezioni extra dal giorno 85 */
S.lessons = [];
S.weeks.forEach(w => {
  const b = (w.w - 1) * 7;
  w.les.forEach((l, i) => S.lessons.push(Object.assign({}, l, { d: b + i + 1, w: w.w })));
  S.lessons.push({ d: b + 6, w: w.w, kind: 'pratica', t: 'Pratica: il tuo discorso', goal: 'Mettere insieme le frasi della settimana e parlare da solo per un minuto', ids: w.talk, dlg: w.dlg, ch: w.live });
  S.lessons.push({ d: b + 7, w: w.w, kind: 'traguardo', t: 'Traguardo ' + w.w + ': ' + w.t, goal: w.can, ids: w.key, dlg: w.mission, ch: w.live });
});
}
