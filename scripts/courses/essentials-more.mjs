/**
 * More first-level chapters, after those in essentials.mjs: numbers, telling the time, questions, people, the body and
 * health, everyday verbs (with saying no) and describing things. Same layout: every language lists the same 84 words
 * and 14 sentences in the same order. Sentences are numbered on from essentials.mjs:
 * 9 I am twenty years old. 10 A year has twelve months. 11 What time is it? 12 It's half past three. 13 What is this?
 * 14 When is your birthday? 15 We are friends. 16 She is my sister. 17 My head hurts. 18 I am tired.
 * 19 I don't understand. 20 I like music. 21 This book is very good. 22 I am happy today.
 */
export const UNITS = [
  { title: 'Numbers', subtitle: 'Count to a thousand', lessons: [['Six to twelve', 6], ['Tens and hundreds', 6]] },
  { title: 'Telling the time', subtitle: 'Ask and say what time it is', lessons: [['Clock words', 6], ['When?', 6]] },
  { title: 'Asking questions', subtitle: 'Who, what, where and why', lessons: [['Question words', 6], ['Useful little words', 6]] },
  { title: 'People', subtitle: 'I, you, we and everyone else', lessons: [['I, you and we', 6], ['Men, women and children', 6]] },
  { title: 'Body and health', subtitle: 'Say how you feel', lessons: [['The body', 6], ['At the doctor', 6]] },
  { title: 'Everyday verbs', subtitle: 'Do, say and understand', lessons: [['Everyday actions', 6], ['Useful verbs', 6]] },
  { title: 'Describing things', subtitle: 'Good, bad, easy and hard', lessons: [['Opposites', 6], ['How it feels', 6]] },
];
export const POS = [
  ...Array(12).fill('number'),
  'noun', 'noun', 'phrase', 'phrase', 'noun', 'noun', 'noun', 'word', 'word', 'word', 'word', 'word',
  ...Array(10).fill('word'), 'phrase', 'phrase',
  ...Array(6).fill('pronoun'), ...Array(6).fill('noun'),
  ...Array(6).fill('noun'), 'adjective', 'noun', 'noun', 'noun', 'adjective', 'noun',
  ...Array(12).fill('verb'),
  ...Array(12).fill('adjective'),
];
/** Word (from 0, counting on from essentials.mjs) → the sentence that shows it in use. */
export const EXAMPLES = { 55: 9, 53: 10, 62: 12, 73: 13, 75: 14, 87: 16, 96: 17, 106: 18, 120: 21, 126: 22 };

