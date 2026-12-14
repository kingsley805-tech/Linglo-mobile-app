/**
 * The third level: experiences, childhood, conditions, opinions, and feelings and relationships. Every language lists
 * the same 60 words and 10 sentences in the same order (words from 0, sentences from 1):
 * 1 Have you ever climbed a mountain? 2 I have travelled abroad twice. 3 When I was a child, I lived in a village.
 * 4 We played in the street every summer. 5 If it rains, we will stay at home. 6 If I have time, I will call you.
 * 7 I think it is a good idea. 8 Although it is expensive, I like it. 9 I am nervous because I have an exam tomorrow.
 * 10 She is angry because I am late.
 */
export const UNITS = [
  { level: 3, title: 'Experiences', subtitle: 'Have you ever…?', lessons: [['Life experiences', 6], ['How many times', 6]] },
  { level: 3, title: 'Childhood', subtitle: 'How things used to be', lessons: [['Growing up', 6], ['Memories', 6]] },
  { level: 3, title: 'If…', subtitle: 'Conditions and plans', lessons: [['Possibilities', 6], ['Change of plans', 6]] },
  { level: 3, title: 'Opinions', subtitle: 'Say what you think', lessons: [['What I think', 6], ['Linking ideas', 6]] },
  { level: 3, title: 'Feelings and relationships', subtitle: 'Friends, love and arguments', lessons: [['Feelings', 6], ['Relationships', 6]] },
];
export const POS = [
  'noun', 'noun', 'word', 'verb', 'verb', 'verb', ...Array(6).fill('word'),
  ...Array(6).fill('noun'), 'verb', 'verb', 'verb', 'adjective', 'word', 'noun',
  ...Array(5).fill('word'), 'adjective', 'verb', 'noun', 'verb', 'verb', 'word', 'word',
  'noun', 'verb', 'verb', 'verb', 'verb', 'phrase', ...Array(6).fill('word'),
  ...Array(6).fill('adjective'), 'noun', 'noun', 'noun', 'verb', 'verb', 'verb',
];
/** Word → the sentence that shows it in use. */
export const EXAMPLES = { 2: 2, 4: 1, 15: 3, 30: 5, 37: 7, 42: 8, 48: 10, 52: 9 };

