/**
 * The rest of the first level: jobs, transport, the home, free time, and animals and nature. Every language lists the
 * same 60 words and 10 sentences in the same order (words from 0, sentences from 1):
 * 1 I am a nurse. 2 My brother works in an office. 3 I go to work by bus. 4 The train leaves at eight.
 * 5 There is a table in the kitchen. 6 The bed is in the bedroom. 7 I play football on Saturday.
 * 8 We swim at the weekend. 9 I see two horses. 10 The sea is blue today.
 */
export const UNITS = [
  { title: 'Jobs', subtitle: 'What people do', lessons: [['Jobs', 6], ['At work', 6]] },
  { title: 'Transport', subtitle: 'Buses, cars and tickets', lessons: [['Getting around', 6], ['Tickets and stops', 6]] },
  { title: 'Around the house', subtitle: 'Rooms and furniture', lessons: [['Rooms', 6], ['Furniture', 6]] },
  { title: 'Free time', subtitle: 'Sports and hobbies', lessons: [['Sports', 6], ['Hobbies', 6]] },
  { title: 'Animals and nature', subtitle: 'Farm animals, rivers and forests', lessons: [['Animals', 6], ['Nature', 6]] },
];
export const POS = [
  ...Array(22).fill('noun'), 'verb', 'verb',
  ...Array(12).fill('noun'),
  'noun', 'noun', 'verb', 'verb', 'verb', 'verb', 'noun', 'noun', 'noun', 'verb', 'verb', 'noun',
  ...Array(12).fill('noun'),
];
/** Word → the sentence that shows it in use. */
export const EXAMPLES = { 2: 1, 6: 2, 12: 3, 23: 4, 24: 5, 32: 6, 36: 7, 38: 8, 48: 9, 57: 10 };

