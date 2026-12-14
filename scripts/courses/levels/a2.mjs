/**
 * The second level: the past, plans, comparing, the daily routine, shopping for food and directions. Every language
 * lists the same 72 words and 12 sentences in the same order (words from 0, sentences from 1):
 * 1 Yesterday I saw a film. 2 I lost my key last week. 3 Next year I am going to travel to Japan.
 * 4 We will have a party tonight. 5 My brother is taller than me. 6 The train is faster than the bus.
 * 7 I get up at seven every day. 8 I usually have breakfast at home. 9 A kilo of apples, please.
 * 10 I would like a bottle of water. 11 Turn left at the corner. 12 The pharmacy is next to the bank.
 */
export const UNITS = [
  { level: 2, title: 'Yesterday', subtitle: 'Talk about the past', lessons: [['What I did', 6], ['Past time words', 6]] },
  { level: 2, title: 'Plans', subtitle: 'Talk about the future', lessons: [['Holidays and parties', 6], ['Future time words', 6]] },
  { level: 2, title: 'Comparing', subtitle: 'Bigger, better, faster', lessons: [['Size and weight', 6], ['More or less', 6]] },
  { level: 2, title: 'Daily routine', subtitle: 'My day from morning to night', lessons: [['In the morning', 6], ['In the evening', 6]] },
  { level: 2, title: 'Shopping for food', subtitle: 'How much and how many', lessons: [['At the market', 6], ['Amounts', 6]] },
  { level: 2, title: 'In town', subtitle: 'Ask and give directions', lessons: [['Places in town', 6], ['Directions', 6]] },
];
export const POS = [
  ...Array(6).fill('verb'), ...Array(6).fill('phrase'),
  'noun', 'noun', 'noun', 'verb', 'verb', 'verb', ...Array(6).fill('phrase'),
  ...Array(6).fill('adjective'), ...Array(6).fill('word'),
  'verb', 'verb', 'verb', 'verb', 'noun', 'noun', 'noun', 'verb', 'word', 'word', 'word', 'phrase',
  ...Array(9).fill('noun'), 'word', 'word', 'word',
  ...Array(6).fill('noun'), 'word', 'verb', 'noun', 'noun', 'word', 'word',
];
/** Word → the sentence that shows it in use. */
export const EXAMPLES = { 3: 2, 14: 4, 19: 3, 24: 5, 37: 7, 40: 8, 54: 9, 62: 12, 68: 11 };