export const LANGS = {
  en: {
    words: `experience; adventure; abroad; to try; to climb; to fly; once; twice; many times; ever; recently; still;
      childhood; toy; neighbour; village; grandmother; grandfather; to remember; to grow up; to change; young; in the past; story;
      if; unless; otherwise; probably; certainly; possible; to rain; umbrella; to cancel; to stay; outside; inside;
      opinion; to think; to believe; to agree; to prefer; to be right; although; however; therefore; also; for example; in my opinion;
      angry; worried; surprised; proud; nervous; bored; boyfriend; girlfriend; wedding; to get married; to argue; to forgive`,
    sentences: `
      Have you ever climbed a mountain?
      I have travelled abroad twice.
      When I was a child, I lived in a village.
      We played in the street every summer.
      If it rains, we will stay at home.
      If I have time, I will call you.
      I think it is a good idea.
      Although it is expensive, I like it.
      I am nervous because I have an exam tomorrow.
      She is angry because I am late.`,
    grammar: [
      { title: 'Have you ever …?', meaning: [`experiences`, `experiencias`], about: [`Talk about experiences with have + past participle: I have travelled abroad. Ask with ever: Have you ever climbed a mountain? Don't use it with a finished time like yesterday.`, `Las experiencias se cuentan con have + participio: I have travelled abroad. Se pregunta con ever: Have you ever climbed a mountain? No se usa con un tiempo terminado como yesterday.`], tip: [`have + past participle.`, `have + participio.`], examples: [1, 2], fill: [2, 'have', 'am', 'did'] },
      { title: 'I lived, we played', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`English uses the simple past for past habits and situations: I lived in a village, we played in the street. Used to stresses that it is no longer true: I used to live there.`, `El inglés usa el pasado simple para hábitos y situaciones pasadas: I lived in a village, we played in the street. Used to subraya que ya no es así: I used to live there.`], tip: [`when I was a child + past.`, `when I was a child + pasado.`], examples: [3, 4], fill: [4, 'played', 'play', 'playing'] },
      { title: 'If it rains', meaning: [`real conditions`, `condiciones reales`], about: [`For a real possibility use if + present, then will: if it rains, we will stay at home. Never put will right after if.`, `Para una posibilidad real se usa if + presente y luego will: if it rains, we will stay at home. Nunca se pone will justo después de if.`], tip: [`if + present, will + verb.`, `if + presente, will + verbo.`], examples: [5, 6], fill: [5, 'rains', 'will rain', 'rained'] },
      { title: 'I think', meaning: [`giving opinions`, `dar opiniones`], about: [`Give an opinion with I think, and that can be left out: I think it is a good idea. Although joins two ideas that seem to clash: although it is expensive, I like it.`, `La opinión se da con I think, y that puede omitirse: I think it is a good idea. Although une dos ideas que chocan: although it is expensive, I like it.`], tip: [`I think (that) + sentence.`, `I think (that) + frase.`], examples: [7, 8], fill: [8, 'Although', 'Because', 'So'] },
      { title: 'because', meaning: [`giving reasons`, `dar razones`], about: [`Because gives the reason and is followed by a full sentence: I am nervous because I have an exam. Feelings use be + adjective: she is angry.`, `Because da la razón y va seguido de una frase completa: I am nervous because I have an exam. Los sentimientos usan be + adjetivo: she is angry.`], tip: [`… because + subject + verb.`, `… because + sujeto + verbo.`], examples: [9, 10], fill: [9, 'because', 'so', 'but'] },
    ],
    gloss: `have=tener, haber; you=tú, usted; ever=alguna vez; climbed=subido, escalado; mountain=montaña; travelled=viajado; abroad=al extranjero; twice=dos veces; when=cuando; was=era, estaba; child=niño; lived=vivía; village=pueblo; played=jugábamos; street=calle; every=cada; summer=verano; if=si; it=ello; rains=llueve; will=(futuro); stay=quedarse; at=en; home=casa; time=tiempo; call=llamar; think=creo, pienso; good=buena; idea=idea; although=aunque; expensive=caro; like=gustar; nervous=nervioso; because=porque; an=un; exam=examen; tomorrow=mañana; she=ella; angry=enfadada; late=tarde`,
  },
  es: {
    words: `experiencia; aventura; extranjero; probar; subir; volar; una vez; dos veces; muchas veces; alguna vez; últimamente; todavía;
      infancia; juguete; vecino; pueblo; abuela; abuelo; recordar; crecer; cambiar; joven; antes; historia;
      si; a menos que; si no; probablemente; seguramente; posible; llover; paraguas; cancelar; quedarse; fuera; dentro;
      opinión; pensar; creer; estar de acuerdo; preferir; tener razón; aunque; sin embargo; por eso; también; por ejemplo; en mi opinión;
      enfadado; preocupado; sorprendido; orgulloso; nervioso; aburrido; novio; novia; boda; casarse; discutir; perdonar`,
    sentences: `
      ¿Alguna vez has subido a una montaña?
      He viajado al extranjero dos veces.
      Cuando era niño, vivía en un pueblo.
      Jugábamos en la calle todos los veranos.
      Si llueve, nos quedaremos en casa.
      Si tengo tiempo, te llamaré.
      Pienso que es una buena idea.
      Aunque es caro, me gusta.
      Estoy nervioso porque mañana tengo un examen.
      Está enfadada porque llego tarde.`,
    grammar: [
      { title: 'has subido', meaning: [`experiences`], about: [`The present perfect, haber + participle, talks about experiences up to now: he viajado, has subido. Alguna vez means "ever". In Spain it is also used for things done today.`], tip: [`he / has / ha + participle.`], examples: [1, 2], fill: [2, 'He', 'Has', 'Hay'] },
      { title: 'vivía, jugábamos', meaning: [`how things used to be`], about: [`The imperfect describes how things were and what you used to do: vivía en un pueblo, jugábamos en la calle. -ar verbs end in -aba, the others in -ía. Ser is irregular: era.`], tip: [`-aba for -ar verbs, -ía for the rest.`], examples: [3, 4], fill: [4, 'Jugábamos', 'Jugaremos', 'Juguemos'] },
      { title: 'si llueve', meaning: [`real conditions`], about: [`For a real possibility use si + present, then the future: si llueve, nos quedaremos. Never put the future right after si.`], tip: [`si + present, future.`], examples: [5, 6], fill: [5, 'llueve', 'lloverá', 'llovía'] },
      { title: 'pienso que', meaning: [`giving opinions`], about: [`Pienso que and creo que take the normal indicative: pienso que es una buena idea. With no in front they take the subjunctive: no pienso que sea buena idea. Aunque, "although", joins two ideas that clash.`], tip: [`pienso que + indicative.`], examples: [7, 8], fill: [7, 'que', 'de', 'si'] },
      { title: 'porque', meaning: [`giving reasons`], about: [`Porque gives the reason and is one word with no accent: estoy nervioso porque tengo un examen. ¿Por qué?, two words with an accent, asks "why?". Feelings use estar: está enfadada.`], tip: [`porque = because, ¿por qué? = why?`], examples: [9, 10], fill: [9, 'porque', 'por qué', 'pero'] },
    ],
    gloss: `alguna=some (alguna vez = ever); vez=time; has=you have; subido=climbed; una=a; montaña=mountain; he=I have; viajado=travelled; al=to the; dos=two; veces=times; cuando=when; era=I was; niño=child; vivía=I lived; en=in; un=a; jugábamos=we played; la=the; calle=street; todos=all, every; los=the; veranos=summers; si=if; llueve=it rains; nos=ourselves, us; quedaremos=we will stay; casa=home; tengo=I have; tiempo=time; te=you; llamaré=I will call; pienso=I think; que=that; es=is; buena=good; idea=idea; caro=expensive; me=me; gusta=pleases (me gusta = I like); estoy=I am; porque=because; mañana=tomorrow; examen=exam; está=is; enfadada=angry; llego=I arrive; tarde=late`,
  },
  fr: {
    words: `expérience; aventure; à l'étranger; essayer; escalader; voler; une fois; deux fois; plusieurs fois; déjà; récemment; encore;
      enfance; jouet; voisin; village; grand-mère; grand-père; se souvenir; grandir; changer; jeune; autrefois; histoire;
      si; à moins que; sinon; probablement; certainement; possible; pleuvoir; parapluie; annuler; rester; dehors; dedans;
      avis; penser; croire; être d'accord; préférer; avoir raison; bien que; cependant; donc; aussi; par exemple; à mon avis;
      en colère; inquiet; surpris; fier; nerveux; ennuyé; petit ami; petite amie; mariage; se marier; se disputer; pardonner`,
    sentences: `
      As-tu déjà escaladé une montagne?
      J'ai voyagé deux fois à l'étranger.
      Quand j'étais enfant, j'habitais dans un village.
      Nous jouions dans la rue tous les étés.
      S'il pleut, nous resterons à la maison.
      Si j'ai le temps, je t'appellerai.
      Je pense que c'est une bonne idée.
      Bien que ce soit cher, je l'aime bien.
      Je suis nerveux parce que j'ai un examen demain.
      Elle est en colère parce que je suis en retard.`,
    grammar: [
      { title: 'As-tu déjà …?', meaning: [`experiences`, `experiencias`], about: [`The passé composé also tells experiences; déjà means "ever" in questions: As-tu déjà escaladé une montagne? Count with fois: une fois, deux fois.`, `El passé composé también cuenta experiencias; déjà significa "alguna vez" en las preguntas: As-tu déjà escaladé une montagne? Se cuenta con fois: une fois, deux fois.`], tip: [`déjà + participle = ever.`, `déjà + participio = alguna vez.`], examples: [1, 2], fill: [2, 'fois', 'temps', 'heures'] },
      { title: `j'habitais`, meaning: [`how things used to be`, `cómo eran las cosas`], about: [`The imparfait describes how things were and what you used to do: j'habitais, nous jouions. Take the nous form, drop -ons and add -ais, -ait, -ions. Être is irregular: j'étais.`, `El imparfait describe cómo eran las cosas y lo que se solía hacer: j'habitais, nous jouions. Se toma la forma de nous, se quita -ons y se añade -ais, -ait, -ions. Être es irregular: j'étais.`], tip: [`-ais, -ait, -ions, -iez, -aient.`, `-ais, -ait, -ions, -iez, -aient.`], examples: [3, 4], fill: [4, 'jouions', 'jouons', 'jouerons'] },
      { title: `s'il pleut`, meaning: [`real conditions`, `condiciones reales`], about: [`For a real possibility use si + present, then the future: s'il pleut, nous resterons. Si becomes s' before il, but not before elle.`, `Para una posibilidad real se usa si + presente y luego el futuro: s'il pleut, nous resterons. Si pasa a s' delante de il, pero no de elle.`], tip: [`si + present, future.`, `si + presente, futuro.`], examples: [5, 6], fill: [5, 'resterons', 'restions', 'resterions'] },
      { title: 'je pense que', meaning: [`giving opinions`, `dar opiniones`], about: [`Je pense que takes the normal indicative: je pense que c'est une bonne idée. Bien que, "although", always takes the subjunctive: bien que ce soit cher.`, `Je pense que va con indicativo: je pense que c'est une bonne idée. Bien que, "aunque", siempre lleva subjuntivo: bien que ce soit cher.`], tip: [`bien que + subjunctive.`, `bien que + subjuntivo.`], examples: [7, 8], fill: [8, 'soit', 'est', 'était'] },
      { title: 'parce que', meaning: [`giving reasons`, `dar razones`], about: [`Parce que gives a reason: je suis nerveux parce que j'ai un examen. Que becomes qu' before a vowel: parce qu'il est tard. Feelings use être: elle est en colère.`, `Parce que da la razón: je suis nerveux parce que j'ai un examen. Que pasa a qu' delante de vocal: parce qu'il est tard. Los sentimientos usan être: elle est en colère.`], tip: [`parce que + reason.`, `parce que + razón.`], examples: [9, 10], fill: [9, 'parce', 'pour', 'car'] },
    ],
    gloss: `as-tu=have you; déjà=already, ever; escaladé=climbed; une=a; montagne=mountain; j'ai=I have; voyagé=travelled; deux=two; fois=times; à=to, at; l'étranger=abroad; quand=when; j'étais=I was; enfant=child; j'habitais=I lived; dans=in; un=a; nous=we; jouions=played (used to); la=the; rue=street; tous=all, every; les=the; étés=summers; s'il=if it; pleut=rains; resterons=will stay; maison=house, home; si=if; le=the; temps=time; je=I; t'appellerai=will call you; pense=think; que=that; c'est=it is; bonne=good; idée=idea; bien=well; ce=it, this; soit=is (subjunctive); cher=expensive; l'aime=like it; suis=am; parce=because (parce que); examen=exam; demain=tomorrow; elle=she; est=is; en=in; colère=anger; retard=delay (en retard = late)`,
  },
  de: {
    words: `Erfahrung; Abenteuer; im Ausland; probieren; besteigen; fliegen; einmal; zweimal; viele Male; schon einmal; vor Kurzem; noch;
      Kindheit; Spielzeug; Nachbar; Dorf; Großmutter; Großvater; sich erinnern; aufwachsen; ändern; jung; früher; Geschichte;
      wenn; außer wenn; sonst; wahrscheinlich; sicher; möglich; regnen; Regenschirm; absagen; bleiben; draußen; drinnen;
      Meinung; denken; glauben; einverstanden sein; vorziehen; recht haben; obwohl; jedoch; deshalb; auch; zum Beispiel; meiner Meinung nach;
      wütend; besorgt; überrascht; stolz; nervös; gelangweilt; fester Freund; feste Freundin; Hochzeit; heiraten; streiten; verzeihen`,
    sentences: `
      Hast du schon einmal einen Berg bestiegen?
      Ich war schon zweimal im Ausland.
      Als ich ein Kind war, wohnte ich in einem Dorf.
      Wir spielten jeden Sommer auf der Straße.
      Wenn es regnet, bleiben wir zu Hause.
      Wenn ich Zeit habe, rufe ich dich an.
      Ich denke, dass es eine gute Idee ist.
      Obwohl es teuer ist, gefällt es mir.
      Ich bin nervös, weil ich morgen eine Prüfung habe.
      Sie ist wütend, weil ich zu spät komme.`,
    grammar: [
      { title: 'schon einmal', meaning: [`experiences`, `experiencias`], about: [`Ask about experiences with the Perfekt and schon einmal, "ever": Hast du schon einmal einen Berg bestiegen? Count with -mal: einmal, zweimal.`, `Las experiencias se preguntan con el Perfekt y schon einmal, "alguna vez": Hast du schon einmal einen Berg bestiegen? Se cuenta con -mal: einmal, zweimal.`], tip: [`schon einmal + Perfekt.`, `schon einmal + Perfekt.`], examples: [1, 2], fill: [1, 'bestiegen', 'besteigen', 'bestieg'] },
      { title: 'als ich ein Kind war', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`Stories about the past often use the Präteritum: war, wohnte, spielten. Als, "when", is for one time or period in the past and sends its verb to the end: als ich ein Kind war.`, `Las historias del pasado suelen usar el Präteritum: war, wohnte, spielten. Als, "cuando", es para un momento o época del pasado y manda el verbo al final: als ich ein Kind war.`], tip: [`als + … + verb at the end.`, `als + … + verbo al final.`], examples: [3, 4], fill: [3, 'Als', 'Wenn', 'Wann'] },
      { title: 'wenn es regnet', meaning: [`real conditions`, `condiciones reales`], about: [`Wenn, "if" or "whenever", sends its verb to the end: wenn es regnet. The main part then starts with its verb: bleiben wir zu Hause.`, `Wenn, "si" o "cuando", manda su verbo al final: wenn es regnet. La parte principal empieza entonces por el verbo: bleiben wir zu Hause.`], tip: [`wenn …, verb + subject …`, `wenn …, verbo + sujeto …`], examples: [5, 6], fill: [5, 'bleiben', 'bleibt', 'geblieben'] },
      { title: 'dass', meaning: [`giving opinions`, `dar opiniones`], about: [`Dass, "that", sends the verb to the end: ich denke, dass es eine gute Idee ist. So does obwohl, "although": obwohl es teuer ist.`, `Dass, "que", manda el verbo al final: ich denke, dass es eine gute Idee ist. Lo mismo hace obwohl, "aunque": obwohl es teuer ist.`], tip: [`dass / obwohl + … + verb.`, `dass / obwohl + … + verbo.`], examples: [7, 8], fill: [7, 'dass', 'das', 'weil'] },
      { title: 'weil', meaning: [`giving reasons`, `dar razones`], about: [`Weil gives a reason and sends the verb to the end: weil ich morgen eine Prüfung habe. Put a comma before it.`, `Weil da la razón y manda el verbo al final: weil ich morgen eine Prüfung habe. Delante va una coma.`], tip: [`…, weil + … + verb.`, `…, weil + … + verbo.`], examples: [9, 10], fill: [9, 'weil', 'denn', 'obwohl'] },
    ],
    gloss: `hast=have; du=you; schon=already (schon einmal = ever); einmal=once; einen=a; Berg=mountain; bestiegen=climbed; war=was; zweimal=twice; im=in the; Ausland=abroad; als=when, than; ein=a; Kind=child; wohnte=lived; einem=a; spielten=played; jeden=every; Sommer=summer; auf=on; der=the; Straße=street; wenn=if, when; es=it; regnet=rains; bleiben=stay; wir=we; zu=at, too; Hause=home; Zeit=time; habe=have; rufe=call; dich=you; an=(anrufen = to call); denke=think; dass=that; eine=a; gute=good; Idee=idea; ist=is; teuer=expensive; gefällt=pleases; mir=me; bin=am; weil=because; morgen=tomorrow; Prüfung=exam; sie=she; spät=late; komme=come`,
  },
  it: {
    words: `esperienza; avventura; all'estero; provare; scalare; volare; una volta; due volte; molte volte; mai; ultimamente; ancora;
      infanzia; giocattolo; vicino di casa; villaggio; nonna; nonno; ricordare; crescere; cambiare; giovane; in passato; storia;
      se; a meno che; altrimenti; probabilmente; sicuramente; possibile; piovere; ombrello; annullare; restare; fuori; dentro;
      opinione; pensare; credere; essere d'accordo; preferire; avere ragione; anche se; però; quindi; inoltre; per esempio; secondo me;
      arrabbiato; preoccupato; sorpreso; orgoglioso; nervoso; annoiato; ragazzo; ragazza; matrimonio; sposarsi; litigare; perdonare`,
    sentences: `
      Hai mai scalato una montagna?
      Sono stato all'estero due volte.
      Da bambino vivevo in un villaggio.
      Giocavamo per strada ogni estate.
      Se piove, resteremo a casa.
      Se ho tempo, ti chiamerò.
      Penso che sia una buona idea.
      Anche se è caro, mi piace.
      Sono nervoso perché domani ho un esame.
      È arrabbiata perché sono in ritardo.`,
    grammar: [
      { title: 'Hai mai …?', meaning: [`experiences`, `experiencias`], about: [`The passato prossimo also tells experiences; mai means "ever" in questions: Hai mai scalato una montagna? Verbs with essere agree: sono stato, sono stata.`, `El passato prossimo también cuenta experiencias; mai significa "alguna vez" en las preguntas: Hai mai scalato una montagna? Los verbos con essere concuerdan: sono stato, sono stata.`], tip: [`mai + participle = ever.`, `mai + participio = alguna vez.`], examples: [1, 2], fill: [1, 'mai', 'poi', 'più'] },
      { title: 'vivevo, giocavamo', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`The imperfetto describes how things were and what you used to do: vivevo in un villaggio, giocavamo per strada. Its endings are -avo, -evo, -ivo. Da bambino means "as a child".`, `El imperfetto describe cómo eran las cosas y lo que se solía hacer: vivevo in un villaggio, giocavamo per strada. Sus terminaciones son -avo, -evo, -ivo. Da bambino significa "de niño".`], tip: [`-avo, -evo, -ivo.`, `-avo, -evo, -ivo.`], examples: [3, 4], fill: [4, 'Giocavamo', 'Giochiamo', 'Giocheremo'] },
      { title: 'se piove', meaning: [`real conditions`, `condiciones reales`], about: [`For a real possibility use se + present, then the future: se piove, resteremo a casa. In speech the present often works for both: se piove, restiamo a casa.`, `Para una posibilidad real se usa se + presente y luego el futuro: se piove, resteremo a casa. Al hablar, el presente sirve a menudo para las dos partes.`], tip: [`se + present, future.`, `se + presente, futuro.`], examples: [5, 6], fill: [5, 'resteremo', 'restavamo', 'restati'] },
      { title: 'penso che', meaning: [`giving opinions`, `dar opiniones`], about: [`Penso che and credo che take the subjunctive: penso che sia una buona idea. Anche se, "even though", takes the normal indicative: anche se è caro.`, `Penso che y credo che llevan subjuntivo: penso che sia una buona idea. Anche se, "aunque", lleva indicativo: anche se è caro.`], tip: [`penso che + subjunctive.`, `penso che + subjuntivo.`], examples: [7, 8], fill: [7, 'sia', 'essere', 'stato'] },
      { title: 'perché', meaning: [`giving reasons`, `dar razones`], about: [`Perché means both "because" and "why": sono nervoso perché ho un esame. Feelings use essere: è arrabbiata.`, `Perché significa "porque" y también "por qué": sono nervoso perché ho un esame. Los sentimientos usan essere: è arrabbiata.`], tip: [`perché = because, why.`, `perché = porque, por qué.`], examples: [9, 10], fill: [9, 'perché', 'quindi', 'però'] },
    ],
    gloss: `hai=you have; mai=ever, never; scalato=climbed; una=a; montagna=mountain; sono=I am, I have (been); stato=been; due=two; volte=times; da=as (da bambino = as a child); bambino=child; vivevo=I lived; in=in; un=a; giocavamo=we played; per=in, for; strada=street; ogni=every; estate=summer; se=if; piove=it rains; resteremo=we will stay; a=at; casa=home; ho=I have; tempo=time; ti=you; chiamerò=I will call; penso=I think; che=that; sia=is (subjunctive); buona=good; idea=idea; anche=also, even (anche se = even though); è=is; caro=expensive; mi=me; piace=pleases (mi piace = I like); perché=because, why; domani=tomorrow; esame=exam; arrabbiata=angry; ritardo=delay (in ritardo = late)`,
  },
  pt: {
    words: `experiência; aventura; exterior; experimentar; escalar; voar; uma vez; duas vezes; várias vezes; alguma vez; recentemente; ainda;
      infância; brinquedo; vizinho; vilarejo; avó; avô; lembrar; crescer; mudar; jovem; antigamente; história;
      se; a menos que; senão; provavelmente; com certeza; possível; chover; guarda-chuva; cancelar; ficar; fora; dentro;
      opinião; achar; acreditar; concordar; preferir; ter razão; embora; porém; portanto; também; por exemplo; na minha opinião;
      bravo; preocupado; surpreso; orgulhoso; nervoso; entediado; namorado; namorada; casamento; casar; brigar; perdoar`,
    sentences: `
      Você já escalou uma montanha?
      Eu já viajei para o exterior duas vezes.
      Quando eu era criança, morava num vilarejo.
      Brincávamos na rua todo verão.
      Se chover, vamos ficar em casa.
      Se eu tiver tempo, eu te ligo.
      Acho que é uma boa ideia.
      Embora seja caro, eu gosto.
      Estou nervoso porque tenho uma prova amanhã.
      Ela está brava porque estou atrasado.`,
    grammar: [
      { title: 'Você já …?', meaning: [`experiences`, `experiencias`], about: [`Experiences use the pretérito perfeito with já, "ever, already": Você já escalou uma montanha? Count with vez: uma vez, duas vezes.`, `Las experiencias usan el pretérito perfeito con já, "alguna vez, ya": Você já escalou uma montanha? Se cuenta con vez: uma vez, duas vezes.`], tip: [`já + past = ever.`, `já + pasado = alguna vez.`], examples: [1, 2], fill: [1, 'já', 'ainda', 'nunca'] },
      { title: 'morava, brincávamos', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`The imperfeito describes how things were and what you used to do: morava num vilarejo, brincávamos na rua. -ar verbs end in -ava, the others in -ia. Ser is irregular: era.`, `El imperfeito describe cómo eran las cosas y lo que se solía hacer: morava num vilarejo, brincávamos na rua. Los verbos en -ar terminan en -ava, los demás en -ia. Ser es irregular: era.`], tip: [`-ava for -ar verbs, -ia for the rest.`, `-ava en los verbos en -ar, -ia en los demás.`], examples: [3, 4], fill: [4, 'Brincávamos', 'Brincaremos', 'Brincar'] },
      { title: 'se chover', meaning: [`real conditions`, `condiciones reales`], about: [`After se, a possibility in the future takes the future subjunctive: se chover, se eu tiver tempo. For regular verbs it looks like the infinitive.`, `Tras se, una posibilidad futura lleva futuro de subjuntivo: se chover, se eu tiver tempo. En los verbos regulares se parece al infinitivo.`], tip: [`se + future subjunctive.`, `se + futuro de subjuntivo.`], examples: [5, 6], fill: [5, 'chover', 'chove', 'choveu'] },
      { title: 'acho que', meaning: [`giving opinions`, `dar opiniones`], about: [`Acho que, "I think", takes the normal indicative: acho que é uma boa ideia. Embora, "although", takes the subjunctive: embora seja caro.`, `Acho que, "creo que", va con indicativo: acho que é uma boa ideia. Embora, "aunque", lleva subjuntivo: embora seja caro.`], tip: [`embora + subjunctive.`, `embora + subjuntivo.`], examples: [7, 8], fill: [8, 'seja', 'é', 'era'] },
      { title: 'porque', meaning: [`giving reasons`, `dar razones`], about: [`Porque, one word, gives the reason; por que, two words, asks "why". Feelings and states use estar: estou nervoso, ela está brava.`, `Porque, junto, da la razón; por que, separado, pregunta "por qué". Los sentimientos y estados usan estar: estou nervoso, ela está brava.`], tip: [`porque = because.`, `porque = porque.`], examples: [9, 10], fill: [9, 'porque', 'por que', 'para'] },
    ],
    gloss: `você=you; já=already, ever; escalou=climbed; uma=a; montanha=mountain; eu=I; viajei=I travelled; para=to; o=the; duas=two; vezes=times; quando=when; era=was; criança=child; morava=lived; num=in a; brincávamos=we played; na=in the; rua=street; todo=every; verão=summer; se=if; vamos=we're going; em=at; casa=home; tiver=have (future subjunctive); tempo=time; te=you; ligo=I call; acho=I think; que=that; é=is; boa=good; ideia=idea; seja=is (subjunctive); caro=expensive; gosto=I like; estou=I am; porque=because; tenho=I have; prova=exam, test; amanhã=tomorrow; ela=she; está=is; brava=angry; atrasado=late`,
  },
  ko: {
    words: `경험|gyeongheom; 모험|moheom; 해외|haeoe; 시도하다|sidohada; 올라가다|ollagada; 날다|nalda; 한 번|han beon; 두 번|du beon; 여러 번|yeoreo beon; 혹시|hoksi; 최근에|choegeune; 아직|ajik;
      어린 시절|eorin sijeol; 장난감|jangnangam; 이웃|iut; 마을|maeul; 할머니|halmeoni; 할아버지|harabeoji; 기억하다|gieokada; 자라다|jarada; 바뀌다|bakkwida; 젊다|jeomda; 예전에|yejeone; 이야기|iyagi;
      만약|manyak; 않는 한|anneun han; 그렇지 않으면|geureochi aneumyeon; 아마도|amado; 분명히|bunmyeonghi; 가능하다|ganeunghada; 비가 오다|biga oda; 우산|usan; 취소하다|chwisohada; 머무르다|meomureuda; 밖|bak; 안|an;
      의견|uigyeon; 생각하다|saenggakada; 믿다|mitda; 동의하다|donguihada; 선호하다|seonhohada; 옳다|olta; 비록|birok; 하지만|hajiman; 그래서|geuraeseo; 또한|ttohan; 예를 들어|yereul deureo; 제 생각에는|je saenggageneun;
      화가 나다|hwaga nada; 걱정되다|geokjeongdoeda; 놀라다|nollada; 자랑스럽다|jarangseureopda; 긴장되다|ginjangdoeda; 지루하다|jiruhada; 남자 친구|namja chingu; 여자 친구|yeoja chingu; 결혼식|gyeolhonsik; 결혼하다|gyeolhonhada; 다투다|datuda; 용서하다|yongseohada`,
    sentences: `
      산에|sane 올라가|ollaga 본|bon 적이|jeogi 있어요?
      해외에|haeoee 두 번|beon 가|ga 봤어요.
      어렸을|eoryeosseul 때|ttae 마을에|maeure 살았어요|sarasseoyo.
      우리는 여름마다|yeoreummada 거리에서|georieseo 놀았어요|norasseoyo.
      비가|biga 오면|omyeon 집에|jibe 있을|isseul 거예요.
      시간이|sigani 있으면|isseumyeon 전화할게요|jeonhwahalgeyo.
      좋은|joeun 생각이라고|saenggagirago 생각해요|saenggakaeyo.
      비싸지만|bissajiman 마음에|maeume 들어요|deureoyo.
      내일|naeil 시험이|siheomi 있어서|isseoseo 긴장돼요|ginjangdwaeyo.
      제가|jega 늦어서|neujeoseo 그녀는 화가|hwaga 났어요|nasseoyo.`,
    grammar: [
      { title: '-(으)ㄴ 적이 있어요', meaning: [`experiences`, `experiencias`], about: [`Verb + (으)ㄴ 적이 있어요 means "have done before": 가 본 적이 있어요. With 보다, "try", it means "have tried": 올라가 본 적이 있어요. Count with 번: 한 번, 두 번.`, `Verbo + (으)ㄴ 적이 있어요 significa "haber hecho alguna vez": 가 본 적이 있어요. Con 보다, "probar", es "haber probado": 올라가 본 적이 있어요. Se cuenta con 번: 한 번, 두 번.`], tip: [`verb + ㄴ 적이 있어요.`, `verbo + ㄴ 적이 있어요.`], examples: [1, 2], fill: [1, '적이', '때', '것이'] },
      { title: '-았을 때', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`(으)ㄹ 때 means "when": 어렸을 때, "when I was young". Past habits simply use the past: 놀았어요. 마다 means "every": 여름마다.`, `(으)ㄹ 때 significa "cuando": 어렸을 때, "cuando era pequeño". Los hábitos del pasado van en pasado: 놀았어요. 마다 significa "cada": 여름마다.`], tip: [`noun + 마다 = every.`, `sustantivo + 마다 = cada.`], examples: [3, 4], fill: [4, '여름마다', '여름에서', '여름을'] },
      { title: '-(으)면', meaning: [`real conditions`, `condiciones reales`], about: [`Add (으)면 for "if": 비가 오면, 시간이 있으면. The result often ends in (으)ㄹ 거예요 or ㄹ게요, "I will".`, `Se añade (으)면 para "si": 비가 오면, 시간이 있으면. El resultado suele terminar en (으)ㄹ 거예요 o ㄹ게요, "lo haré".`], tip: [`stem + (으)면.`, `raíz + (으)면.`], examples: [5, 6], fill: [5, '오면', '와서', '오지만'] },
      { title: '-다고 생각해요', meaning: [`giving opinions`, `dar opiniones`], about: [`To give an opinion, add 다고 or (이)라고 before 생각해요: 좋은 생각이라고 생각해요. 지만 means "but, although": 비싸지만 마음에 들어요.`, `Para opinar se añade 다고 o (이)라고 delante de 생각해요: 좋은 생각이라고 생각해요. 지만 significa "pero, aunque": 비싸지만 마음에 들어요.`], tip: [`stem + 지만 = although.`, `raíz + 지만 = aunque.`], examples: [7, 8], fill: [8, '비싸지만', '비싸서', '비싸면'] },
      { title: '-아서/어서', meaning: [`giving reasons`, `dar razones`], about: [`Add 아서 or 어서 to give a reason: 시험이 있어서 긴장돼요, 늦어서. The reason always comes first.`, `Se añade 아서 o 어서 para dar la razón: 시험이 있어서 긴장돼요, 늦어서. La razón siempre va primero.`], tip: [`reason + 아서/어서, result.`, `razón + 아서/어서, resultado.`], examples: [9, 10], fill: [9, '있어서', '있지만', '있으면'] },
    ],
    gloss: `산에|sane=to the mountain; 올라가|ollaga=go up; 본|bon=tried (having done); 적이|jeogi=time, experience (as the subject); 있어요|isseoyo=there is, have; 해외에|haeoee=abroad; 번|beon=times; 가|ga=go; 봤어요|bwasseoyo=tried, saw; 어렸을|eoryeosseul=was young; 때|ttae=when, time; 마을에|maeure=in a village; 살았어요|sarasseoyo=lived; 여름마다|yeoreummada=every summer; 거리에서|georieseo=in the street; 놀았어요|norasseoyo=played; 비가|biga=rain (as the subject); 오면|omyeon=if (it) comes; 집에|jibe=at home; 있을|isseul=will be; 거예요|geoyeyo=(future ending); 시간이|sigani=time (as the subject); 있으면|isseumyeon=if (I) have; 전화할게요|jeonhwahalgeyo=I will call; 좋은|joeun=good; 생각이라고|saenggagirago=that (it) is an idea; 생각해요|saenggakaeyo=I think; 비싸지만|bissajiman=although it is expensive; 마음에|maeume=to (my) heart; 들어요|deureoyo=enters (마음에 들어요 = I like it); 내일|naeil=tomorrow; 시험이|siheomi=an exam (as the subject); 있어서|isseoseo=because there is; 긴장돼요|ginjangdwaeyo=I am nervous; 제가|jega=I (as the subject); 늦어서|neujeoseo=because (I) was late; 화가|hwaga=anger (as the subject); 났어요|nasseoyo=arose (화가 났어요 = got angry)`,
  },
  zh: {
    words: `经验|jīngyàn; 冒险|màoxiǎn; 国外|guówài; 尝试|chángshì; 爬|pá; 飞|fēi; 一次|yí cì; 两次|liǎng cì; 很多次|hěn duō cì; 曾经|céngjīng; 最近|zuìjìn; 还|hái;
      童年|tóngnián; 玩具|wánjù; 邻居|línjū; 村子|cūnzi; 奶奶|nǎinai; 爷爷|yéye; 记得|jìde; 长大|zhǎngdà; 改变|gǎibiàn; 年轻|niánqīng; 从前|cóngqián; 故事|gùshi;
      如果|rúguǒ; 除非|chúfēi; 否则|fǒuzé; 大概|dàgài; 一定|yídìng; 有可能|yǒu kěnéng; 下雨|xiàyǔ; 雨伞|yǔsǎn; 取消|qǔxiāo; 待|dāi; 外面|wàimiàn; 里面|lǐmiàn;
      意见|yìjiàn; 觉得|juéde; 相信|xiāngxìn; 同意|tóngyì; 更喜欢|gèng xǐhuan; 对|duì; 虽然|suīrán; 不过|búguò; 所以|suǒyǐ; 也|yě; 比如|bǐrú; 我认为|wǒ rènwéi;
      生气|shēngqì; 担心|dānxīn; 惊讶|jīngyà; 骄傲|jiāo'ào; 紧张|jǐnzhāng; 无聊|wúliáo; 男朋友|nánpéngyou; 女朋友|nǚpéngyou; 婚礼|hūnlǐ; 结婚|jiéhūn; 吵架|chǎojià; 原谅|yuánliàng`,
    sentences: `
      你|nǐ 爬 过|guo 山 吗|ma？
      我 去|qù 过 国外 两次。
      我 小时候|xiǎoshíhou 住|zhù 在 一 个|gè 村子 里。
      我们 每年|měinián 夏天|xiàtiān 都|dōu 在 街上|jiēshang 玩|wán。
      如果 下雨， 我们 就|jiù 待 在 家|jiā。
      如果 我 有 时间|shíjiān， 我 会|huì 给|gěi 你 打|dǎ 电话|diànhuà。
      我 觉得 这|zhè 是 个 好 主意|zhǔyi。
      虽然 很 贵|guì， 但是|dànshì 我 喜欢。
      我 很 紧张， 因为 明天|míngtiān 有 考试|kǎoshì。
      她 很 生气， 因为 我 迟到|chídào 了|le。`,
    grammar: [
      { title: '过', meaning: [`experiences`, `experiencias`], about: [`Add 过 after a verb for something you have done at some time: 我去过国外, 你爬过山吗? Put 吗 at the end for a yes-or-no question. Count with 次: 两次.`, `Se añade 过 tras el verbo para algo que se ha hecho alguna vez: 我去过国外, 你爬过山吗? 吗 al final forma una pregunta de sí o no. Se cuenta con 次: 两次.`], tip: [`verb + 过 = have done before.`, `verbo + 过 = haber hecho alguna vez.`], examples: [1, 2], fill: [2, '过', '着', '在'] },
      { title: '小时候', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`Chinese has no past tense: time words like 小时候, "as a child", and 从前 set the scene. 都 after a time word means "every time, always": 每年夏天都在街上玩.`, `El chino no tiene tiempo pasado: palabras como 小时候, "de niño", y 从前 sitúan la acción. 都 tras una expresión de tiempo significa "siempre": 每年夏天都在街上玩.`], tip: [`每 + time + 都 = every time.`, `每 + tiempo + 都 = cada vez.`], examples: [3, 4], fill: [4, '都', '也', '还'] },
      { title: '如果…就', meaning: [`real conditions`, `condiciones reales`], about: [`如果 means "if"; the result often has 就, "then": 如果下雨，我们就待在家. 会 means "will": 我会给你打电话.`, `如果 significa "si"; el resultado suele llevar 就, "entonces": 如果下雨，我们就待在家. 会 significa "lo haré": 我会给你打电话.`], tip: [`如果 …，subject + 就 + verb.`, `如果 …，sujeto + 就 + verbo.`], examples: [5, 6], fill: [5, '就', '才', '都'] },
      { title: '我觉得', meaning: [`giving opinions`, `dar opiniones`], about: [`我觉得 gives an opinion, with no word for "that": 我觉得这是个好主意. 虽然…但是 is "although": both halves have their own word.`, `我觉得 da una opinión, sin "que": 我觉得这是个好主意. 虽然…但是 es "aunque": cada mitad lleva su palabra.`], tip: [`虽然 …，但是 ….`, `虽然 …，但是 ….`], examples: [7, 8], fill: [8, '但是', '所以', '因为'] },
      { title: '因为', meaning: [`giving reasons`, `dar razones`], about: [`因为 gives the reason: 我很紧张，因为明天有考试. Put the reason first and you can add 所以, "so": 因为明天有考试，所以我很紧张.`, `因为 da la razón: 我很紧张，因为明天有考试. Si la razón va primero, se puede añadir 所以, "por eso": 因为明天有考试，所以我很紧张.`], tip: [`因为 … 所以 ….`, `因为 … 所以 ….`], examples: [9, 10], fill: [10, '因为', '所以', '但是'] },
    ],
    gloss: `你|nǐ=you; 过|guo=(have done before); 吗|ma=(question); 小时候|xiǎoshíhou=as a child; 住|zhù=to live; 每年|měinián=every year; 夏天|xiàtiān=summer; 都|dōu=all, always; 街上|jiēshang=in the street; 玩|wán=to play; 就|jiù=then; 时间|shíjiān=time; 会|huì=will; 打|dǎ=to make (a call); 电话|diànhuà=phone call; 这|zhè=this; 主意|zhǔyi=idea; 贵|guì=expensive; 但是|dànshì=but; 明天|míngtiān=tomorrow; 考试|kǎoshì=exam; 她|tā=she; 迟到|chídào=to be late; 因为|yīnwèi=because`,
  },
  ar: {
    words: `تجربة|tajriba; مغامرة|mughāmara; في الخارج|fī al-khārij; يجرب|yujarrib; يتسلق|yatasallaq; يطير|yaṭīr; مرة واحدة|marra wāḥida; مرتين|marratayn; مرات كثيرة|marrāt kathīra; من قبل|min qabl; مؤخراً|muʾakhkharan; لا يزال|lā yazāl;
      الطفولة|aṭ-ṭufūla; دمية|dumya; جار|jār; قرية|qarya; جدة|jadda; جد|jadd; يتذكر|yatadhakkar; يكبر|yakbur; يتغير|yataghayyar; شاب|shābb; في الماضي|fī al-māḍī; قصة|qiṣṣa;
      إذا|idhā; إلا إذا|illā idhā; وإلا|wa-illā; على الأرجح|ʿalā al-arjaḥ; بالتأكيد|bit-taʾkīd; ممكن|mumkin; تمطر|tumṭir; مظلة|miẓalla; يلغي|yulghī; يبقى|yabqā; خارجاً|khārijan; داخلاً|dākhilan;
      رأي|raʾy; يفكر|yufakkir; يعتقد|yaʿtaqid; يوافق|yuwāfiq; يفضل|yufaḍḍil; محق|muḥiqq; رغم|raghma; غير أن|ghayra anna; لذلك|li-dhālik; أيضاً|ayḍan; مثلاً|mathalan; في رأيي|fī raʾyī;
      غاضب|ghāḍib; قلق|qaliq; مندهش|mundahish; فخور|fakhūr; متوتر|mutawattir; ضجر|ḍajir; حبيب|ḥabīb; حبيبة|ḥabība; حفل زفاف|ḥafl zifāf; يتزوج|yatazawwaj; يتشاجر|yatashājar; يسامح|yusāmiḥ`,
    sentences: `
      هل|hal تسلقت|tasallaqta جبلاً|jabalan في|fī حياتك|ḥayātik؟
      سافرت|sāfartu إلى|ilā الخارج|al-khārij مرتين.
      عندما|ʿindamā كنت|kuntu طفلاً|ṭiflan، كنت أعيش|aʿīsh في قرية.
      كنا|kunnā نلعب|nalʿab في الشارع|ash-shāriʿ كل|kull صيف|ṣayf.
      إذا أمطرت|amṭarat، سنبقى|sa-nabqā في البيت|al-bayt.
      إذا كان|kāna عندي|ʿindī وقت|waqt، سأتصل|sa-attaṣil بك|bik.
      أعتقد|aʿtaqid أنها|annahā فكرة|fikra جيدة|jayyida.
      رغم أنه|annahu غالٍ|ghālin، إلا|illā أنني|annanī أحبه|uḥibbuh.
      أنا|anā متوتر لأن|li-anna عندي امتحاناً|imtiḥānan غداً|ghadan.
      هي|hiya غاضبة|ghāḍiba لأنني|li-annanī متأخر|mutaʾakhkhir.`,
    grammar: [
      { title: 'هل … ؟', meaning: [`experiences`, `experiencias`], about: [`Start a yes-or-no question with هل: هل تسلقت جبلاً؟ The past ending تَ means "you": تسلقتَ, you climbed. Count with مرة: مرة واحدة, مرتين.`, `Las preguntas de sí o no empiezan con هل: هل تسلقت جبلاً؟ La terminación de pasado تَ significa "tú": تسلقتَ, escalaste. Se cuenta con مرة: مرة واحدة, مرتين.`], tip: [`هل + sentence = yes-or-no question.`, `هل + frase = pregunta de sí o no.`], examples: [1, 2], fill: [2, 'مرتين', 'مرة', 'مرات'] },
      { title: 'كنت أعيش', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`كان + a present verb describes how things used to be: كنت أعيش, I used to live; كنا نلعب, we used to play. عندما means "when".`, `كان + verbo en presente describe cómo eran las cosas: كنت أعيش, vivía; كنا نلعب, jugábamos. عندما significa "cuando".`], tip: [`كان + present verb = used to.`, `كان + verbo en presente = solía.`], examples: [3, 4], fill: [4, 'كنا', 'كان', 'نكون'] },
      { title: 'إذا', meaning: [`real conditions`, `condiciones reales`], about: [`إذا, "if", is usually followed by a past verb, even about the future: إذا أمطرت, if it rains. The result takes سـ: سنبقى, we will stay.`, `إذا, "si", suele ir seguido de un verbo en pasado, aunque hable del futuro: إذا أمطرت, si llueve. El resultado lleva سـ: سنبقى, nos quedaremos.`], tip: [`إذا + past, سـ + present.`, `إذا + pasado, سـ + presente.`], examples: [5, 6], fill: [5, 'أمطرت', 'تمطر', 'ستمطر'] },
      { title: 'أعتقد أن', meaning: [`giving opinions`, `dar opiniones`], about: [`أعتقد أن, "I think that", takes a pronoun ending or a noun: أعتقد أنها فكرة جيدة. رغم أن … إلا أن means "although … still".`, `أعتقد أن, "creo que", lleva un pronombre unido o un sustantivo: أعتقد أنها فكرة جيدة. رغم أن … إلا أن significa "aunque … de todos modos".`], tip: [`أن + ـها / ـه / ـني.`, `أن + ـها / ـه / ـني.`], examples: [7, 8], fill: [7, 'أنها', 'هي', 'التي'] },
      { title: 'لأن', meaning: [`giving reasons`, `dar razones`], about: [`لأن, "because", also takes a pronoun ending: لأنني متأخر, because I am late. عندي means "I have": عندي امتحان, I have an exam.`, `لأن, "porque", también lleva un pronombre unido: لأنني متأخر, porque llego tarde. عندي significa "tengo": عندي امتحان.`], tip: [`لأن + ـني = because I.`, `لأن + ـني = porque yo.`], examples: [9, 10], fill: [10, 'لأنني', 'لكنني', 'لذلك'] },
    ],
    gloss: `هل|hal=(yes-or-no question); تسلقت|tasallaqta=you climbed; جبلاً|jabalan=a mountain; حياتك|ḥayātik=your life; سافرت|sāfartu=I travelled; الخارج|al-khārij=abroad, outside; عندما|ʿindamā=when; كنت|kuntu=I was; طفلاً|ṭiflan=a child; أعيش|aʿīsh=I live; كنا|kunnā=we were; نلعب|nalʿab=we play; الشارع|ash-shāriʿ=the street; كل|kull=every; صيف|ṣayf=summer; أمطرت|amṭarat=it rained, if it rains; سنبقى|sa-nabqā=we will stay; كان|kāna=was; عندي|ʿindī=I have; وقت|waqt=time; سأتصل|sa-attaṣil=I will call; بك|bik=you; أعتقد|aʿtaqid=I think; أنها|annahā=that it; فكرة|fikra=idea; جيدة|jayyida=good; أنه|annahu=that it; غالٍ|ghālin=expensive; إلا|illā=except, yet; أنني|annanī=that I; أحبه|uḥibbuh=I like it; لأن|li-anna=because; امتحاناً|imtiḥānan=an exam; غداً|ghadan=tomorrow; غاضبة|ghāḍiba=angry; لأنني|li-annanī=because I; متأخر|mutaʾakhkhir=late`,
  },
  ja: {
    words: `経験|けいけん; 冒険|ぼうけん; 海外|かいがい; 試す|ためす; 登る|のぼる; 飛ぶ|とぶ; 一回|いっかい; 二回|にかい; 何回も|なんかいも; 今まで|いままで; 最近|さいきん; まだ;
      子供のころ|こどものころ; おもちゃ; 近所の人|きんじょのひと; 村|むら; 祖母|そぼ; 祖父|そふ; 覚えている|おぼえている; 育つ|そだつ; 変わる|かわる; 若い|わかい; 昔|むかし; 話|はなし;
      もし; 限り|かぎり; そうでなければ; おそらく; きっと; 可能|かのう; 雨が降る|あめがふる; 傘|かさ; キャンセルする; 残る|のこる; 外|そと; 中|なか;
      意見|いけん; 思う|おもう; 信じる|しんじる; 賛成する|さんせいする; 好む|このむ; 正しい|ただしい; けれど; しかし; だから; また; 例えば|たとえば; 私の意見では|わたしのいけんでは;
      怒る|おこる; 心配する|しんぱいする; 驚く|おどろく; 誇りに思う|ほこりにおもう; 緊張する|きんちょうする; 退屈|たいくつ; 彼氏|かれし; 恋人|こいびと; 結婚式|けっこんしき; 結婚する|けっこんする; けんかする; 許す|ゆるす`,
    sentences: `
      山[やま] に 登った[のぼった] こと が あります か 。
      海外[かいがい] に 二回[にかい] 行った[いった] こと が あります 。
      子供[こども] の ころ 、 村[むら] に 住んで[すんで] いました 。
      毎年[まいとし] の 夏[なつ] 、 道[みち] で 遊んで[あそんで] いました 。
      雨[あめ] が 降ったら[ふったら] 、 家[いえ] に います 。
      時間[じかん] が あったら 、 電話[でんわ] します 。
      いい 考え[かんがえ] だ と 思います[おもいます] 。
      高い[たかい] けれど 、 気に入って[きにいって] います 。
      明日[あした] 試験[しけん] が ある ので 、 緊張[きんちょう] して います 。
      私[わたし] が 遅れた[おくれた] ので 、 彼女[かのじょ] は 怒って[おこって] います 。`,
    grammar: [
      { title: '〜たことがあります', meaning: [`experiences`, `experiencias`], about: [`The plain past + ことがあります means "have done before": 山に登ったことがありますか. Count times with 回: 一回, 二回.`, `El pasado simple + ことがあります significa "haber hecho alguna vez": 山に登ったことがありますか. Las veces se cuentan con 回: 一回, 二回.`], tip: [`plain past + ことがあります.`, `pasado simple + ことがあります.`], examples: [1, 2], fill: { before: '山に登った', after: 'がありますか。', options: ['こと', 'もの', 'ところ'] } },
      { title: '〜ていました', meaning: [`how things used to be`, `cómo eran las cosas`], about: [`〜ていました describes how things were over a time in the past: 村に住んでいました. 子供のころ means "when I was a child".`, `〜ていました describe cómo eran las cosas durante un tiempo en el pasado: 村に住んでいました. 子供のころ significa "de niño".`], tip: [`て-form + いました.`, `forma て + いました.`], examples: [3, 4], fill: { before: '子供のころ、村に住んで', after: '。', options: ['いました', 'います', 'いません'] } },
      { title: '〜たら', meaning: [`real conditions`, `condiciones reales`], about: [`The plain past + ら makes "if" or "when": 雨が降ったら, 時間があったら. The result comes after the comma.`, `El pasado simple + ら forma "si" o "cuando": 雨が降ったら, 時間があったら. El resultado va tras la coma.`], tip: [`plain past + ら.`, `pasado simple + ら.`], examples: [5, 6], fill: { before: '雨が', after: '、家にいます。', options: ['降ったら', '降って', '降る'] } },
      { title: '〜と思います', meaning: [`giving opinions`, `dar opiniones`], about: [`Plain form + と思います gives an opinion: いい考えだと思います. After a noun, put だ before と. けれど means "but, although".`, `Forma simple + と思います da una opinión: いい考えだと思います. Tras un sustantivo se pone だ delante de と. けれど significa "pero, aunque".`], tip: [`plain form + と思います.`, `forma simple + と思います.`], examples: [7, 8], fill: { before: 'いい考えだと', after: '。', options: ['思います', '言います', 'します'] } },
      { title: '〜ので', meaning: [`giving reasons`, `dar razones`], about: [`Plain form + ので gives a reason: 試験があるので、緊張しています. から means the same but sounds more direct.`, `Forma simple + ので da la razón: 試験があるので、緊張しています. から significa lo mismo pero suena más directo.`], tip: [`reason + ので, result.`, `razón + ので, resultado.`], examples: [9, 10], fill: { before: '明日試験がある', after: '、緊張しています。', options: ['ので', 'のに', 'けど'] } },
    ],
    gloss: `登った|のぼった=climbed; こと=thing, experience; か=(question); 行った|いった=went; 子供|こども=child; の=of, 's; ころ=time, days; 住んで|すんで=living; いました=was (doing); 毎年|まいとし=every year; 夏|なつ=summer; 遊んで|あそんで=playing; 雨|あめ=rain; 降ったら|ふったら=if it rains; 時間|じかん=time; あったら=if (I) have; 電話|でんわ=phone call; 考え|かんがえ=idea; だ=is; と=that (quoting); 思います|おもいます=I think; 気に入って|きにいって=liking; 明日|あした=tomorrow; 試験|しけん=exam; ある=there is; ので=because; 緊張|きんちょう=nervousness; して=doing; 遅れた|おくれた=was late; 彼女|かのじょ=she; 怒って|おこって=being angry`,
  },
};
