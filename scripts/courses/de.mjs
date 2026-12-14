export default {
  title: 'German',
  words: `hallo; auf Wiedersehen; danke; bitte; ja; nein;
    guten Morgen; gute Nacht; Freund; Student; Lehrer; Name;
    Wasser; Kaffee; Tee; Brot; Milch; Reis;
    essen; trinken; wollen; Restaurant; Rechnung; lecker;
    eins; zwei; drei; vier; fünf; zehn;
    Geschäft; Geld; groß; klein; teuer; billig;
    Mutter; Vater; Bruder; Schwester; Familie; Kind;
    Haus; Hund; Katze; Buch; haben; wohnen;
    Straße; Bahnhof; Hotel; Krankenhaus; Flughafen; Stadt;
    links; rechts; nah; weit; gehen; Zug;
    heute; morgen; gestern; der Morgen; Nacht; Woche;
    arbeiten; lernen; lesen; sehen; Musik; Film`,
  sentences: `
    Hallo! Wie heißt du?
    Ich heiße Ana.
    Freut mich sehr.
    Bist du Student?
    Ja, ich bin Student.
    Sie ist Lehrerin.
    Ich möchte einen Kaffee, bitte.
    Möchtest du Wasser?
    Nein, danke.
    Ich trinke Tee.
    Das Brot ist lecker.
    Die Rechnung, bitte.
    Wie viel kostet das?
    Das kostet zehn Dollar.
    Das ist sehr teuer.
    Ich möchte zwei, bitte.
    Das Geschäft ist groß.
    Ich habe Geld.
    Das ist meine Familie.
    Hast du einen Bruder?
    Meine Mutter ist Lehrerin.
    Wo wohnst du?
    Ich wohne in einem kleinen Haus.
    Ja, ich habe einen Bruder.
    Wo ist der Bahnhof?
    Er ist links.
    Das Hotel ist nah.
    Ist es weit?
    Nein, es ist nah.
    Ich fahre zum Flughafen.
    Was machst du heute?
    Heute arbeite ich.
    Morgen lerne ich.
    Möchtest du einen Film sehen?
    Ja, morgen Abend.
    Bis morgen!`,
  gloss: `wie=how; heißt=are called; du=you; ich=I; heiße=am called; Ana=Ana; freut=pleases; mich=me; sehr=very; bist=are; bin=am; sie=she; ist=is; Lehrerin=teacher (woman); möchte=would like; einen=a (masculine object); möchtest=would like (you); trinke=drink; das=the, that (neuter); die=the (feminine); viel=much; kostet=costs; Dollar=dollars; habe=have; meine=my (feminine); hast=have (you); wo=where; wohnst=live (you); wohne=live; in=in; einem=a (neuter, after in); kleinen=small; der=the (masculine); er=it, he; es=it; fahre=go, drive; zum=to the; was=what; machst=do, are doing; arbeite=work; lerne=study; Abend=evening; bis=until`,
  grammar: [
    { title: 'ich bin, du bist', meaning: ['I am, you are', 'yo soy, tú eres'], about: ['Sein is "to be": ich bin, du bist, sie ist. Jobs need no word for "a". Nouns always start with a capital letter.', 'Sein es «ser» o «estar»: ich bin, du bist, sie ist. Los oficios van sin artículo. Los nombres siempre se escriben con mayúscula.'], tip: ['ich bin, du bist, sie ist', 'ich bin, du bist, sie ist'], examples: [5, 6, 4], fill: [5, 'bin', 'bist', 'ist'] },
    { title: 'ich möchte', meaning: ['I would like', 'quisiera'], about: ['Ich möchte is the polite way to ask for something. For "you", say möchtest du? Regular verbs end in -e for "I" and -st for "you".', 'Ich möchte es la forma cortés de pedir algo. Para «tú», di möchtest du? Los verbos regulares acaban en -e con «yo» y en -st con «tú».'], tip: ['ich -e, du -st', 'ich -e, du -st'], examples: [7, 8, 10], fill: [7, 'möchte', 'möchtest', 'bin'] },
    { title: 'der / die / das', meaning: ['The word "the"', 'el, la y neutro'], about: ['German has three genders. The is der for masculine, die for feminine and das for neuter. There is rarely a rule, so learn each noun with its article.', 'El alemán tiene tres géneros: der para el masculino, die para el femenino y das para el neutro. Casi no hay reglas: aprende cada nombre con su artículo.'], tip: ['der Bahnhof, die Rechnung, das Brot', 'der Bahnhof, die Rechnung, das Brot'], examples: [17, 25, 12], fill: [17, 'Das', 'Der', 'Die'] },
    { title: 'ich habe einen…', meaning: ['I have a…', 'tengo un…'], about: ['Haben is "to have": ich habe, du hast. A masculine thing you have takes einen: einen Bruder. Feminine takes eine and neuter takes ein.', 'Haben es «tener»: ich habe, du hast. Lo que tienes lleva einen si es masculino: einen Bruder. En femenino es eine y en neutro ein.'], tip: ['ich habe, du hast', 'ich habe, du hast'], examples: [24, 20, 18], fill: [24, 'habe', 'hast', 'bin'] },
    { title: 'Wo ist…?', meaning: ['Where is…?', '¿dónde está…?'], about: ['Ask with wo ist + place. Answer with er, sie or es to match the gender: der Bahnhof becomes er.', 'Pregunta con wo ist + lugar. Responde con er, sie o es según el género: der Bahnhof pasa a ser er.'], tip: ['Wo ist…? Er ist…', 'Wo ist…? Er ist…'], examples: [25, 26, 27], fill: [25, 'Wo', 'Was', 'Wie'] },
    { title: 'Verb second', meaning: ['The verb always comes second', 'El verbo va en segundo lugar'], about: ['You can start with the time, but the verb stays in second place, so the person moves after it: heute arbeite ich.', 'Puedes empezar por el tiempo, pero el verbo se queda en segundo lugar y la persona va detrás: heute arbeite ich.'], tip: ['Heute + verb + ich', 'Heute + verbo + ich'], examples: [32, 33, 31], fill: [32, 'arbeite', 'arbeitest', 'arbeiten'] },
  ],
  /** Each letter and its name. */
  letters: `A a; B be; C ce; D de; E e; F ef; G ge; H ha; I i; J jot; K ka; L el; M em; N en; O o; P pe; Q ku; R er; S es; T te; U u; V vau; W we; X ix; Y ypsilon; Z zett; Ä ä; Ö ö; Ü ü; ẞ Eszett`,
  /** How each letter's name is pronounced, in IPA, shown under it in the alphabet chart. */
  ipa: `A aː; B beː; C tseː; D deː; E eː; F ɛf; G ɡeː; H haː; I iː; J jɔt; K kaː; L ɛl; M ɛm; N ɛn; O oː; P peː; Q kuː; R ɛʁ; S ɛs; T teː; U uː; V faʊ̯; W veː; X ɪks; Y ˈʏpsilɔn; Z tsɛt; Ä ɛː; Ö øː; Ü yː; ẞ ɛsˈtsɛt`,
  /** How letter groups in the chart are read out; the rest are spelled letter by letter. */
  spell: {'ß': 'Eszett'},
  chart: {
    id: 'sounds', name: 'Sounds', sample: 'ü',
    chunks: [`
      ä; eh;; Like e in bed.; Käse; Käse; cheese
      ö; er (rounded);; Say eh with your lips rounded.; Öl; Öl; oil
      ü; ew;; Say ee with your lips rounded.; Tür; Tür; door
      ß; ss;; A sharp s.; Fuß; Fuß; foot
      ch; kh;; A soft scrape at the back of your throat.; Buch; Buch; book
      sch; sh;; Like sh in ship.; Schule; Schule; school`,
    `
      w; v;; Sounds like an English v.; Wolf; Wolf; wolf
      v; f;; Usually sounds like f.; Vogel; Vogel; bird
      z; ts;; Like ts in cats.; Zug; Zug; train
      ei; eye;; Say the name of the second letter.; drei; drei; three
      ie; ee;; Say the name of the second letter.; Liebe; Liebe; love
      eu; oy;; Like oy in boy.; neu; neu; new`],
  },
};
