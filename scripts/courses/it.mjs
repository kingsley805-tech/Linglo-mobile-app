export default {
  title: 'Italian',
  words: `ciao; arrivederci; grazie; per favore; sì; no;
    buongiorno; buonanotte; amico; studente; insegnante; nome;
    acqua; caffè; tè; pane; latte; riso;
    mangiare; bere; volere; ristorante; conto; delizioso;
    uno; due; tre; quattro; cinque; dieci;
    negozio; soldi; grande; piccolo; caro; economico;
    madre; padre; fratello; sorella; famiglia; bambino;
    casa; cane; gatto; libro; avere; abitare;
    strada; stazione; hotel; ospedale; aeroporto; città;
    sinistra; destra; vicino; lontano; andare; treno;
    oggi; domani; ieri; mattina; notte; settimana;
    lavorare; studiare; leggere; guardare; musica; film`,
  sentences: `
    Ciao! Come ti chiami?
    Mi chiamo Ana.
    Piacere di conoscerti.
    Sei uno studente?
    Sì, sono uno studente.
    Lei è un'insegnante.
    Vorrei un caffè, per favore.
    Vuoi dell'acqua?
    No, grazie.
    Io bevo tè.
    Il pane è delizioso.
    Il conto, per favore.
    Quanto costa?
    Costa dieci dollari.
    È molto caro.
    Ne vorrei due, per favore.
    Il negozio è grande.
    Ho i soldi.
    Questa è la mia famiglia.
    Hai un fratello?
    Mia madre è un'insegnante.
    Dove abiti?
    Abito in una piccola casa.
    Sì, ho un fratello.
    Dov'è la stazione?
    È a sinistra.
    L'hotel è vicino.
    È lontano?
    No, è vicino.
    Vado all'aeroporto.
    Cosa fai oggi?
    Oggi lavoro.
    Domani studio.
    Vuoi guardare un film?
    Sì, domani sera.
    A domani!`,
  gloss: `come=how; ti=yourself; chiami=you call; mi=myself; chiamo=I call; Ana=Ana; piacere=pleasure; di=of; conoscerti=to know you; sei=you are; sono=I am; lei=she; è=is; un'insegnante=a teacher (woman); vorrei=I would like; un=a (masculine); per=for; favore=favor; vuoi=you want; dell'acqua=some water; io=I; bevo=I drink; il=the (masculine); quanto=how much; costa=it costs; dollari=dollars; molto=very; ne=of them; ho=I have; i=the (plural); questa=this (feminine); la=the (feminine); mia=my (feminine); hai=you have; dove=where; abiti=you live; abito=I live; in=in; una=a (feminine); piccola=small (feminine); dov'è=where is; a=to, at; l'hotel=the hotel; vado=I go; all'aeroporto=to the airport; cosa=what; fai=you do; lavoro=I work; studio=I study; sera=evening`,
  grammar: [
    { title: 'sono, sei, è', meaning: ['I am, you are, he or she is', 'soy, eres, es'], about: ['Essere is "to be": sono, sei, è. The verb shows the person, so "I" and "you" are usually left out. Mind the accent: è means "is", e means "and".', 'Essere es «ser» o «estar»: sono, sei, è. El sujeto suele omitirse, como en español. Ojo con el acento: è es «es», e es «y».'], tip: ['sono = I am, sei = you are, è = is.', 'sono = soy, sei = eres, è = es.'], examples: [5, 6, 4], fill: [5, 'sono', 'sei', 'è'] },
    { title: 'vorrei', meaning: ['I would like', 'quisiera'], about: ['Vorrei is the polite way to ask for something. With a friend, offer with vuoi? "do you want?"', 'Vorrei es la forma cortés de pedir algo. Con un amigo, ofrece con vuoi?, «¿quieres?».'], tip: ['vorrei = I would like, vuoi? = do you want?', 'vorrei = quisiera, vuoi? = ¿quieres?'], examples: [7, 8, 10], fill: [7, 'Vorrei', 'Vuoi', 'Bevo'] },
    { title: 'il / la', meaning: ['The word "the"', 'el y la'], about: ['Masculine nouns often end in -o and take il. Feminine nouns often end in -a and take la. Before a vowel both become l\'.', 'Los nombres masculinos suelen acabar en -o y llevan il. Los femeninos suelen acabar en -a y llevan la. Delante de vocal, los dos pasan a l\'.'], tip: ['il negozio, la stazione, l\'hotel', 'il negozio, la stazione, l\'hotel'], examples: [17, 11, 12], fill: [17, 'Il', 'La', 'Una'] },
    { title: 'ho, hai', meaning: ['I have, you have', 'tengo, tienes'], about: ['Avere is "to have": ho, hai. The h is silent. "My" changes with the noun: mio fratello, mia madre.', 'Avere es «tener»: ho, hai. La h es muda. «Mi» cambia con el nombre: mio fratello, mia madre.'], tip: ['ho = I have, hai = you have.', 'ho = tengo, hai = tienes.'], examples: [24, 20, 18], fill: [24, 'ho', 'hai', 'sono'] },
    { title: 'Dov\'è…?', meaning: ['Where is…?', '¿dónde está…?'], about: ['Dove plus è becomes dov\'è, "where is". Answer with è: è vicino, è a sinistra.', 'Dove más è se une en dov\'è, «dónde está». Responde con è: è vicino, è a sinistra.'], tip: ['Dov\'è…? È…', 'Dov\'è…? È…'], examples: [25, 26, 27], fill: [25, "Dov'è", 'Cosa', 'Quanto'] },
    { title: 'Present for plans', meaning: ['Today and tomorrow', 'Hoy y mañana'], about: ['The present tense also covers plans: domani studio means "tomorrow I am going to study". The ending -o means "I" and -i means "you".', 'El presente sirve también para los planes: domani studio significa «mañana voy a estudiar». La terminación -o es «yo» y la -i es «tú».'], tip: ['-o = I, -i = you', '-o = yo, -i = tú'], examples: [34, 32, 33], fill: [32, 'lavoro', 'lavori', 'lavorare'] },
  ],
  /** Each letter and its name. */
  letters: `A a; B bi; C ci; D di; E e; F effe; G gi; H acca; I i; J i lunga; K cappa; L elle; M emme; N enne; O o; P pi; Q cu; R erre; S esse; T ti; U u; V vu; W doppia vu; X ics; Y ipsilon; Z zeta`,
  /** How each letter's name is pronounced, in IPA, shown under it in the alphabet chart. */
  ipa: `A a; B bi; C tʃi; D di; E e; F ˈɛffe; G dʒi; H ˈakka; I i; J i ˈlunɡa; K ˈkappa; L ˈɛlle; M ˈɛmme; N ˈɛnne; O ɔ; P pi; Q ku; R ˈɛrre; S ˈɛsse; T ti; U u; V vu; W ˈdoppja vu; X iks; Y ˈipsilon; Z ˈdzɛːta`,
  /** How letter groups in the chart are read out; the rest are spelled letter by letter. */
  spell: {'tt': 'doppia ti', 'è': 'e con accento grave'},
  chart: {
    id: 'sounds', name: 'Sounds', sample: 'gli',
    chunks: [`
      ch; k;; The h keeps the c hard.; chiave; chiave; key
      ci; chee;; C before i or e sounds like ch.; cinema; cinema; cinema
      gi; jee;; G before i or e sounds like j.; giallo; giallo; yellow
      gh; hard g;; The h keeps the g hard.; funghi; funghi; mushrooms
      gli; lyee;; Like lli in million.; famiglia; famiglia; family`,
    `
      gn; ny;; Like ny in canyon.; bagno; bagno; bathroom
      sc; sh;; Before e or i it sounds like sh.; pesce; pesce; fish
      z; ts;; Like ts in cats.; pizza; pizza; pizza
      tt; long t;; Hold double letters a little longer.; notte; notte; night
      è; eh;; Short and open, with the stress here.; caffè; caffè; coffee`],
  },
};