export const LANGS = {
  en: {
    words: `cook; driver; nurse; engineer; farmer; police officer; office; job; boss; colleague; meeting; factory;
      bus; car; bicycle; plane; taxi; boat; ticket; bus stop; road; map; to arrive; to leave;
      kitchen; bedroom; bathroom; living room; garden; door; table; chair; bed; window; sofa; fridge;
      football; sport; to swim; to run; to dance; to sing; game; guitar; photo; to cook; to travel; weekend;
      horse; cow; bird; fish; sheep; pig; tree; flower; river; sea; mountain; forest`,
    sentences: `
      I am a nurse.
      My brother works in an office.
      I go to work by bus.
      The train leaves at eight.
      There is a table in the kitchen.
      The bed is in the bedroom.
      I play football on Saturday.
      We swim at the weekend.
      I see two horses.
      The sea is blue today.`,
    grammar: [
      { title: 'a nurse', meaning: [`jobs`, `las profesiones`], about: [`Put a or an before a job: I am a nurse, she is an engineer. Say where someone works with in: he works in an office, in a factory.`, `Delante de una profesión va a o an: I am a nurse, she is an engineer. Dónde se trabaja se dice con in: he works in an office.`], tip: [`I am a / an + job.`, `I am a / an + profesión.`], examples: [1, 2], fill: [1, 'a', 'the', 'an'] },
      { title: 'by bus', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`Say how you travel with by and no a or the: by bus, by car, by plane. Walking is on foot: I go to work on foot.`, `El medio de transporte se dice con by, sin artículo: by bus, by car. A pie es on foot.`], tip: [`by + bus / car / train.`, `by + bus / car / train.`], examples: [3, 4], fill: [3, 'by', 'with', 'on'] },
      { title: 'there is', meaning: [`there is, there are`, `hay`], about: [`Use there is for one thing and there are for more: there is a table in the kitchen, there are two chairs. To say where a known thing is, use the and is: the bed is in the bedroom.`, `There is es "hay" para una cosa y there are para varias: there is a table, there are two chairs. Para situar algo conocido se usa the e is: the bed is in the bedroom.`], tip: [`there is + one, there are + more.`, `there is + uno, there are + varios.`], examples: [5, 6], fill: [5, 'is', 'are', 'has'] },
      { title: 'play football', meaning: [`playing sports`, `practicar deportes`], about: [`Play goes with sports and games: I play football, we play cards. Instruments take the: play the guitar. Days take on: on Saturday, at the weekend.`, `Play se usa con deportes y juegos: I play football. Los instrumentos llevan the: play the guitar. Los días llevan on: on Saturday; el fin de semana es at the weekend.`], tip: [`play + sport, play the + instrument.`, `play + deporte, play the + instrumento.`], examples: [7, 8], fill: [7, 'play', 'do', 'go'] },
      { title: 'two horses', meaning: [`plurals`, `el plural`], about: [`Most nouns add -s: two horses, three birds. A few never change: one sheep, two sheep, and fish usually stays fish.`, `La mayoría de los sustantivos añaden -s: two horses, three birds. Algunos no cambian: one sheep, two sheep; fish suele quedarse igual.`], tip: [`one horse, two horses.`, `one horse, two horses.`], examples: [9, 10], fill: [9, 'horses', 'horse', 'horsen'] },
    ],
    gloss: `I=yo; am=soy, estoy; a=un, una; nurse=enfermero; my=mi; brother=hermano; works=trabaja; in=en; an=un, una; office=oficina; go=voy; to=a; work=trabajo; by=en (medio de transporte); bus=autobús; the=el, la; train=tren; leaves=sale; at=a, en; eight=ocho; there=allí (there is = hay); is=es, está; table=mesa; kitchen=cocina; bed=cama; bedroom=dormitorio; play=juego, jugar; football=fútbol; on=en (con días); Saturday=sábado; we=nosotros; swim=nadamos; weekend=fin de semana; see=veo; two=dos; horses=caballos; sea=mar; blue=azul; today=hoy`,
  },
  es: {
    words: `cocinero; conductor; enfermero; ingeniero; agricultor; policía; oficina; trabajo; jefe; compañero; reunión; fábrica;
      autobús; coche; bicicleta; avión; taxi; barco; billete; parada; carretera; mapa; llegar; salir;
      cocina; dormitorio; baño; salón; jardín; puerta; mesa; silla; cama; ventana; sofá; nevera;
      fútbol; deporte; nadar; correr; bailar; cantar; juego; guitarra; foto; cocinar; viajar; fin de semana;
      caballo; vaca; pájaro; pez; oveja; cerdo; árbol; flor; río; mar; montaña; bosque`,
    sentences: `
      Soy enfermero.
      Mi hermano trabaja en una oficina.
      Voy al trabajo en autobús.
      El tren sale a las ocho.
      Hay una mesa en la cocina.
      La cama está en el dormitorio.
      Juego al fútbol el sábado.
      Nadamos el fin de semana.
      Veo dos caballos.
      Hoy el mar está azul.`,
    grammar: [
      { title: 'Soy enfermero', meaning: [`jobs`], about: [`Say your job with ser and no article: soy enfermero, es ingeniera. Most jobs change for a woman: enfermero, enfermera. Add un or una only when you describe the person: es un buen médico.`], tip: [`soy + job, with no un or una.`], examples: [1, 2], fill: [1, 'Soy', 'Estoy', 'Tengo'] },
      { title: 'en autobús', meaning: [`by bus, by car`], about: [`Say how you travel with en: en autobús, en coche, en tren. Walking is a pie. Al is a + el: voy al trabajo.`], tip: [`en + vehicle, a pie on foot.`], examples: [3, 4], fill: [3, 'en', 'por', 'con'] },
      { title: 'hay', meaning: [`there is, there are`], about: [`Hay means both "there is" and "there are", and never changes: hay una mesa, hay dos sillas. To say where a known thing is, use estar: la cama está en el dormitorio.`], tip: [`hay + un/una; el/la + está.`], examples: [5, 6], fill: [5, 'Hay', 'Está', 'Es'] },
      { title: 'jugar al fútbol', meaning: [`playing sports`], about: [`Jugar is for sports and games and takes a + el = al: juego al fútbol. An instrument is tocar: toco la guitarra. With days, el sábado means "on Saturday".`], tip: [`jugar al + sport, tocar la + instrument.`], examples: [7, 8], fill: [7, 'Juego', 'Toco', 'Hago'] },
      { title: 'dos caballos', meaning: [`plurals`], about: [`Add -s after a vowel and -es after a consonant: caballo, caballos; flor, flores. A final z becomes c: pez, peces. The word for "the" changes too: el caballo, los caballos.`], tip: [`-s after a vowel, -es after a consonant.`], examples: [9, 10], fill: [9, 'caballos', 'caballo', 'caballes'] },
    ],
    gloss: `soy=I am; mi=my; hermano=brother; trabaja=works; en=in, by; una=a; voy=I go; al=to the; el=the; tren=train; sale=leaves; a=at, to; las=the; ocho=eight; hay=there is, there are; la=the; está=is; juego=game, I play; sábado=Saturday; nadamos=we swim; fin=end; de=of; semana=week; veo=I see; dos=two; caballos=horses; hoy=today; azul=blue`,
  },
  fr: {
    words: `cuisinier; chauffeur; infirmier; ingénieur; agriculteur; policier; bureau; travail; patron; collègue; réunion; usine;
      bus; voiture; vélo; avion; taxi; bateau; billet; arrêt de bus; route; carte; arriver; partir;
      cuisine; chambre; salle de bain; salon; jardin; porte; table; chaise; lit; fenêtre; canapé; frigo;
      football; sport; nager; courir; danser; chanter; jeu; guitare; photo; cuisiner; voyager; week-end;
      cheval; vache; oiseau; poisson; mouton; cochon; arbre; fleur; rivière; mer; montagne; forêt`,
    sentences: `
      Je suis infirmier.
      Mon frère travaille dans un bureau.
      Je vais au travail en bus.
      Le train part à huit heures.
      Il y a une table dans la cuisine.
      Le lit est dans la chambre.
      Je joue au football le samedi.
      Nous nageons le week-end.
      Je vois deux chevaux.
      La mer est bleue aujourd'hui.`,
    grammar: [
      { title: 'Je suis infirmier', meaning: [`jobs`, `las profesiones`], about: [`Say your job with être and no article: je suis infirmier, elle est ingénieure. Many jobs have a feminine form: infirmier, infirmière. Use c'est un or une when you point someone out: c'est un bon médecin.`, `La profesión se dice con être y sin artículo: je suis infirmier, elle est ingénieure. Muchas tienen forma femenina: infirmier, infirmière. Con c'est sí va artículo: c'est un bon médecin.`], tip: [`je suis + job, with no un or une.`, `je suis + profesión, sin un ni une.`], examples: [1, 2], fill: [1, 'suis', 'ai', 'vais'] },
      { title: 'en bus, à vélo', meaning: [`by bus, by bike`, `en autobús, en bici`], about: [`Use en for vehicles you sit inside: en bus, en voiture, en avion. Use à for ones you sit on: à vélo, à cheval. Walking is à pied.`, `En se usa con vehículos en los que vas dentro: en bus, en voiture. À, con los que vas encima: à vélo, à cheval. A pie es à pied.`], tip: [`en voiture, but à vélo and à pied.`, `en voiture, pero à vélo y à pied.`], examples: [3, 4], fill: [3, 'en', 'à', 'par'] },
      { title: 'il y a', meaning: [`there is, there are`, `hay`], about: [`Il y a means both "there is" and "there are": il y a une table, il y a deux chaises. To say where a known thing is, use être: le lit est dans la chambre.`, `Il y a significa "hay", en singular y en plural: il y a une table, il y a deux chaises. Para situar algo conocido se usa être: le lit est dans la chambre.`], tip: [`il y a + un / une / des.`, `il y a + un / une / des.`], examples: [5, 6], fill: [5, 'a', 'est', 'ont'] },
      { title: 'jouer au foot', meaning: [`playing sports`, `practicar deportes`], about: [`Jouer à is for sports and games, and à + le becomes au: je joue au football. Instruments take de: je joue de la guitare. Le samedi means "on Saturdays".`, `Jouer à se usa con deportes y juegos; à + le se convierte en au: je joue au football. Los instrumentos llevan de: je joue de la guitare. Le samedi significa "los sábados".`], tip: [`jouer au + sport, jouer de la + instrument.`, `jouer au + deporte, jouer de la + instrumento.`], examples: [7, 8], fill: [7, 'au', 'du', 'de'] },
      { title: 'deux chevaux', meaning: [`plurals`, `el plural`], about: [`Most nouns add an -s you don't hear: une fleur, deux fleurs. Words in -al change to -aux: un cheval, deux chevaux; words in -eau add -x: des bateaux. Listen for the article: le and la become les.`, `La mayoría añaden una -s que no se pronuncia: une fleur, deux fleurs. Los terminados en -al pasan a -aux: un cheval, deux chevaux; los terminados en -eau añaden -x: des bateaux. Le y la pasan a les.`], tip: [`-al → -aux, -eau → -eaux.`, `-al → -aux, -eau → -eaux.`], examples: [9, 10], fill: [9, 'chevaux', 'chevals', 'cheval'] },
    ],
    gloss: `je=I; suis=am; mon=my; frère=brother; travaille=works; dans=in; un=a; vais=go; au=to the, at the; en=by, in; le=the; part=leaves; à=at, to; huit=eight; heures=hours, o'clock; il=it, he; y=there; a=has (il y a = there is); une=a; la=the; est=is; joue=play; samedi=Saturday; nous=we; nageons=swim; vois=see; deux=two; chevaux=horses; bleue=blue; aujourd'hui=today`,
  },
  de: {
    words: `Koch; Fahrer; Krankenpfleger; Ingenieur; Bauer; Polizist; Büro; Arbeit; Chef; Kollege; Besprechung; Fabrik;
      Bus; Auto; Fahrrad; Flugzeug; Taxi; Boot; Fahrkarte; Haltestelle; Landstraße; Landkarte; ankommen; abfahren;
      Küche; Schlafzimmer; Badezimmer; Wohnzimmer; Garten; Tür; Tisch; Stuhl; Bett; Fenster; Sofa; Kühlschrank;
      Fußball; Sport; schwimmen; laufen; tanzen; singen; Spiel; Gitarre; Foto; kochen; reisen; Wochenende;
      Pferd; Kuh; Vogel; Fisch; Schaf; Schwein; Baum; Blume; Fluss; Meer; Berg; Wald`,
    sentences: `
      Ich bin Krankenpfleger.
      Mein Bruder arbeitet in einem Büro.
      Ich fahre mit dem Bus zur Arbeit.
      Der Zug fährt um acht ab.
      In der Küche gibt es einen Tisch.
      Das Bett ist im Schlafzimmer.
      Ich spiele am Samstag Fußball.
      Wir schwimmen am Wochenende.
      Ich sehe zwei Pferde.
      Das Meer ist heute blau.`,
    grammar: [
      { title: 'Ich bin Koch', meaning: [`jobs`, `las profesiones`], about: [`Say your job with sein and no article: ich bin Krankenpfleger, sie ist Ingenieurin. Add -in for a woman: Koch, Köchin; Lehrer, Lehrerin. "In an office" is in einem Büro.`, `La profesión se dice con sein y sin artículo: ich bin Krankenpfleger, sie ist Ingenieurin. Para una mujer se añade -in: Lehrer, Lehrerin. "En una oficina" es in einem Büro.`], tip: [`ich bin + job, with no ein.`, `ich bin + profesión, sin ein.`], examples: [1, 2], fill: [1, 'bin', 'habe', 'ist'] },
      { title: 'mit dem Bus', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`Say how you travel with mit dem: mit dem Bus, mit dem Auto, mit dem Zug. Walking is zu Fuß. Use fahren for vehicles; gehen is on foot. Some verbs split in two: abfahren becomes fährt … ab.`, `El medio de transporte se dice con mit dem: mit dem Bus, mit dem Auto. A pie es zu Fuß. Con vehículos se usa fahren; gehen es a pie. Algunos verbos se separan: abfahren pasa a fährt … ab.`], tip: [`mit dem + vehicle, zu Fuß on foot.`, `mit dem + vehículo, zu Fuß a pie.`], examples: [3, 4], fill: [3, 'mit', 'in', 'bei'] },
      { title: 'es gibt', meaning: [`there is, there are`, `hay`], about: [`Es gibt means "there is" and "there are" and takes the accusative: es gibt einen Tisch. If a place comes first, the verb stays second: In der Küche gibt es einen Tisch.`, `Es gibt significa "hay" y va con acusativo: es gibt einen Tisch. Si el lugar va primero, el verbo sigue en segunda posición: In der Küche gibt es einen Tisch.`], tip: [`es gibt + einen / eine / ein.`, `es gibt + einen / eine / ein.`], examples: [5, 6], fill: [5, 'gibt', 'ist', 'hat'] },
      { title: 'Fußball spielen', meaning: [`playing sports`, `practicar deportes`], about: [`Sports and games go with spielen and no article: ich spiele Fußball, ich spiele Gitarre. Days take am: am Samstag. Many sports are verbs of their own: schwimmen, laufen, tanzen.`, `Deportes y juegos van con spielen y sin artículo: ich spiele Fußball, ich spiele Gitarre. Los días llevan am: am Samstag. Muchos deportes son verbos: schwimmen, laufen.`], tip: [`am + day: am Samstag.`, `am + día: am Samstag.`], examples: [7, 8], fill: [7, 'am', 'im', 'um'] },
      { title: 'zwei Pferde', meaning: [`plurals`, `el plural`], about: [`German plurals are learned with each word: Pferd, Pferde; Kuh, Kühe; Blume, Blumen; Auto, Autos. In the plural the article is always die.`, `El plural alemán se aprende con cada palabra: Pferd, Pferde; Kuh, Kühe; Blume, Blumen; Auto, Autos. En plural el artículo es siempre die.`], tip: [`Learn each noun with its plural: das Pferd, die Pferde.`, `Aprende cada sustantivo con su plural: das Pferd, die Pferde.`], examples: [9, 10], fill: [9, 'Pferde', 'Pferds', 'Pferdes'] },
    ],
    gloss: `ich=I; bin=am; mein=my; Bruder=brother; arbeitet=works; in=in; einem=a; fahre=go, travel; mit=with, by; dem=the; zur=to the; der=the; Zug=train; fährt=leaves, goes; um=at; acht=eight; ab=off, away; gibt=gives (es gibt = there is); es=it; einen=a; das=the; ist=is; im=in the; spiele=play; am=on the, at the; Samstag=Saturday; wir=we; sehe=see; zwei=two; Pferde=horses; heute=today; blau=blue`,
  },
  it: {
    words: `cuoco; autista; infermiere; ingegnere; contadino; poliziotto; ufficio; lavoro; capo; collega; riunione; fabbrica;
      autobus; macchina; bicicletta; aereo; taxi; barca; biglietto; fermata; strada; mappa; arrivare; partire;
      cucina; camera da letto; bagno; soggiorno; giardino; porta; tavolo; sedia; letto; finestra; divano; frigorifero;
      calcio; sport; nuotare; correre; ballare; cantare; gioco; chitarra; foto; cucinare; viaggiare; fine settimana;
      cavallo; mucca; uccello; pesce; pecora; maiale; albero; fiore; fiume; mare; montagna; bosco`,
    sentences: `
      Sono infermiere.
      Mio fratello lavora in un ufficio.
      Vado al lavoro in autobus.
      Il treno parte alle otto.
      C'è un tavolo in cucina.
      Il letto è in camera da letto.
      Gioco a calcio il sabato.
      Nuotiamo il fine settimana.
      Vedo due cavalli.
      Oggi il mare è blu.`,
    grammar: [
      { title: 'Sono infermiere', meaning: [`jobs`, `las profesiones`], about: [`Say your job with essere and no article: sono infermiere, è ingegnere. Many jobs change for a woman: infermiere, infermiera; cuoco, cuoca. Fare works too: faccio l'infermiere.`, `La profesión se dice con essere y sin artículo: sono infermiere. Muchas cambian en femenino: infermiere, infermiera; cuoco, cuoca. También se usa fare: faccio l'infermiere.`], tip: [`sono + job, with no un or una.`, `sono + profesión, sin un ni una.`], examples: [1, 2], fill: [1, 'Sono', 'Ho', 'Sto'] },
      { title: 'in autobus', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`Say how you travel with in and no article: in autobus, in macchina, in treno. Walking is a piedi. Al is a + il: vado al lavoro.`, `El medio de transporte va con in y sin artículo: in autobus, in macchina. A pie es a piedi. Al es a + il: vado al lavoro.`], tip: [`in + vehicle, a piedi on foot.`, `in + vehículo, a piedi a pie.`], examples: [3, 4], fill: [3, 'in', 'con', 'per'] },
      { title: `c'è, ci sono`, meaning: [`there is, there are`, `hay`], about: [`C'è is "there is" and ci sono is "there are": c'è un tavolo, ci sono due sedie. To say where a known thing is, use essere: il letto è in camera.`, `C'è es "hay" para una cosa y ci sono para varias: c'è un tavolo, ci sono due sedie. Para situar algo conocido se usa essere: il letto è in camera.`], tip: [`c'è + one, ci sono + more.`, `c'è + uno, ci sono + varios.`], examples: [5, 6], fill: [5, `C'è`, 'È', 'Ha'] },
      { title: 'giocare a calcio', meaning: [`playing sports`, `practicar deportes`], about: [`Giocare a is for sports and games: gioco a calcio, gioco a carte. An instrument is suonare: suono la chitarra. Il sabato means "on Saturdays".`, `Giocare a se usa con deportes y juegos: gioco a calcio. Un instrumento es suonare: suono la chitarra. Il sabato significa "los sábados".`], tip: [`giocare a + sport, suonare + instrument.`, `giocare a + deporte, suonare + instrumento.`], examples: [7, 8], fill: [7, 'Gioco', 'Suono', 'Faccio'] },
      { title: 'due cavalli', meaning: [`plurals`, `el plural`], about: [`Nouns change their last vowel: -o → -i (cavallo, cavalli), -a → -e (mucca, mucche), -e → -i (fiore, fiori). Words that end in an accent or a consonant don't change: un taxi, due taxi.`, `Los sustantivos cambian la última vocal: -o → -i (cavallo, cavalli), -a → -e (mucca, mucche), -e → -i (fiore, fiori). Los que terminan en acento o consonante no cambian: un taxi, due taxi.`], tip: [`-o → -i, -a → -e, -e → -i.`, `-o → -i, -a → -e, -e → -i.`], examples: [9, 10], fill: [9, 'cavalli', 'cavallos', 'cavalle'] },
    ],
    gloss: `sono=I am; mio=my; fratello=brother; lavora=works; in=in, by; un=a; vado=I go; al=to the; il=the; treno=train; parte=leaves; alle=at; otto=eight; c'è=there is; è=is; a=to, at; sabato=Saturday; nuotiamo=we swim; fine=end; settimana=week; vedo=I see; due=two; cavalli=horses; oggi=today; blu=blue; da=for, from; camera=room; letto=bed`,
  },
  pt: {
    words: `cozinheiro; motorista; enfermeiro; engenheiro; fazendeiro; policial; escritório; emprego; chefe; colega; reunião; fábrica;
      ônibus; carro; bicicleta; avião; táxi; barco; passagem; ponto de ônibus; estrada; mapa; chegar; sair;
      cozinha; quarto; banheiro; sala; jardim; porta; mesa; cadeira; cama; janela; sofá; geladeira;
      futebol; esporte; nadar; correr; dançar; cantar; jogo; violão; foto; cozinhar; viajar; fim de semana;
      cavalo; vaca; pássaro; peixe; ovelha; porco; árvore; flor; rio; mar; montanha; floresta`,
    sentences: `
      Sou enfermeiro.
      Meu irmão trabalha em um escritório.
      Vou para o trabalho de ônibus.
      O trem sai às oito.
      Tem uma mesa na cozinha.
      A cama está no quarto.
      Jogo futebol no sábado.
      Nadamos no fim de semana.
      Vejo dois cavalos.
      O mar está azul hoje.`,
    grammar: [
      { title: 'Sou enfermeiro', meaning: [`jobs`, `las profesiones`], about: [`Say your job with ser and no article: sou enfermeiro, ela é engenheira. Most jobs change for a woman: enfermeiro, enfermeira. "In an office" is em um escritório, often said num escritório.`, `La profesión se dice con ser y sin artículo: sou enfermeiro, ela é engenheira. Muchas cambian en femenino: enfermeiro, enfermeira. "En una oficina" es em um escritório, o num escritório.`], tip: [`sou + job, with no um or uma.`, `sou + profesión, sin um ni uma.`], examples: [1, 2], fill: [1, 'Sou', 'Estou', 'Tenho'] },
      { title: 'de ônibus', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`Say how you travel with de: de ônibus, de carro, de avião. Walking is a pé. With ir, the place takes para: vou para o trabalho.`, `El medio de transporte va con de: de ônibus, de carro, de avião. A pie es a pé. Con ir, el destino lleva para: vou para o trabalho.`], tip: [`de + vehicle, a pé on foot.`, `de + vehículo, a pé a pie.`], examples: [3, 4], fill: [3, 'de', 'em', 'por'] },
      { title: 'tem, há', meaning: [`there is, there are`, `hay`], about: [`In everyday Brazilian Portuguese, tem means "there is" and "there are": tem uma mesa na cozinha. Há means the same and is used in writing. Na is em + a: na cozinha; no is em + o: no quarto.`, `En el portugués de Brasil, tem significa "hay" en el habla diaria: tem uma mesa na cozinha. Há significa lo mismo y se usa al escribir. Na es em + a; no es em + o.`], tip: [`tem / há + one or more.`, `tem / há + uno o varios.`], examples: [5, 6], fill: [5, 'Tem', 'Está', 'É'] },
      { title: 'jogar futebol', meaning: [`playing sports`, `practicar deportes`], about: [`Jogar is for sports and games: jogo futebol, jogo cartas. An instrument is tocar: toco violão. No sábado means "on Saturday".`, `Jogar se usa con deportes y juegos: jogo futebol. Un instrumento es tocar: toco violão. No sábado significa "el sábado".`], tip: [`jogar + sport, tocar + instrument.`, `jogar + deporte, tocar + instrumento.`], examples: [7, 8], fill: [7, 'Jogo', 'Toco', 'Faço'] },
      { title: 'dois cavalos', meaning: [`plurals`, `el plural`], about: [`Add -s after a vowel: cavalo, cavalos. Words in -r or -z add -es: flor, flores. Words in -ão usually become -ões: avião, aviões. "The" becomes os or as.`, `Tras vocal se añade -s: cavalo, cavalos. Los terminados en -r o -z añaden -es: flor, flores. Los terminados en -ão suelen pasar a -ões: avião, aviões. El artículo pasa a os o as.`], tip: [`-s after a vowel, -ão → -ões.`, `-s tras vocal, -ão → -ões.`], examples: [9, 10], fill: [9, 'cavalos', 'cavalo', 'cavales'] },
    ],
    gloss: `sou=I am; meu=my; irmão=brother; trabalha=works; em=in; um=a; vou=I go; para=to; o=the; trabalho=work; de=by, of; trem=train; sai=leaves; às=at; oito=eight; tem=there is, has; uma=a; na=in the; a=the; está=is; no=in the, on the; sábado=Saturday; nadamos=we swim; fim=end; semana=week; vejo=I see; dois=two; cavalos=horses; azul=blue; hoje=today`,
  },
  ko: {
    words: `요리사|yorisa; 운전기사|unjeongisa; 간호사|ganhosa; 엔지니어|enjinieo; 농부|nongbu; 경찰관|gyeongchalgwan; 사무실|samusil; 직업|jigeop; 상사|sangsa; 동료|dongnyo; 회의|hoeui; 공장|gongjang;
      버스|beoseu; 자동차|jadongcha; 자전거|jajeongeo; 비행기|bihaenggi; 택시|taeksi; 배|bae; 표|pyo; 정류장|jeongnyujang; 도로|doro; 지도|jido; 도착하다|dochakada; 출발하다|chulbalhada;
      부엌|bueok; 침실|chimsil; 화장실|hwajangsil; 거실|geosil; 정원|jeongwon; 문|mun; 탁자|takja; 의자|uija; 침대|chimdae; 창문|changmun; 소파|sopa; 냉장고|naengjanggo;
      축구|chukgu; 운동|undong; 수영하다|suyeonghada; 달리다|dallida; 춤추다|chumchuda; 노래하다|noraehada; 게임|geim; 기타|gita; 사진|sajin; 요리하다|yorihada; 여행하다|yeohaenghada; 주말|jumal;
      말|mal; 소|so; 새|sae; 물고기|mulgogi; 양|yang; 돼지|dwaeji; 나무|namu; 꽃|kkot; 강|gang; 바다|bada; 산|san; 숲|sup`,
    sentences: `
      저는|jeoneun 간호사예요|ganhosayeyo.
      제|je 형은|hyeongeun 사무실에서|samusireseo 일해요|ilhaeyo.
      저는 버스로|beoseuro 출근해요|chulgeunhaeyo.
      기차는|gichaneun 여덟|yeodeol 시에|sie 출발해요|chulbalhaeyo.
      부엌에|bueoge 탁자가|takjaga 있어요|isseoyo.
      침대는|chimdaeneun 침실에|chimsire 있어요.
      저는 토요일에|toyoire 축구를|chukgureul 해요|haeyo.
      우리는|urineun 주말에|jumare 수영해요|suyeonghaeyo.
      말 두|du 마리를|marireul 봐요|bwayo.
      오늘|oneul 바다가|badaga 파래요|paraeyo.`,
    grammar: [
      { title: '간호사예요', meaning: [`jobs`, `las profesiones`], about: [`Say your job with 예요 after a vowel and 이에요 after a consonant: 간호사예요, 경찰관이에요. Where someone works takes 에서: 사무실에서 일해요.`, `La profesión va con 예요 tras vocal e 이에요 tras consonante: 간호사예요, 경찰관이에요. El lugar donde se trabaja lleva 에서: 사무실에서 일해요.`], tip: [`job + 예요 / 이에요.`, `profesión + 예요 / 이에요.`], examples: [1, 2], fill: [1, '간호사예요', '간호사이에요', '간호사를요'] },
      { title: '버스로', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`Say how you travel with 로 after a vowel or ㄹ and 으로 after other consonants: 버스로, 자동차로, 지하철로. Walking is 걸어서.`, `El medio de transporte se dice con 로 tras vocal o ㄹ y con 으로 tras otras consonantes: 버스로, 자동차로. A pie es 걸어서.`], tip: [`vehicle + 로 / 으로.`, `vehículo + 로 / 으로.`], examples: [3, 4], fill: [3, '버스로', '버스에', '버스를'] },
      { title: '있어요', meaning: [`there is, there are`, `hay`], about: [`있어요 means "there is" or "there are", and also "I have". Put the place first with 에 and the thing with 이 or 가: 부엌에 탁자가 있어요. The opposite is 없어요.`, `있어요 significa "hay" y también "tengo". El lugar va primero con 에 y la cosa con 이 o 가: 부엌에 탁자가 있어요. Lo contrario es 없어요.`], tip: [`place + 에 + thing + 이/가 + 있어요.`, `lugar + 에 + cosa + 이/가 + 있어요.`], examples: [5, 6], fill: [5, '있어요', '없어요', '이에요'] },
      { title: '축구를 해요', meaning: [`playing sports`, `practicar deportes`], about: [`Many sports and hobbies are a noun plus 해요, "do": 축구를 해요, 운동해요, 수영해요. Instruments take 쳐요: 기타를 쳐요. Days take 에: 토요일에.`, `Muchos deportes y aficiones son un sustantivo más 해요, "hacer": 축구를 해요, 수영해요. Los instrumentos llevan 쳐요: 기타를 쳐요. Los días llevan 에: 토요일에.`], tip: [`sport + 를 해요.`, `deporte + 를 해요.`], examples: [7, 8], fill: [7, '해요', '쳐요', '가요'] },
      { title: '두 마리', meaning: [`counting things`, `contar cosas`], about: [`Korean counts with a counter word after the number: 말 두 마리, "two horses". 마리 is for animals, 개 for things and 명 for people. Use the native numbers, which shorten before a counter: 한, 두, 세.`, `El coreano cuenta con un clasificador detrás del número: 말 두 마리, "dos caballos". 마리 es para animales, 개 para cosas y 명 para personas. Se usan los números nativos, que se acortan delante del clasificador: 한, 두, 세.`], tip: [`noun + number + counter: 말 두 마리.`, `sustantivo + número + clasificador: 말 두 마리.`], examples: [9, 10], fill: [9, '마리를', '개를', '명을'] },
    ],
    gloss: `간호사예요|ganhosayeyo=I am a nurse; 제|je=my; 형은|hyeongeun=older brother (as the topic); 사무실에서|samusireseo=at an office; 일해요|ilhaeyo=works; 버스로|beoseuro=by bus; 출근해요|chulgeunhaeyo=go to work; 기차는|gichaneun=the train (as the topic); 시에|sie=at ... o'clock; 출발해요|chulbalhaeyo=leaves; 부엌에|bueoge=in the kitchen; 탁자가|takjaga=a table (as the subject); 있어요|isseoyo=there is, is (somewhere); 침대는|chimdaeneun=the bed (as the topic); 침실에|chimsire=in the bedroom; 토요일에|toyoire=on Saturday; 축구를|chukgureul=football (as the object); 해요|haeyo=do, play; 주말에|jumare=at the weekend; 수영해요|suyeonghaeyo=swim; 두|du=two (before a counter); 마리를|marireul=(counter for animals, as the object); 봐요|bwayo=see; 바다가|badaga=the sea (as the subject); 파래요|paraeyo=is blue`,
  },
  zh: {
    words: `厨师|chúshī; 司机|sījī; 护士|hùshi; 工程师|gōngchéngshī; 农民|nóngmín; 警察|jǐngchá; 办公室|bàngōngshì; 工作|gōngzuò; 老板|lǎobǎn; 同事|tóngshì; 会议|huìyì; 工厂|gōngchǎng;
      公共汽车|gōnggòng qìchē; 汽车|qìchē; 自行车|zìxíngchē; 飞机|fēijī; 出租车|chūzūchē; 船|chuán; 票|piào; 公交车站|gōngjiāo chēzhàn; 路|lù; 地图|dìtú; 到达|dàodá; 出发|chūfā;
      厨房|chúfáng; 卧室|wòshì; 浴室|yùshì; 客厅|kètīng; 花园|huāyuán; 门|mén; 桌子|zhuōzi; 椅子|yǐzi; 床|chuáng; 窗户|chuānghu; 沙发|shāfā; 冰箱|bīngxiāng;
      足球|zúqiú; 运动|yùndòng; 游泳|yóuyǒng; 跑步|pǎobù; 跳舞|tiàowǔ; 唱歌|chànggē; 游戏|yóuxì; 吉他|jítā; 照片|zhàopiàn; 做饭|zuòfàn; 旅行|lǚxíng; 周末|zhōumò;
      马|mǎ; 牛|niú; 鸟|niǎo; 鱼|yú; 羊|yáng; 猪|zhū; 树|shù; 花|huā; 河|hé; 海|hǎi; 山|shān; 森林|sēnlín`,
    sentences: `
      我|wǒ 是|shì 护士。
      我 哥哥|gēge 在|zài 办公室 工作。
      我 坐|zuò 公共汽车 去|qù 上班|shàngbān。
      火车|huǒchē 八|bā 点|diǎn 出发。
      厨房 里|lǐ 有|yǒu 一|yì 张|zhāng 桌子。
      床 在 卧室 里。
      我 星期六|xīngqīliù 踢|tī 足球。
      我们|wǒmen 周末 游泳。
      我 看见|kànjiàn 两|liǎng 匹|pǐ 马。
      今天|jīntiān 海 很|hěn 蓝|lán。`,
    grammar: [
      { title: '我是护士', meaning: [`jobs`, `las profesiones`], about: [`Say your job with 是 and no word for "a": 我是护士. Say where someone works with 在 before the place: 在办公室工作.`, `La profesión va con 是 y sin artículo: 我是护士. Dónde se trabaja se dice con 在 delante del lugar: 在办公室工作.`], tip: [`在 + place + verb.`, `在 + lugar + verbo.`], examples: [1, 2], fill: [2, '在', '是', '有'] },
      { title: '坐公共汽车', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`Say how you travel with 坐, "sit", before the vehicle, then the verb: 坐公共汽车去上班. A bike is ridden: 骑自行车. The time goes before the verb: 八点出发.`, `El medio de transporte se dice con 坐, "sentarse", delante del vehículo y luego el verbo: 坐公共汽车去上班. La bici se monta: 骑自行车. La hora va antes del verbo: 八点出发.`], tip: [`坐 + vehicle + 去 + place.`, `坐 + vehículo + 去 + lugar.`], examples: [3, 4], fill: [3, '坐', '骑', '在'] },
      { title: '有', meaning: [`there is, there are`, `hay`], about: [`有 means "there is" when a place comes first: 厨房里有一张桌子. Add 里, "inside", after the place. To say where a known thing is, use 在: 床在卧室里. A number needs a measure word: 一张桌子.`, `有 significa "hay" cuando el lugar va primero: 厨房里有一张桌子. Tras el lugar se añade 里, "dentro". Para situar algo conocido se usa 在: 床在卧室里. Tras un número va un clasificador: 一张桌子.`], tip: [`place + 里 + 有 + thing.`, `lugar + 里 + 有 + cosa.`], examples: [5, 6], fill: [5, '有', '在', '是'] },
      { title: '踢足球', meaning: [`playing sports`, `practicar deportes`], about: [`Chinese picks the verb by the action: 踢足球, "kick football"; 打篮球, "hit basketball"; 弹吉他, "pluck the guitar". Time goes before the verb: 我星期六踢足球.`, `El chino elige el verbo según la acción: 踢足球, "patear el fútbol"; 打篮球, "golpear el baloncesto"; 弹吉他, "pulsar la guitarra". El tiempo va antes del verbo: 我星期六踢足球.`], tip: [`time + verb: 我们周末游泳.`, `tiempo + verbo: 我们周末游泳.`], examples: [7, 8], fill: [7, '踢', '打', '弹'] },
      { title: '两匹马', meaning: [`counting things`, `contar cosas`], about: [`Nouns don't change in the plural, and a number needs a measure word: 两匹马, two horses; 一只鸟, a bird; 一条鱼, a fish. "Two" before a measure word is 两, not 二.`, `Los sustantivos no cambian en plural, y tras un número va un clasificador: 两匹马, dos caballos; 一只鸟, un pájaro; 一条鱼, un pez. "Dos" delante de un clasificador es 两, no 二.`], tip: [`两 + measure word + noun.`, `两 + clasificador + sustantivo.`], examples: [9, 10], fill: [9, '两', '二', '双'] },
    ],
    gloss: `我|wǒ=I, me; 是|shì=am, is, are; 哥哥|gēge=older brother; 在|zài=at, in, is (somewhere); 坐|zuò=to sit, to take (a vehicle); 去|qù=to go; 上班|shàngbān=to go to work; 火车|huǒchē=train; 八|bā=eight; 点|diǎn=o'clock; 里|lǐ=inside, in; 有|yǒu=there is, to have; 一|yì=one, a; 张|zhāng=(measure word for tables and paper); 星期六|xīngqīliù=Saturday; 踢|tī=to kick, to play (football); 我们|wǒmen=we; 看见|kànjiàn=to see; 两|liǎng=two; 匹|pǐ=(measure word for horses); 今天|jīntiān=today; 很|hěn=very; 蓝|lán=blue`,
  },
  ar: {
    words: `طباخ|ṭabbākh; سائق|sāʾiq; ممرض|mumarriḍ; مهندس|muhandis; مزارع|muzāriʿ; شرطي|shurṭī; مكتب|maktab; وظيفة|waẓīfa; مدير|mudīr; زميل|zamīl; اجتماع|ijtimāʿ; مصنع|maṣnaʿ;
      حافلة|ḥāfila; سيارة|sayyāra; دراجة|darrāja; طائرة|ṭāʾira; سيارة أجرة|sayyārat ujra; قارب|qārib; تذكرة|tadhkira; موقف الحافلات|mawqif al-ḥāfilāt; طريق|ṭarīq; خريطة|kharīṭa; يصل|yaṣil; يغادر|yughādir;
      مطبخ|maṭbakh; غرفة النوم|ghurfat an-nawm; حمام|ḥammām; غرفة الجلوس|ghurfat al-julūs; حديقة|ḥadīqa; باب|bāb; طاولة|ṭāwila; كرسي|kursī; سرير|sarīr; نافذة|nāfidha; أريكة|arīka; ثلاجة|thallāja;
      كرة القدم|kurat al-qadam; رياضة|riyāḍa; يسبح|yasbaḥ; يركض|yarkuḍ; يرقص|yarquṣ; يغني|yughannī; لعبة|luʿba; غيتار|ghītār; صورة|ṣūra; يطبخ|yaṭbukh; يسافر|yusāfir; عطلة نهاية الأسبوع|ʿuṭlat nihāyat al-usbūʿ;
      حصان|ḥiṣān; بقرة|baqara; طائر|ṭāʾir; سمكة|samaka; خروف|kharūf; خنزير|khinzīr; شجرة|shajara; زهرة|zahra; نهر|nahr; بحر|baḥr; جبل|jabal; غابة|ghāba`,
    sentences: `
      أنا|anā ممرض.
      أخي|akhī يعمل|yaʿmal في|fī مكتب.
      أذهب|adhhab إلى|ilā العمل|al-ʿamal بالحافلة|bil-ḥāfila.
      يغادر القطار|al-qiṭār في الساعة|as-sāʿa الثامنة|ath-thāmina.
      توجد|tūjad طاولة في المطبخ|al-maṭbakh.
      السرير|as-sarīr في غرفة|ghurfat النوم|an-nawm.
      ألعب|alʿab كرة|kurat القدم|al-qadam يوم|yawm السبت|as-sabt.
      نسبح|nasbaḥ في عطلة|ʿuṭlat نهاية|nihāyat الأسبوع|al-usbūʿ.
      أرى|arā حصانين|ḥiṣānayn.
      البحر|al-baḥr أزرق|azraq اليوم|al-yawm.`,
    grammar: [
      { title: 'أنا ممرض', meaning: [`jobs`, `las profesiones`], about: [`Arabic has no "am" and no "a" in the present: أنا ممرض, "I nurse", means "I am a nurse". For a woman add ة: ممرضة, مهندسة.`, `El árabe no usa "soy" ni artículo indefinido en presente: أنا ممرض, "yo enfermero", significa "soy enfermero". Para una mujer se añade ة: ممرضة, مهندسة.`], tip: [`أنا + job.`, `أنا + profesión.`], examples: [1, 2], fill: [1, 'ممرض', 'الممرض', 'بممرض'] },
      { title: 'بالحافلة', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`Say how you travel with بـ, "by, with", joined to the word: بالحافلة, by bus; بالسيارة, by car. بـ + الـ is written بالـ.`, `El medio de transporte se dice con بـ, "con", unido a la palabra: بالحافلة, en autobús; بالسيارة, en coche. بـ + الـ se escribe بالـ.`], tip: [`بـ + vehicle.`, `بـ + vehículo.`], examples: [3, 4], fill: [3, 'بالحافلة', 'الحافلة', 'حافلة'] },
      { title: 'توجد', meaning: [`there is, there are`, `hay`], about: [`توجد means "there is" before a feminine noun and يوجد before a masculine one: توجد طاولة, يوجد سرير. You can also start with the place: في المطبخ طاولة.`, `توجد significa "hay" delante de un sustantivo femenino y يوجد delante de uno masculino: توجد طاولة, يوجد سرير. También se puede empezar por el lugar: في المطبخ طاولة.`], tip: [`يوجد + masculine, توجد + feminine.`, `يوجد + masculino, توجد + femenino.`], examples: [5, 6], fill: [5, 'توجد', 'يوجد', 'هي'] },
      { title: 'ألعب، نسبح', meaning: [`I play, we swim`, `juego, nadamos`], about: [`The first letter of a present verb shows who does it: أ for "I", ن for "we", يـ for "he": ألعب, I play; نسبح, we swim; يسبح, he swims. Days take يوم: يوم السبت, on Saturday.`, `La primera letra del verbo en presente indica quién: أ para "yo", ن para "nosotros", يـ para "él": ألعب, juego; نسبح, nadamos; يسبح, nada. Los días llevan يوم: يوم السبت.`], tip: [`أ = I, ن = we, يـ = he.`, `أ = yo, ن = nosotros, يـ = él.`], examples: [7, 8], fill: [8, 'نسبح', 'أسبح', 'يسبح'] },
      { title: 'حصانين', meaning: [`two of a thing`, `el dual`], about: [`Arabic has a form for exactly two, the dual: حصان, a horse; حصانان or حصانين, two horses. From three on, the plural is often a new pattern to learn: أحصنة, horses.`, `El árabe tiene una forma para dos exactamente, el dual: حصان, un caballo; حصانان o حصانين, dos caballos. Desde tres, el plural suele ser una forma nueva: أحصنة, caballos.`], tip: [`noun + ين = two of it.`, `sustantivo + ين = dos.`], examples: [9, 10], fill: [9, 'حصانين', 'حصان', 'أحصنة'] },
    ],
    gloss: `أخي|akhī=my brother; يعمل|yaʿmal=works; في|fī=in, at; أذهب|adhhab=I go; إلى|ilā=to; العمل|al-ʿamal=work; بالحافلة|bil-ḥāfila=by bus; القطار|al-qiṭār=the train; الثامنة|ath-thāmina=eight (o'clock); توجد|tūjad=there is; المطبخ|al-maṭbakh=the kitchen; السرير|as-sarīr=the bed; غرفة|ghurfat=room; النوم|an-nawm=sleep; ألعب|alʿab=I play; كرة|kurat=ball; القدم|al-qadam=the foot; يوم|yawm=day; السبت|as-sabt=Saturday; نسبح|nasbaḥ=we swim; عطلة|ʿuṭlat=holiday, break; نهاية|nihāyat=end; الأسبوع|al-usbūʿ=the week; أرى|arā=I see; حصانين|ḥiṣānayn=two horses; البحر|al-baḥr=the sea; أزرق|azraq=blue; اليوم|al-yawm=today`,
  },
  ja: {
    words: `コック; 運転手|うんてんしゅ; 看護師|かんごし; エンジニア; 農家|のうか; 警察官|けいさつかん; オフィス; 仕事|しごと; 上司|じょうし; 同僚|どうりょう; 会議|かいぎ; 工場|こうじょう;
      バス; 車|くるま; 自転車|じてんしゃ; 飛行機|ひこうき; タクシー; 船|ふね; 切符|きっぷ; バス停|バスてい; 道|みち; 地図|ちず; 着く|つく; 出る|でる;
      台所|だいどころ; 寝室|しんしつ; 風呂場|ふろば; リビング; 庭|にわ; ドア; テーブル; 椅子|いす; ベッド; 窓|まど; ソファー; 冷蔵庫|れいぞうこ;
      サッカー; スポーツ; 泳ぐ|およぐ; 走る|はしる; 踊る|おどる; 歌う|うたう; ゲーム; ギター; 写真|しゃしん; 料理する|りょうりする; 旅行する|りょこうする; 週末|しゅうまつ;
      馬|うま; 牛|うし; 鳥|とり; 魚|さかな; 羊|ひつじ; 豚|ぶた; 木|き; 花|はな; 川|かわ; 海|うみ; 山|やま; 森|もり`,
    sentences: `
      私[わたし] は 看護師[かんごし] です 。
      兄[あに] は オフィス で 働いて[はたらいて] います 。
      私[わたし] は バス で 会社[かいしゃ] に 行きます[いきます] 。
      電車[でんしゃ] は 八時[はちじ] に 出ます[でます] 。
      台所[だいどころ] に テーブル が あります 。
      ベッド は 寝室[しんしつ] に あります 。
      土曜日[どようび] に サッカー を します 。
      私たち[わたしたち] は 週末[しゅうまつ] に 泳ぎます[およぎます] 。
      馬[うま] が 二頭[にとう] 見えます[みえます] 。
      今日[きょう] は 海[うみ] が 青い[あおい] です 。`,
    grammar: [
      { title: '看護師です', meaning: [`jobs`, `las profesiones`], about: [`Say your job with です: 看護師です. Where someone works takes で: オフィスで働いています, "works at an office". 働いています is the ongoing form of 働きます.`, `La profesión se dice con です: 看護師です. El lugar donde se trabaja lleva で: オフィスで働いています. 働いています es la forma continua de 働きます.`], tip: [`place + で + 働いています.`, `lugar + で + 働いています.`], examples: [1, 2], fill: { before: '兄はオフィス', after: '働いています。', options: ['で', 'に', 'を'] } },
      { title: 'バスで', meaning: [`by bus, by car`, `en autobús, en coche`], about: [`で after a vehicle says how you travel: バスで, 車で, 自転車で. Walking is 歩いて. に marks where you go: 会社に行きます.`, `で tras un vehículo indica el medio: バスで, 車で, 自転車で. A pie es 歩いて. に marca el destino: 会社に行きます.`], tip: [`vehicle + で, place + に.`, `vehículo + で, lugar + に.`], examples: [3, 4], fill: { before: '私はバス', after: '会社に行きます。', options: ['で', 'に', 'が'] } },
      { title: 'は and が', meaning: [`new and known things`, `cosas nuevas y conocidas`], about: [`Something new is brought in with が: 台所にテーブルがあります, "there is a table in the kitchen". Something already known takes は: ベッドは寝室にあります, "the bed is in the bedroom".`, `Algo nuevo se presenta con が: 台所にテーブルがあります, "hay una mesa en la cocina". Algo ya conocido lleva は: ベッドは寝室にあります, "la cama está en el dormitorio".`], tip: [`new thing + が, known thing + は.`, `cosa nueva + が, cosa conocida + は.`], examples: [5, 6], fill: { before: 'ベッド', after: '寝室にあります。', options: ['は', 'を', 'で'] } },
      { title: 'サッカーをします', meaning: [`playing sports`, `practicar deportes`], about: [`Many sports and hobbies are a noun plus します, "do": サッカーをします, 料理します. Days take に: 土曜日にサッカーをします. Instruments use 弾きます: ギターを弾きます.`, `Muchos deportes y aficiones son un sustantivo más します, "hacer": サッカーをします, 料理します. Los días llevan に: 土曜日に. Los instrumentos usan 弾きます: ギターを弾きます.`], tip: [`sport + を + します.`, `deporte + を + します.`], examples: [7, 8], fill: { before: '土曜日にサッカーを', after: '。', options: ['します', 'あります', 'です'] } },
      { title: '二頭', meaning: [`counting things`, `contar cosas`], about: [`Nouns don't change in the plural; a counter comes after the number: 馬が二頭, two horses. Large animals use 頭 (とう), small ones 匹 (ひき), birds 羽 (わ), flat things 枚 (まい) and people 人 (にん).`, `Los sustantivos no cambian en plural; el clasificador va tras el número: 馬が二頭, dos caballos. Los animales grandes usan 頭 (とう), los pequeños 匹 (ひき), las aves 羽 (わ), las cosas planas 枚 (まい) y las personas 人 (にん).`], tip: [`noun + が + number + counter.`, `sustantivo + が + número + clasificador.`], examples: [9, 10], fill: { before: '馬が', after: '見えます。', options: ['二頭', '二枚', '二人'] } },
    ],
    gloss: `看護師|かんごし=nurse; 兄|あに=older brother; オフィス=office; で=at, by; 働いて|はたらいて=working; います=is (doing), there is (living things); 会社|かいしゃ=company, work; に=to, at, in; 行きます|いきます=go; 電車|でんしゃ=train; 八時|はちじ=eight o'clock; 出ます|でます=leaves; あります=there is (things); 寝室|しんしつ=bedroom; 土曜日|どようび=Saturday; します=do; 週末|しゅうまつ=weekend; 泳ぎます|およぎます=swim; 二頭|にとう=two (large animals); 見えます|みえます=can see; 青い|あおい=blue; 今日|きょう=today; 私たち|わたしたち=we`,
  },
};
