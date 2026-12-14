/**
 * The closed sets every learner needs early on, in every language: the days, the months, the seasons and weather,
 * colours and clothes. Built into src/data/essentials.json by scripts/build-essentials.mjs.
 *
 * As in the main course, every language lists the same 48 words and 8 sentences in the same order, so each list is also
 * the translation for people who read the app in that language. `text|reading` gives a reading where the script needs one.
 * Sentences: 1 Today is Monday. 2 I work on Monday. 3 My birthday is in May. 4 Today is the tenth of March.
 * 5 In winter it's cold. 6 It's raining today. 7 I'd like the red shirt. 8 My coat is black.
 * Japanese sentences are written as the Japanese course writes them: words apart, readings in brackets.
 */
export const UNITS = [
  { title: 'Days of the week', subtitle: 'Say which day it is', lessons: [['Days of the week', 7], ['The calendar', 6]] },
  { title: 'Months and dates', subtitle: 'Birthdays, dates and plans', lessons: [['January to June', 6], ['July to December', 6]] },
  { title: 'Seasons and weather', subtitle: 'Say what it is like outside', lessons: [['Seasons', 4], ['Weather', 7]] },
  { title: 'Colours and clothes', subtitle: 'Describe what you wear', lessons: [['Colours', 6], ['Clothes', 6]] },
];
export const POS = [...Array(7 + 6 + 12 + 4 + 5).fill('noun'), 'phrase', 'phrase', ...Array(6).fill('adjective'), ...Array(6).fill('noun')];
/** Word (from 0) → the sentence (from 1) that shows it in use. */
export const EXAMPLES = { 0: 1, 11: 3, 17: 3, 15: 4, 28: 5, 31: 6, 36: 7, 46: 8 };

