export default {
  title: 'English',
  words: `hello; goodbye; thank you; please; yes; no;
    good morning; good night; friend; student; teacher; name;
    water; coffee; tea; bread; milk; rice;
    to eat; to drink; to want; restaurant; bill; delicious;
    one; two; three; four; five; ten;
    shop; money; big; small; expensive; cheap;
    mother; father; brother; sister; family; child;
    house; dog; cat; book; to have; to live;
    street; station; hotel; hospital; airport; city;
    left; right; near; far; to go; train;
    today; tomorrow; yesterday; morning; night; week;
    to work; to study; to read; to watch; music; movie`,
  sentences: `
    Hello! What is your name?
    My name is Ana.
    Nice to meet you.
    Are you a student?
    Yes, I am a student.
    She is a teacher.
    I want a coffee, please.
    Do you want water?
    No, thank you.
    I drink tea.
    The bread is delicious.
    The bill, please.
    How much is it?
    It costs ten dollars.
    It is very expensive.
    I want two, please.
    The shop is big.
    I have money.
    This is my family.
    Do you have a brother?
    My mother is a teacher.
    Where do you live?
    I live in a small house.
    Yes, I have a brother.
    Where is the station?
    It is on the left.
    The hotel is near.
    Is it far?
    No, it is near.
    I am going to the airport.
    What are you doing today?
    Today I am working.
    Tomorrow I am going to study.
    Do you want to watch a movie?
    Yes, tomorrow night.
    See you tomorrow!`,
  gloss: `what=qué; is=es, está; your=tu; my=mi; Ana=Ana; nice=agradable; to=a; meet=conocer; you=tú; are=eres, estás; a=un, una; I=yo; am=soy, estoy; she=ella; want=querer; do=(forma preguntas); thank=agradecer; drink=beber; the=el, la; how=cómo; much=mucho; it=eso; costs=cuesta; dollars=dólares; very=muy; have=tener; this=esto; where=dónde; live=vivir; in=en; on=en, sobre; going=yendo; doing=haciendo; working=trabajando; study=estudiar; watch=ver; see=ver`,
  grammar: [
    { title: 'am, is, are', meaning: ['The verb "to be"', 'El verbo «ser/estar»'], about: ['"To be" changes with the person: I am, you are, he or she is. English always says the subject, even when it is obvious.', '«To be» cambia con la persona: I am, you are, he o she is. Significa tanto «ser» como «estar». En inglés siempre se dice el sujeto, aunque sea evidente.'], tip: ['I am, you are, she is.', 'I am, you are, she is.'], examples: [5, 6, 4], fill: [5, 'am', 'is', 'are'] },
    { title: 'Do you…?', meaning: ['Asking yes/no questions', 'Preguntas de sí o no'], about: ['To ask about an action, start with do. The verb stays in its basic form: you want becomes do you want?', 'Para preguntar por una acción, empieza con do. El verbo no cambia: «you want» pasa a ser «do you want?». Do no se traduce.'], tip: ['Do + person + verb?', 'Do + persona + verbo?'], examples: [8, 10, 7], fill: [8, 'Do', 'Are', 'Is'] },
    { title: 'a / the', meaning: ['One of many, or the one we know', 'Uno cualquiera o uno concreto'], about: ['Use a for one thing that is new: a shop. Use the when it is clear which one: the shop. Neither changes for gender or number.', 'A significa «un» o «una» para algo nuevo: a shop. The significa «el, la, los, las» cuando se sabe cuál es: the shop. Ninguno cambia con el género.'], tip: ['a = un/una, the = the known one.', 'a = un, una; the = el, la, los, las.'], examples: [17, 14, 15], fill: [17, 'The', 'A', 'Is'] },
    { title: 'my, your', meaning: ['Saying whose it is', 'Decir de quién es'], about: ['My and your go before the thing and never change: my mother, my brothers.', 'My («mi, mis») y your («tu, tus») van delante y nunca cambian: my mother, my brothers.'], tip: ['my = mi/mis, your = tu/tus.', 'my = mi, mis; your = tu, tus.'], examples: [21, 19, 24], fill: [21, 'My', 'I', 'You'] },
    { title: 'Where is…?', meaning: ['Asking where something is', 'Preguntar dónde está algo'], about: ['Ask with where is + place. Answer with it is: it is near, it is on the left.', 'Pregunta con where is + lugar. Responde con it is: it is near, it is on the left. No olvides it: en inglés el sujeto es obligatorio.'], tip: ['Where is…? It is…', 'Where is…? It is…'], examples: [25, 26, 27], fill: [25, 'is', 'are', 'am'] },
    { title: 'am + -ing', meaning: ['What is happening or planned', 'Lo que pasa ahora o está planeado'], about: ['Add -ing to the verb after am, is or are to talk about now or about a plan: I am working today.', 'Añade -ing al verbo después de am, is o are para hablar de ahora o de un plan: I am working today, «hoy trabajo».'], tip: ['am/is/are + verb-ing', 'am/is/are + verbo-ing'], examples: [32, 31, 33], fill: [32, 'working', 'work', 'works'] },
  ],
  /** Each letter and its name. */
  letters: `A ay; B bee; C see; D dee; E ee; F eff; G jee; H aitch; I eye; J jay; K kay; L el; M em; N en; O oh; P pee; Q cue; R ar; S ess; T tee; U you; V vee; W double you; X ex; Y why; Z zee`,
  /** How each letter's name is pronounced, in IPA, shown under it in the alphabet chart. */
  ipa: `A eɪ; B biː; C siː; D diː; E iː; F ɛf; G dʒiː; H eɪtʃ; I aɪ; J dʒeɪ; K keɪ; L ɛl; M ɛm; N ɛn; O oʊ; P piː; Q kjuː; R ɑːr; S ɛs; T tiː; U juː; V viː; W ˈdʌbəl juː; X ɛks; Y waɪ; Z ziː`,
  chart: {
    id: 'sounds', name: 'Sounds', sample: 'th',
    chunks: [`
      th; th;; Put your tongue between your teeth and blow.; think; think; to think; Pon la lengua entre los dientes y sopla, como la z de España.; pensar
      sh; sh;; The sound that asks for silence.; ship; ship; ship; El sonido de pedir silencio.; barco
      ee; ee;; A long, smiling ee.; green; green; green; Una «i» larga, sonriendo.; verde
      i; ih;; Short and relaxed, between ee and eh.; big; big; big; Corta y relajada, entre «i» y «e».; grande
      oo; oo;; Round your lips.; moon; moon; moon; Una «u» larga con los labios redondos.; luna
      a; a (short);; Open your mouth wide.; cat; cat; cat; Abre mucho la boca, entre «a» y «e».; gato`,
    `
      ng; ng;; Stop the sound at the back of your mouth.; song; song; song; Como la «n» de «banco», sin pronunciar la g.; canción
      w; w;; Round your lips, then open.; water; water; water; Como la «hu» de «hueso».; agua
      j; dj;; Start with your tongue touching, then release.; jump; jump; to jump; Más fuerte que la «y» de «yo».; saltar
      igh; eye;; The gh is silent.; night; night; night; Suena «ai», y la gh es muda.; noche
      kn; n;; The k is silent.; knife; knife; knife; La k es muda.; cuchillo
      ch; ch;; Like a sneeze.; cheese; cheese; cheese; Igual que en «chico».; queso`],
  },
};
