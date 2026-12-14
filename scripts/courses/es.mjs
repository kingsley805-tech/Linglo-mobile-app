export default {
  title: 'Spanish',
  words: `hola; adiós; gracias; por favor; sí; no;
    buenos días; buenas noches; amigo; estudiante; profesor; nombre;
    agua; café; té; pan; leche; arroz;
    comer; beber; querer; restaurante; cuenta; delicioso;
    uno; dos; tres; cuatro; cinco; diez;
    tienda; dinero; grande; pequeño; caro; barato;
    madre; padre; hermano; hermana; familia; niño;
    casa; perro; gato; libro; tener; vivir;
    calle; estación; hotel; hospital; aeropuerto; ciudad;
    izquierda; derecha; cerca; lejos; ir; tren;
    hoy; mañana; ayer; la mañana; noche; semana;
    trabajar; estudiar; leer; ver; música; película`,
  sentences: `
    ¡Hola! ¿Cómo te llamas?
    Me llamo Ana.
    Mucho gusto.
    ¿Eres estudiante?
    Sí, soy estudiante.
    Ella es profesora.
    Quiero un café, por favor.
    ¿Quieres agua?
    No, gracias.
    Yo bebo té.
    El pan está delicioso.
    La cuenta, por favor.
    ¿Cuánto cuesta?
    Cuesta diez dólares.
    Es muy caro.
    Quiero dos, por favor.
    La tienda es grande.
    Tengo dinero.
    Esta es mi familia.
    ¿Tienes un hermano?
    Mi madre es profesora.
    ¿Dónde vives?
    Vivo en una casa pequeña.
    Sí, tengo un hermano.
    ¿Dónde está la estación?
    Está a la izquierda.
    El hotel está cerca.
    ¿Está lejos?
    No, está cerca.
    Voy al aeropuerto.
    ¿Qué haces hoy?
    Hoy trabajo.
    Mañana voy a estudiar.
    ¿Quieres ver una película?
    Sí, mañana por la noche.
    ¡Hasta mañana!`,
  gloss: `cómo=how; te=you, yourself; llamas=you are called; me=me, myself; llamo=I am called; Ana=Ana; mucho=much; gusto=pleasure; eres=you are; soy=I am; ella=she; es=is; profesora=teacher (woman); quiero=I want; un=a (masculine); por=for, by; favor=favor; quieres=you want; yo=I; bebo=I drink; el=the (masculine); está=is (place or state); la=the (feminine); cuánto=how much; cuesta=it costs; dólares=dollars; muy=very; tengo=I have; esta=this (feminine); mi=my; tienes=you have; dónde=where; vives=you live; vivo=I live; en=in; una=a (feminine); pequeña=small (feminine); a=to, at; voy=I go; al=to the; qué=what; haces=you do; trabajo=I work; hasta=until`,
  grammar: [
    { title: 'soy, eres, es', meaning: ['I am, you are, he or she is'], about: ['Use ser to say who someone is. The verb already shows the person, so you can leave out "I" and "you". Jobs need no word for "a": soy estudiante.'], tip: ['soy = I am, eres = you are, es = is.'], examples: [5, 6, 4], fill: [5, 'soy', 'eres', 'es'] },
    { title: 'quiero, quieres', meaning: ['I want, you want'], about: ['Verbs change their ending for each person. With -o it is usually "I": quiero, bebo. With -s it is "you": quieres, bebes.'], tip: ['-o = I, -s = you.'], examples: [7, 8, 10], fill: [8, 'Quieres', 'Quiero', 'Quiere'] },
    { title: 'el / la', meaning: ['The word "the"'], about: ['Every noun is masculine or feminine. The is el for masculine words, often ending in -o, and la for feminine words, often ending in -a. Learn each noun with its article.'], tip: ['el pan, la tienda'], examples: [17, 11, 12], fill: [17, 'La', 'El', 'Un'] },
    { title: 'tengo, tienes', meaning: ['I have, you have'], about: ['Tener means "to have". It changes shape: tengo is "I have" and tienes is "you have". Mi means "my".'], tip: ['tengo = I have, tienes = you have.'], examples: [24, 20, 18], fill: [24, 'tengo', 'tienes', 'soy'] },
    { title: 'está', meaning: ['Saying where something is'], about: ['Spanish has two verbs for "to be". Use es for what something is, and está for where it is or how it is right now.'], tip: ['Place: está. Identity: es.'], examples: [25, 27, 26], fill: [27, 'está', 'es', 'soy'] },
    { title: 'voy a + verb', meaning: ['I am going to…'], about: ['Say voy a plus a verb in its basic form to talk about the future: voy a estudiar. For "you", use vas a.'], tip: ['voy a + estudiar, comer, vivir…'], examples: [33, 30, 34], fill: [33, 'voy', 'soy', 'tengo'] },
  ],
  /** Each letter and its name. */
  letters: `A a; B be; C ce; D de; E e; F efe; G ge; H hache; I i; J jota; K ka; L ele; M eme; N ene; Ñ eñe; O o; P pe; Q cu; R erre; S ese; T te; U u; V uve; W uve doble; X equis; Y ye; Z zeta`,
  /** How each letter's name is pronounced, in IPA, shown under it in the alphabet chart. */
  ipa: `A a; B be; C θe; D de; E e; F ˈefe; G xe; H ˈat͡ʃe; I i; J ˈxota; K ka; L ˈele; M ˈeme; N ˈene; Ñ ˈeɲe; O o; P pe; Q ku; R ˈere; S ˈese; T te; U u; V ˈuβe; W ˈuβe ˈdoβle; X ˈekis; Y ʝe; Z ˈθeta`,
  /** How letter groups in the chart are read out; the rest are spelled letter by letter. */
  spell: {'ll': 'doble ele', 'rr': 'doble erre', 'gü': 'ge, u con diéresis'},
  chart: {
    id: 'sounds', name: 'Sounds', sample: 'ñ',
    chunks: [`
      ñ; ny;; Like the ny in canyon.; niño; niño; child
      ll; y;; In most places it sounds like y in yes.; calle; calle; street
      j; h (throaty);; A strong h from the back of your throat.; ojo; ojo; eye
      rr; rolled r;; Let your tongue tap several times.; perro; perro; dog
      h; silent;; Never pronounced.; hola; hola; hello`,
    `
      z; th / s;; Like th in think in Spain, and like s in Latin America.; zapato; zapato; shoe
      qu; k;; Just k: the u is silent.; queso; queso; cheese
      gü; gw;; The two dots mean the u is spoken.; pingüino; pingüino; penguin
      v; b;; B and v sound the same.; vaca; vaca; cow
      ch; ch;; Like ch in cheese.; leche; leche; milk`],
  },
};