export const LANGS = {
  en: {
    words: `Monday; Tuesday; Wednesday; Thursday; Friday; Saturday; Sunday;
      day; month; year; weekend; birthday; holidays;
      January; February; March; April; May; June; July; August; September; October; November; December;
      spring; summer; autumn; winter;
      weather; sun; rain; snow; wind; it's hot; it's cold;
      red; blue; green; yellow; black; white;
      shirt; trousers; shoes; dress; coat; hat`,
    sentences: `
      Today is Monday.
      I work on Monday.
      My birthday is in May.
      Today is the tenth of March.
      In winter it's cold.
      It's raining today.
      I'd like the red shirt.
      My coat is black.`,
    grammar: [
      { title: 'on Monday', meaning: ['on Monday', 'el lunes'], about: ['Use on with days: on Monday, on Friday. Days of the week always start with a capital letter.', 'Usa on con los días: on Monday, on Friday. En inglés los días de la semana siempre llevan mayúscula.'], tip: ['on + day: on Monday.', 'on + día: on Monday.'], examples: [1, 2], fill: [2, 'on', 'in', 'at'] },
      { title: 'in May', meaning: ['in May', 'en mayo'], about: ['Use in with months and seasons: in May, in winter. Dates use an ordinal number: the tenth of March. Months also start with a capital letter.', 'Usa in con los meses y las estaciones: in May, in winter. Las fechas llevan un número ordinal: the tenth of March. Los meses también van con mayúscula.'], tip: ['in + month: in May.', 'in + mes: in May.'], examples: [3, 4], fill: [3, 'in', 'on', 'at'] },
      { title: "it's cold", meaning: ["it's cold", 'hace frío'], about: ["Weather sentences start with it, which you can't leave out: it's cold, it's hot, it's raining.", "En inglés el tiempo se dice con it, que no se puede omitir: it's cold, it's hot, it's raining."], tip: ["it's + cold, hot or raining.", "it's + cold, hot o raining."], examples: [5, 6], fill: [5, "it's", 'is', 'its'] },
      { title: 'a red shirt', meaning: ['colours before the noun', 'el color va delante'], about: ['Colours go before the noun and never change: a red shirt, red shoes. After is they stand alone: my coat is black.', 'Los colores van delante del sustantivo y nunca cambian: a red shirt, red shoes. Después de is van solos: my coat is black.'], tip: ['Colour first, then the thing.', 'Primero el color, luego la cosa.'], examples: [7, 8], fill: [7, 'red', 'reds', 'redly'] },
    ],
    gloss: `today=hoy; is=es, está; I=yo; work=trabajo; on=en (con días); my=mi; in=en; the=el, la; tenth=décimo; of=de; it's=es, hace; raining=lloviendo; I'd=yo (quisiera); like=quisiera; red=rojo; black=negro; cold=frío`,
  },
  es: {
    words: `lunes; martes; miércoles; jueves; viernes; sábado; domingo;
      día; mes; año; fin de semana; cumpleaños; vacaciones;
      enero; febrero; marzo; abril; mayo; junio; julio; agosto; septiembre; octubre; noviembre; diciembre;
      primavera; verano; otoño; invierno;
      tiempo; sol; lluvia; nieve; viento; hace calor; hace frío;
      rojo; azul; verde; amarillo; negro; blanco;
      camisa; pantalones; zapatos; vestido; abrigo; sombrero`,
    sentences: `
      Hoy es lunes.
      Trabajo el lunes.
      Mi cumpleaños es en mayo.
      Hoy es el diez de marzo.
      En invierno hace frío.
      Hoy llueve.
      Quiero la camisa roja.
      Mi abrigo es negro.`,
    grammar: [
      { title: 'el lunes', meaning: ['on Monday'], about: ['To say "on Monday", put el before the day: trabajo el lunes. Los lunes means every Monday. Days of the week start with a small letter.'], tip: ['el lunes = on Monday, los lunes = on Mondays.'], examples: [1, 2], fill: [2, 'el', 'en', 'por'] },
      { title: 'el diez de marzo', meaning: ['saying the date'], about: ['Dates are el + number + de + month: el diez de marzo. For the first, people say el uno or el primero. Months start with a small letter, and "in May" is en mayo.'], tip: ['el + number + de + month.'], examples: [3, 4], fill: [4, 'de', 'en', 'por'] },
      { title: 'hace frío', meaning: ["it's cold"], about: ['Spanish uses hace ("it makes") for heat and cold: hace calor, hace frío. Rain and snow are verbs: llueve (it rains), nieva (it snows). No word for "it" is needed.'], tip: ['hace calor = it\'s hot, hace frío = it\'s cold.'], examples: [5, 6], fill: [5, 'hace', 'es', 'está'] },
      { title: 'la camisa roja', meaning: ['the red shirt'], about: ['Colours come after the noun and match it: la camisa roja, el abrigo negro, los zapatos negros. Azul and verde only change in the plural: azules, verdes.'], tip: ['Noun first, then the colour.'], examples: [7, 8], fill: [7, 'roja', 'rojo', 'rojos'] },
    ],
    gloss: `diez=ten; de=of; llueve=it rains; camisa=shirt; hace=makes (for weather); frío=cold; roja=red (feminine)`,
  },
  fr: {
    words: `lundi; mardi; mercredi; jeudi; vendredi; samedi; dimanche;
      jour; mois; an; week-end; anniversaire; vacances;
      janvier; février; mars; avril; mai; juin; juillet; août; septembre; octobre; novembre; décembre;
      printemps; été; automne; hiver;
      temps; soleil; pluie; neige; vent; il fait chaud; il fait froid;
      rouge; bleu; vert; jaune; noir; blanc;
      chemise; pantalon; chaussures; robe; manteau; chapeau`,
    sentences: `
      Aujourd'hui, c'est lundi.
      Je travaille lundi.
      Mon anniversaire est en mai.
      Aujourd'hui, c'est le dix mars.
      En hiver, il fait froid.
      Il pleut aujourd'hui.
      Je veux la chemise rouge.
      Mon manteau est noir.`,
    grammar: [
      { title: 'lundi = on Monday', meaning: ['on Monday', 'el lunes'], about: ['Just say the day, with no word for "on": je travaille lundi. Le lundi means every Monday. Days start with a small letter.', 'Basta con decir el día, sin artículo: je travaille lundi. Le lundi significa cada lunes. Los días van con minúscula.'], tip: ['lundi = on Monday, le lundi = every Monday.', 'lundi = el lunes, le lundi = los lunes.'], examples: [1, 2], fill: [2, 'lundi', 'mai', 'hiver'] },
      { title: 'le dix mars', meaning: ['saying the date', 'decir la fecha'], about: ['Dates are le + number + month, with no "of": le dix mars. Only the first is different: le premier juin. "In May" is en mai.', 'Las fechas son le + número + mes, sin "de": le dix mars. Solo el día uno cambia: le premier juin. "En mayo" es en mai.'], tip: ['le + number + month.', 'le + número + mes.'], examples: [3, 4], fill: [4, 'le', 'la', 'en'] },
      { title: 'il fait froid', meaning: ["it's cold", 'hace frío'], about: ['For the weather French says il fait: il fait chaud, il fait froid. Rain and snow are verbs: il pleut, il neige.', 'Para el tiempo el francés usa il fait: il fait chaud, il fait froid. La lluvia y la nieve son verbos: il pleut, il neige.'], tip: ['il fait + chaud or froid.', 'il fait + chaud o froid.'], examples: [5, 6], fill: [5, 'fait', 'est', 'a'] },
      { title: 'un manteau noir', meaning: ['colours after the noun', 'el color va detrás'], about: ['Colours come after the noun and agree with it: un manteau noir, une robe noire, des chaussures noires. Rouge and jaune already end in -e, so they only add -s in the plural.', 'Los colores van detrás del sustantivo y concuerdan con él: un manteau noir, une robe noire, des chaussures noires. Rouge y jaune ya terminan en -e: solo añaden -s en plural.'], tip: ['Noun first, then the colour.', 'Primero el sustantivo, luego el color.'], examples: [7, 8], fill: [8, 'noir', 'noire', 'noires'] },
    ],
    gloss: `aujourd'hui=today; c'est=it is; travaille=work; mon=my; dix=ten; il=it, he; fait=makes (weather); pleut=rains; veux=want; en=in; froid=cold`,
  },
  de: {
    words: `Montag; Dienstag; Mittwoch; Donnerstag; Freitag; Samstag; Sonntag;
      Tag; Monat; Jahr; Wochenende; Geburtstag; Urlaub;
      Januar; Februar; März; April; Mai; Juni; Juli; August; September; Oktober; November; Dezember;
      Frühling; Sommer; Herbst; Winter;
      Wetter; Sonne; Regen; Schnee; Wind; es ist heiß; es ist kalt;
      rot; blau; grün; gelb; schwarz; weiß;
      Hemd; Hose; Schuhe; Kleid; Mantel; Hut`,
    sentences: `
      Heute ist Montag.
      Ich arbeite am Montag.
      Mein Geburtstag ist im Mai.
      Heute ist der zehnte März.
      Im Winter ist es kalt.
      Heute regnet es.
      Ich möchte das rote Hemd.
      Mein Mantel ist schwarz.`,
    grammar: [
      { title: 'am Montag', meaning: ['on Monday', 'el lunes'], about: ['Use am before days: am Montag, am Wochenende. All the days are masculine (der Montag) and, like every German noun, start with a capital letter.', 'Usa am delante de los días: am Montag, am Wochenende. Todos los días son masculinos (der Montag) y, como todo sustantivo alemán, van con mayúscula.'], tip: ['am + day: am Montag.', 'am + día: am Montag.'], examples: [1, 2], fill: [2, 'am', 'im', 'um'] },
      { title: 'im Mai', meaning: ['in May', 'en mayo'], about: ['Use im with months and seasons: im Mai, im Winter. A date uses an ordinal number: Heute ist der zehnte März.', 'Usa im con los meses y las estaciones: im Mai, im Winter. Las fechas llevan un número ordinal: Heute ist der zehnte März.'], tip: ['im + month or season.', 'im + mes o estación.'], examples: [3, 4], fill: [3, 'im', 'am', 'um'] },
      { title: 'es ist kalt', meaning: ["it's cold", 'hace frío'], about: ['Weather sentences use es, "it": es ist kalt, es ist heiß. Rain and snow are verbs: es regnet, es schneit. After a word like heute the verb comes second: Heute regnet es.', 'El tiempo se dice con es: es ist kalt, es ist heiß. La lluvia y la nieve son verbos: es regnet, es schneit. Tras una palabra como heute, el verbo va en segundo lugar: Heute regnet es.'], tip: ['es ist + kalt or heiß.', 'es ist + kalt o heiß.'], examples: [5, 6], fill: [6, 'regnet', 'Regen', 'regnen'] },
      { title: 'das rote Hemd', meaning: ['colour endings', 'terminaciones de los colores'], about: ['Before a noun a colour takes an ending: das rote Hemd, der schwarze Mantel. After ist it has none: Mein Mantel ist schwarz.', 'Delante de un sustantivo el color lleva terminación: das rote Hemd, der schwarze Mantel. Después de ist va sin ella: Mein Mantel ist schwarz.'], tip: ['das rote Hemd, but das Hemd ist rot.', 'das rote Hemd, pero das Hemd ist rot.'], examples: [7, 8], fill: [7, 'rote', 'rot', 'roten'] },
    ],
    gloss: `heute=today; ist=is; ich=I; arbeite=work; am=on (the); mein=my; im=in (the); der=the; zehnte=tenth; es=it; regnet=rains; möchte=would like; das=the; rote=red; kalt=cold`,
  },
  it: {
    words: `lunedì; martedì; mercoledì; giovedì; venerdì; sabato; domenica;
      giorno; mese; anno; fine settimana; compleanno; vacanze;
      gennaio; febbraio; marzo; aprile; maggio; giugno; luglio; agosto; settembre; ottobre; novembre; dicembre;
      primavera; estate; autunno; inverno;
      tempo; sole; pioggia; neve; vento; fa caldo; fa freddo;
      rosso; blu; verde; giallo; nero; bianco;
      camicia; pantaloni; scarpe; vestito; cappotto; cappello`,
    sentences: `
      Oggi è lunedì.
      Lavoro lunedì.
      Il mio compleanno è a maggio.
      Oggi è il dieci marzo.
      In inverno fa freddo.
      Oggi piove.
      Voglio la camicia rossa.
      Il mio cappotto è nero.`,
    grammar: [
      { title: 'lunedì = on Monday', meaning: ['on Monday', 'el lunes'], about: ['Say the day with no word for "on": lavoro lunedì. Il lunedì means every Monday. Days start with a small letter, and all are masculine except la domenica.', 'Se dice el día sin artículo: lavoro lunedì. Il lunedì significa cada lunes. Los días van con minúscula y todos son masculinos menos la domenica.'], tip: ['lunedì = on Monday, il lunedì = every Monday.', 'lunedì = el lunes, il lunedì = los lunes.'], examples: [1, 2], fill: [2, 'lunedì', 'maggio', 'inverno'] },
      { title: 'il dieci marzo', meaning: ['saying the date', 'decir la fecha'], about: ['Dates are il + number + month: il dieci marzo. Only the first uses an ordinal: il primo giugno. "In May" is a maggio.', 'Las fechas son il + número + mes: il dieci marzo. Solo el día uno usa ordinal: il primo giugno. "En mayo" es a maggio.'], tip: ['il + number + month.', 'il + número + mes.'], examples: [3, 4], fill: [3, 'a', 'in', 'di'] },
      { title: 'fa freddo', meaning: ["it's cold", 'hace frío'], about: ['For heat and cold Italian uses fa: fa caldo, fa freddo. Rain and snow are verbs: piove, nevica. No word for "it" is needed.', 'Para el calor y el frío el italiano usa fa: fa caldo, fa freddo. La lluvia y la nieve son verbos: piove, nevica. No hace falta sujeto.'], tip: ['fa caldo = it\'s hot, fa freddo = it\'s cold.', 'fa caldo = hace calor, fa freddo = hace frío.'], examples: [5, 6], fill: [5, 'fa', 'è', 'ha'] },
      { title: 'la camicia rossa', meaning: ['colours after the noun', 'el color va detrás'], about: ['Colours come after the noun and agree with it: la camicia rossa, il cappotto nero. Blu never changes: le scarpe blu.', 'Los colores van detrás del sustantivo y concuerdan con él: la camicia rossa, il cappotto nero. Blu nunca cambia: le scarpe blu.'], tip: ['Noun first, then the colour.', 'Primero el sustantivo, luego el color.'], examples: [7, 8], fill: [7, 'rossa', 'rosso', 'rossi'] },
    ],
    gloss: `oggi=today; è=is; lavoro=I work; il=the; mio=my; a=in, to; dieci=ten; in=in; fa=makes (weather); piove=it rains; voglio=I want; la=the; rossa=red; freddo=cold`,
  },
  pt: {
    words: `segunda-feira; terça-feira; quarta-feira; quinta-feira; sexta-feira; sábado; domingo;
      dia; mês; ano; fim de semana; aniversário; férias;
      janeiro; fevereiro; março; abril; maio; junho; julho; agosto; setembro; outubro; novembro; dezembro;
      primavera; verão; outono; inverno;
      tempo; sol; chuva; neve; vento; faz calor; faz frio;
      vermelho; azul; verde; amarelo; preto; branco;
      camisa; calça; sapatos; vestido; casaco; chapéu`,
    sentences: `
      Hoje é segunda-feira.
      Trabalho na segunda-feira.
      Meu aniversário é em maio.
      Hoje é dia dez de março.
      No inverno faz frio.
      Hoje está chovendo.
      Quero a camisa vermelha.
      Meu casaco é preto.`,
    grammar: [
      { title: 'na segunda-feira', meaning: ['on Monday', 'el lunes'], about: ['Say na before the weekdays, which are feminine, and no before sábado and domingo: na segunda-feira, no sábado. In speech people often drop -feira: na segunda.', 'Se dice na delante de los días laborables, que son femeninos, y no delante de sábado y domingo: na segunda-feira, no sábado. Al hablar se suele omitir -feira: na segunda.'], tip: ['na segunda, no sábado.', 'na segunda, no sábado.'], examples: [1, 2], fill: [2, 'na', 'no', 'em'] },
      { title: 'dia dez de março', meaning: ['saying the date', 'decir la fecha'], about: ['Dates use dia, the number and de: dia dez de março. The first is dia primeiro. "In May" is em maio, and months start with a small letter.', 'Las fechas llevan dia, el número y de: dia dez de março. El día uno es dia primeiro. "En mayo" es em maio, y los meses van con minúscula.'], tip: ['dia + number + de + month.', 'dia + número + de + mes.'], examples: [3, 4], fill: [3, 'em', 'no', 'de'] },
      { title: 'faz frio', meaning: ["it's cold", 'hace frío'], about: ['Use faz for heat and cold: faz calor, faz frio. For rain right now say está chovendo. "In winter" is no inverno.', 'Usa faz para el calor y el frío: faz calor, faz frio. Para la lluvia de ahora se dice está chovendo. "En invierno" es no inverno.'], tip: ['faz calor = it\'s hot, faz frio = it\'s cold.', 'faz calor = hace calor, faz frio = hace frío.'], examples: [5, 6], fill: [5, 'faz', 'é', 'tem'] },
      { title: 'a camisa vermelha', meaning: ['colours after the noun', 'el color va detrás'], about: ['Colours come after the noun and agree with it: a camisa vermelha, o casaco preto. Azul and verde only change in the plural: azuis, verdes.', 'Los colores van detrás del sustantivo y concuerdan con él: a camisa vermelha, o casaco preto. Azul y verde solo cambian en plural: azuis, verdes.'], tip: ['Noun first, then the colour.', 'Primero el sustantivo, luego el color.'], examples: [7, 8], fill: [7, 'vermelha', 'vermelho', 'vermelhos'] },
    ],
    gloss: `hoje=today; é=is; trabalho=I work; na=on the; meu=my; em=in; dia=day; dez=ten; de=of; no=in the; faz=makes (weather); está=is; chovendo=raining; quero=I want; a=the; vermelha=red; frio=cold`,
  },
  ko: {
    words: `월요일|woryoil; 화요일|hwayoil; 수요일|suyoil; 목요일|mogyoil; 금요일|geumyoil; 토요일|toyoil; 일요일|iryoil;
      날|nal; 달|dal; 년|nyeon; 주말|jumal; 생일|saengil; 휴가|hyuga;
      1월|irwol; 2월|iwol; 3월|samwol; 4월|sawol; 5월|owol; 6월|yuwol; 7월|chirwol; 8월|parwol; 9월|guwol; 10월|siwol; 11월|sibirwol; 12월|sibiwol;
      봄|bom; 여름|yeoreum; 가을|gaeul; 겨울|gyeoul;
      날씨|nalssi; 해|hae; 비|bi; 눈|nun; 바람|baram; 더워요|deowoyo; 추워요|chuwoyo;
      빨간색|ppalgansaek; 파란색|paransaek; 초록색|choroksaek; 노란색|noransaek; 검은색|geomeunsaek; 흰색|huinsaek;
      셔츠|syeocheu; 바지|baji; 신발|sinbal; 원피스|wonpiseu; 코트|koteu; 모자|moja`,
    sentences: `
      오늘은|oneureun 월요일이에요|woryoirieyo.
      월요일에|woryoire 일해요|ilhaeyo.
      제|je 생일은|saengireun 5월이에요|owol-ieyo.
      오늘은 3월 10일이에요|sibirieyo.
      겨울에는|gyeoureneun 추워요.
      오늘|oneul 비가|biga 와요|wayo.
      빨간|ppalgan 셔츠 주세요|juseyo.
      제 코트는|koteuneun 검은색이에요|geomeunsaegieyo.`,
    grammar: [
      { title: '월요일에', meaning: ['on Monday', 'el lunes'], about: ['Add 에 to a day to say when something happens: 월요일에 일해요, "I work on Monday". Every day name ends in 요일, "day of the week".', 'Añade 에 al día para decir cuándo pasa algo: 월요일에 일해요, "trabajo el lunes". Todos los días terminan en 요일, "día de la semana".'], tip: ['day + 에 = on that day.', 'día + 에 = ese día.'], examples: [1, 2], fill: [2, '월요일에', '월요일을', '월요일은'] },
      { title: '5월, 3월 10일', meaning: ['months and dates', 'meses y fechas'], about: ['A month is a number plus 월: 5월 is the fifth month, May. Dates add 일 for the day: 3월 10일, March tenth. 6월 (yuwol) and 10월 (siwol) are said a little differently.', 'Un mes es un número más 월: 5월 es el quinto mes, mayo. Las fechas añaden 일 para el día: 3월 10일, el diez de marzo. 6월 (yuwol) y 10월 (siwol) se pronuncian algo distinto.'], tip: ['number + 월 = month, number + 일 = day.', 'número + 월 = mes, número + 일 = día.'], examples: [3, 4], fill: [3, '5월이에요', '5일이에요', '5시예요'] },
      { title: '추워요', meaning: ["it's cold", 'hace frío'], about: ['Korean needs no "it": 추워요 alone means "it\'s cold", and 더워요 "it\'s hot". For rain say 비가 와요, "rain comes". 에는 makes a season the topic: 겨울에는, "in winter".', 'En coreano no hace falta sujeto: 추워요 ya significa "hace frío", y 더워요 "hace calor". Para la lluvia se dice 비가 와요, "viene la lluvia". 에는 marca la estación como tema: 겨울에는, "en invierno".'], tip: ['추워요 = it\'s cold, 더워요 = it\'s hot.', '추워요 = hace frío, 더워요 = hace calor.'], examples: [5, 6], fill: [5, '추워요', '더워요', '와요'] },
      { title: '빨간 셔츠', meaning: ['colours before the noun', 'el color va delante'], about: ['Before a noun a colour takes a short form: 빨간 셔츠, "a red shirt"; 검은 코트, "a black coat". On their own colours often end in 색, "colour": 검은색이에요, "it is black".', 'Delante de un sustantivo el color toma una forma corta: 빨간 셔츠, "una camisa roja"; 검은 코트, "un abrigo negro". Solos suelen terminar en 색, "color": 검은색이에요, "es negro".'], tip: ['빨간 + noun; 빨간색 on its own.', '빨간 + sustantivo; 빨간색 solo.'], examples: [7, 8], fill: [7, '빨간', '빨개요', '빨강이에요'] },
    ],
    gloss: `오늘은=today (as the topic); 월요일이에요=it is Monday; 월요일에=on Monday; 일해요=I work; 생일은=birthday (as the topic); 5월이에요=it is May; 10일이에요=it is the tenth; 겨울에는=in winter; 오늘=today; 비가=rain (as the subject); 와요=comes; 빨간=red; 코트는=coat (as the topic); 검은색이에요=it is black`,
  },
  zh: {
    words: `星期一|xīngqīyī; 星期二|xīngqī'èr; 星期三|xīngqīsān; 星期四|xīngqīsì; 星期五|xīngqīwǔ; 星期六|xīngqīliù; 星期天|xīngqītiān;
      天|tiān; 月|yuè; 年|nián; 周末|zhōumò; 生日|shēngrì; 假期|jiàqī;
      一月|yīyuè; 二月|èryuè; 三月|sānyuè; 四月|sìyuè; 五月|wǔyuè; 六月|liùyuè; 七月|qīyuè; 八月|bāyuè; 九月|jiǔyuè; 十月|shíyuè; 十一月|shíyīyuè; 十二月|shí'èryuè;
      春天|chūntiān; 夏天|xiàtiān; 秋天|qiūtiān; 冬天|dōngtiān;
      天气|tiānqì; 太阳|tàiyáng; 雨|yǔ; 雪|xuě; 风|fēng; 很热|hěn rè; 很冷|hěn lěng;
      红色|hóngsè; 蓝色|lánsè; 绿色|lǜsè; 黄色|huángsè; 黑色|hēisè; 白色|báisè;
      衬衫|chènshān; 裤子|kùzi; 鞋|xié; 连衣裙|liányīqún; 大衣|dàyī; 帽子|màozi`,
    sentences: `
      今天|jīntiān 是|shì 星期一。
      我|wǒ 星期一 工作|gōngzuò。
      我的 生日 在|zài 五月。
      今天 是 三月 十号。
      冬天 很冷。
      今天 下雨|xiàyǔ。
      我 要|yào 红色 的|de 衬衫。
      我的 大衣 是 黑色 的。`,
    grammar: [
      { title: '星期一', meaning: ['the days of the week', 'los días de la semana'], about: ['Days are 星期 plus a number, so Monday is 星期一 and Saturday 星期六; Sunday is 星期天. Time words come before the verb, with no word for "on": 我星期一工作.', 'Los días son 星期 más un número: el lunes es 星期一 y el sábado 星期六; el domingo es 星期天. Las palabras de tiempo van antes del verbo, sin preposición: 我星期一工作.'], tip: ['星期 + 1 to 6, then 星期天.', '星期 + 1 a 6, y luego 星期天.'], examples: [1, 2], fill: [2, '星期一', '一月', '冬天'] },
      { title: '三月十号', meaning: ['months and dates', 'meses y fechas'], about: ['A month is a number plus 月: 五月 is May. Dates go from big to small, month and then day with 号: 三月十号, "March tenth". 在 means "in": 在五月.', 'Un mes es un número más 月: 五月 es mayo. Las fechas van de mayor a menor, primero el mes y luego el día con 号: 三月十号, "el diez de marzo". 在 significa "en": 在五月.'], tip: ['month 月 + day 号.', 'mes 月 + día 号.'], examples: [3, 4], fill: [4, '号', '月', '年'] },
      { title: '很冷', meaning: ["it's cold", 'hace frío'], about: ['Adjectives need no "is": 冬天很冷, "winter is cold". 很 often just links the adjective. Rain and snow use the verb 下, "fall": 下雨, 下雪.', 'Los adjetivos no necesitan verbo "ser": 冬天很冷, "en invierno hace frío". 很 a menudo solo une el adjetivo. La lluvia y la nieve usan el verbo 下, "caer": 下雨, 下雪.'], tip: ['很 + adjective, with no 是.', '很 + adjetivo, sin 是.'], examples: [5, 6], fill: [5, '很', '是', '在'] },
      { title: '红色的衬衫', meaning: ['colours before the noun', 'el color va delante'], about: ['A colour goes before the thing, linked with 的: 红色的衬衫, "a red shirt". "It is black" is 是黑色的.', 'El color va delante de la cosa, unido con 的: 红色的衬衫, "una camisa roja". "Es negro" se dice 是黑色的.'], tip: ['colour + 的 + noun.', 'color + 的 + sustantivo.'], examples: [7, 8], fill: [7, '的', '了', '吗'] },
    ],
    gloss: `今天|jīntiān=today; 是|shì=is; 我|wǒ=I; 工作|gōngzuò=work; 我的|wǒ de=my; 在|zài=in, at; 十号|shí hào=the tenth (day); 下雨|xiàyǔ=to rain; 要|yào=want; 的|de=(links a description to a noun)`,
  },
  ar: {
    words: `الاثنين|al-ithnayn; الثلاثاء|ath-thulāthāʾ; الأربعاء|al-arbiʿāʾ; الخميس|al-khamīs; الجمعة|al-jumʿa; السبت|as-sabt; الأحد|al-aḥad;
      يوم|yawm; شهر|shahr; سنة|sana; نهاية الأسبوع|nihāyat al-usbūʿ; عيد ميلاد|ʿīd mīlād; عطلة|ʿuṭla;
      يناير|yanāyir; فبراير|fibrāyir; مارس|māris; أبريل|abrīl; مايو|māyū; يونيو|yūnyū; يوليو|yūlyū; أغسطس|ughusṭus; سبتمبر|sibtambir; أكتوبر|uktūbar; نوفمبر|nūfambir; ديسمبر|dīsambir;
      ربيع|rabīʿ; صيف|ṣayf; خريف|kharīf; شتاء|shitāʾ;
      طقس|ṭaqs; شمس|shams; مطر|maṭar; ثلج|thalj; رياح|riyāḥ; الجو حار|al-jaww ḥārr; الجو بارد|al-jaww bārid;
      أحمر|aḥmar; أزرق|azraq; أخضر|akhḍar; أصفر|aṣfar; أسود|aswad; أبيض|abyaḍ;
      قميص|qamīṣ; بنطال|banṭāl; حذاء|ḥidhāʾ; فستان|fustān; معطف|miʿṭaf; قبعة|qubbaʿa`,
    sentences: `
      اليوم|al-yawm هو|huwa الاثنين.
      أعمل|aʿmal يوم الاثنين.
      عيد ميلادي|mīlādī في|fī مايو.
      اليوم هو العاشر|al-ʿāshir من|min مارس.
      الجو|al-jaww بارد|bārid في الشتاء|ash-shitāʾ.
      إنها|innahā تمطر|tumṭir اليوم.
      أريد|urīd القميص|al-qamīṣ الأحمر|al-aḥmar.
      معطفي|miʿṭafī أسود.`,
    grammar: [
      { title: 'يوم الاثنين', meaning: ['on Monday', 'el lunes'], about: ['Put يوم, "day", before the day name, with no word for "on": أعمل يوم الاثنين, "I work on Monday". Day names begin with الـ, "the".', 'Pon يوم, "día", delante del nombre del día, sin preposición: أعمل يوم الاثنين, "trabajo el lunes". Los nombres de los días empiezan por الـ, "el".'], tip: ['يوم + day = on that day.', 'يوم + día = ese día.'], examples: [1, 2], fill: [2, 'يوم', 'شهر', 'سنة'] },
      { title: 'في مايو', meaning: ['in May', 'en mayo'], about: ['Use في for "in": في مايو, "in May". A date uses an ordinal with الـ and من, "of": العاشر من مارس, "the tenth of March".', 'Usa في para "en": في مايو, "en mayo". Las fechas llevan un ordinal con الـ y من, "de": العاشر من مارس, "el diez de marzo".'], tip: ['في + month.', 'في + mes.'], examples: [3, 4], fill: [3, 'في', 'من', 'على'] },
      { title: 'الجو بارد', meaning: ["it's cold", 'hace frío'], about: ['Talk about the weather with الجو, "the air": الجو حار, "it\'s hot"; الجو بارد, "it\'s cold". No word for "is" is needed here. "It is raining" is إنها تمطر.', 'El tiempo se dice con الجو, "el aire": الجو حار, "hace calor"; الجو بارد, "hace frío". Aquí no hace falta el verbo "ser". "Está lloviendo" es إنها تمطر.'], tip: ['الجو + حار or بارد.', 'الجو + حار o بارد.'], examples: [5, 6], fill: [5, 'بارد', 'حار', 'مطر'] },
      { title: 'القميص الأحمر', meaning: ['colours after the noun', 'el color va detrás'], about: ['The colour comes after the noun, and takes الـ when the noun has it: القميص الأحمر, "the red shirt". With a feminine noun the colour changes: أحمر becomes حمراء.', 'El color va detrás del sustantivo y lleva الـ si el sustantivo lo lleva: القميص الأحمر, "la camisa roja". Con un sustantivo femenino el color cambia: أحمر pasa a حمراء.'], tip: ['Noun first, then the colour.', 'Primero el sustantivo, luego el color.'], examples: [7, 8], fill: [7, 'الأحمر', 'أحمر', 'حمراء'] },
    ],
    gloss: `اليوم|al-yawm=today; هو|huwa=is, he; أعمل|aʿmal=I work; عيد|ʿīd=celebration; ميلادي|mīlādī=my birth; في|fī=in; العاشر|al-ʿāshir=the tenth; من|min=of, from; الجو|al-jaww=the weather; بارد|bārid=cold; الشتاء|ash-shitāʾ=the winter; إنها|innahā=it is; تمطر|tumṭir=rains; أريد|urīd=I want; القميص|al-qamīṣ=the shirt; الأحمر|al-aḥmar=the red; معطفي|miʿṭafī=my coat`,
  },
  ja: {
    words: `月曜日|げつようび; 火曜日|かようび; 水曜日|すいようび; 木曜日|もくようび; 金曜日|きんようび; 土曜日|どようび; 日曜日|にちようび;
      日|ひ; 月|つき; 年|とし; 週末|しゅうまつ; 誕生日|たんじょうび; 休み|やすみ;
      一月|いちがつ; 二月|にがつ; 三月|さんがつ; 四月|しがつ; 五月|ごがつ; 六月|ろくがつ; 七月|しちがつ; 八月|はちがつ; 九月|くがつ; 十月|じゅうがつ; 十一月|じゅういちがつ; 十二月|じゅうにがつ;
      春|はる; 夏|なつ; 秋|あき; 冬|ふゆ;
      天気|てんき; 太陽|たいよう; 雨|あめ; 雪|ゆき; 風|かぜ; 暑い|あつい; 寒い|さむい;
      赤|あか; 青|あお; 緑|みどり; 黄色|きいろ; 黒|くろ; 白|しろ;
      シャツ; ズボン; 靴|くつ; ワンピース; コート; 帽子|ぼうし`,
    sentences: `
      今日[きょう] は 月曜日[げつようび] です 。
      月曜日[げつようび] に 働きます[はたらきます] 。
      私[わたし] の 誕生日[たんじょうび] は 五月[ごがつ] です 。
      今日[きょう] は 三月[さんがつ] 十日[とおか] です 。
      冬[ふゆ] は 寒い[さむい] です 。
      今日[きょう] は 雨[あめ] です 。
      赤い[あかい] シャツ を ください 。
      私[わたし] の コート は 黒い[くろい] です 。`,
    grammar: [
      { title: '月曜日に', meaning: ['on Monday', 'el lunes'], about: ['Add に to a day to say when something happens: 月曜日に働きます, "I work on Monday". The day names come from the moon, fire, water, wood, gold, earth and sun: 月, 火, 水, 木, 金, 土, 日.', 'Añade に al día para decir cuándo pasa algo: 月曜日に働きます, "trabajo el lunes". Los nombres de los días vienen de la luna, el fuego, el agua, la madera, el oro, la tierra y el sol: 月, 火, 水, 木, 金, 土, 日.'], tip: ['day + に = on that day.', 'día + に = ese día.'], examples: [1, 2], fill: { before: '月曜日', after: '働きます。', options: ['に', 'を', 'が'] } },
      { title: '三月十日', meaning: ['months and dates', 'meses y fechas'], about: ['A month is a number plus 月 (がつ): 五月 is May. Dates add 日 for the day, and some have their own readings: 一日 (ついたち), the first; 十日 (とおか), the tenth.', 'Un mes es un número más 月 (がつ): 五月 es mayo. Las fechas añaden 日 para el día, y algunas tienen lectura propia: 一日 (ついたち), el día uno; 十日 (とおか), el día diez.'], tip: ['number + 月 = month, number + 日 = day.', 'número + 月 = mes, número + 日 = día.'], examples: [3, 4], fill: { before: '今日は三月', after: 'です。', options: ['十日', '十時', '十月'] } },
      { title: '寒いです', meaning: ["it's cold", 'hace frío'], about: ['An い-adjective plus です makes a polite sentence: 寒いです, "it\'s cold". No word for "it" is needed. 冬は makes winter the topic: "in winter, it\'s cold".', 'Un adjetivo en い más です forma una frase cortés: 寒いです, "hace frío". No hace falta sujeto. 冬は marca el invierno como tema: "en invierno hace frío".'], tip: ['暑いです = it\'s hot, 寒いです = it\'s cold.', '暑いです = hace calor, 寒いです = hace frío.'], examples: [5, 6], fill: { before: '冬は', after: 'です。', options: ['寒い', '寒く', '寒さ'] } },
      { title: '赤いシャツ', meaning: ['colours before the noun', 'el color va delante'], about: ['Four colours have い-adjective forms: 赤い, 青い, 白い, 黒い. Put them before the noun: 赤いシャツ, "a red shirt". Others join with の: 緑のシャツ.', 'Cuatro colores tienen forma de adjetivo en い: 赤い, 青い, 白い, 黒い. Van delante del sustantivo: 赤いシャツ, "una camisa roja". Los demás se unen con の: 緑のシャツ.'], tip: ['赤い + noun, 緑 + の + noun.', '赤い + sustantivo, 緑 + の + sustantivo.'], examples: [7, 8], fill: { before: '', after: 'シャツをください。', options: ['赤い', '赤', '赤く'] } },
    ],
    gloss: `働きます|はたらきます=work; 十日|とおか=the tenth (day); 赤い|あかい=red; 黒い|くろい=black`,
  },
};