export const LANGS = {
  en: {
    words: `to visit; to meet; to forget; to lose; to find; to finish; last night; last week; last year; ago; then; already;
      holiday; trip; party; to invite; to celebrate; to come back; next week; next year; soon; one day; tonight; the day after tomorrow;
      tall; short; long; heavy; light; strong; more; less; the same; different; better; worse;
      to wake up; to get up; to have a shower; to get dressed; breakfast; lunch; dinner; to go to bed; usually; often; sometimes; every day;
      fruit; vegetables; meat; cheese; egg; apple; kilo; bottle; piece; a little; a lot; enough;
      bank; post office; pharmacy; museum; park; supermarket; straight ahead; to turn; corner; traffic lights; next to; opposite`,
    sentences: `
      Yesterday I saw a film.
      I lost my key last week.
      Next year I am going to travel to Japan.
      We will have a party tonight.
      My brother is taller than me.
      The train is faster than the bus.
      I get up at seven every day.
      I usually have breakfast at home.
      A kilo of apples, please.
      I would like a bottle of water.
      Turn left at the corner.
      The pharmacy is next to the bank.`,
    grammar: [
      { title: 'I saw', meaning: [`the past`, `el pasado`], about: [`Regular verbs add -ed: I visited, I finished. Many everyday verbs are irregular and must be learned: see → saw, lose → lost, meet → met, go → went.`, `Los verbos regulares añaden -ed: I visited, I finished. Muchos verbos comunes son irregulares y hay que aprenderlos: see → saw, lose → lost, go → went.`], tip: [`yesterday, last week + past form.`, `yesterday, last week + forma de pasado.`], examples: [1, 2], fill: [1, 'saw', 'see', 'seen'] },
      { title: 'going to', meaning: [`the future`, `el futuro`], about: [`Use going to for plans: I am going to travel to Japan. Use will for decisions and promises: we will have a party.`, `Going to se usa para planes: I am going to travel to Japan. Will, para decisiones y promesas: we will have a party.`], tip: [`am / is / are + going to + verb.`, `am / is / are + going to + verbo.`], examples: [3, 4], fill: [3, 'going', 'go', 'went'] },
      { title: 'taller than', meaning: [`comparing`, `comparar`], about: [`Short adjectives add -er: tall, taller; fast, faster. Long ones use more: more expensive. Good and bad are irregular: better, worse. Compare with than.`, `Los adjetivos cortos añaden -er: tall, taller; fast, faster. Los largos usan more: more expensive. Good y bad son irregulares: better, worse. Se compara con than.`], tip: [`adjective + -er + than.`, `adjetivo + -er + than.`], examples: [5, 6], fill: [5, 'than', 'that', 'as'] },
      { title: 'usually', meaning: [`how often`, `con qué frecuencia`], about: [`Words for how often go before the main verb: I usually have breakfast, I often walk. Every day goes at the end. Some verbs come with up: get up, wake up.`, `Las palabras de frecuencia van delante del verbo principal: I usually have breakfast. Every day va al final. Algunos verbos llevan up: get up, wake up.`], tip: [`I + usually / often + verb.`, `I + usually / often + verbo.`], examples: [7, 8], fill: [8, 'usually', 'usual', 'use'] },
      { title: 'a kilo of', meaning: [`amounts`, `cantidades`], about: [`Amounts take of: a kilo of apples, a bottle of water, a piece of cheese. I would like is the polite way to ask for something.`, `Las cantidades llevan of: a kilo of apples, a bottle of water. I would like es la forma educada de pedir algo.`], tip: [`a kilo / bottle / piece + of.`, `a kilo / bottle / piece + of.`], examples: [9, 10], fill: [10, 'of', 'for', 'with'] },
      { title: 'Turn left', meaning: [`giving directions`, `dar indicaciones`], about: [`Give directions with the bare verb: turn left, go straight ahead. Add please to be polite. Places take at: at the corner, at the traffic lights.`, `Las indicaciones usan el verbo sin más: turn left, go straight ahead. Please lo hace más educado. Los puntos llevan at: at the corner.`], tip: [`turn left / right at the …`, `turn left / right at the …`], examples: [11, 12], fill: [11, 'Turn', 'Turns', 'Turning'] },
    ],
    gloss: `yesterday=ayer; saw=vi; film=película; lost=perdí; key=llave; last=pasado, último; week=semana; next=próximo; year=año; going=yendo (going to = ir a); travel=viajar; Japan=Japón; will=(futuro); have=tener, tomar; party=fiesta; tonight=esta noche; taller=más alto; than=que; me=me, mí; faster=más rápido; get=(get up = levantarse); up=arriba; seven=siete; every=cada; day=día; usually=normalmente; breakfast=desayuno; home=casa; kilo=kilo; of=de; apples=manzanas; please=por favor; would=(condicional); like=gustar (I would like = quisiera); bottle=botella; water=agua; turn=gira; left=izquierda; corner=esquina; pharmacy=farmacia; bank=banco`,
  },
  es: {
    words: `visitar; conocer; olvidar; perder; encontrar; terminar; anoche; la semana pasada; el año pasado; hace; luego; ya;
      vacaciones; viaje; fiesta; invitar; celebrar; volver; la semana que viene; el año que viene; pronto; algún día; esta noche; pasado mañana;
      alto; bajo; largo; pesado; ligero; fuerte; más; menos; igual; diferente; mejor; peor;
      despertarse; levantarse; ducharse; vestirse; desayuno; comida; cena; acostarse; normalmente; a menudo; a veces; todos los días;
      fruta; verduras; carne; queso; huevo; manzana; kilo; botella; trozo; un poco; mucho; bastante;
      banco; correos; farmacia; museo; parque; supermercado; todo recto; girar; esquina; semáforo; al lado de; enfrente de`,
    sentences: `
      Ayer vi una película.
      Perdí mi llave la semana pasada.
      El año que viene voy a viajar a Japón.
      Esta noche haremos una fiesta.
      Mi hermano es más alto que yo.
      El tren es más rápido que el autobús.
      Me levanto a las siete todos los días.
      Normalmente desayuno en casa.
      Un kilo de manzanas, por favor.
      Quisiera una botella de agua.
      Gire a la izquierda en la esquina.
      La farmacia está al lado del banco.`,
    grammar: [
      { title: 'vi, perdí', meaning: [`the past`], about: [`For finished actions in the past use the preterite: perdí, terminé, viví. Ver is irregular: vi, viste, vio. Time words like ayer and la semana pasada go with it.`], tip: [`ayer, la semana pasada + preterite.`], examples: [1, 2], fill: [2, 'Perdí', 'Pierdo', 'Perder'] },
      { title: 'voy a viajar', meaning: [`the future`], about: [`Ir a + infinitive is the everyday future: voy a viajar. The simple future adds endings to the infinitive: viajaré, haremos. Hacer is irregular: haré, haremos.`], tip: [`voy a + infinitive.`], examples: [3, 4], fill: [3, 'voy', 'vamos', 'van'] },
      { title: 'más alto que', meaning: [`comparing`], about: [`Compare with más … que: más alto que yo. "Less" is menos … que. Bueno and malo become mejor and peor. After que, use yo, not me.`], tip: [`más + adjective + que.`], examples: [5, 6], fill: [5, 'que', 'de', 'como'] },
      { title: 'me levanto', meaning: [`daily routine`], about: [`Many routine verbs are reflexive: levantarse becomes me levanto, te levantas, se levanta. The small word goes before the verb. Desayunar, "to have breakfast", is a single verb.`], tip: [`me + verb: me levanto, me ducho.`], examples: [7, 8], fill: [7, 'Me', 'Te', 'Se'] },
      { title: 'un kilo de', meaning: [`amounts`], about: [`Amounts take de and no article: un kilo de manzanas, una botella de agua. Quisiera, "I would like", is the polite way to ask.`], tip: [`amount + de + noun.`], examples: [9, 10], fill: [9, 'de', 'del', 'con'] },
      { title: 'gire', meaning: [`giving directions`], about: [`To a stranger, use the usted command: gire, siga, cruce. With friends: gira, sigue, cruza. De + el becomes del: al lado del banco.`], tip: [`gire a la izquierda / derecha.`], examples: [11, 12], fill: [11, 'Gire', 'Girando', 'Girado'] },
    ],
    gloss: `ayer=yesterday; vi=I saw; película=film; perdí=I lost; llave=key; pasada=last; año=year; que=that, than; viene=comes, next; voy=I go, I'm going; viajar=to travel; Japón=Japan; esta=this; noche=night; haremos=we will have, we will do; es=is; más=more; alto=tall; yo=I, me; rápido=fast; me=myself, me; levanto=I get up; siete=seven; todos=all, every; los=the; días=days; desayuno=breakfast, I have breakfast; casa=home; un=a; kilo=kilo; manzanas=apples; por=for; favor=favour (por favor = please); quisiera=I would like; agua=water; gire=turn; izquierda=left; esquina=corner; al=to the; lado=side; del=of the`,
  },
  fr: {
    words: `visiter; rencontrer; oublier; perdre; trouver; finir; hier soir; la semaine dernière; l'année dernière; il y a; ensuite; déjà;
      vacances; voyage; fête; inviter; fêter; revenir; la semaine prochaine; l'année prochaine; bientôt; un jour; ce soir; après-demain;
      grand; petit; long; lourd; léger; fort; plus; moins; pareil; différent; meilleur; pire;
      se réveiller; se lever; se doucher; s'habiller; petit-déjeuner; déjeuner; dîner; se coucher; d'habitude; souvent; parfois; tous les jours;
      fruit; légumes; viande; fromage; œuf; pomme; kilo; bouteille; morceau; un peu; beaucoup; assez;
      banque; poste; pharmacie; musée; parc; supermarché; tout droit; tourner; coin; feu; à côté de; en face de`,
    sentences: `
      Hier, j'ai vu un film.
      J'ai perdu ma clé la semaine dernière.
      L'année prochaine, je vais voyager au Japon.
      Ce soir, nous ferons une fête.
      Mon frère est plus grand que moi.
      Le train est plus rapide que le bus.
      Je me lève à sept heures tous les jours.
      D'habitude, je prends le petit-déjeuner à la maison.
      Un kilo de pommes, s'il vous plaît.
      Je voudrais une bouteille d'eau.
      Tournez à gauche au coin.
      La pharmacie est à côté de la banque.`,
    grammar: [
      { title: `j'ai vu`, meaning: [`the past`, `el pasado`], about: [`For finished actions use the passé composé, avoir + past participle: j'ai vu, j'ai perdu, j'ai fini. Verbs of movement like aller take être: je suis allé.`, `Para acciones terminadas se usa el passé composé, avoir + participio: j'ai vu, j'ai perdu. Los verbos de movimiento como aller van con être: je suis allé.`], tip: [`avoir + participle: j'ai perdu.`, `avoir + participio: j'ai perdu.`], examples: [1, 2], fill: [2, 'perdu', 'perdre', 'perds'] },
      { title: 'je vais voyager', meaning: [`the future`, `el futuro`], about: [`Aller + infinitive is the near future: je vais voyager. The simple future adds endings to the infinitive: je voyagerai. Faire is irregular: nous ferons.`, `Aller + infinitivo es el futuro próximo: je vais voyager. El futuro simple añade terminaciones al infinitivo: je voyagerai. Faire es irregular: nous ferons.`], tip: [`je vais + infinitive.`, `je vais + infinitivo.`], examples: [3, 4], fill: [3, 'vais', 'vas', 'va'] },
      { title: 'plus grand que', meaning: [`comparing`, `comparar`], about: [`Compare with plus … que or moins … que: plus grand que moi. Bon becomes meilleur, "better". After que, use moi, toi, lui.`, `Se compara con plus … que o moins … que: plus grand que moi. Bon pasa a meilleur, "mejor". Tras que se usa moi, toi, lui.`], tip: [`plus + adjective + que.`, `plus + adjetivo + que.`], examples: [5, 6], fill: [5, 'que', 'de', 'comme'] },
      { title: 'je me lève', meaning: [`daily routine`, `la rutina diaria`], about: [`Many routine verbs are reflexive: se lever becomes je me lève, tu te lèves, il se lève. The small word goes before the verb.`, `Muchos verbos de la rutina son reflexivos: se lever pasa a je me lève, tu te lèves, il se lève. El pronombre va delante del verbo.`], tip: [`je me + verb.`, `je me + verbo.`], examples: [7, 8], fill: [7, 'me', 'te', 'se'] },
      { title: 'un kilo de', meaning: [`amounts`, `cantidades`], about: [`After an amount, de has no article: un kilo de pommes, une bouteille d'eau. De becomes d' before a vowel. Je voudrais is the polite "I would like".`, `Tras una cantidad, de va sin artículo: un kilo de pommes, une bouteille d'eau. De pasa a d' delante de vocal. Je voudrais es el educado "quisiera".`], tip: [`amount + de + noun.`, `cantidad + de + sustantivo.`], examples: [9, 10], fill: [9, 'de', 'des', 'du'] },
      { title: 'Tournez', meaning: [`giving directions`, `dar indicaciones`], about: [`For directions use the vous form without vous: tournez, allez, continuez. With a friend: tourne, va. À + le becomes au: au coin.`, `Para dar indicaciones se usa la forma de vous sin el pronombre: tournez, allez, continuez. Con un amigo: tourne, va. À + le se convierte en au: au coin.`], tip: [`tournez à gauche / à droite.`, `tournez à gauche / à droite.`], examples: [11, 12], fill: [11, 'Tournez', 'Tourner', 'Tourné'] },
    ],
    gloss: `hier=yesterday; j'ai=I have; vu=seen; film=film; perdu=lost; ma=my; clé=key; semaine=week; dernière=last; l'année=the year; prochaine=next; vais=go, am going; voyager=to travel; Japon=Japan; ce=this; soir=evening; ferons=will do, will have; fête=party; plus=more; grand=tall, big; que=than, that; moi=me; rapide=fast; me=myself; lève=get up; sept=seven; tous=all, every; les=the; jours=days; d'habitude=usually; prends=take, have; petit-déjeuner=breakfast; maison=home, house; kilo=kilo; de=of; pommes=apples; s'il=if it; vous=you; plaît=pleases (s'il vous plaît = please); voudrais=would like; bouteille=bottle; d'eau=of water; tournez=turn; gauche=left; coin=corner; pharmacie=pharmacy; côté=side; banque=bank`,
  },
  de: {
    words: `besuchen; treffen; vergessen; verlieren; finden; beenden; gestern Abend; letzte Woche; letztes Jahr; vor; dann; schon;
      Urlaub; Reise; Party; einladen; feiern; zurückkommen; nächste Woche; nächstes Jahr; bald; eines Tages; heute Abend; übermorgen;
      groß; klein; lang; schwer; leicht; stark; mehr; weniger; gleich; anders; besser; schlechter;
      aufwachen; aufstehen; duschen; sich anziehen; Frühstück; Mittagessen; Abendessen; ins Bett gehen; normalerweise; oft; manchmal; jeden Tag;
      Obst; Gemüse; Fleisch; Käse; Ei; Apfel; Kilo; Flasche; Stück; ein bisschen; viel; genug;
      Bank; Post; Apotheke; Museum; Park; Supermarkt; geradeaus; abbiegen; Ecke; Ampel; neben; gegenüber`,
    sentences: `
      Gestern habe ich einen Film gesehen.
      Ich habe letzte Woche meinen Schlüssel verloren.
      Nächstes Jahr werde ich nach Japan reisen.
      Heute Abend machen wir eine Party.
      Mein Bruder ist größer als ich.
      Der Zug ist schneller als der Bus.
      Ich stehe jeden Tag um sieben auf.
      Normalerweise frühstücke ich zu Hause.
      Ein Kilo Äpfel, bitte.
      Ich hätte gern eine Flasche Wasser.
      Biegen Sie an der Ecke links ab.
      Die Apotheke ist neben der Bank.`,
    grammar: [
      { title: 'habe gesehen', meaning: [`the past`, `el pasado`], about: [`In speech the past is usually the Perfekt: haben + past participle at the end: ich habe einen Film gesehen. Verbs of movement take sein: ich bin gefahren.`, `Al hablar, el pasado suele ser el Perfekt: haben + participio al final: ich habe einen Film gesehen. Los verbos de movimiento van con sein: ich bin gefahren.`], tip: [`habe … + participle at the end.`, `habe … + participio al final.`], examples: [1, 2], fill: [1, 'gesehen', 'sehen', 'sieht'] },
      { title: 'werde reisen', meaning: [`the future`, `el futuro`], about: [`Werden + infinitive at the end makes the future: nächstes Jahr werde ich reisen. With a time word the present is often enough: heute Abend machen wir eine Party.`, `Werden + infinitivo al final forma el futuro: nächstes Jahr werde ich reisen. Con una expresión de tiempo basta a menudo el presente: heute Abend machen wir eine Party.`], tip: [`werde … + infinitive at the end.`, `werde … + infinitivo al final.`], examples: [3, 4], fill: [3, 'werde', 'wird', 'bin'] },
      { title: 'größer als', meaning: [`comparing`, `comparar`], about: [`Add -er and use als: schneller als, größer als. Many short words add an umlaut: groß, größer; alt, älter. Gut becomes besser.`, `Se añade -er y se usa als: schneller als, größer als. Muchas palabras cortas llevan diéresis: groß, größer; alt, älter. Gut pasa a besser.`], tip: [`adjective + -er + als.`, `adjetivo + -er + als.`], examples: [5, 6], fill: [5, 'als', 'wie', 'dann'] },
      { title: 'ich stehe auf', meaning: [`daily routine`, `la rutina diaria`], about: [`Many routine verbs split in two: aufstehen → ich stehe um sieben auf. The first part goes to the end. A time word at the start pushes the verb before ich: Normalerweise frühstücke ich.`, `Muchos verbos de la rutina se separan: aufstehen → ich stehe um sieben auf. La primera parte va al final. Si la frase empieza por una expresión de tiempo, el verbo va antes de ich: Normalerweise frühstücke ich.`], tip: [`ich stehe … auf.`, `ich stehe … auf.`], examples: [7, 8], fill: [7, 'auf', 'an', 'ab'] },
      { title: 'ein Kilo Äpfel', meaning: [`amounts`, `cantidades`], about: [`After an amount German adds no word for "of": ein Kilo Äpfel, eine Flasche Wasser. Ich hätte gern is the polite "I would like".`, `Tras una cantidad, el alemán no usa "de": ein Kilo Äpfel, eine Flasche Wasser. Ich hätte gern es el educado "quisiera".`], tip: [`ich hätte gern + amount + noun.`, `ich hätte gern + cantidad + sustantivo.`], examples: [9, 10], fill: [10, 'gern', 'gut', 'viel'] },
      { title: 'Biegen Sie ab', meaning: [`giving directions`, `dar indicaciones`], about: [`Polite commands put the verb first and Sie after it: Biegen Sie links ab, gehen Sie geradeaus. Neben takes the dative: neben der Bank.`, `Las órdenes educadas ponen el verbo primero y Sie detrás: Biegen Sie links ab, gehen Sie geradeaus. Neben va con dativo: neben der Bank.`], tip: [`verb + Sie …`, `verbo + Sie …`], examples: [11, 12], fill: [11, 'Sie', 'du', 'ihr'] },
    ],
    gloss: `gestern=yesterday; habe=have; einen=a; Film=film; gesehen=seen; letzte=last; Woche=week; meinen=my; Schlüssel=key; verloren=lost; nächstes=next; Jahr=year; werde=will; nach=to; Japan=Japan; heute=today; Abend=evening; machen=make, have; wir=we; eine=a; mein=my; ist=is; größer=taller, bigger; als=than; Zug=train; schneller=faster; stehe=stand (aufstehen = get up); jeden=every; Tag=day; um=at; sieben=seven; auf=up, on; normalerweise=usually; frühstücke=have breakfast; zu=at, to; Hause=home; ein=a; Äpfel=apples; bitte=please; hätte=would have; gern=gladly (hätte gern = would like); Wasser=water; biegen=turn; Sie=you; an=at; links=left; ab=off; die=the; neben=next to`,
  },
  it: {
    words: `visitare; incontrare; dimenticare; perdere; trovare; finire; ieri sera; la settimana scorsa; l'anno scorso; fa; poi; già;
      vacanze; viaggio; festa; invitare; festeggiare; tornare; la settimana prossima; l'anno prossimo; presto; un giorno; stasera; dopodomani;
      alto; basso; lungo; pesante; leggero; forte; più; meno; uguale; diverso; migliore; peggiore;
      svegliarsi; alzarsi; fare la doccia; vestirsi; colazione; pranzo; cena; andare a letto; di solito; spesso; a volte; ogni giorno;
      frutta; verdura; carne; formaggio; uovo; mela; chilo; bottiglia; pezzo; un po'; molto; abbastanza;
      banca; ufficio postale; farmacia; museo; parco; supermercato; dritto; girare; angolo; semaforo; accanto a; di fronte a`,
    sentences: `
      Ieri ho visto un film.
      Ho perso la chiave la settimana scorsa.
      L'anno prossimo viaggerò in Giappone.
      Stasera faremo una festa.
      Mio fratello è più alto di me.
      Il treno è più veloce dell'autobus.
      Mi alzo alle sette ogni giorno.
      Di solito faccio colazione a casa.
      Un chilo di mele, per favore.
      Vorrei una bottiglia d'acqua.
      Giri a sinistra all'angolo.
      La farmacia è accanto alla banca.`,
    grammar: [
      { title: 'ho visto', meaning: [`the past`, `el pasado`], about: [`For finished actions use the passato prossimo, avere + past participle: ho visto, ho perso, ho finito. Verbs of movement take essere: sono andato.`, `Para acciones terminadas se usa el passato prossimo, avere + participio: ho visto, ho perso. Los verbos de movimiento van con essere: sono andato.`], tip: [`ho + participle: ho perso.`, `ho + participio: ho perso.`], examples: [1, 2], fill: [2, 'perso', 'perdo', 'perdere'] },
      { title: 'viaggerò', meaning: [`the future`, `el futuro`], about: [`The future adds endings to the verb: viaggerò, faremo. In speech the present often does the job when a time word is there: stasera facciamo una festa.`, `El futuro añade terminaciones al verbo: viaggerò, faremo. Al hablar, con una expresión de tiempo basta a menudo el presente: stasera facciamo una festa.`], tip: [`-erò, -erai, -erà, -eremo.`, `-erò, -erai, -erà, -eremo.`], examples: [3, 4], fill: [4, 'faremo', 'fatto', 'fare'] },
      { title: 'più alto di', meaning: [`comparing`, `comparar`], about: [`Compare with più … di: più alto di me. Di joins a following article: dell'autobus. Buono becomes migliore.`, `Se compara con più … di: più alto di me. Di se une al artículo siguiente: dell'autobus. Buono pasa a migliore.`], tip: [`più + adjective + di.`, `più + adjetivo + di.`], examples: [5, 6], fill: [5, 'di', 'che', 'come'] },
      { title: 'mi alzo', meaning: [`daily routine`, `la rutina diaria`], about: [`Many routine verbs are reflexive: alzarsi becomes mi alzo, ti alzi, si alza. The small word goes before the verb. Fare colazione means "to have breakfast".`, `Muchos verbos de la rutina son reflexivos: alzarsi pasa a mi alzo, ti alzi, si alza. El pronombre va delante del verbo. Fare colazione es "desayunar".`], tip: [`mi + verb: mi alzo, mi vesto.`, `mi + verbo: mi alzo, mi vesto.`], examples: [7, 8], fill: [7, 'Mi', 'Ti', 'Si'] },
      { title: 'un chilo di', meaning: [`amounts`, `cantidades`], about: [`Amounts take di and no article: un chilo di mele, una bottiglia d'acqua. Vorrei, "I would like", is the polite way to ask.`, `Las cantidades llevan di y no artículo: un chilo di mele, una bottiglia d'acqua. Vorrei, "quisiera", es la forma educada de pedir.`], tip: [`amount + di + noun.`, `cantidad + di + sustantivo.`], examples: [9, 10], fill: [9, 'di', 'del', 'da'] },
      { title: 'Giri a sinistra', meaning: [`giving directions`, `dar indicaciones`], about: [`To a stranger, use the Lei form: giri, vada, prosegua. With friends: gira, vai. A + l' becomes all': all'angolo.`, `A un desconocido se le habla de Lei: giri, vada, prosegua. Con amigos: gira, vai. A + l' se convierte en all': all'angolo.`], tip: [`giri a sinistra / a destra.`, `giri a sinistra / a destra.`], examples: [11, 12], fill: [11, 'Giri', 'Girare', 'Girato'] },
    ],
    gloss: `ieri=yesterday; ho=I have; visto=seen; film=film; perso=lost; chiave=key; settimana=week; scorsa=last; l'anno=the year; prossimo=next; viaggerò=I will travel; Giappone=Japan; faremo=we will have, we will do; una=a; mio=my; più=more; di=of, than; me=me; veloce=fast; dell'autobus=than the bus, of the bus; mi=myself; alzo=get up; sette=seven; ogni=every; giorno=day; solito=usual (di solito = usually); faccio=I do, I have; casa=home; chilo=kilo; mele=apples; per=for; favore=favour (per favore = please); vorrei=I would like; d'acqua=of water; giri=turn; sinistra=left; all'angolo=at the corner; accanto=next (accanto a = next to); alla=to the`,
  },
  pt: {
    words: `visitar; encontrar; esquecer; perder; achar; terminar; ontem à noite; semana passada; ano passado; há; depois; já;
      férias; viagem; festa; convidar; comemorar; voltar; semana que vem; ano que vem; logo; um dia; hoje à noite; depois de amanhã;
      alto; baixo; comprido; pesado; leve; forte; mais; menos; igual; diferente; melhor; pior;
      acordar; levantar-se; tomar banho; vestir-se; café da manhã; almoço; jantar; ir para a cama; normalmente; muitas vezes; às vezes; todo dia;
      fruta; legumes; carne; queijo; ovo; maçã; quilo; garrafa; pedaço; um pouco; muito; bastante;
      banco; correio; farmácia; museu; parque; supermercado; sempre reto; virar; esquina; semáforo; ao lado de; em frente de`,
    sentences: `
      Ontem eu vi um filme.
      Perdi minha chave semana passada.
      Ano que vem vou viajar para o Japão.
      Hoje à noite vamos fazer uma festa.
      Meu irmão é mais alto do que eu.
      O trem é mais rápido do que o ônibus.
      Eu me levanto às sete todo dia.
      Normalmente tomo café da manhã em casa.
      Um quilo de maçãs, por favor.
      Eu queria uma garrafa de água.
      Vire à esquerda na esquina.
      A farmácia fica ao lado do banco.`,
    grammar: [
      { title: 'eu vi, perdi', meaning: [`the past`, `el pasado`], about: [`For finished actions use the pretérito perfeito: perdi, terminei, comi. Ver is irregular: vi, viu, vimos. Time words like ontem and semana passada go with it.`, `Para acciones terminadas se usa el pretérito perfeito: perdi, terminei, comi. Ver es irregular: vi, viu, vimos. Ontem y semana passada lo acompañan.`], tip: [`-ar verbs: eu terminei; -er verbs: eu perdi.`, `verbos en -ar: eu terminei; en -er: eu perdi.`], examples: [1, 2], fill: [2, 'Perdi', 'Perco', 'Perder'] },
      { title: 'vou viajar', meaning: [`the future`, `el futuro`], about: [`Ir + infinitive is the everyday future: vou viajar, vamos fazer. The simple future, viajarei, is mostly written.`, `Ir + infinitivo es el futuro de cada día: vou viajar, vamos fazer. El futuro simple, viajarei, se usa sobre todo por escrito.`], tip: [`vou / vamos + infinitive.`, `vou / vamos + infinitivo.`], examples: [3, 4], fill: [3, 'vou', 'vai', 'vão'] },
      { title: 'mais alto do que', meaning: [`comparing`, `comparar`], about: [`Compare with mais … do que: mais alto do que eu. "Less" is menos … do que. Bom becomes melhor and ruim becomes pior.`, `Se compara con mais … do que: mais alto do que eu. "Menos" es menos … do que. Bom pasa a melhor y ruim a pior.`], tip: [`mais + adjective + do que.`, `mais + adjetivo + do que.`], examples: [5, 6], fill: [5, 'mais', 'muito', 'tão'] },
      { title: 'eu me levanto', meaning: [`daily routine`, `la rutina diaria`], about: [`Routine verbs are often reflexive: levantar-se → eu me levanto. In Brazil the small word goes before the verb. Tomar café da manhã means "to have breakfast".`, `Los verbos de la rutina suelen ser reflexivos: levantar-se → eu me levanto. En Brasil el pronombre va delante del verbo. Tomar café da manhã es "desayunar".`], tip: [`eu me + verb.`, `eu me + verbo.`], examples: [7, 8], fill: [7, 'me', 'se', 'te'] },
      { title: 'um quilo de', meaning: [`amounts`, `cantidades`], about: [`Amounts take de and no article: um quilo de maçãs, uma garrafa de água. Eu queria, "I would like", is the polite way to ask.`, `Las cantidades llevan de y no artículo: um quilo de maçãs, uma garrafa de água. Eu queria es la forma educada de pedir.`], tip: [`amount + de + noun.`, `cantidad + de + sustantivo.`], examples: [9, 10], fill: [9, 'de', 'do', 'com'] },
      { title: 'Vire à esquerda', meaning: [`giving directions`, `dar indicaciones`], about: [`Directions use the você command, which ends in -e for -ar verbs: vire, atravesse, and in -a for others: siga. Em + a becomes na: na esquina.`, `Las indicaciones usan el imperativo de você, que termina en -e en los verbos en -ar: vire, atravesse, y en -a en los demás: siga. Em + a se convierte en na: na esquina.`], tip: [`vire à esquerda / à direita.`, `vire à esquerda / à direita.`], examples: [11, 12], fill: [11, 'Vire', 'Virar', 'Virou'] },
    ],
    gloss: `ontem=yesterday; eu=I; vi=saw; filme=film; perdi=I lost; minha=my; chave=key; passada=last; ano=year; que=that, than; vem=comes (que vem = next); vou=I go, I'm going; viajar=to travel; Japão=Japan; hoje=today; à=at the, to the; noite=night; vamos=we're going; fazer=to do, to have; mais=more; alto=tall; do=of the, than; rápido=fast; me=myself; levanto=get up; sete=seven; todo=every; dia=day; tomo=I have, I take; café=coffee; da=of the; manhã=morning; casa=home; quilo=kilo; maçãs=apples; por=for; favor=favour (por favor = please); queria=would like; água=water; vire=turn; esquerda=left; fica=is (located); ao=to the; lado=side; banco=bank`,
  },
  ko: {
    words: `방문하다|bangmunhada; 만나다|mannada; 잊다|itda; 잃어버리다|ireobeorida; 찾다|chatda; 끝내다|kkeunnaeda; 어젯밤|eojetbam; 지난주|jinanju; 작년|jangnyeon; 전에|jeone; 그다음에|geudaeume; 벌써|beolsseo;
      휴가|hyuga; 여행|yeohaeng; 파티|pati; 초대하다|chodaehada; 축하하다|chukahada; 돌아오다|doraoda; 다음 주|daeum ju; 내년|naenyeon; 곧|got; 언젠가|eonjenga; 오늘 밤|oneul bam; 모레|more;
      키가 크다|kiga keuda; 키가 작다|kiga jakda; 길다|gilda; 무겁다|mugeopda; 가볍다|gabyeopda; 힘이 세다|himi seda; 더|deo; 덜|deol; 같다|gatda; 다르다|dareuda; 더 좋다|deo jota; 더 나쁘다|deo nappeuda;
      깨다|kkaeda; 일어나다|ireonada; 샤워하다|syawohada; 옷을 입다|oseul ipda; 아침 식사|achim siksa; 점심|jeomsim; 저녁|jeonyeok; 자러 가다|jareo gada; 보통|botong; 자주|jaju; 가끔|gakkeum; 매일|maeil;
      과일|gwail; 채소|chaeso; 고기|gogi; 치즈|chijeu; 달걀|dalgyal; 사과|sagwa; 킬로|killo; 병|byeong; 조각|jogak; 조금|jogeum; 많이|mani; 충분히|chungbunhi;
      은행|eunhaeng; 우체국|ucheguk; 약국|yakguk; 박물관|bangmulgwan; 공원|gongwon; 슈퍼마켓|syupeomaket; 똑바로|ttokbaro; 돌다|dolda; 모퉁이|motungi; 신호등|sinhodeung; 옆에|yeope; 맞은편에|majeunpyeone`,
    sentences: `
      어제|eoje 영화를|yeonghwareul 봤어요|bwasseoyo.
      지난주에|jinanjue 열쇠를|yeolsoereul 잃어버렸어요|ireobeoryeosseoyo.
      내년에|naenyeone 일본에|ilbone 여행 갈|gal 거예요|geoyeyo.
      오늘|oneul 밤|bam 파티를|patireul 할|hal 거예요.
      형이|hyeongi 저보다|jeoboda 키가|kiga 더 커요|keoyo.
      기차가|gichaga 버스보다|beoseuboda 더 빨라요|ppallayo.
      저는 매일 일곱|ilgop 시에 일어나요|ireonayo.
      보통 집에서|jibeseo 아침을|achimeul 먹어요|meogeoyo.
      사과 일|il 킬로 주세요|juseyo.
      물|mul 한|han 병 주세요.
      모퉁이에서|motungieseo 왼쪽으로|oenjjogeuro 도세요|doseyo.
      약국은|yakgugeun 은행 옆에 있어요.`,
    grammar: [
      { title: '봤어요', meaning: [`the past`, `el pasado`], about: [`Add 았어요 after ㅏ or ㅗ and 었어요 after other vowels: 가다 → 갔어요, 먹다 → 먹었어요. 하다 becomes 했어요, and 보다 becomes 봤어요.`, `Se añade 았어요 tras ㅏ u ㅗ y 었어요 tras las demás vocales: 가다 → 갔어요, 먹다 → 먹었어요. 하다 pasa a 했어요 y 보다 a 봤어요.`], tip: [`verb stem + 았어요 / 었어요.`, `raíz + 았어요 / 었어요.`], examples: [1, 2], fill: [1, '봤어요', '봐요', '볼'] },
      { title: '갈 거예요', meaning: [`the future`, `el futuro`], about: [`-(으)ㄹ 거예요 makes the future: 가다 → 갈 거예요, 하다 → 할 거예요. Time words come first: 내년에, 오늘 밤.`, `-(으)ㄹ 거예요 forma el futuro: 가다 → 갈 거예요, 하다 → 할 거예요. Las expresiones de tiempo van primero: 내년에, 오늘 밤.`], tip: [`stem + ㄹ 거예요.`, `raíz + ㄹ 거예요.`], examples: [3, 4], fill: [4, '할', '한', '해'] },
      { title: '보다 더', meaning: [`comparing`, `comparar`], about: [`Put 보다 after the thing you compare with and 더, "more", before the adjective: 기차가 버스보다 더 빨라요. Adjectives themselves don't change.`, `Se pone 보다 tras aquello con lo que se compara y 더, "más", delante del adjetivo: 기차가 버스보다 더 빨라요. El adjetivo no cambia.`], tip: [`A가 B보다 더 + adjective.`, `A가 B보다 더 + adjetivo.`], examples: [5, 6], fill: [6, '버스보다', '버스에서', '버스를'] },
      { title: '매일, 보통', meaning: [`how often`, `con qué frecuencia`], about: [`Words for how often go near the start: 매일, 보통, 자주, 가끔. Clock times take 에: 일곱 시에 일어나요, "I get up at seven".`, `Las palabras de frecuencia van al principio: 매일, 보통, 자주, 가끔. Las horas llevan 에: 일곱 시에 일어나요, "me levanto a las siete".`], tip: [`time + 에 + verb.`, `hora + 에 + verbo.`], examples: [7, 8], fill: [7, '시에', '시를', '시가'] },
      { title: '주세요', meaning: [`asking for things`, `pedir cosas`], about: [`Ask for things with 주세요, "please give me": 사과 일 킬로 주세요. A counter follows the number: 물 한 병, a bottle of water.`, `Se piden cosas con 주세요, "deme, por favor": 사과 일 킬로 주세요. El clasificador va tras el número: 물 한 병, una botella de agua.`], tip: [`thing + amount + 주세요.`, `cosa + cantidad + 주세요.`], examples: [9, 10], fill: [10, '병', '명', '마리'] },
      { title: '도세요', meaning: [`giving directions`, `dar indicaciones`], about: [`-(으)세요 turns a verb into a polite request: 돌다 → 도세요, 가다 → 가세요. 에서 marks where: 모퉁이에서 왼쪽으로 도세요.`, `-(으)세요 convierte un verbo en una petición educada: 돌다 → 도세요, 가다 → 가세요. 에서 marca el lugar: 모퉁이에서 왼쪽으로 도세요.`], tip: [`stem + 세요.`, `raíz + 세요.`], examples: [11, 12], fill: [11, '도세요', '돌아요', '돌았어요'] },
    ],
    gloss: `어제|eoje=yesterday; 영화를|yeonghwareul=a film (as the object); 봤어요|bwasseoyo=saw, watched; 지난주에|jinanjue=last week; 열쇠를|yeolsoereul=key (as the object); 잃어버렸어요|ireobeoryeosseoyo=lost; 내년에|naenyeone=next year; 일본에|ilbone=to Japan; 갈|gal=will go; 거예요|geoyeyo=(future ending); 밤|bam=night; 파티를|patireul=a party (as the object); 할|hal=will do; 형이|hyeongi=older brother (as the subject); 저보다|jeoboda=than me; 키가|kiga=height (as the subject); 커요|keoyo=is big, is tall; 기차가|gichaga=the train (as the subject); 버스보다|beoseuboda=than the bus; 일어나요|ireonayo=get up; 집에서|jibeseo=at home; 아침을|achimeul=breakfast (as the object); 먹어요|meogeoyo=eat; 주세요|juseyo=please give me; 물|mul=water; 한|han=one (before a counter); 모퉁이에서|motungieseo=at the corner; 왼쪽으로|oenjjogeuro=to the left; 도세요|doseyo=please turn; 약국은|yakgugeun=the pharmacy (as the topic)`,
  },
  zh: {
    words: `参观|cānguān; 见面|jiànmiàn; 忘记|wàngjì; 丢|diū; 找到|zhǎodào; 完成|wánchéng; 昨天晚上|zuótiān wǎnshang; 上个星期|shàng ge xīngqī; 去年|qùnián; 以前|yǐqián; 然后|ránhòu; 已经|yǐjīng;
      假期|jiàqī; 旅程|lǚchéng; 聚会|jùhuì; 邀请|yāoqǐng; 庆祝|qìngzhù; 回来|huílai; 下个星期|xià ge xīngqī; 明年|míngnián; 很快|hěn kuài; 有一天|yǒu yì tiān; 今天晚上|jīntiān wǎnshang; 后天|hòutiān;
      高|gāo; 矮|ǎi; 长|cháng; 重|zhòng; 轻|qīng; 强壮|qiángzhuàng; 更|gèng; 少|shǎo; 一样|yíyàng; 不同|bùtóng; 更好|gèng hǎo; 更差|gèng chà;
      醒|xǐng; 起床|qǐchuáng; 洗澡|xǐzǎo; 穿衣服|chuān yīfu; 早饭|zǎofàn; 午饭|wǔfàn; 晚饭|wǎnfàn; 上床睡觉|shàngchuáng shuìjiào; 通常|tōngcháng; 经常|jīngcháng; 有时候|yǒushíhou; 每天|měitiān;
      水果|shuǐguǒ; 蔬菜|shūcài; 肉|ròu; 奶酪|nǎilào; 鸡蛋|jīdàn; 苹果|píngguǒ; 公斤|gōngjīn; 瓶|píng; 块|kuài; 一点儿|yìdiǎnr; 很多|hěn duō; 足够|zúgòu;
      银行|yínháng; 邮局|yóujú; 药店|yàodiàn; 博物馆|bówùguǎn; 公园|gōngyuán; 超市|chāoshì; 一直走|yìzhí zǒu; 拐|guǎi; 拐角|guǎijiǎo; 红绿灯|hónglǜdēng; 旁边|pángbiān; 对面|duìmiàn`,
    sentences: `
      我 昨天|zuótiān 看|kàn 了|le 一 部|bù 电影|diànyǐng。
      我 上个星期 丢 了 钥匙|yàoshi。
      明年 我 要|yào 去 日本|Rìběn 旅行。
      今天晚上 我们 要 开|kāi 一 个|gè 聚会。
      我 哥哥 比|bǐ 我 高。
      火车 比 公共汽车 快|kuài。
      我 每天 七|qī 点 起床。
      我 通常 在 家|jiā 吃|chī 早饭。
      请|qǐng 给|gěi 我 一 公斤 苹果。
      我 想|xiǎng 要 一 瓶 水|shuǐ。
      在 拐角 往|wǎng 左|zuǒ 拐。
      药店 在 银行 旁边。`,
    grammar: [
      { title: '看了', meaning: [`the past`, `el pasado`], about: [`Add 了 after a verb for something done and finished: 我昨天看了一部电影. Chinese verbs never change their form; time words like 昨天 tell you when.`, `Se añade 了 tras el verbo para algo hecho y terminado: 我昨天看了一部电影. Los verbos chinos no cambian de forma; palabras como 昨天 indican cuándo.`], tip: [`verb + 了 = done.`, `verbo + 了 = hecho.`], examples: [1, 2], fill: [1, '了', '过', '着'] },
      { title: '要', meaning: [`the future`, `el futuro`], about: [`要 before a verb means "going to" or "will": 明年我要去日本旅行. The time word goes at the start or right after the subject.`, `要 delante de un verbo significa "ir a": 明年我要去日本旅行. La expresión de tiempo va al principio o justo tras el sujeto.`], tip: [`要 + verb.`, `要 + verbo.`], examples: [3, 4], fill: [3, '要', '了', '在'] },
      { title: '比', meaning: [`comparing`, `comparar`], about: [`Say A 比 B + adjective: 我哥哥比我高, "my brother is taller than me". No word for "more" is needed. Add 一点 for "a bit": 比我高一点.`, `Se dice A 比 B + adjetivo: 我哥哥比我高, "mi hermano es más alto que yo". No hace falta "más". Con 一点 es "un poco": 比我高一点.`], tip: [`A + 比 + B + adjective.`, `A + 比 + B + adjetivo.`], examples: [5, 6], fill: [5, '比', '跟', '和'] },
      { title: '每天七点起床', meaning: [`daily routine`, `la rutina diaria`], about: [`Time and place go before the verb: 我每天七点起床, 我通常在家吃早饭. The order is who, when, where, then what.`, `El tiempo y el lugar van antes del verbo: 我每天七点起床, 我通常在家吃早饭. El orden es quién, cuándo, dónde y luego qué.`], tip: [`who + when + where + verb.`, `quién + cuándo + dónde + verbo.`], examples: [7, 8], fill: [8, '在', '到', '从'] },
      { title: '一公斤苹果', meaning: [`amounts`, `cantidades`], about: [`The amount goes between the number and the noun: 一公斤苹果, 一瓶水. 请给我 is "please give me", and 我想要 is "I would like".`, `La cantidad va entre el número y el sustantivo: 一公斤苹果, 一瓶水. 请给我 es "deme, por favor" y 我想要 es "quisiera".`], tip: [`number + amount + noun.`, `número + cantidad + sustantivo.`], examples: [9, 10], fill: [10, '瓶', '个', '张'] },
      { title: '往左拐', meaning: [`giving directions`, `dar indicaciones`], about: [`往 means "towards": 往左拐, turn left; 一直走, go straight on. The place with 在 comes first: 在拐角往左拐.`, `往 significa "hacia": 往左拐, gira a la izquierda; 一直走, sigue recto. El lugar con 在 va primero: 在拐角往左拐.`], tip: [`往 + 左 / 右 + 拐.`, `往 + 左 / 右 + 拐.`], examples: [11, 12], fill: [11, '往', '从', '向来'] },
    ],
    gloss: `昨天|zuótiān=yesterday; 看|kàn=to watch, to see; 了|le=(action done); 部|bù=(measure word for films); 电影|diànyǐng=film; 钥匙|yàoshi=key; 要|yào=to want, going to; 日本|Rìběn=Japan; 开|kāi=to hold (a party), to open; 个|gè=(measure word); 比|bǐ=than, compared with; 快|kuài=fast; 七|qī=seven; 家|jiā=home; 吃|chī=to eat; 请|qǐng=please; 给|gěi=to give; 想|xiǎng=to want, would like; 水|shuǐ=water; 往|wǎng=towards; 左|zuǒ=left`,
  },
  ar: {
    words: `يزور|yazūr; يقابل|yuqābil; ينسى|yansā; يفقد|yafqid; يجد|yajid; ينهي|yunhī; ليلة أمس|laylat ams; الأسبوع الماضي|al-usbūʿ al-māḍī; العام الماضي|al-ʿām al-māḍī; منذ|mundhu; ثم|thumma; بالفعل|bil-fiʿl;
      عطلة|ʿuṭla; رحلة|riḥla; حفلة|ḥafla; يدعو|yadʿū; يحتفل|yaḥtafil; يعود|yaʿūd; الأسبوع القادم|al-usbūʿ al-qādim; العام القادم|al-ʿām al-qādim; قريباً|qarīban; يوماً ما|yawman mā; الليلة|al-layla; بعد غد|baʿda ghad;
      طويل القامة|ṭawīl al-qāma; قصير|qaṣīr; طويل|ṭawīl; ثقيل|thaqīl; خفيف|khafīf; قوي|qawī; أكثر|akthar; أقل|aqall; نفس|nafs; مختلف|mukhtalif; أفضل|afḍal; أسوأ|aswaʾ;
      يستيقظ|yastayqiẓ; ينهض|yanhaḍ; يستحم|yastaḥimm; يرتدي ملابسه|yartadī malābisah; فطور|fuṭūr; غداء|ghadāʾ; عشاء|ʿashāʾ; يذهب إلى الفراش|yadhhab ilā al-firāsh; عادةً|ʿādatan; غالباً|ghāliban; أحياناً|aḥyānan; كل يوم|kull yawm;
      فاكهة|fākiha; خضروات|khuḍrawāt; لحم|laḥm; جبن|jubn; بيضة|bayḍa; تفاحة|tuffāḥa; كيلو|kīlū; زجاجة|zujāja; قطعة|qiṭʿa; قليلاً|qalīlan; كثيراً|kathīran; كافٍ|kāfin;
      بنك|bank; مكتب البريد|maktab al-barīd; صيدلية|ṣaydaliyya; متحف|matḥaf; حديقة عامة|ḥadīqa ʿāmma; سوبرماركت|sūbarmārkit; إلى الأمام|ilā al-amām; ينعطف|yanʿaṭif; زاوية|zāwiya; إشارة المرور|ishārat al-murūr; بجانب|bi-jānib; مقابل|muqābil`,
    sentences: `
      أمس|ams شاهدت|shāhadtu فيلماً|fīlman.
      فقدت|faqadtu مفتاحي|miftāḥī الأسبوع|al-usbūʿ الماضي|al-māḍī.
      سأسافر|sa-usāfir إلى اليابان|al-yābān العام|al-ʿām القادم|al-qādim.
      سنقيم|sa-nuqīm حفلة الليلة.
      أخي أطول|aṭwal مني|minnī.
      القطار أسرع|asraʿ من|min الحافلة|al-ḥāfila.
      أنهض|anhaḍ في الساعة السابعة|as-sābiʿa كل|kull يوم.
      عادةً أتناول|atanāwal الفطور|al-fuṭūr في البيت|al-bayt.
      كيلو تفاح|tuffāḥ من فضلك|faḍlak.
      أريد|urīd زجاجة ماء|māʾ من فضلك.
      انعطف|inʿaṭif يساراً|yasāran عند|ʿinda الزاوية|az-zāwiya.
      الصيدلية|aṣ-ṣaydaliyya بجانب البنك|al-bank.`,
    grammar: [
      { title: 'شاهدتُ', meaning: [`the past`, `el pasado`], about: [`The past adds endings to the verb: شاهد, he watched; شاهدتُ, I watched; فقدتُ, I lost. The ending تُ means "I".`, `El pasado añade terminaciones al verbo: شاهد, él vio; شاهدتُ, yo vi; فقدتُ, perdí. La terminación تُ significa "yo".`], tip: [`past verb + تُ = I did it.`, `verbo en pasado + تُ = yo lo hice.`], examples: [1, 2], fill: [2, 'فقدت', 'أفقد', 'سأفقد'] },
      { title: 'سأسافر', meaning: [`the future`, `el futuro`], about: [`Add سـ to a present verb for the future: أسافر, I travel; سأسافر, I will travel; سنقيم, we will hold.`, `Se añade سـ al verbo en presente para el futuro: أسافر, viajo; سأسافر, viajaré; سنقيم, celebraremos.`], tip: [`سـ + present verb.`, `سـ + verbo en presente.`], examples: [3, 4], fill: [3, 'سأسافر', 'سافرت', 'مسافر'] },
      { title: 'أطول من', meaning: [`comparing`, `comparar`], about: [`Comparatives follow the pattern أفعل: طويل → أطول, سريع → أسرع, كبير → أكبر. "Than" is من, and من with "me" becomes مني.`, `El comparativo sigue el patrón أفعل: طويل → أطول, سريع → أسرع, كبير → أكبر. "Que" es من; con "yo" se convierte en مني.`], tip: [`أفعل + من.`, `أفعل + من.`], examples: [5, 6], fill: [6, 'أسرع', 'سريع', 'الأسرع'] },
      { title: 'كل يوم', meaning: [`how often`, `con qué frecuencia`], about: [`Habits use the present: أنهض في الساعة السابعة كل يوم. Words for how often can open the sentence: عادةً, غالباً, أحياناً.`, `Los hábitos van en presente: أنهض في الساعة السابعة كل يوم. Las palabras de frecuencia pueden abrir la frase: عادةً, غالباً, أحياناً.`], tip: [`كل + day, week, month.`, `كل + día, semana, mes.`], examples: [7, 8], fill: [7, 'كل', 'أي', 'من'] },
      { title: 'كيلو تفاح', meaning: [`amounts`, `cantidades`], about: [`An amount goes straight before the noun, with no word for "of": كيلو تفاح, زجاجة ماء. Add من فضلك, "please".`, `La cantidad va justo delante del sustantivo, sin "de": كيلو تفاح, زجاجة ماء. Se añade من فضلك, "por favor".`], tip: [`amount + noun.`, `cantidad + sustantivo.`], examples: [9, 10], fill: [10, 'زجاجة', 'زجاجتين', 'الزجاجة'] },
      { title: 'انعطف يساراً', meaning: [`giving directions`, `dar indicaciones`], about: [`A command drops the first letter of the present verb: تنعطف → انعطف, turn. يساراً is "to the left" and يميناً "to the right".`, `El imperativo quita la primera letra del verbo en presente: تنعطف → انعطف, gira. يساراً es "a la izquierda" y يميناً "a la derecha".`], tip: [`انعطف يساراً / يميناً.`, `انعطف يساراً / يميناً.`], examples: [11, 12], fill: [11, 'انعطف', 'ينعطف', 'انعطفت'] },
    ],
    gloss: `أمس|ams=yesterday; شاهدت|shāhadtu=I watched; فيلماً|fīlman=a film; فقدت|faqadtu=I lost; مفتاحي|miftāḥī=my key; الماضي|al-māḍī=last, past; سأسافر|sa-usāfir=I will travel; اليابان|al-yābān=Japan; العام|al-ʿām=the year; القادم|al-qādim=next, coming; سنقيم|sa-nuqīm=we will hold; أطول|aṭwal=taller; مني|minnī=than me; أسرع|asraʿ=faster; من|min=from, than; الحافلة|al-ḥāfila=the bus; أنهض|anhaḍ=I get up; السابعة|as-sābiʿa=seven (o'clock); كل|kull=every; أتناول|atanāwal=I have (a meal); الفطور|al-fuṭūr=breakfast; البيت|al-bayt=home, the house; تفاح|tuffāḥ=apples; فضلك|faḍlak=your kindness (من فضلك = please); أريد|urīd=I want; ماء|māʾ=water; انعطف|inʿaṭif=turn; يساراً|yasāran=to the left; عند|ʿinda=at; الزاوية|az-zāwiya=the corner; الصيدلية|aṣ-ṣaydaliyya=the pharmacy; البنك|al-bank=the bank`,
  },
  ja: {
    words: `訪ねる|たずねる; 会う|あう; 忘れる|わすれる; なくす; 見つける|みつける; 終える|おえる; 昨夜|ゆうべ; 先週|せんしゅう; 去年|きょねん; 前|まえ; それから; もう;
      休み|やすみ; 旅行|りょこう; パーティー; 招待する|しょうたいする; 祝う|いわう; 帰る|かえる; 来週|らいしゅう; 来年|らいねん; もうすぐ; いつか; 今夜|こんや; 明後日|あさって;
      背が高い|せがたかい; 背が低い|せがひくい; 長い|ながい; 重い|おもい; 軽い|かるい; 強い|つよい; もっと; より少ない|よりすくない; 同じ|おなじ; 違う|ちがう; もっといい; もっと悪い|もっとわるい;
      目が覚める|めがさめる; 起きる|おきる; シャワーを浴びる|シャワーをあびる; 服を着る|ふくをきる; 朝ご飯|あさごはん; 昼ご飯|ひるごはん; 晩ご飯|ばんごはん; ベッドに入る|ベッドにはいる; 普段|ふだん; よく; 時々|ときどき; 毎日|まいにち;
      果物|くだもの; 野菜|やさい; 肉|にく; チーズ; 卵|たまご; りんご; キロ; 瓶|びん; 切れ|きれ; 少し|すこし; たくさん; 十分|じゅうぶん;
      銀行|ぎんこう; 郵便局|ゆうびんきょく; 薬局|やっきょく; 博物館|はくぶつかん; 公園|こうえん; スーパー; まっすぐ; 曲がる|まがる; 角|かど; 信号|しんごう; 隣|となり; 向かい|むかい`,
    sentences: `
      昨日[きのう] 映画[えいが] を 見ました[みました] 。
      先週[せんしゅう] 鍵[かぎ] を なくしました 。
      来年[らいねん] 日本[にほん] を 旅行[りょこう] する つもり です 。
      今夜[こんや] パーティー を します 。
      兄[あに] は 私[わたし] より 背[せ] が 高い[たかい] です 。
      電車[でんしゃ] は バス より 速い[はやい] です 。
      毎日[まいにち] 七時[しちじ] に 起きます[おきます] 。
      普段[ふだん] は 家[いえ] で 朝ご飯[あさごはん] を 食べます[たべます] 。
      りんご を 一キロ[いちキロ] ください 。
      水[みず] を 一本[いっぽん] ください 。
      角[かど] を 左[ひだり] に 曲がって[まがって] ください 。
      薬局[やっきょく] は 銀行[ぎんこう] の 隣[となり] です 。`,
    grammar: [
      { title: '見ました', meaning: [`the past`, `el pasado`], about: [`ます becomes ました for the past: 見ます → 見ました, なくします → なくしました. Time words like 昨日 and 先週 need no particle.`, `ます pasa a ました en pasado: 見ます → 見ました, なくします → なくしました. Palabras como 昨日 y 先週 no llevan partícula.`], tip: [`〜ます → 〜ました.`, `〜ます → 〜ました.`], examples: [1, 2], fill: { before: '昨日映画を', after: '。', options: ['見ました', '見ます', '見ません'] } },
      { title: 'つもりです', meaning: [`plans`, `los planes`], about: [`Dictionary form + つもりです says what you plan to do: 旅行するつもりです. Plain ます also covers the future: 今夜パーティーをします.`, `Forma de diccionario + つもりです expresa lo que piensas hacer: 旅行するつもりです. La forma en ます también sirve para el futuro: 今夜パーティーをします.`], tip: [`verb + つもりです.`, `verbo + つもりです.`], examples: [3, 4], fill: { before: '来年日本を旅行する', after: 'です。', options: ['つもり', 'ところ', 'こと'] } },
      { title: 'より', meaning: [`comparing`, `comparar`], about: [`A は B より + adjective: 兄は私より背が高いです, "my brother is taller than me". The adjective itself doesn't change.`, `A は B より + adjetivo: 兄は私より背が高いです, "mi hermano es más alto que yo". El adjetivo no cambia.`], tip: [`A は B より + adjective.`, `A は B より + adjetivo.`], examples: [5, 6], fill: { before: '電車はバス', after: '速いです。', options: ['より', 'から', 'まで'] } },
      { title: '毎日', meaning: [`daily routine`, `la rutina diaria`], about: [`Time words come first: 毎日七時に起きます. Clock times take に, but 毎日 and 普段 don't. 普段は means "usually".`, `Las expresiones de tiempo van primero: 毎日七時に起きます. Las horas llevan に, pero 毎日 y 普段 no. 普段は significa "normalmente".`], tip: [`clock time + に.`, `hora + に.`], examples: [7, 8], fill: { before: '毎日七時', after: '起きます。', options: ['に', 'で', 'を'] } },
      { title: 'ください', meaning: [`asking for things`, `pedir cosas`], about: [`Ask with を + amount + ください: りんごを一キロください. The amount comes after the thing. Long things such as bottles count with 本: 一本.`, `Se pide con を + cantidad + ください: りんごを一キロください. La cantidad va tras la cosa. Las cosas largas, como las botellas, se cuentan con 本: 一本.`], tip: [`thing + を + amount + ください.`, `cosa + を + cantidad + ください.`], examples: [9, 10], fill: { before: '水を', after: 'ください。', options: ['一本', '一枚', '一人'] } },
      { title: '曲がってください', meaning: [`giving directions`, `dar indicaciones`], about: [`The て-form + ください is a polite request: 曲がる → 曲がってください. を marks the corner you go round: 角を左に曲がって.`, `La forma て + ください es una petición educada: 曲がる → 曲がってください. を marca la esquina por la que se gira: 角を左に曲がって.`], tip: [`て-form + ください.`, `forma て + ください.`], examples: [11, 12], fill: { before: '角を左に', after: 'ください。', options: ['曲がって', '曲がる', '曲がった'] } },
    ],
    gloss: `昨日|きのう=yesterday; 映画|えいが=film; 見ました|みました=watched, saw; 鍵|かぎ=key; なくしました=lost; 日本|にほん=Japan; する=to do; つもり=plan, intention; より=than; 背|せ=height; 高い|たかい=high, tall; 七時|しちじ=seven o'clock; 起きます|おきます=get up; 家|いえ=home; 食べます|たべます=eat; 一キロ|いちキロ=one kilo; ください=please give me; 水|みず=water; 一本|いっぽん=one (long thing); 左|ひだり=left; 曲がって|まがって=turn (and); の=of, 's`,
  },
};