export const LANGS = {
  en: {
    words: `six; seven; eight; nine; eleven; twelve; zero; twenty; thirty; fifty; hundred; thousand;
      hour; minute; half past; quarter past; noon; midnight; afternoon; now; early; late; always; never;
      who; what; where; when; why; how; how much; which; because; maybe; excuse me; sorry;
      I; you; he; she; we; they; man; woman; boy; girl; baby; person;
      head; eye; ear; mouth; hand; foot; sick; pain; doctor; medicine; tired; fever;
      to speak; to write; to sleep; to buy; to come; to open; to know; to understand; to like; to need; to help; to wait;
      good; bad; new; old; easy; difficult; happy; sad; beautiful; ugly; fast; slow`,
    sentences: `
      I am twenty years old.
      A year has twelve months.
      What time is it?
      It's half past three.
      What is this?
      When is your birthday?
      We are friends.
      She is my sister.
      My head hurts.
      I am tired.
      I don't understand.
      I like music.
      This book is very good.
      I am happy today.`,
    grammar: [
      { title: 'twenty-one', meaning: [`building numbers`, `formar números`], about: [`Tens end in -ty: twenty, thirty, fifty. Join a ten and a one with a hyphen: twenty-one, thirty-five. Say your age with be: I am twenty years old.`, `Las decenas terminan en -ty: twenty, thirty, fifty. Decena y unidad se unen con guion: twenty-one. La edad se dice con be: I am twenty years old.`], tip: [`Age: I am + number (+ years old).`, `Edad: I am + número (+ years old).`], examples: [9, 10], fill: [9, 'am', 'have', 'is'] },
      { title: 'half past three', meaning: [`telling the time`, `decir la hora`], about: [`Say minutes after the hour with past: quarter past three, half past three. Before the hour use to: quarter to four. Ask What time is it?`, `Los minutos después de la hora se dicen con past: quarter past three, half past three. Antes de la hora se usa to: quarter to four. Se pregunta What time is it?`], tip: [`past = after the hour, to = before it.`, `past = después de la hora, to = antes.`], examples: [11, 12], fill: [12, 'past', 'to', 'at'] },
      { title: 'When is …?', meaning: [`asking questions`, `hacer preguntas`], about: [`Questions start with a question word: what, where, when. With be the verb comes next: When is your birthday? Other verbs need do: Where do you live?`, `Las preguntas empiezan con la palabra interrogativa: what, where, when. Con be, el verbo va justo después: When is your birthday? Los demás verbos necesitan do: Where do you live?`], tip: [`question word + is + subject?`, `palabra interrogativa + is + sujeto?`], examples: [13, 14], fill: [14, 'When', 'Where', 'Who'] },
      { title: 'I, you, we', meaning: [`subject pronouns`, `pronombres personales`], about: [`English always needs a subject: we are friends, she is my sister. Use he for a man, she for a woman and it for a thing.`, `En inglés el sujeto es obligatorio: we are friends, she is my sister. He es para un hombre, she para una mujer e it para una cosa.`], tip: [`I am, you are, he/she is, we/they are.`, `I am, you are, he/she is, we/they are.`], examples: [15, 16], fill: [15, 'are', 'is', 'am'] },
      { title: 'my head hurts', meaning: [`it hurts`, `me duele`], about: [`Say what hurts with my + body part + hurts: my head hurts. You can also say I have a headache.`, `Para decir qué te duele: my + parte del cuerpo + hurts: my head hurts. También se dice I have a headache.`], tip: [`my + body part + hurts.`, `my + parte del cuerpo + hurts.`], examples: [17, 18], fill: [17, 'hurts', 'hurt', 'pain'] },
      { title: `I don't …`, meaning: [`saying no`, `la negación`], about: [`Make a verb negative with don't in front: I don't understand. With be, add not: I am not tired.`, `Para negar, pon don't delante del verbo: I don't understand. Con be, añade not: I am not tired.`], tip: [`I don't + verb.`, `I don't + verbo.`], examples: [19, 20], fill: [19, `don't`, 'not', 'no'] },
      { title: 'very good', meaning: [`describing things`, `describir cosas`], about: [`Adjectives never change: a good book, good books. Make them stronger with very: very good, very happy.`, `Los adjetivos no cambian: a good book, good books. Se refuerzan con very: very good, very happy.`], tip: [`very + adjective.`, `very + adjetivo.`], examples: [21, 22], fill: [21, 'very', 'much', 'many'] },
    ],
    gloss: `am=soy, estoy; years=años; old=de edad, viejo; a=un, una; year=año; has=tiene; months=meses; time=hora; three=tres; this=esto, este; your=tu; friends=amigos; hurts=duele; don't=no (delante del verbo); understand=entender; like=gustar; very=muy; book=libro; happy=feliz; tired=cansado; good=bueno; head=cabeza; we=nosotros; she=ella; twenty=veinte; twelve=doce; half=media; past=y (en la hora); what=qué; when=cuándo`,
  },
  es: {
    words: `seis; siete; ocho; nueve; once; doce; cero; veinte; treinta; cincuenta; cien; mil;
      hora; minuto; y media; y cuarto; mediodía; medianoche; la tarde; ahora; temprano; tarde; siempre; nunca;
      quién; qué; dónde; cuándo; por qué; cómo; cuánto; cuál; porque; quizás; perdón; lo siento;
      yo; tú; él; ella; nosotros; ellos; hombre; mujer; chico; chica; bebé; persona;
      cabeza; ojo; oreja; boca; mano; pie; enfermo; dolor; médico; medicina; cansado; fiebre;
      hablar; escribir; dormir; comprar; venir; abrir; saber; entender; gustar; necesitar; ayudar; esperar;
      bueno; malo; nuevo; viejo; fácil; difícil; feliz; triste; bonito; feo; rápido; lento`,
    sentences: `
      Tengo veinte años.
      Un año tiene doce meses.
      ¿Qué hora es?
      Son las tres y media.
      ¿Qué es esto?
      ¿Cuándo es tu cumpleaños?
      Somos amigos.
      Ella es mi hermana.
      Me duele la cabeza.
      Estoy cansado.
      No entiendo.
      Me gusta la música.
      Este libro es muy bueno.
      Hoy estoy feliz.`,
    grammar: [
      { title: 'veintiuno, treinta y uno', meaning: [`building numbers`], about: [`From 21 to 29 a number is one word: veintiuno, veintidós. From 31 on, join tens and ones with y: treinta y uno, cincuenta y cinco. Age uses tener: tengo veinte años, "I have twenty years".`], tip: [`Age: tengo + number + años.`], examples: [9, 10], fill: [9, 'Tengo', 'Soy', 'Estoy'] },
      { title: '¿Qué hora es?', meaning: [`telling the time`], about: [`Say es la una for one o'clock and son las for every other hour: son las tres. Add y media for half past, y cuarto for quarter past and menos cuarto for quarter to.`], tip: [`es la una, son las dos, son las tres y media.`], examples: [11, 12], fill: [12, 'Son', 'Es', 'Está'] },
      { title: '¿Cuándo? ¿Dónde?', meaning: [`asking questions`], about: [`Question words always carry an accent: qué, dónde, cuándo, cómo. Written questions open with ¿ and close with ?. Porque, with no accent and as one word, means "because".`], tip: [`por qué = why, porque = because.`], examples: [13, 14], fill: [14, 'Cuándo', 'Dónde', 'Quién'] },
      { title: 'yo, tú, nosotros', meaning: [`subject pronouns`], about: [`The verb already shows who is speaking, so pronouns are often left out: somos amigos, "we are friends". Use them to stress or make things clear: ella es mi hermana.`], tip: [`soy, eres, es, somos, son.`], examples: [15, 16], fill: [15, 'Somos', 'Son', 'Soy'] },
      { title: 'me duele', meaning: [`it hurts`], about: [`Say what hurts with me duele and the body part with el or la: me duele la cabeza. Spanish uses la, not "my", with parts of the body.`], tip: [`me duele + la/el + body part.`], examples: [17, 18], fill: [17, 'duele', 'duelo', 'dolor'] },
      { title: 'no + verb', meaning: [`saying no`], about: [`Put no right before the verb: no entiendo, no tengo dinero. Nunca can go before the verb on its own: nunca como carne.`], tip: [`no + verb.`], examples: [19, 20], fill: [19, 'No', 'Nada', 'Ni'] },
      { title: 'muy bueno', meaning: [`describing things`], about: [`Adjectives match the noun: el libro bueno, la casa buena. Make them stronger with muy: muy bueno. Use estar for how you feel now: estoy cansado, estoy feliz.`], tip: [`ser for what something is, estar for how you feel.`], examples: [21, 22], fill: [21, 'muy', 'mucho', 'más'] },
    ],
    gloss: `años=years; tiene=has; meses=months; son=are; las=the (feminine, plural); y=and; media=half; esto=this; tu=your; somos=we are; amigos=friends; duele=hurts; estoy=I am; entiendo=I understand; gusta=pleases (I like); este=this`,
  },
  fr: {
    words: `six; sept; huit; neuf; onze; douze; zéro; vingt; trente; cinquante; cent; mille;
      heure; minute; et demie; et quart; midi; minuit; après-midi; maintenant; tôt; tard; toujours; jamais;
      qui; quoi; où; quand; pourquoi; comment; combien; quel; parce que; peut-être; excusez-moi; désolé;
      je; tu; il; elle; nous; ils; homme; femme; garçon; fille; bébé; personne;
      tête; œil; oreille; bouche; main; pied; malade; douleur; médecin; médicament; fatigué; fièvre;
      parler; écrire; dormir; acheter; venir; ouvrir; savoir; comprendre; aimer; avoir besoin; aider; attendre;
      bon; mauvais; nouveau; vieux; facile; difficile; heureux; triste; beau; laid; rapide; lent`,
    sentences: `
      J'ai vingt ans.
      Une année a douze mois.
      Quelle heure est-il?
      Il est trois heures et demie.
      Qu'est-ce que c'est?
      Quand est ton anniversaire?
      Nous sommes amis.
      Elle est ma sœur.
      J'ai mal à la tête.
      Je suis fatigué.
      Je ne comprends pas.
      J'aime la musique.
      Ce livre est très bon.
      Je suis heureux aujourd'hui.`,
    grammar: [
      { title: 'vingt et un', meaning: [`building numbers`, `formar números`], about: [`Join tens and ones with a hyphen: vingt-deux, trente-cinq; for one, use et: vingt et un. Age uses avoir: j'ai vingt ans, "I have twenty years".`, `Decenas y unidades se unen con guion: vingt-deux, trente-cinq; con uno se usa et: vingt et un. La edad se dice con avoir: j'ai vingt ans.`], tip: [`Age: j'ai + number + ans.`, `Edad: j'ai + número + ans.`], examples: [9, 10], fill: [9, 'ans', 'années', 'heures'] },
      { title: 'trois heures et demie', meaning: [`telling the time`, `decir la hora`], about: [`Time is il est + number + heures: il est trois heures. Add et quart, et demie, or moins le quart for quarter to. Midi and minuit need no heures.`, `La hora es il est + número + heures: il est trois heures. Se añade et quart, et demie o moins le quart. Midi y minuit van sin heures.`], tip: [`il est + number + heures.`, `il est + número + heures.`], examples: [11, 12], fill: [12, 'demie', 'quart', 'demi'] },
      { title: 'Quand? Où?', meaning: [`asking questions`, `hacer preguntas`], about: [`Put the question word first: Quand est ton anniversaire? Qu'est-ce que c'est? means "What is it?". In speech you can also just raise your voice: Tu viens?`, `La palabra interrogativa va primero: Quand est ton anniversaire? Qu'est-ce que c'est? significa "¿Qué es?". Al hablar basta con subir la entonación: Tu viens?`], tip: [`question word + verb + subject?`, `palabra interrogativa + verbo + sujeto?`], examples: [13, 14], fill: [14, 'Quand', 'Où', 'Qui'] },
      { title: 'je, tu, nous', meaning: [`subject pronouns`, `pronombres personales`], about: [`French always needs the pronoun: nous sommes amis, elle est ma sœur. Use vous for several people or someone you don't know well.`, `En francés el pronombre es obligatorio: nous sommes amis, elle est ma sœur. Vous se usa para varias personas o para hablar de usted.`], tip: [`je suis, tu es, il/elle est, nous sommes.`, `je suis, tu es, il/elle est, nous sommes.`], examples: [15, 16], fill: [15, 'sommes', 'êtes', 'sont'] },
      { title: `j'ai mal à`, meaning: [`it hurts`, `me duele`], about: [`Say what hurts with avoir mal à: j'ai mal à la tête, "I have pain at the head". À + le becomes au: j'ai mal au pied.`, `Para decir qué duele se usa avoir mal à: j'ai mal à la tête. À + le se convierte en au: j'ai mal au pied.`], tip: [`j'ai mal à la / au + body part.`, `j'ai mal à la / au + parte del cuerpo.`], examples: [17, 18], fill: [17, 'mal', 'mauvais', 'malade'] },
      { title: 'ne … pas', meaning: [`saying no`, `la negación`], about: [`Put ne before the verb and pas after it: je ne comprends pas. In everyday speech people often drop ne: je comprends pas.`, `Se pone ne delante del verbo y pas detrás: je ne comprends pas. Al hablar se suele omitir ne: je comprends pas.`], tip: [`ne + verb + pas.`, `ne + verbo + pas.`], examples: [19, 20], fill: [19, 'pas', 'non', 'rien'] },
      { title: 'très bon', meaning: [`describing things`, `describir cosas`], about: [`Most adjectives come after the noun and agree with it, but a few short ones come first: un bon livre, un nouveau livre, une belle maison. Très makes them stronger: très bon.`, `La mayoría de los adjetivos van detrás y concuerdan con el sustantivo, pero algunos cortos van delante: un bon livre, une belle maison. Très los refuerza: très bon.`], tip: [`très + adjective.`, `très + adjetivo.`], examples: [21, 22], fill: [21, 'très', 'beaucoup', 'trop'] },
    ],
    gloss: `ans=years; une=a, one; année=year; a=has; mois=months; quelle=what, which; est-il=is it; est=is; trois=three; heures=hours, o'clock; et=and; demie=half; qu'est-ce=what is it; que=that, what; ton=your; sommes=are (we); amis=friends; elle=she; ma=my; sœur=sister; mal=pain, hurt; à=to, at; la=the; tête=head; je=I; suis=am; ne=not; comprends=understand; pas=not; aime=like, love; j'aime=I like; musique=music; ce=this; très=very; bon=good`,
  },
  de: {
    words: `sechs; sieben; acht; neun; elf; zwölf; null; zwanzig; dreißig; fünfzig; hundert; tausend;
      Stunde; Minute; halb; Viertel nach; Mittag; Mitternacht; Nachmittag; jetzt; früh; spät; immer; nie;
      wer; was; wo; wann; warum; wie; wie viel; welcher; weil; vielleicht; Entschuldigung; es tut mir leid;
      ich; du; er; sie; wir; sie; Mann; Frau; Junge; Mädchen; Baby; Person;
      Kopf; Auge; Ohr; Mund; Hand; Fuß; krank; Schmerz; Arzt; Medikament; müde; Fieber;
      sprechen; schreiben; schlafen; kaufen; kommen; öffnen; wissen; verstehen; mögen; brauchen; helfen; warten;
      gut; schlecht; neu; alt; einfach; schwierig; glücklich; traurig; schön; hässlich; schnell; langsam`,
    sentences: `
      Ich bin zwanzig Jahre alt.
      Ein Jahr hat zwölf Monate.
      Wie spät ist es?
      Es ist halb vier.
      Was ist das?
      Wann hast du Geburtstag?
      Wir sind Freunde.
      Sie ist meine Schwester.
      Mein Kopf tut weh.
      Ich bin müde.
      Ich verstehe nicht.
      Ich mag Musik.
      Dieses Buch ist sehr gut.
      Ich bin heute glücklich.`,
    grammar: [
      { title: 'einundzwanzig', meaning: [`building numbers`, `formar números`], about: [`German says the ones before the tens, joined with und: einundzwanzig is "one-and-twenty", 21. Age uses sein: Ich bin zwanzig Jahre alt.`, `El alemán dice las unidades antes que las decenas, unidas con und: einundzwanzig es "uno y veinte", 21. La edad se dice con sein: Ich bin zwanzig Jahre alt.`], tip: [`ones + und + tens: fünfundfünfzig = 55.`, `unidades + und + decenas: fünfundfünfzig = 55.`], examples: [9, 10], fill: [9, 'bin', 'habe', 'ist'] },
      { title: 'halb vier', meaning: [`telling the time`, `decir la hora`], about: [`Careful: halb points to the next hour, so halb vier is 3:30, "half to four". Say Viertel nach drei for 3:15 and Viertel vor vier for 3:45. Ask Wie spät ist es?`, `Cuidado: halb apunta a la hora siguiente, así que halb vier son las 3:30, "media hacia las cuatro". Viertel nach drei son las 3:15 y Viertel vor vier las 3:45. Se pregunta Wie spät ist es?`], tip: [`halb vier = 3:30, not 4:30.`, `halb vier = 3:30, no 4:30.`], examples: [11, 12], fill: [12, 'halb', 'Viertel', 'Uhr'] },
      { title: 'Wann? Wo? Was?', meaning: [`asking questions`, `hacer preguntas`], about: [`Question words start with w: wer, was, wo, wann, warum, wie. The verb comes right after: Wann hast du Geburtstag? Yes or no questions start with the verb: Bist du müde?`, `Las palabras interrogativas empiezan por w: wer, was, wo, wann, warum, wie. El verbo va justo después: Wann hast du Geburtstag? Las preguntas de sí o no empiezan por el verbo: Bist du müde?`], tip: [`W-word + verb + subject?`, `palabra con W + verbo + sujeto?`], examples: [13, 14], fill: [14, 'Wann', 'Wo', 'Wer'] },
      { title: 'ich, du, wir', meaning: [`subject pronouns`, `pronombres personales`], about: [`German always needs the pronoun: wir sind Freunde. Sie has three meanings: she, they, and, with a capital, polite you. The verb tells them apart: sie ist (she is), sie sind (they are).`, `En alemán el pronombre es obligatorio: wir sind Freunde. Sie tiene tres significados: ella, ellos y, con mayúscula, usted. El verbo los distingue: sie ist (ella es), sie sind (ellos son).`], tip: [`ich bin, du bist, er/sie ist, wir sind.`, `ich bin, du bist, er/sie ist, wir sind.`], examples: [15, 16], fill: [15, 'sind', 'seid', 'bin'] },
      { title: 'tut weh', meaning: [`it hurts`, `me duele`], about: [`Say what hurts with tut weh: Mein Kopf tut weh. For several things use tun weh: Meine Füße tun weh. You can also say Ich habe Kopfschmerzen.`, `Lo que duele se dice con tut weh: Mein Kopf tut weh. Si son varias cosas, tun weh: Meine Füße tun weh. También se dice Ich habe Kopfschmerzen.`], tip: [`Mein … tut weh.`, `Mein … tut weh = me duele …`], examples: [17, 18], fill: [17, 'tut', 'macht', 'hat'] },
      { title: 'nicht und kein', meaning: [`saying no`, `la negación`], about: [`Nicht makes a verb or adjective negative and usually comes after the verb: Ich verstehe nicht. Before a noun with ein, use kein: Ich habe kein Geld.`, `Nicht niega un verbo o un adjetivo y suele ir detrás del verbo: Ich verstehe nicht. Delante de un sustantivo con ein se usa kein: Ich habe kein Geld.`], tip: [`nicht for verbs, kein for nouns.`, `nicht para verbos, kein para sustantivos.`], examples: [19, 20], fill: [19, 'nicht', 'kein', 'nein'] },
      { title: 'sehr gut', meaning: [`describing things`, `describir cosas`], about: [`After sein an adjective has no ending: Das Buch ist gut. Before a noun it takes one: ein gutes Buch. Sehr makes it stronger: sehr gut.`, `Después de sein el adjetivo no lleva terminación: Das Buch ist gut. Delante del sustantivo sí: ein gutes Buch. Sehr lo refuerza: sehr gut.`], tip: [`sehr + adjective.`, `sehr + adjetivo.`], examples: [21, 22], fill: [21, 'sehr', 'viel', 'mehr'] },
    ],
    gloss: `bin=am; Jahre=years; alt=old; ein=a, one; hat=has; Monate=months; wie=how; spät=late; es=it; halb=half; vier=four; was=what; das=that, the; wann=when; hast=have; du=you; sind=are; Freunde=friends; sie=she, they; meine=my; Schwester=sister; mein=my; tut=does; weh=sore, hurting; verstehe=understand; nicht=not; mag=like; Musik=music; dieses=this; Buch=book; sehr=very; heute=today`,
  },
  it: {
    words: `sei; sette; otto; nove; undici; dodici; zero; venti; trenta; cinquanta; cento; mille;
      ora; minuto; e mezza; e un quarto; mezzogiorno; mezzanotte; pomeriggio; adesso; presto; tardi; sempre; mai;
      chi; che cosa; dove; quando; perché; come; quanto; quale; poiché; forse; scusi; mi dispiace;
      io; tu; lui; lei; noi; loro; uomo; donna; ragazzo; ragazza; neonato; persona;
      testa; occhio; orecchio; bocca; mano; piede; malato; dolore; medico; medicina; stanco; febbre;
      parlare; scrivere; dormire; comprare; venire; aprire; sapere; capire; piacere; avere bisogno; aiutare; aspettare;
      buono; cattivo; nuovo; vecchio; facile; difficile; felice; triste; bello; brutto; veloce; lento`,
    sentences: `
      Ho venti anni.
      Un anno ha dodici mesi.
      Che ore sono?
      Sono le tre e mezza.
      Che cos'è questo?
      Quando è il tuo compleanno?
      Siamo amici.
      Lei è mia sorella.
      Mi fa male la testa.
      Sono stanco.
      Non capisco.
      Mi piace la musica.
      Questo libro è molto buono.
      Oggi sono felice.`,
    grammar: [
      { title: 'ventuno', meaning: [`building numbers`, `formar números`], about: [`Tens and ones are written as one word: ventidue, trentacinque. Before uno and otto the ten drops its last vowel: ventuno, ventotto. Age uses avere: ho venti anni.`, `Decenas y unidades se escriben juntas: ventidue, trentacinque. Delante de uno y otto la decena pierde la vocal: ventuno, ventotto. La edad se dice con avere: ho venti anni.`], tip: [`Age: ho + number + anni.`, `Edad: ho + número + anni.`], examples: [9, 10], fill: [9, 'Ho', 'Sono', 'È'] },
      { title: 'Che ore sono?', meaning: [`telling the time`, `decir la hora`], about: [`Hours are plural, sono le: sono le tre. Only one o'clock is singular: è l'una. Add e mezza for half past and e un quarto for quarter past.`, `Las horas van en plural, sono le: sono le tre. Solo la una es singular: è l'una. Se añade e mezza para la media y e un quarto para el cuarto.`], tip: [`sono le + hour, but è l'una.`, `sono le + hora, pero è l'una.`], examples: [11, 12], fill: [12, 'mezza', 'mezzo', 'quarto'] },
      { title: 'Quando? Dove?', meaning: [`asking questions`, `hacer preguntas`], about: [`Put the question word first: Quando è il tuo compleanno? For yes or no questions just raise your voice; the words stay the same: Sei stanco? Perché means both "why" and "because".`, `La palabra interrogativa va primero: Quando è il tuo compleanno? En las preguntas de sí o no basta con la entonación: Sei stanco? Perché significa "por qué" y también "porque".`], tip: [`perché? = why?, perché = because.`, `perché? = ¿por qué?, perché = porque.`], examples: [13, 14], fill: [14, 'Quando', 'Dove', 'Chi'] },
      { title: 'io, tu, noi', meaning: [`subject pronouns`, `pronombres personales`], about: [`The verb shows the person, so pronouns are often left out: siamo amici. Use them to stress or make things clear: lei è mia sorella. Lei with a capital is also polite "you".`, `El verbo indica la persona, así que el pronombre suele omitirse: siamo amici. Se usa para insistir o aclarar: lei è mia sorella. Lei con mayúscula es también "usted".`], tip: [`sono, sei, è, siamo, siete, sono.`, `sono, sei, è, siamo, siete, sono.`], examples: [15, 16], fill: [15, 'Siamo', 'Sono', 'Siete'] },
      { title: 'mi fa male', meaning: [`it hurts`, `me duele`], about: [`Say what hurts with mi fa male and the body part with la or il: mi fa male la testa. For two or more: mi fanno male i piedi.`, `Lo que duele se dice con mi fa male y la parte del cuerpo con la o il: mi fa male la testa. En plural: mi fanno male i piedi.`], tip: [`mi fa male + la/il + body part.`, `mi fa male + la/il + parte del cuerpo.`], examples: [17, 18], fill: [17, 'fa', 'fai', 'fanno'] },
      { title: 'non + verb', meaning: [`saying no`, `la negación`], about: [`Put non right before the verb: non capisco. With mai, non stays: non mangio mai carne, "I never eat meat".`, `Se pone non justo delante del verbo: non capisco. Con mai, non se mantiene: non mangio mai carne.`], tip: [`non + verb.`, `non + verbo.`], examples: [19, 20], fill: [19, 'Non', 'No', 'Né'] },
      { title: 'molto buono', meaning: [`describing things`, `describir cosas`], about: [`Adjectives agree with the noun: un libro buono, una casa buona. Molto makes them stronger: molto buono. Bello and buono often go before the noun: un bel libro.`, `Los adjetivos concuerdan con el sustantivo: un libro buono, una casa buona. Molto los refuerza: molto buono. Bello y buono suelen ir delante: un bel libro.`], tip: [`molto + adjective.`, `molto + adjetivo.`], examples: [21, 22], fill: [21, 'molto', 'molti', 'più'] },
    ],
    gloss: `ho=I have; anni=years; un=a, one; ha=has; mesi=months; che=what; ore=hours; sono=are, I am; le=the; tre=three; e=and; mezza=half; cos'è=what is; questo=this; tuo=your; siamo=we are; amici=friends; mia=my; sorella=sister; mi=me, to me; male=pain, badly; non=not; capisco=I understand; piace=pleases (I like); musica=music; libro=book; molto=very`,
  },
  pt: {
    words: `seis; sete; oito; nove; onze; doze; zero; vinte; trinta; cinquenta; cem; mil;
      hora; minuto; e meia; e quinze; meio-dia; meia-noite; a tarde; agora; cedo; tarde; sempre; nunca;
      quem; o que; onde; quando; por que; como; quanto; qual; porque; talvez; com licença; desculpe;
      eu; você; ele; ela; nós; eles; homem; mulher; menino; menina; bebê; pessoa;
      cabeça; olho; orelha; boca; mão; pé; doente; dor; médico; remédio; cansado; febre;
      falar; escrever; dormir; comprar; vir; abrir; saber; entender; gostar; precisar; ajudar; esperar;
      bom; ruim; novo; velho; fácil; difícil; feliz; triste; bonito; feio; rápido; lento`,
    sentences: `
      Tenho vinte anos.
      Um ano tem doze meses.
      Que horas são?
      São três e meia.
      O que é isto?
      Quando é o seu aniversário?
      Nós somos amigos.
      Ela é minha irmã.
      Estou com dor de cabeça.
      Estou cansado.
      Não entendo.
      Gosto de música.
      Este livro é muito bom.
      Hoje estou feliz.`,
    grammar: [
      { title: 'vinte e um', meaning: [`building numbers`, `formar números`], about: [`Join every part of a number with e: vinte e um, cento e cinquenta. Cem is exactly 100; above it say cento: cento e um. Age uses ter: tenho vinte anos.`, `Todas las partes de un número se unen con e: vinte e um, cento e cinquenta. Cem es exactamente 100; a partir de ahí se dice cento: cento e um. La edad se dice con ter: tenho vinte anos.`], tip: [`Age: tenho + number + anos.`, `Edad: tenho + número + anos.`], examples: [9, 10], fill: [9, 'Tenho', 'Sou', 'Estou'] },
      { title: 'Que horas são?', meaning: [`telling the time`, `decir la hora`], about: [`Say são + the hour: são três horas. One o'clock is singular: é uma hora. Add e meia for half past and e quinze for quarter past.`, `Se dice são + la hora: são três horas. La una va en singular: é uma hora. Se añade e meia para la media y e quinze para el cuarto.`], tip: [`são três e meia = 3:30.`, `são três e meia = 3:30.`], examples: [11, 12], fill: [12, 'meia', 'meio', 'quinze'] },
      { title: 'Quando? Onde?', meaning: [`asking questions`, `hacer preguntas`], about: [`Put the question word first: Quando é o seu aniversário? Por que, as two words, asks "why"; porque, as one, answers "because". Yes or no questions keep the normal word order.`, `La palabra interrogativa va primero: Quando é o seu aniversário? Por que, separado, pregunta "por qué"; porque, junto, responde "porque". Las preguntas de sí o no mantienen el orden normal.`], tip: [`por que? = why?, porque = because.`, `por que? = ¿por qué?, porque = porque.`], examples: [13, 14], fill: [14, 'Quando', 'Onde', 'Quem'] },
      { title: 'eu, você, nós', meaning: [`subject pronouns`, `pronombres personales`], about: [`In Brazil você is the normal word for "you", and it takes the same verb form as ele and ela: você é, ela é. Pronouns are usually said: nós somos amigos.`, `En Brasil você es la forma normal de "tú", y lleva el mismo verbo que ele y ela: você é, ela é. Los pronombres se suelen decir: nós somos amigos.`], tip: [`eu sou, você é, ele/ela é, nós somos.`, `eu sou, você é, ele/ela é, nós somos.`], examples: [15, 16], fill: [15, 'somos', 'são', 'sou'] },
      { title: 'dor de cabeça', meaning: [`it hurts`, `me duele`], about: [`Say estou com dor de + body part: estou com dor de cabeça, "I have a headache". Or use doer: minha cabeça dói.`, `Se dice estou com dor de + parte del cuerpo: estou com dor de cabeça. O con doer: minha cabeça dói.`], tip: [`estou com dor de + body part.`, `estou com dor de + parte del cuerpo.`], examples: [17, 18], fill: [17, 'dor', 'mal', 'doente'] },
      { title: 'não + verb', meaning: [`saying no`, `la negación`], about: [`Put não right before the verb: não entendo. In Brazil people often add another não at the end for emphasis: não entendo, não.`, `Se pone não justo delante del verbo: não entendo. En Brasil se suele añadir otro não al final para enfatizar: não entendo, não.`], tip: [`não + verb.`, `não + verbo.`], examples: [19, 20], fill: [19, 'Não', 'Nem', 'Nunca'] },
      { title: 'muito bom', meaning: [`describing things`, `describir cosas`], about: [`Adjectives agree with the noun: o livro bom, a casa boa. Muito makes them stronger: muito bom. Use estar for how you feel now: estou cansado, estou feliz.`, `Los adjetivos concuerdan con el sustantivo: o livro bom, a casa boa. Muito los refuerza: muito bom. Se usa estar para cómo te sientes ahora: estou cansado.`], tip: [`muito + adjective.`, `muito + adjetivo.`], examples: [21, 22], fill: [21, 'muito', 'muitos', 'mais'] },
    ],
    gloss: `e=and; tenho=I have; anos=years; um=a, one; tem=has; meses=months; que=what; horas=hours; são=are; três=three; meia=half; o=the; isto=this; seu=your; somos=we are; amigos=friends; minha=my; irmã=sister; com=with; estou=I am; não=not; entendo=I understand; gosto=I like; música=music; este=this; livro=book; muito=very`,
  },
  ko: {
    words: `여섯|yeoseot; 일곱|ilgop; 여덟|yeodeol; 아홉|ahop; 열하나|yeolhana; 열둘|yeoldul; 영|yeong; 스물|seumul; 서른|seoreun; 쉰|swin; 백|baek; 천|cheon;
      시간|sigan; 분|bun; 반|ban; 십오 분|sibo bun; 정오|jeongo; 자정|jajeong; 오후|ohu; 지금|jigeum; 일찍|iljjik; 늦게|neutge; 항상|hangsang; 절대|jeoldae;
      누구|nugu; 뭐|mwo; 어디|eodi; 언제|eonje; 왜|wae; 어떻게|eotteoke; 얼마|eolma; 어느|eoneu; 왜냐하면|waenyahamyeon; 아마|ama; 실례합니다|sillyehamnida; 미안해요|mianhaeyo;
      저|jeo; 당신|dangsin; 그|geu; 그녀|geunyeo; 우리|uri; 그들|geudeul; 남자|namja; 여자|yeoja; 소년|sonyeon; 소녀|sonyeo; 아기|agi; 사람|saram;
      머리|meori; 눈|nun; 귀|gwi; 입|ip; 손|son; 발|bal; 아파요|apayo; 통증|tongjeung; 의사|uisa; 약|yak; 피곤해요|pigonhaeyo; 열이 나요|yeori nayo;
      말하다|malhada; 쓰다|sseuda; 자다|jada; 사다|sada; 오다|oda; 열다|yeolda; 알다|alda; 이해하다|ihaehada; 좋아하다|joahada; 필요하다|piryohada; 돕다|dopda; 기다리다|gidarida;
      좋아요|joayo; 나빠요|nappayo; 새로워요|saerowoyo; 오래됐어요|oraedwaesseoyo; 쉬워요|swiwoyo; 어려워요|eoryeowoyo; 행복해요|haengbokaeyo; 슬퍼요|seulpeoyo; 예뻐요|yeppeoyo; 못생겼어요|motsaenggyeosseoyo; 빨라요|ppallayo; 느려요|neuryeoyo`,
    sentences: `
      저는|jeoneun 스무|seumu 살이에요|sarieyo.
      일|il 년은|nyeoneun 열두|yeoldu 달이에요|darieyo.
      지금 몇|myeot 시예요|siyeyo?
      세|se 시|si 반이에요|banieyo.
      이게|ige 뭐예요?
      생일이|saengiri 언제예요|eonjeyeyo?
      우리는|urineun 친구예요|chinguyeyo.
      그녀는|geunyeoneun 제 여동생이에요|yeodongsaengieyo.
      머리가|meoriga 아파요.
      피곤해요.
      이해|ihae 못|mot 해요|haeyo.
      음악을|eumageul 좋아해요|joahaeyo.
      이|i 책은|chaegeun 아주|aju 좋아요.
      오늘 행복해요.`,
    grammar: [
      { title: '스물, 이십', meaning: [`two sets of numbers`, `dos series de números`], about: [`Korean has two sets of numbers. Native ones (하나, 둘, 스물) count things and age: 스무 살, "twenty years old". Sino-Korean ones (일, 이, 이십, 백) are for dates, minutes, money and anything over 99.`, `El coreano tiene dos series de números. Los nativos (하나, 둘, 스물) cuentan cosas y la edad: 스무 살, "veinte años". Los sinocoreanos (일, 이, 이십, 백) sirven para fechas, minutos, dinero y todo lo que pase de 99.`], tip: [`Age: native number + 살.`, `Edad: número nativo + 살.`], examples: [9, 10], fill: [9, '살이에요', '시예요', '분이에요'] },
      { title: '세 시 반', meaning: [`telling the time`, `decir la hora`], about: [`Hours use native numbers with 시: 세 시, three o'clock. Minutes use Sino-Korean numbers with 분: 십 분, ten minutes. Half past is 반: 세 시 반.`, `Las horas usan números nativos con 시: 세 시, las tres. Los minutos usan números sinocoreanos con 분: 십 분, diez minutos. Y media es 반: 세 시 반.`], tip: [`native number + 시, Sino-Korean number + 분.`, `número nativo + 시, número sinocoreano + 분.`], examples: [11, 12], fill: [12, '반이에요', '분이에요', '시간이에요'] },
      { title: '언제예요?', meaning: [`asking questions`, `hacer preguntas`], about: [`The question word goes where the answer would be, usually just before the verb: 생일이 언제예요? Questions end like statements, with a rising voice.`, `La palabra interrogativa va donde iría la respuesta, normalmente justo antes del verbo: 생일이 언제예요? Las preguntas terminan como las afirmaciones, con entonación ascendente.`], tip: [`Put the question word where the answer goes.`, `La palabra interrogativa va donde iría la respuesta.`], examples: [13, 14], fill: [14, '언제예요', '어디예요', '누구예요'] },
      { title: '저, 우리', meaning: [`saying I and we`, `decir yo y nosotros`], about: [`Koreans often leave out "I" and "you" when it's clear. 저 is the polite "I", and 제 the polite "my". Instead of 당신, people use the person's name or title.`, `En coreano se suele omitir "yo" y "tú" cuando está claro. 저 es el "yo" cortés y 제 el "mi" cortés. En lugar de 당신 se usa el nombre o el cargo de la persona.`], tip: [`저 = I, 제 = my, 우리 = we.`, `저 = yo, 제 = mi, 우리 = nosotros.`], examples: [15, 16], fill: [15, '우리는', '저는', '그는'] },
      { title: '머리가 아파요', meaning: [`it hurts`, `me duele`], about: [`Say the body part with 이 or 가 and then 아파요, "hurts": 머리가 아파요, "my head hurts". 아파요 on its own means "I'm ill".`, `Se dice la parte del cuerpo con 이 o 가 y luego 아파요, "duele": 머리가 아파요, "me duele la cabeza". 아파요 solo significa "estoy enfermo".`], tip: [`body part + 이/가 + 아파요.`, `parte del cuerpo + 이/가 + 아파요.`], examples: [17, 18], fill: [17, '아파요', '좋아요', '피곤해요'] },
      { title: '안, 못', meaning: [`saying no`, `la negación`], about: [`Put 안 before a verb for "don't" and 못 for "can't": 안 가요, "I don't go"; 이해 못 해요, "I can't understand". With 하다 verbs, 못 goes just before 해요.`, `Pon 안 delante del verbo para "no" y 못 para "no poder": 안 가요, "no voy"; 이해 못 해요, "no entiendo". Con los verbos en 하다, 못 va justo delante de 해요.`], tip: [`안 = not, 못 = cannot.`, `안 = no, 못 = no poder.`], examples: [19, 20], fill: [19, '못', '안', '왜'] },
      { title: '아주 좋아요', meaning: [`describing things`, `describir cosas`], about: [`Korean adjectives work like verbs, so they need no "is": 좋아요, "it's good". Make them stronger with 아주 or 정말: 아주 좋아요.`, `En coreano los adjetivos funcionan como verbos y no necesitan "ser": 좋아요, "es bueno". Se refuerzan con 아주 o 정말: 아주 좋아요.`], tip: [`아주 + adjective.`, `아주 + adjetivo.`], examples: [21, 22], fill: [21, '아주', '많이', '더'] },
    ],
    gloss: `저는|jeoneun=I (as the topic); 스무|seumu=twenty (before a counter); 살이에요|sarieyo=is ... years old; 일|il=one; 년은|nyeoneun=year (as the topic); 열두|yeoldu=twelve (before a counter); 달이에요|darieyo=is ... months; 몇|myeot=how many, what; 시예요|siyeyo=o'clock is it; 세|se=three (before a counter); 시|si=o'clock; 반이에요|banieyo=it is half past; 이게|ige=this (as the subject); 뭐예요|mwoyeyo=what is it; 생일이|saengiri=birthday (as the subject); 언제예요|eonjeyeyo=when is it; 우리는|urineun=we (as the topic); 친구예요|chinguyeyo=are friends; 그녀는|geunyeoneun=she (as the topic); 여동생이에요|yeodongsaengieyo=is my younger sister; 머리가|meoriga=head (as the subject); 이해|ihae=understanding; 못|mot=cannot; 해요|haeyo=do; 음악을|eumageul=music (as the object); 좋아해요|joahaeyo=I like; 이|i=this; 책은|chaegeun=book (as the topic); 아주|aju=very`,
  },
  zh: {
    words: `六|liù; 七|qī; 八|bā; 九|jiǔ; 十一|shíyī; 十二|shí'èr; 零|líng; 二十|èrshí; 三十|sānshí; 五十|wǔshí; 一百|yìbǎi; 一千|yìqiān;
      小时|xiǎoshí; 分钟|fēnzhōng; 半|bàn; 一刻|yí kè; 中午|zhōngwǔ; 半夜|bànyè; 下午|xiàwǔ; 现在|xiànzài; 早|zǎo; 晚|wǎn; 总是|zǒngshì; 从不|cóngbù;
      谁|shéi; 什么|shénme; 哪里|nǎlǐ; 什么时候|shénme shíhou; 为什么|wèishénme; 怎么|zěnme; 多少|duōshao; 哪个|nǎge; 因为|yīnwèi; 也许|yěxǔ; 劳驾|láojià; 对不起|duìbuqǐ;
      我|wǒ; 你|nǐ; 他|tā; 她|tā; 我们|wǒmen; 他们|tāmen; 男人|nánrén; 女人|nǚrén; 男孩|nánhái; 女孩|nǚhái; 婴儿|yīng'ér; 人|rén;
      头|tóu; 眼睛|yǎnjing; 耳朵|ěrduo; 嘴|zuǐ; 手|shǒu; 脚|jiǎo; 生病|shēngbìng; 疼|téng; 医生|yīshēng; 药|yào; 累|lèi; 发烧|fāshāo;
      说|shuō; 写|xiě; 睡觉|shuìjiào; 买|mǎi; 来|lái; 开|kāi; 知道|zhīdào; 懂|dǒng; 喜欢|xǐhuan; 需要|xūyào; 帮助|bāngzhù; 等|děng;
      好|hǎo; 坏|huài; 新|xīn; 旧|jiù; 容易|róngyì; 难|nán; 高兴|gāoxìng; 难过|nánguò; 漂亮|piàoliang; 丑|chǒu; 快|kuài; 慢|màn`,
    sentences: `
      我 二十 岁|suì。
      一年 有 十二 个|gè 月。
      现在 几|jǐ 点|diǎn？
      现在 三 点 半。
      这|zhè 是 什么？
      你的 生日 是 什么时候？
      我们 是 朋友。
      她 是 我的 姐姐。
      我 头 疼。
      我 很 累。
      我 不 懂。
      我 喜欢 音乐|yīnyuè。
      这 本|běn 书 很 好。
      我 今天 很 高兴。`,
    grammar: [
      { title: '二十一', meaning: [`building numbers`, `formar números`], about: [`Numbers are built like sums: 二十 is "two tens", 二十一 is 21, 九十九 is 99. Age uses 岁 with no verb: 我二十岁, "I am twenty".`, `Los números se forman como sumas: 二十 es "dos dieces", 二十一 es 21, 九十九 es 99. La edad usa 岁, sin verbo: 我二十岁, "tengo veinte años".`], tip: [`number + 岁 = years old.`, `número + 岁 = años de edad.`], examples: [9, 10], fill: [9, '岁', '年', '点'] },
      { title: '三点半', meaning: [`telling the time`, `decir la hora`], about: [`Say the hour with 点 and then the minutes: 三点, three o'clock; 三点半, half past three; 三点一刻, quarter past three. Ask 现在几点?`, `La hora se dice con 点 y luego los minutos: 三点, las tres; 三点半, las tres y media; 三点一刻, las tres y cuarto. Se pregunta 现在几点?`], tip: [`hour + 点 + 半 = half past.`, `hora + 点 + 半 = y media.`], examples: [11, 12], fill: [12, '半', '刻', '分'] },
      { title: '什么时候?', meaning: [`asking questions`, `hacer preguntas`], about: [`The question word goes where the answer would be: 你的生日是什么时候?, "your birthday is when?". For yes or no questions add 吗 at the end: 你累吗?`, `La palabra interrogativa va donde iría la respuesta: 你的生日是什么时候?, "¿tu cumpleaños es cuándo?". Para preguntas de sí o no se añade 吗 al final: 你累吗?`], tip: [`Word order stays the same; 吗 for yes or no.`, `El orden no cambia; 吗 para sí o no.`], examples: [13, 14], fill: [14, '什么时候', '哪里', '谁'] },
      { title: '我, 你, 他们', meaning: [`personal pronouns`, `pronombres personales`], about: [`Add 们 to make a pronoun plural: 我们, we; 他们, they. Add 的 for "my" or "your": 我的, 你的. 他 and 她 sound the same, tā.`, `Añade 们 para el plural: 我们, nosotros; 他们, ellos. Añade 的 para "mi" o "tu": 我的, 你的. 他 y 她 se pronuncian igual, tā.`], tip: [`pronoun + 们 = plural, + 的 = possessive.`, `pronombre + 们 = plural, + 的 = posesivo.`], examples: [15, 16], fill: [15, '我们', '你们', '他们'] },
      { title: '头疼', meaning: [`it hurts`, `me duele`], about: [`Say the body part and then 疼, "hurts": 我头疼, "my head hurts". 我生病了 means "I am ill".`, `Se dice la parte del cuerpo y luego 疼, "duele": 我头疼, "me duele la cabeza". 我生病了 significa "estoy enfermo".`], tip: [`body part + 疼.`, `parte del cuerpo + 疼.`], examples: [17, 18], fill: [17, '疼', '累', '药'] },
      { title: '不, 没', meaning: [`saying no`, `la negación`], about: [`Put 不 before a verb or adjective: 我不懂, "I don't understand". For "don't have" and for things that didn't happen, use 没: 我没有钱.`, `Se pone 不 delante del verbo o del adjetivo: 我不懂, "no entiendo". Para "no tener" y para lo que no pasó se usa 没: 我没有钱.`], tip: [`不 + verb; 没有 = don't have.`, `不 + verbo; 没有 = no tener.`], examples: [19, 20], fill: [19, '不', '没', '吗'] },
      { title: '很好', meaning: [`describing things`, `describir cosas`], about: [`Adjectives need no 是, "is": 这本书很好, "this book is good". 很 links the adjective; for a real "very" say 非常: 非常好.`, `Los adjetivos no necesitan 是: 这本书很好, "este libro es bueno". 很 une el adjetivo; para un "muy" de verdad se dice 非常: 非常好.`], tip: [`subject + 很 + adjective.`, `sujeto + 很 + adjetivo.`], examples: [21, 22], fill: [21, '很', '是', '的'] },
    ],
    gloss: `岁|suì=years old; 一年|yì nián=one year; 有|yǒu=has, have; 个|gè=(counting word); 几|jǐ=how many, what; 点|diǎn=o'clock; 三|sān=three; 这|zhè=this; 你的|nǐ de=your; 朋友|péngyou=friend; 姐姐|jiějie=older sister; 很|hěn=very; 不|bù=not; 音乐|yīnyuè=music; 本|běn=(counting word for books); 书|shū=book`,
  },
  ar: {
    words: `ستة|sitta; سبعة|sabʿa; ثمانية|thamāniya; تسعة|tisʿa; أحد عشر|aḥada ʿashar; اثنا عشر|ithnā ʿashar; صفر|ṣifr; عشرون|ʿishrūn; ثلاثون|thalāthūn; خمسون|khamsūn; مئة|miʾa; ألف|alf;
      ساعة|sāʿa; دقيقة|daqīqa; والنصف|wa-n-niṣf; والربع|wa-r-rubʿ; الظهر|aẓ-ẓuhr; منتصف الليل|muntaṣaf al-layl; بعد الظهر|baʿd aẓ-ẓuhr; الآن|al-ān; مبكراً|mubakkiran; متأخراً|mutaʾakhkhiran; دائماً|dāʾiman; أبداً|abadan;
      من|man; ماذا|mādhā; أين|ayna; متى|matā; لماذا|limādhā; كيف|kayfa; كم|kam; أي|ayy; لأن|li-anna; ربما|rubbamā; عذراً|ʿudhran; آسف|āsif;
      أنا|anā; أنت|anta; هو|huwa; هي|hiya; نحن|naḥnu; هم|hum; رجل|rajul; امرأة|imraʾa; ولد|walad; بنت|bint; رضيع|raḍīʿ; شخص|shakhṣ;
      رأس|raʾs; عين|ʿayn; أذن|udhun; فم|fam; يد|yad; قدم|qadam; مريض|marīḍ; ألم|alam; طبيب|ṭabīb; دواء|dawāʾ; متعب|mutʿab; حمى|ḥummā;
      يتكلم|yatakallam; يكتب|yaktub; ينام|yanām; يشتري|yashtarī; يأتي|yaʾtī; يفتح|yaftaḥ; يعرف|yaʿrif; يفهم|yafham; يحب|yuḥibb; يحتاج|yaḥtāj; يساعد|yusāʿid; ينتظر|yantaẓir;
      جيد|jayyid; سيئ|sayyiʾ; جديد|jadīd; قديم|qadīm; سهل|sahl; صعب|ṣaʿb; سعيد|saʿīd; حزين|ḥazīn; جميل|jamīl; قبيح|qabīḥ; سريع|sarīʿ; بطيء|baṭīʾ`,
    sentences: `
      عمري|ʿumrī عشرون سنة.
      في السنة|as-sana اثنا|ithnā عشر|ʿashar شهراً|shahran.
      كم الساعة|as-sāʿa؟
      الساعة الثالثة|ath-thālitha والنصف.
      ما|mā هذا|hādhā؟
      متى عيد ميلادك|mīlādik؟
      نحن أصدقاء|aṣdiqāʾ.
      هي أختي|ukhtī.
      رأسي|raʾsī يؤلمني|yuʾlimunī.
      أنا متعب.
      لا|lā أفهم|afham.
      أحب|uḥibb الموسيقى|al-mūsīqā.
      هذا الكتاب|al-kitāb جيد جداً|jiddan.
      أنا سعيد اليوم.`,
    grammar: [
      { title: 'عشرون', meaning: [`building numbers`, `formar números`], about: [`Tens end in -ūn: عشرون (20), ثلاثون (30). Ones come before tens, joined with و, "and": واحد وعشرون, "one and twenty", 21. Age uses عمري, "my age": عمري عشرون سنة.`, `Las decenas terminan en -ūn: عشرون (20), ثلاثون (30). Las unidades van antes que las decenas, unidas con و, "y": واحد وعشرون, "uno y veinte", 21. La edad se dice con عمري, "mi edad": عمري عشرون سنة.`], tip: [`one + و + ten: واحد وعشرون = 21.`, `unidad + و + decena: واحد وعشرون = 21.`], examples: [9, 10], fill: [9, 'عمري', 'اسمي', 'رأسي'] },
      { title: 'الساعة الثالثة', meaning: [`telling the time`, `decir la hora`], about: [`Time uses الساعة, "the hour", and an ordinal number: الساعة الثالثة, "three o'clock". Add والنصف for half past and والربع for quarter past. Ask كم الساعة؟`, `La hora usa الساعة, "la hora", y un ordinal: الساعة الثالثة, "las tres". Se añade والنصف para la media y والربع para el cuarto. Se pregunta كم الساعة؟`], tip: [`الساعة + ordinal + والنصف = half past.`, `الساعة + ordinal + والنصف = y media.`], examples: [11, 12], fill: [12, 'والنصف', 'والربع', 'الآن'] },
      { title: 'متى؟ أين؟', meaning: [`asking questions`, `hacer preguntas`], about: [`Put the question word first: متى عيد ميلادك؟, "when is your birthday?". Yes or no questions start with هل: هل أنت متعب؟ Arabic writes the question mark the other way round: ؟`, `La palabra interrogativa va primero: متى عيد ميلادك؟, "¿cuándo es tu cumpleaños?". Las preguntas de sí o no empiezan con هل: هل أنت متعب؟ El árabe escribe el signo de interrogación al revés: ؟`], tip: [`question word first; هل for yes or no.`, `palabra interrogativa primero; هل para sí o no.`], examples: [13, 14], fill: [14, 'متى', 'أين', 'كيف'] },
      { title: 'أنا، نحن', meaning: [`personal pronouns`, `pronombres personales`], about: [`Arabic needs no verb "to be" in the present: نحن أصدقاء, "we (are) friends"; هي أختي, "she (is) my sister". "My" is the ending ـي: أختي, my sister. أنت is "you" for a man and أنتِ for a woman.`, `El árabe no necesita el verbo "ser" en presente: نحن أصدقاء, "nosotros (somos) amigos"; هي أختي, "ella (es) mi hermana". "Mi" es la terminación ـي: أختي. أنت es "tú" para un hombre y أنتِ para una mujer.`], tip: [`pronoun + noun, with no "is".`, `pronombre + sustantivo, sin "ser".`], examples: [15, 16], fill: [15, 'نحن', 'هم', 'أنا'] },
      { title: 'رأسي يؤلمني', meaning: [`it hurts`, `me duele`], about: [`Say the body part with ـي, "my", and then يؤلمني, "hurts me": رأسي يؤلمني, "my head hurts". For a feminine part such as يد, say تؤلمني: يدي تؤلمني.`, `Se dice la parte del cuerpo con ـي, "mi", y luego يؤلمني, "me duele": رأسي يؤلمني. Con una parte femenina como يد se dice تؤلمني: يدي تؤلمني.`], tip: [`body part + ـي + يؤلمني.`, `parte del cuerpo + ـي + يؤلمني.`], examples: [17, 18], fill: [17, 'يؤلمني', 'يساعد', 'يحب'] },
      { title: 'لا + verb', meaning: [`saying no`, `la negación`], about: [`Put لا before a present verb: لا أفهم, "I don't understand". Sentences with no verb use ليس: أنا لست متعباً, "I am not tired".`, `Se pone لا delante de un verbo en presente: لا أفهم, "no entiendo". Las frases sin verbo usan ليس: أنا لست متعباً, "no estoy cansado".`], tip: [`لا + present verb.`, `لا + verbo en presente.`], examples: [19, 20], fill: [19, 'لا', 'هل', 'كم'] },
      { title: 'جيد جداً', meaning: [`describing things`, `describir cosas`], about: [`The adjective comes after the noun and agrees with it: كتاب جيد, "a good book". No word for "is" is needed: هذا الكتاب جيد. جداً, "very", comes after: جيد جداً.`, `El adjetivo va detrás del sustantivo y concuerda con él: كتاب جيد, "un buen libro". No hace falta "ser": هذا الكتاب جيد. جداً, "muy", va detrás: جيد جداً.`], tip: [`adjective + جداً = very …`, `adjetivo + جداً = muy …`], examples: [21, 22], fill: [21, 'جداً', 'كثير', 'أكثر'] },
    ],
    gloss: `عمري|ʿumrī=my age; السنة|as-sana=the year; اثنا|ithnā=two (in twelve); عشر|ʿashar=ten (in eleven to nineteen); شهراً|shahran=months; الساعة|as-sāʿa=the hour, the time; الثالثة|ath-thālitha=the third; ما|mā=what; هذا|hādhā=this; ميلادك|mīlādik=your birth; أصدقاء|aṣdiqāʾ=friends; أختي|ukhtī=my sister; رأسي|raʾsī=my head; يؤلمني|yuʾlimunī=hurts me; لا|lā=not, no; أفهم|afham=I understand; أحب|uḥibb=I love, I like; الموسيقى|al-mūsīqā=the music; الكتاب|al-kitāb=the book; جداً|jiddan=very`,
  },
  ja: {
    words: `六|ろく; 七|なな; 八|はち; 九|きゅう; 十一|じゅういち; 十二|じゅうに; ゼロ; 二十|にじゅう; 三十|さんじゅう; 五十|ごじゅう; 百|ひゃく; 千|せん;
      時間|じかん; 分|ふん; 半|はん; 十五分|じゅうごふん; 正午|しょうご; 真夜中|まよなか; 午後|ごご; 今|いま; 早く|はやく; 遅く|おそく; いつも; 決して|けっして;
      誰|だれ; 何|なに; どこ; いつ; どうして; どう; いくら; どれ; なぜなら; たぶん; すみません; ごめんなさい;
      私|わたし; あなた; 彼|かれ; 彼女|かのじょ; 私たち|わたしたち; 彼ら|かれら; 男|おとこ; 女|おんな; 男の子|おとこのこ; 女の子|おんなのこ; 赤ちゃん|あかちゃん; 人|ひと;
      頭|あたま; 目|め; 耳|みみ; 口|くち; 手|て; 足|あし; 病気|びょうき; 痛み|いたみ; 医者|いしゃ; 薬|くすり; 疲れた|つかれた; 熱|ねつ;
      話す|はなす; 書く|かく; 寝る|ねる; 買う|かう; 来る|くる; 開ける|あける; 知る|しる; 分かる|わかる; 好き|すき; 要る|いる; 手伝う|てつだう; 待つ|まつ;
      いい; 悪い|わるい; 新しい|あたらしい; 古い|ふるい; 簡単|かんたん; 難しい|むずかしい; 嬉しい|うれしい; 悲しい|かなしい; きれい; 醜い|みにくい; 速い|はやい; 遅い|おそい`,
    sentences: `
      私[わたし] は 二十歳[はたち] です 。
      一年[いちねん] は 十二か月[じゅうにかげつ] です 。
      今[いま] 何時[なんじ] です か 。
      三時半[さんじはん] です 。
      これ は 何[なん] です か 。
      誕生日[たんじょうび] は いつ です か 。
      私たち[わたしたち] は 友達[ともだち] です 。
      彼女[かのじょ] は 私[わたし] の 姉[あね] です 。
      頭[あたま] が 痛い[いたい] です 。
      疲れました[つかれました] 。
      分かりません[わかりません] 。
      音楽[おんがく] が 好き[すき] です 。
      この 本[ほん] は とても いい です 。
      今日[きょう] は 嬉しい[うれしい] です 。`,
    grammar: [
      { title: '二十歳', meaning: [`numbers and age`, `números y edad`], about: [`Numbers are built like sums: 二十 is "two tens", 二十一 is 21. Age uses 歳 (さい): 十九歳, nineteen years old. Twenty has its own word, 二十歳 (はたち).`, `Los números se forman como sumas: 二十 es "dos dieces", 二十一 es 21. La edad usa 歳 (さい): 十九歳, diecinueve años. Los veinte años tienen palabra propia: 二十歳 (はたち).`], tip: [`number + 歳 = years old.`, `número + 歳 = años de edad.`], examples: [9, 10], fill: { before: '私は', after: 'です。', options: ['二十歳', '二十分', '二十日'] } },
      { title: '三時半', meaning: [`telling the time`, `decir la hora`], about: [`Hours are a number plus 時 (じ): 三時, three o'clock. Minutes use 分 (ふん or ぷん): 十分 (じゅっぷん). Half past is 半: 三時半. Note that 四時 is よじ and 九時 is くじ.`, `Las horas son un número más 時 (じ): 三時, las tres. Los minutos usan 分 (ふん o ぷん): 十分 (じゅっぷん). Y media es 半: 三時半. Ojo: 四時 es よじ y 九時 es くじ.`], tip: [`number + 時 + 半 = half past.`, `número + 時 + 半 = y media.`], examples: [11, 12], fill: { before: '', after: 'です。', options: ['三時半', '三分半', '三時間'] } },
      { title: 'いつですか', meaning: [`asking questions`, `hacer preguntas`], about: [`Add か to the end to make a question: いつですか, "when is it?". The question word goes where the answer would be: 誕生日はいつですか.`, `Se añade か al final para preguntar: いつですか, "¿cuándo es?". La palabra interrogativa va donde iría la respuesta: 誕生日はいつですか.`], tip: [`sentence + か = question.`, `frase + か = pregunta.`], examples: [13, 14], fill: { before: '誕生日は', after: 'ですか。', options: ['いつ', 'どこ', '誰'] } },
      { title: '私, 彼女', meaning: [`personal pronouns`, `pronombres personales`], about: [`Japanese leaves out "I" and "you" whenever it can, and あなた can sound cold: use the person's name with さん instead. Add たち for the plural: 私たち, we.`, `El japonés omite "yo" y "tú" siempre que puede, y あなた puede sonar frío: mejor usar el nombre con さん. Se añade たち para el plural: 私たち, nosotros.`], tip: [`Use names, not あなた.`, `Usa nombres, no あなた.`], examples: [15, 16], fill: { before: '', after: 'は友達です。', options: ['私たち', 'あなた', '彼'] } },
      { title: '頭が痛い', meaning: [`it hurts`, `me duele`], about: [`Say the body part with が and then 痛い, "painful": 頭が痛いです, "my head hurts". No word for "my" is needed.`, `Se dice la parte del cuerpo con が y luego 痛い, "doloroso": 頭が痛いです, "me duele la cabeza". No hace falta "mi".`], tip: [`body part + が + 痛いです.`, `parte del cuerpo + が + 痛いです.`], examples: [17, 18], fill: { before: '頭が', after: 'です。', options: ['痛い', '痛く', '痛み'] } },
      { title: '〜ません', meaning: [`saying no`, `la negación`], about: [`Change ます to ません to say no: 分かります, "I understand"; 分かりません, "I don't understand". In the past it becomes ませんでした.`, `Cambia ます por ません para negar: 分かります, "entiendo"; 分かりません, "no entiendo". En pasado es ませんでした.`], tip: [`ます → ません.`, `ます → ません.`], examples: [19, 20], fill: { before: '', after: '。', options: ['分かりません', '分かります', '分かりました'] } },
      { title: 'とてもいい', meaning: [`describing things`, `describir cosas`], about: [`い-adjectives go before the noun or before です: いい本, この本はいいです. とても, "very", goes in front: とてもいい. 好き is a な-adjective and takes が: 音楽が好きです.`, `Los adjetivos en い van delante del sustantivo o de です: いい本, この本はいいです. とても, "muy", va delante: とてもいい. 好き es un adjetivo en な y lleva が: 音楽が好きです.`], tip: [`とても + adjective.`, `とても + adjetivo.`], examples: [21, 22], fill: { before: 'この本は', after: 'いいです。', options: ['とても', 'たくさん', 'もっと'] } },
    ],
    gloss: `二十歳|はたち=twenty years old; 一年|いちねん=one year; 十二か月|じゅうにかげつ=twelve months; 何時|なんじ=what time; 三時半|さんじはん=half past three; 何|なん=what; これ=this; 友達|ともだち=friend; 姉|あね=older sister; が=(marks the subject); 痛い|いたい=painful, it hurts; 疲れました|つかれました=I'm tired; 分かりません|わかりません=I don't understand; 音楽|おんがく=music; この=this; 本|ほん=book; とても=very`,
  },
};
