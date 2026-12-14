export default {
  title: 'French',
  words: `salut; au revoir; merci; s'il vous plaît; oui; non;
    bonjour; bonne nuit; ami; étudiant; professeur; nom;
    eau; café; thé; pain; lait; riz;
    manger; boire; vouloir; restaurant; addition; délicieux;
    un; deux; trois; quatre; cinq; dix;
    magasin; argent; grand; petit; cher; bon marché;
    mère; père; frère; sœur; famille; enfant;
    maison; chien; chat; livre; avoir; habiter;
    rue; gare; hôtel; hôpital; aéroport; ville;
    gauche; droite; près; loin; aller; train;
    aujourd'hui; demain; hier; matin; nuit; semaine;
    travailler; étudier; lire; regarder; musique; film`,
  sentences: `
    Salut! Comment t'appelles-tu?
    Je m'appelle Ana.
    Enchanté de te rencontrer.
    Es-tu étudiant?
    Oui, je suis étudiant.
    Elle est professeur.
    Je voudrais un café, s'il vous plaît.
    Voulez-vous de l'eau?
    Non, merci.
    Je bois du thé.
    Le pain est délicieux.
    L'addition, s'il vous plaît.
    Combien ça coûte?
    Ça coûte dix dollars.
    C'est très cher.
    J'en veux deux, s'il vous plaît.
    Le magasin est grand.
    J'ai de l'argent.
    Voici ma famille.
    As-tu un frère?
    Ma mère est professeur.
    Où habites-tu?
    J'habite dans une petite maison.
    Oui, j'ai un frère.
    Où est la gare?
    C'est à gauche.
    L'hôtel est près d'ici.
    C'est loin?
    Non, c'est tout près.
    Je vais à l'aéroport.
    Que fais-tu aujourd'hui?
    Aujourd'hui, je travaille.
    Demain, je vais étudier.
    Veux-tu regarder un film?
    Oui, demain soir.
    À demain!`,
  gloss: `comment=how; t'appelles-tu=are you called; je=I; m'appelle=am called; Ana=Ana; enchanté=delighted; de=of, some; te=you; rencontrer=to meet; es-tu=are you; suis=am; elle=she; est=is; voudrais=would like; s'il=if it; vous=you (polite); plaît=pleases; voulez-vous=do you want (polite); l'eau=the water; bois=drink; du=some; le=the (masculine); l'addition=the bill; combien=how much; ça=it, that; coûte=costs; dollars=dollars; c'est=it is; très=very; j'en=I … of them; veux=want; j'ai=I have; l'argent=money; voici=here is; ma=my (feminine); as-tu=do you have; où=where; habites-tu=do you live; j'habite=I live; dans=in; une=a (feminine); petite=small (feminine); la=the (feminine); à=at, to; l'hôtel=the hotel; d'ici=from here; tout=very, all; vais=go; l'aéroport=the airport; que=what; fais-tu=are you doing; travaille=work; veux-tu=do you want; soir=evening`,
  grammar: [
    { title: 'je suis, elle est', meaning: ['I am, she is', 'yo soy, ella es'], about: ['Être is "to be": je suis, tu es, elle est. French always says the subject. Jobs need no word for "a": je suis étudiant.', 'Être es «ser» o «estar»: je suis, tu es, elle est. En francés siempre se dice el sujeto. Los oficios van sin artículo: je suis étudiant.'], tip: ['je suis, tu es, elle est', 'je suis, tu es, elle est'], examples: [5, 6, 21], fill: [5, 'suis', 'es', 'est'] },
    { title: 'je voudrais', meaning: ['I would like', 'quisiera'], about: ['Je voudrais is the polite way to ask for something. Add s\'il vous plaît. Food you take some of needs du, de la or de l\': je bois du thé.', 'Je voudrais es la forma cortés de pedir algo. Añade s\'il vous plaît. Con comida y bebida se usa du, de la o de l\': je bois du thé, «bebo té».'], tip: ['je voudrais + what you want', 'je voudrais + lo que quieres'], examples: [7, 10, 8], fill: [7, 'voudrais', 'bois', 'suis'] },
    { title: 'le / la / l\'', meaning: ['The word "the"', 'el y la'], about: ['Every noun is masculine or feminine. The is le for masculine and la for feminine. Before a vowel sound both shorten to l\'.', 'Cada nombre es masculino o femenino: le es «el» y la es «la». Delante de vocal ambos se acortan a l\'.'], tip: ['le magasin, la gare, l\'hôtel', 'le magasin, la gare, l\'hôtel'], examples: [17, 11, 25], fill: [17, 'Le', 'La', 'Une'] },
    { title: 'j\'ai, tu as', meaning: ['I have, you have', 'tengo, tienes'], about: ['Avoir is "to have": j\'ai, tu as. Je loses its e before a vowel. To ask, swap the order: as-tu?', 'Avoir es «tener»: j\'ai, tu as. Je pierde la e delante de vocal. Para preguntar, invierte el orden: as-tu?'], tip: ['j\'ai = I have, as-tu? = do you have?', 'j\'ai = tengo, as-tu? = ¿tienes?'], examples: [24, 20, 18], fill: [24, "j'ai", 'je suis', 'tu as'] },
    { title: 'Où est…?', meaning: ['Where is…?', '¿dónde está…?'], about: ['Ask with où est + place. Answer with c\'est: c\'est loin, c\'est à gauche.', 'Pregunta con où est + lugar. Responde con c\'est: c\'est loin, c\'est à gauche.'], tip: ['Où est…? C\'est…', 'Où est…? C\'est…'], examples: [25, 26, 27], fill: [25, 'Où', 'Que', 'Combien'] },
    { title: 'je vais + verb', meaning: ['I am going to…', 'voy a…'], about: ['Say je vais plus a verb in its basic form to talk about the future: je vais étudier.', 'Usa je vais más un verbo en infinitivo para hablar del futuro: je vais étudier. A diferencia del español, no lleva «a».'], tip: ['je vais + étudier, manger…', 'je vais + étudier, manger…'], examples: [33, 30, 34], fill: [33, 'vais', 'suis', 'ai'] },
  ],
  /** Each letter and its name. */
  letters: `A a; B bé; C cé; D dé; E e; F effe; G gé; H hache; I i; J ji; K ka; L elle; M emme; N enne; O o; P pé; Q ku; R erre; S esse; T té; U u; V vé; W double vé; X ixe; Y i grec; Z zède`,
  /** How each letter's name is pronounced, in IPA, shown under it in the alphabet chart. */
  ipa: `A a; B be; C se; D de; E ə; F ɛf; G ʒe; H aʃ; I i; J ʒi; K ka; L ɛl; M ɛm; N ɛn; O o; P pe; Q ky; R ɛʁ; S ɛs; T te; U y; V ve; W dubləve; X iks; Y iɡʁɛk; Z zɛd`,
  /** How letter groups in the chart are read out; the rest are spelled letter by letter. */
  spell: {'é': 'e accent aigu', 'è': 'e accent grave', 'ç': 'cé cédille'},
  chart: {
    id: 'sounds', name: 'Sounds', sample: 'é',
    chunks: [`
      é; ay;; Short and crisp, without gliding to ee.; thé; thé; tea
      è; eh;; Open, like e in bed.; mère; mère; mother
      ç; s;; The tail turns c into s.; façade; façade; front of a building
      ou; oo;; Round your lips.; rouge; rouge; red
      u; ew;; Say ee with your lips rounded.; lune; lune; moon
      eau; oh;; Three letters, one sound.; bateau; bateau; boat`,
    `
      oi; wa;; Like wa in wander.; trois; trois; three
      an; ah (nasal);; Let the air out through your nose.; blanc; blanc; white
      on; oh (nasal);; Round your lips and use your nose.; pont; pont; bridge
      gn; ny;; Like ny in canyon.; signe; signe; sign
      ch; sh;; Like sh in ship.; chat; chat; cat`],
  },
};
