/**
 * The fifth level: regrets, formal language, doubt and hope, idioms, and arguing a point. Every language lists the
 * same 60 words and 10 sentences in the same order (words from 0, sentences from 1). The idioms are each language's
 * own way of saying the same thing, so one language's idiom is given as the meaning of another's.
 * 1 If I had known, I would have come earlier. 2 I regret not having studied more.
 * 3 Could you send me the information, please? 4 I would be grateful for your help. 5 I doubt that he will come.
 * 6 I hope that you are well. 7 The exam was a piece of cake. 8 I met him by chance. 9 Nevertheless, there is no evidence.
 * 10 In conclusion, we need more time.
 */
export const UNITS = [
  { level: 5, title: 'Regrets and ambitions', subtitle: 'If only I had known', lessons: [['Regrets', 6], ['Ambitions', 6]] },
  { level: 5, title: 'Formal language', subtitle: 'Write and speak politely', lessons: [['Formal requests', 6], ['Polite phrases', 6]] },
  { level: 5, title: 'Doubts and hopes', subtitle: 'Shades of certainty', lessons: [['How sure?', 6], ['Hopes and fears', 6]] },
  { level: 5, title: 'Idioms', subtitle: 'Say it like a native', lessons: [['Everyday idioms', 6], ['Fixed expressions', 6]] },
  { level: 5, title: 'Debate', subtitle: 'Build an argument', lessons: [['Arguing a point', 6], ['Linking an argument', 6]] },
];
export const POS = [
  'noun', 'noun', 'noun', 'verb', 'verb', 'noun', 'noun', 'noun', 'noun', 'verb', 'noun', 'noun',
  'noun', 'noun', 'verb', 'verb', 'verb', 'noun', 'adjective', 'adjective', 'word', 'word', 'word', 'phrase',
  'verb', 'adjective', 'adjective', 'adjective', 'adjective', 'verb', 'verb', 'verb', 'verb', 'verb', 'phrase', 'adjective',
  ...Array(12).fill('phrase'),
  'noun', 'noun', 'noun', 'verb', 'verb', 'verb', ...Array(6).fill('word'),
];
/** Word → the sentence that shows it in use. */
export const EXAMPLES = { 1: 2, 18: 4, 24: 5, 30: 6, 36: 7, 44: 8, 55: 9, 59: 10 };

export const LANGS = {
  en: {
    words: `mistake; regret; opportunity; to miss; to admit; consequence; career; success; failure; to achieve; goal; effort;
      request; application; to apply; to inform; to confirm; appointment; grateful; available; unfortunately; regarding; attached; as soon as possible;
      to doubt; certain; likely; unlikely; obvious; to suppose; to hope; to fear; to insist; to demand; a pity; glad;
      a piece of cake; to cost an arm and a leg; to rain cats and dogs; to sleep like a log; to kill two birds with one stone; to have your head in the clouds;
      by the way; on purpose; by chance; in any case; little by little; from time to time;
      argument; evidence; point of view; to claim; to convince; to deny; furthermore; nevertheless; whereas; as a result; on the other hand; in conclusion`,
    sentences: `
      If I had known, I would have come earlier.
      I regret not having studied more.
      Could you send me the information, please?
      I would be grateful for your help.
      I doubt that he will come.
      I hope that you are well.
      The exam was a piece of cake.
      I met him by chance.
      Nevertheless, there is no evidence.
      In conclusion, we need more time.`,
    grammar: [
      { title: 'If I had known', meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use if + had + past participle, then would have + past participle: if I had known, I would have come earlier. Regret + -ing says what you did or didn't do: I regret not having studied.`, `Para lamentar el pasado se usa if + had + participio y luego would have + participio: if I had known, I would have come earlier. Regret + -ing dice lo que hiciste o no: I regret not having studied.`], tip: [`if + had done, would have done.`, `if + had done, would have done.`], examples: [1, 2], fill: [1, 'had', 'have', 'would'] },
      { title: 'Could you …?', meaning: [`polite requests`, `peticiones corteses`], about: [`Could you and would you make polite requests: Could you send me the information, please? I would be grateful for … is a formal way to ask.`, `Could you y would you hacen peticiones educadas: Could you send me the information, please? I would be grateful for … es una forma formal de pedir.`], tip: [`Could you + verb, please?`, `Could you + verbo, please?`], examples: [3, 4], fill: [3, 'Could', 'Should', 'Must'] },
      { title: 'I doubt that', meaning: [`doubt and hope`, `duda y deseo`], about: [`After doubt and hope English uses an ordinary clause: I doubt that he will come, I hope you are well. That can be left out after hope.`, `Tras doubt y hope el inglés usa una oración normal: I doubt that he will come, I hope you are well. Tras hope se puede omitir that.`], tip: [`I doubt / hope (that) + clause.`, `I doubt / hope (that) + oración.`], examples: [5, 6], fill: [5, 'doubt', 'doubts', 'doubtful'] },
      { title: 'a piece of cake', meaning: [`idioms`, `modismos`], about: [`Idioms keep their words, but the verb changes like any other: it was a piece of cake, it costs an arm and a leg, it rained cats and dogs. Never translate them word for word.`, `Los modismos mantienen sus palabras, pero el verbo cambia como cualquier otro: it was a piece of cake, it costs an arm and a leg. Nunca se traducen palabra por palabra.`], tip: [`a piece of cake = very easy.`, `a piece of cake = pan comido.`], examples: [7, 8], fill: [7, 'piece', 'slice', 'part'] },
      { title: 'Nevertheless,', meaning: [`linking an argument`, `conectores del discurso`], about: [`Connectors that open a sentence take a comma: Nevertheless, there is no evidence. In conclusion, … Whereas joins two contrasting halves of one sentence; furthermore adds a point.`, `Los conectores que abren la frase llevan coma: Nevertheless, there is no evidence. In conclusion, … Whereas une dos mitades opuestas de una frase; furthermore añade un punto.`], tip: [`Connector + comma + sentence.`, `Conector + coma + frase.`], examples: [9, 10], fill: [9, 'Nevertheless', 'Because', 'Although'] },
    ],
    gloss: `if=si; had=hubiera; known=sabido; would=(condicional); have=haber; come=venido, venir; earlier=antes; regret=lamento; not=no; having=haber; studied=estudiado; more=más; could=podría; you=usted, tú; send=enviar; me=me; the=el, la; information=información; please=por favor; be=estar, ser; grateful=agradecido; for=por; your=su; help=ayuda; doubt=dudo; that=que; he=él; will=(futuro); hope=espero; are=está; well=bien; exam=examen; was=fue; a=un; piece=trozo; of=de; cake=pastel (a piece of cake = pan comido); met=conocí; him=lo, él; by=por; chance=casualidad; nevertheless=sin embargo; there=allí (there is = hay); is=es, hay; no=ningún, no; evidence=pruebas; in=en; conclusion=conclusión; we=nosotros; need=necesitamos; time=tiempo`,
  },
  es: {
    words: `error; arrepentimiento; ocasión; dejar pasar; admitir; consecuencia; carrera; éxito; fracaso; lograr; meta; esfuerzo;
      solicitud; candidatura; solicitar; informar; confirmar; cita; agradecido; disponible; lamentablemente; en relación con; adjunto; cuanto antes;
      dudar; seguro; probable; improbable; evidente; suponer; esperar; temer; insistir; exigir; una lástima; contento;
      pan comido; costar un ojo de la cara; llover a cántaros; dormir como un tronco; matar dos pájaros de un tiro; estar en las nubes;
      por cierto; a propósito; por casualidad; en todo caso; poco a poco; de vez en cuando;
      argumento; prueba; punto de vista; afirmar; convencer; negar; además; no obstante; mientras que; como resultado; por otro lado; en conclusión`,
    sentences: `
      Si lo hubiera sabido, habría venido antes.
      Me arrepiento de no haber estudiado más.
      ¿Podría enviarme la información, por favor?
      Le estaría muy agradecido por su ayuda.
      Dudo que venga.
      Espero que estés bien.
      El examen fue pan comido.
      Lo conocí por casualidad.
      No obstante, no hay pruebas.
      En conclusión, necesitamos más tiempo.`,
    grammar: [
      { title: 'si lo hubiera sabido', meaning: [`past regrets`], about: [`For past regrets use si + pluperfect subjunctive, then the conditional perfect: si lo hubiera sabido, habría venido antes. Arrepentirse de + infinitive: me arrepiento de no haber estudiado.`], tip: [`si + hubiera + participle, habría + participle.`], examples: [1, 2], fill: [1, 'hubiera', 'habría', 'había'] },
      { title: '¿Podría …?', meaning: [`polite requests`], about: [`The conditional makes requests polite: ¿podría enviarme…?, le estaría agradecido. Use the usted forms, le and su, with people you don't know well.`], tip: [`¿podría + infinitive?`], examples: [3, 4], fill: [3, 'Podría', 'Puedo', 'Podemos'] },
      { title: 'dudo que venga', meaning: [`doubt and hope`], about: [`Verbs of doubt, hope and wishing take the subjunctive in the next clause: dudo que venga, espero que estés bien. Creo que, with no doubt in it, does not.`], tip: [`dudo / espero que + subjunctive.`], examples: [5, 6], fill: [5, 'venga', 'viene', 'vendrá'] },
      { title: 'pan comido', meaning: [`idioms`], about: [`Idioms are fixed, but their verbs change normally: fue pan comido, cuesta un ojo de la cara, llovía a cántaros. Never translate them word for word.`], tip: [`pan comido = very easy.`], examples: [7, 8], fill: [7, 'comido', 'comida', 'comer'] },
      { title: 'no obstante', meaning: [`linking an argument`], about: [`No obstante and sin embargo, "however", open a sentence and take a comma. Mientras que contrasts two halves; además adds a point; en conclusión sums up.`], tip: [`connector + comma + sentence.`], examples: [9, 10], fill: [10, 'conclusión', 'conclusiones', 'concluir'] },
    ],
    gloss: `si=if; lo=it, him; hubiera=had (subjunctive); sabido=known; habría=would have; venido=come; antes=before, earlier; me=myself, me; arrepiento=I regret; de=of; no=not, no; haber=to have; estudiado=studied; más=more; podría=could you; enviarme=send me; la=the; información=information; por=for, by; favor=favour (por favor = please); le=you, to you (formal); estaría=I would be; muy=very; su=your; ayuda=help; dudo=I doubt; que=that; venga=comes (subjunctive); espero=I hope; estés=you are (subjunctive); bien=well; el=the; examen=exam; fue=was; conocí=I met; casualidad=chance; hay=there is; pruebas=evidence; en=in; necesitamos=we need; tiempo=time; pan=bread; comido=eaten (pan comido = very easy); obstante=(no obstante = nevertheless); conclusión=conclusion`,
  },
  fr: {
    words: `erreur; regret; occasion; manquer; admettre; conséquence; carrière; succès; échec; réussir; objectif; effort;
      demande; candidature; postuler; informer; confirmer; rendez-vous; reconnaissant; disponible; malheureusement; concernant; ci-joint; dès que possible;
      douter; certain; probable; peu probable; évident; supposer; espérer; craindre; insister; exiger; dommage; content;
      c'est du gâteau; coûter les yeux de la tête; pleuvoir des cordes; dormir comme un loir; faire d'une pierre deux coups; être dans la lune;
      au fait; exprès; par hasard; en tout cas; petit à petit; de temps en temps;
      argument; preuve; point de vue; affirmer; convaincre; nier; de plus; néanmoins; tandis que; par conséquent; d'un autre côté; en conclusion`,
    sentences: `
      Si j'avais su, je serais venu plus tôt.
      Je regrette de ne pas avoir étudié davantage.
      Pourriez-vous m'envoyer les informations, s'il vous plaît?
      Je vous serais reconnaissant de votre aide.
      Je doute qu'il vienne.
      J'espère que vous allez bien.
      L'examen, c'était du gâteau.
      Je l'ai rencontré par hasard.
      Néanmoins, il n'y a aucune preuve.
      En conclusion, nous avons besoin de plus de temps.`,
    grammar: [
      { title: `si j'avais su`, meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use si + plus-que-parfait, then the past conditional: si j'avais su, je serais venu plus tôt. Regretter de + infinitive: je regrette de ne pas avoir étudié.`, `Para lamentar el pasado se usa si + plus-que-parfait y luego el condicional pasado: si j'avais su, je serais venu plus tôt. Regretter de + infinitivo: je regrette de ne pas avoir étudié.`], tip: [`si + avais / étais + participle, conditional past.`, `si + avais / étais + participio, condicional pasado.`], examples: [1, 2], fill: [1, 'serais', 'suis', 'serai'] },
      { title: 'Pourriez-vous …?', meaning: [`polite requests`, `peticiones corteses`], about: [`The conditional makes requests polite: Pourriez-vous m'envoyer…? Je vous serais reconnaissant de … is a classic formal phrase.`, `El condicional hace educadas las peticiones: Pourriez-vous m'envoyer…? Je vous serais reconnaissant de … es una fórmula formal clásica.`], tip: [`Pourriez-vous + infinitive?`, `Pourriez-vous + infinitivo?`], examples: [3, 4], fill: [3, 'Pourriez', 'Pourrons', 'Pouviez'] },
      { title: `je doute qu'il vienne`, meaning: [`doubt and hope`, `duda y deseo`], about: [`Doubt, fear and wishes take the subjunctive: je doute qu'il vienne. Espérer is the exception and takes the indicative: j'espère que vous allez bien.`, `La duda, el temor y el deseo llevan subjuntivo: je doute qu'il vienne. Espérer es la excepción y lleva indicativo: j'espère que vous allez bien.`], tip: [`douter que + subjunctive, espérer que + indicative.`, `douter que + subjuntivo, espérer que + indicativo.`], examples: [5, 6], fill: [5, 'vienne', 'vient', 'viendra'] },
      { title: `c'est du gâteau`, meaning: [`idioms`, `modismos`], about: [`Idioms are fixed, but their verbs change normally: c'était du gâteau, ça coûte les yeux de la tête, il pleuvait des cordes. Never translate them word for word.`, `Los modismos son fijos, pero el verbo cambia con normalidad: c'était du gâteau, ça coûte les yeux de la tête. Nunca se traducen palabra por palabra.`], tip: [`c'est du gâteau = very easy.`, `c'est du gâteau = pan comido.`], examples: [7, 8], fill: [7, 'gâteau', 'pain', 'beurre'] },
      { title: 'néanmoins', meaning: [`linking an argument`, `conectores del discurso`], about: [`Néanmoins and cependant, "however", open a sentence with a comma. Tandis que contrasts two halves; de plus adds a point; en conclusion sums up.`, `Néanmoins y cependant, "sin embargo", abren la frase con coma. Tandis que contrapone dos mitades; de plus añade un punto; en conclusion resume.`], tip: [`connector + comma + sentence.`, `conector + coma + frase.`], examples: [9, 10], fill: [9, 'Néanmoins', 'Puisque', 'Lorsque'] },
    ],
    gloss: `si=if; j'avais=I had; su=known; je=I; serais=would be; venu=come; plus=more; tôt=early (plus tôt = earlier); regrette=regret; de=of, to; ne=not; pas=not; avoir=to have; étudié=studied; davantage=more; pourriez-vous=could you; m'envoyer=send me; les=the; informations=information; s'il=if it; vous=you; plaît=pleases (s'il vous plaît = please); votre=your; aide=help; doute=doubt; qu'il=that he; vienne=comes (subjunctive); j'espère=I hope; que=that; allez=are, go; bien=well; l'examen=the exam; c'était=it was; du=some, of the; gâteau=cake; l'ai=him (I have); rencontré=met; par=by; hasard=chance; il=it; n'y=not there; a=has (il y a = there is); aucune=no, none; preuve=evidence; en=in; conclusion=conclusion; nous=we; avons=have; besoin=need; temps=time`,
  },
  de: {
    words: `Fehler; Reue; Gelegenheit; verpassen; zugeben; Folge; Karriere; Erfolg; Misserfolg; erreichen; Ziel; Mühe;
      Anfrage; Bewerbung; sich bewerben; informieren; bestätigen; Termin; dankbar; verfügbar; leider; bezüglich; anbei; so bald wie möglich;
      bezweifeln; gewiss; vermutlich; unwahrscheinlich; offensichtlich; annehmen; hoffen; befürchten; bestehen auf; verlangen; schade; froh;
      ein Kinderspiel; ein Vermögen kosten; in Strömen regnen; wie ein Murmeltier schlafen; zwei Fliegen mit einer Klappe schlagen; mit dem Kopf in den Wolken sein;
      übrigens; absichtlich; zufällig; auf jeden Fall; nach und nach; ab und zu;
      Argument; Beweis; Standpunkt; behaupten; überzeugen; leugnen; außerdem; trotzdem; während; folglich; andererseits; zusammenfassend`,
    sentences: `
      Wenn ich das gewusst hätte, wäre ich früher gekommen.
      Ich bereue, dass ich nicht mehr gelernt habe.
      Könnten Sie mir bitte die Informationen schicken?
      Ich wäre Ihnen für Ihre Hilfe sehr dankbar.
      Ich bezweifle, dass er kommt.
      Ich hoffe, es geht Ihnen gut.
      Die Prüfung war ein Kinderspiel.
      Ich habe ihn zufällig getroffen.
      Trotzdem gibt es keine Beweise.
      Zusammenfassend brauchen wir mehr Zeit.`,
    grammar: [
      { title: 'wenn ich das gewusst hätte', meaning: [`past regrets`, `lamentar el pasado`], about: [`Past regrets use the past Konjunktiv II, hätte or wäre + participle: wenn ich das gewusst hätte, wäre ich früher gekommen. Verbs of movement take wäre.`, `Para lamentar el pasado se usa el Konjunktiv II pasado, hätte o wäre + participio: wenn ich das gewusst hätte, wäre ich früher gekommen. Los verbos de movimiento llevan wäre.`], tip: [`hätte / wäre + participle.`, `hätte / wäre + participio.`], examples: [1, 2], fill: [1, 'hätte', 'habe', 'hatte'] },
      { title: 'Könnten Sie …?', meaning: [`polite requests`, `peticiones corteses`], about: [`Könnten Sie and würden Sie make polite requests: Könnten Sie mir bitte die Informationen schicken? Ich wäre Ihnen dankbar is formal. The infinitive goes to the end.`, `Könnten Sie y würden Sie hacen peticiones educadas: Könnten Sie mir bitte die Informationen schicken? Ich wäre Ihnen dankbar es formal. El infinitivo va al final.`], tip: [`Könnten Sie … + infinitive?`, `Könnten Sie … + infinitivo?`], examples: [3, 4], fill: [3, 'Könnten', 'Konnten', 'Gekonnt'] },
      { title: 'ich bezweifle, dass', meaning: [`doubt and hope`, `duda y deseo`], about: [`German needs no subjunctive after doubt or hope: ich bezweifle, dass er kommt. Dass sends the verb to the end; after hoffen it can be left out: ich hoffe, es geht Ihnen gut.`, `El alemán no necesita subjuntivo tras la duda o el deseo: ich bezweifle, dass er kommt. Dass manda el verbo al final; tras hoffen puede omitirse: ich hoffe, es geht Ihnen gut.`], tip: [`bezweifeln, dass + … + verb.`, `bezweifeln, dass + … + verbo.`], examples: [5, 6], fill: [5, 'dass', 'das', 'ob'] },
      { title: 'ein Kinderspiel', meaning: [`idioms`, `modismos`], about: [`Idioms are fixed, but the verb still changes and stays in second place: die Prüfung war ein Kinderspiel, es regnet in Strömen, das kostet ein Vermögen. Never translate them word for word.`, `Los modismos son fijos, pero el verbo cambia y sigue en segunda posición: die Prüfung war ein Kinderspiel, es regnet in Strömen. Nunca se traducen palabra por palabra.`], tip: [`ein Kinderspiel = very easy.`, `ein Kinderspiel = pan comido.`], examples: [7, 8], fill: [7, 'Kinderspiel', 'Kinderzimmer', 'Kindergarten'] },
      { title: 'trotzdem', meaning: [`linking an argument`, `conectores del discurso`], about: [`Connectors like trotzdem, außerdem and folglich fill the first place, so the verb comes straight after them: Trotzdem gibt es keine Beweise. Während contrasts two halves and sends its verb to the end.`, `Conectores como trotzdem, außerdem y folglich ocupan la primera posición, así que el verbo va justo detrás: Trotzdem gibt es keine Beweise. Während contrapone dos mitades y manda su verbo al final.`], tip: [`trotzdem + verb + subject.`, `trotzdem + verbo + sujeto.`], examples: [9, 10], fill: [9, 'Trotzdem', 'Obwohl', 'Weil'] },
    ],
    gloss: `wenn=if; ich=I; das=that, the; gewusst=known; hätte=had (subjunctive); wäre=would be; früher=earlier; gekommen=come; bereue=regret; dass=that; nicht=not; mehr=more; gelernt=studied; habe=have; könnten=could; Sie=you (formal); mir=me; bitte=please; die=the; Informationen=information; schicken=to send; Ihnen=you, to you (formal); für=for; Ihre=your; Hilfe=help; sehr=very; bezweifle=doubt; er=he; kommt=comes; hoffe=hope; es=it; geht=goes (es geht Ihnen gut = you are well); gut=good, well; Prüfung=exam; war=was; ein=a; ihn=him; getroffen=met; gibt=gives (es gibt = there is); keine=no; Beweise=evidence; brauchen=need; wir=we; Zeit=time; Kinderspiel=child's play`,
  },
  it: {
    words: `errore; rimpianto; opportunità; lasciarsi sfuggire; ammettere; conseguenza; carriera; successo; fallimento; raggiungere; obiettivo; sforzo;
      richiesta; candidatura; candidarsi; informare; confermare; appuntamento; grato; disponibile; purtroppo; riguardo a; in allegato; il prima possibile;
      dubitare; certo; probabile; improbabile; ovvio; supporre; sperare; temere; insistere; pretendere; peccato; contento;
      un gioco da ragazzi; costare un occhio della testa; piovere a catinelle; dormire come un ghiro; prendere due piccioni con una fava; avere la testa tra le nuvole;
      a proposito; apposta; per caso; in ogni caso; a poco a poco; ogni tanto;
      argomento; prova; punto di vista; sostenere; convincere; negare; per di più; tuttavia; mentre; di conseguenza; d'altra parte; in conclusione`,
    sentences: `
      Se l'avessi saputo, sarei venuto prima.
      Mi pento di non aver studiato di più.
      Potrebbe mandarmi le informazioni, per favore?
      Le sarei molto grato per il Suo aiuto.
      Dubito che venga.
      Spero che stia bene.
      L'esame è stato un gioco da ragazzi.
      L'ho incontrato per caso.
      Tuttavia, non ci sono prove.
      In conclusione, abbiamo bisogno di più tempo.`,
    grammar: [
      { title: `se l'avessi saputo`, meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use se + congiuntivo trapassato, then the past conditional: se l'avessi saputo, sarei venuto prima. Pentirsi di + infinitive: mi pento di non aver studiato.`, `Para lamentar el pasado se usa se + congiuntivo trapassato y luego el condicional compuesto: se l'avessi saputo, sarei venuto prima. Pentirsi di + infinitivo: mi pento di non aver studiato.`], tip: [`se + avessi / fossi + participle, sarei / avrei + participle.`, `se + avessi / fossi + participio, sarei / avrei + participio.`], examples: [1, 2], fill: [1, 'sarei', 'sono', 'sarò'] },
      { title: 'Potrebbe …?', meaning: [`polite requests`, `peticiones corteses`], about: [`The conditional with Lei makes requests polite: Potrebbe mandarmi…? Le sarei grato per … is formal; Suo with a capital is a formal "your".`, `El condicional con Lei hace educadas las peticiones: Potrebbe mandarmi…? Le sarei grato per … es formal; Suo con mayúscula es un "su" formal.`], tip: [`Potrebbe + infinitive?`, `Potrebbe + infinitivo?`], examples: [3, 4], fill: [3, 'Potrebbe', 'Potrà', 'Poteva'] },
      { title: 'dubito che venga', meaning: [`doubt and hope`, `duda y deseo`], about: [`Doubt, hope and wishes take the congiuntivo: dubito che venga, spero che stia bene.`, `La duda, el deseo y la esperanza llevan congiuntivo: dubito che venga, spero che stia bene.`], tip: [`dubito / spero che + congiuntivo.`, `dubito / spero che + congiuntivo.`], examples: [5, 6], fill: [5, 'venga', 'viene', 'verrà'] },
      { title: 'un gioco da ragazzi', meaning: [`idioms`, `modismos`], about: [`Idioms are fixed, but their verbs change normally: è stato un gioco da ragazzi, costa un occhio della testa, pioveva a catinelle. Never translate them word for word.`, `Los modismos son fijos, pero el verbo cambia con normalidad: è stato un gioco da ragazzi, costa un occhio della testa. Nunca se traducen palabra por palabra.`], tip: [`un gioco da ragazzi = very easy.`, `un gioco da ragazzi = pan comido.`], examples: [7, 8], fill: [7, 'ragazzi', 'vecchi', 'cani'] },
      { title: 'tuttavia', meaning: [`linking an argument`, `conectores del discurso`], about: [`Tuttavia and però, "however", show contrast; tuttavia is more formal and often opens a sentence. Mentre contrasts two halves; per di più adds a point; in conclusione sums up.`, `Tuttavia y però, "sin embargo", marcan contraste; tuttavia es más formal y suele abrir la frase. Mentre contrapone dos mitades; per di più añade un punto.`], tip: [`connector + comma + sentence.`, `conector + coma + frase.`], examples: [9, 10], fill: [9, 'Tuttavia', 'Perché', 'Quando'] },
    ],
    gloss: `se=if; l'avessi=had it; saputo=known; sarei=I would be, would have; venuto=come; prima=before, earlier; mi=myself; pento=regret; di=of, than; non=not; aver=to have; studiato=studied; più=more; potrebbe=could you; mandarmi=send me; le=the, to you (formal); informazioni=information; per=for, by; favore=favour (per favore = please); molto=very; il=the; Suo=your (formal); aiuto=help; dubito=I doubt; che=that; venga=comes (subjunctive); spero=I hope; stia=you are (subjunctive); bene=well; l'esame=the exam; è=is, has; stato=been; un=a; gioco=game; da=for; ragazzi=kids; l'ho=him (I have); incontrato=met; caso=chance; ci=there; sono=are; prove=evidence; in=in; conclusione=conclusion; abbiamo=we have; bisogno=need; tempo=time`,
  },
  pt: {
    words: `erro; arrependimento; ocasião; deixar passar; admitir; consequência; carreira; sucesso; fracasso; alcançar; meta; esforço;
      pedido; candidatura; candidatar-se; informar; confirmar; compromisso; grato; disponível; infelizmente; em relação a; em anexo; o quanto antes;
      duvidar; certo; provável; improvável; óbvio; supor; esperar; temer; insistir; exigir; uma pena; contente;
      moleza; custar os olhos da cara; chover canivetes; dormir como uma pedra; matar dois coelhos com uma cajadada só; estar no mundo da lua;
      aliás; de propósito; por acaso; em todo caso; pouco a pouco; de vez em quando;
      argumento; evidência; ponto de vista; afirmar; convencer; negar; além disso; no entanto; enquanto; como resultado; por outro lado; em conclusão`,
    sentences: `
      Se eu tivesse sabido, teria vindo mais cedo.
      Eu me arrependo de não ter estudado mais.
      Você poderia me enviar as informações, por favor?
      Eu ficaria muito grato pela sua ajuda.
      Duvido que ele venha.
      Espero que você esteja bem.
      A prova foi moleza.
      Eu o conheci por acaso.
      No entanto, não há evidências.
      Em conclusão, precisamos de mais tempo.`,
    grammar: [
      { title: 'se eu tivesse sabido', meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use se + pluperfect subjunctive, then teria + participle: se eu tivesse sabido, teria vindo mais cedo. Arrepender-se de + infinitive.`, `Para lamentar el pasado se usa se + pluscuamperfecto de subjuntivo y luego teria + participio: se eu tivesse sabido, teria vindo mais cedo. Arrepender-se de + infinitivo.`], tip: [`se + tivesse + participle, teria + participle.`, `se + tivesse + participio, teria + participio.`], examples: [1, 2], fill: [1, 'teria', 'tenho', 'terei'] },
      { title: 'Você poderia …?', meaning: [`polite requests`, `peticiones corteses`], about: [`The conditional makes requests polite: você poderia me enviar…? Eu ficaria grato is a formal way to thank someone in advance.`, `El condicional hace educadas las peticiones: você poderia me enviar…? Eu ficaria grato es una forma formal de agradecer de antemano.`], tip: [`poderia + infinitive?`, `poderia + infinitivo?`], examples: [3, 4], fill: [3, 'poderia', 'poderá', 'pôde'] },
      { title: 'duvido que ele venha', meaning: [`doubt and hope`, `duda y deseo`], about: [`Doubt, hope and wishes take the subjunctive: duvido que ele venha, espero que você esteja bem.`, `La duda, la esperanza y el deseo llevan subjuntivo: duvido que ele venha, espero que você esteja bem.`], tip: [`duvido / espero que + subjunctive.`, `duvido / espero que + subjuntivo.`], examples: [5, 6], fill: [5, 'venha', 'vem', 'virá'] },
      { title: 'moleza', meaning: [`idioms`, `modismos`], about: [`Idioms are fixed, but their verbs change normally: foi moleza, custa os olhos da cara, choveu canivetes. Never translate them word for word.`, `Los modismos son fijos, pero el verbo cambia con normalidad: foi moleza, custa os olhos da cara, choveu canivetes. Nunca se traducen palabra por palabra.`], tip: [`moleza = very easy.`, `moleza = pan comido.`], examples: [7, 8], fill: [7, 'moleza', 'preguiça', 'pressa'] },
      { title: 'no entanto', meaning: [`linking an argument`, `conectores del discurso`], about: [`No entanto and porém, "however", show contrast; at the start of a sentence they take a comma. Enquanto contrasts two halves; além disso adds a point; em conclusão sums up.`, `No entanto y porém, "sin embargo", marcan contraste; al principio de la frase llevan coma. Enquanto contrapone dos mitades; além disso añade un punto.`], tip: [`connector + comma + sentence.`, `conector + coma + frase.`], examples: [9, 10], fill: [9, 'No entanto', 'Porque', 'Quando'] },
    ],
    gloss: `se=if; eu=I; tivesse=had (subjunctive); sabido=known; teria=would have; vindo=come; mais=more; cedo=early (mais cedo = earlier); me=myself, me; arrependo=regret; de=of; não=not; ter=to have; estudado=studied; você=you; poderia=could; enviar=to send; as=the; informações=information; por=for, by; favor=favour (por favor = please); ficaria=would be; muito=very; pela=for the; sua=your; ajuda=help; duvido=I doubt; que=that; ele=he; venha=comes (subjunctive); espero=I hope; esteja=are (subjunctive); bem=well; a=the; prova=exam; foi=was; o=him, the; conheci=I met; acaso=chance; no=in the; entanto=meanwhile (no entanto = however); há=there is; evidências=evidence; em=in; conclusão=conclusion; precisamos=we need; tempo=time`,
  },
  ko: {
    words: `실수|silsu; 후회|huhoe; 찬스|chanseu; 놓치다|nochida; 인정하다|injeonghada; 결과|gyeolgwa; 경력|gyeongnyeok; 성공|seonggong; 실패|silpae; 이루다|iruda; 목표|mokpyo; 노력|noryeok;
      요청|yocheong; 지원서|jiwonseo; 지원하다|jiwonhada; 알리다|allida; 확인하다|hwaginhada; 예약|yeyak; 감사하다|gamsahada; 시간이 되다|sigani doeda; 유감스럽게도|yugamseureopgedo; 관해서|gwanhaeseo; 첨부된|cheombudoen; 가능한 한 빨리|ganeunghan han ppalli;
      의심하다|uisimhada; 확실하다|hwaksilhada; 그럴듯하다|geureoldeuthada; 가능성이 낮다|ganeungseongi natda; 분명하다|bunmyeonghada; 가정하다|gajeonghada; 바라다|barada; 두려워하다|duryeowohada; 고집하다|gojiphada; 요구하다|yoguhada; 아쉽다|aswipda; 기쁘다|gippeuda;
      식은 죽 먹기|sigeun juk meokgi; 눈이 튀어나올 만큼 비싸다|nuni twieonaol mankeum bissada; 비가 억수같이 오다|biga eoksugachi oda; 세상모르고 자다|sesangmoreugo jada; 일석이조|ilseogijo; 정신이 딴 데 있다|jeongsini ttan de itda;
      그런데|geureonde; 일부러|ilbureo; 우연히|uyeonhi; 어쨌든|eojjaetdeun; 조금씩|jogeumssik; 때때로|ttaettaero;
      논거|nongeo; 증거|jeunggeo; 관점|gwanjeom; 주장하다|jujanghada; 설득하다|seoldeukada; 부인하다|buinhada; 게다가|gedaga; 그럼에도 불구하고|geureomedo bulguhago; 반면에|banmyeone; 그 결과|geu gyeolgwa; 다른 한편으로|dareun hanpyeoneuro; 결론적으로|gyeollonjeogeuro`,
    sentences: `
      알았더라면|aratdeoramyeon 더 일찍|iljjik 왔을|wasseul 거예요|geoyeyo.
      공부를|gongbureul 더 하지|haji 않은|aneun 것을|geoseul 후회해요|huhoehaeyo.
      정보를|jeongboreul 보내|bonae 주시겠어요|jusigesseoyo?
      도와주시면|dowajusimyeon 정말|jeongmal 감사하겠습니다|gamsahagetseumnida.
      그가|geuga 올지|olji 의심스러워요|uisimseureowoyo.
      잘|jal 지내시길|jinaesigil 바랍니다|baramnida.
      시험은|siheomeun 식은|sigeun 죽|juk 먹기였어요|meokgiyeosseoyo.
      그를|geureul 우연히 만났어요|mannasseoyo.
      그럼에도|geureomedo 불구하고|bulguhago 증거가|jeunggeoga 없어요|eopseoyo.
      결론적으로 시간이|sigani 더 필요해요|piryohaeyo.`,
    grammar: [
      { title: '-았더라면', meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use 았더라면 or 었더라면, "if I had", then 았을 거예요, "would have": 알았더라면 더 일찍 왔을 거예요. 지 않은 것을 후회해요 means "I regret not doing".`, `Para lamentar el pasado se usa 았더라면 o 었더라면, "si hubiera", y luego 았을 거예요, "habría": 알았더라면 더 일찍 왔을 거예요. 지 않은 것을 후회해요 significa "lamento no haber".`], tip: [`았더라면 …, 았을 거예요.`, `았더라면 …, 았을 거예요.`], examples: [1, 2], fill: [1, '알았더라면', '알아서', '알면'] },
      { title: '-아 주시겠어요?', meaning: [`polite requests`, `peticiones corteses`], about: [`Polite requests use verb + 아/어 주시겠어요?, "would you kindly…": 보내 주시겠어요? Formal speech and writing end in 습니다: 감사하겠습니다.`, `Las peticiones educadas usan verbo + 아/어 주시겠어요?, "¿tendría la amabilidad de…?": 보내 주시겠어요? El registro formal termina en 습니다: 감사하겠습니다.`], tip: [`verb + 아/어 주시겠어요?`, `verbo + 아/어 주시겠어요?`], examples: [3, 4], fill: [3, '주시겠어요', '줬어요', '주는'] },
      { title: '-(으)ㄹ지', meaning: [`doubt and hope`, `duda y deseo`], about: [`Express doubt with (으)ㄹ지, "whether", and 의심스러워요 or 모르겠어요: 올지 의심스러워요. Hopes take 기를 바랍니다: 잘 지내시길 바랍니다.`, `La duda se expresa con (으)ㄹ지, "si", y 의심스러워요 o 모르겠어요: 올지 의심스러워요. Los deseos llevan 기를 바랍니다: 잘 지내시길 바랍니다.`], tip: [`stem + ㄹ지 의심스러워요.`, `raíz + ㄹ지 의심스러워요.`], examples: [5, 6], fill: [5, '올지', '와서', '오면'] },
      { title: '식은 죽 먹기', meaning: [`idioms`, `modismos`], about: [`Idioms are fixed and take the normal endings: 식은 죽 먹기였어요, "it was eating cold porridge", that is, very easy. Four-character idioms from Chinese are common too: 일석이조.`, `Los modismos son fijos y llevan las terminaciones normales: 식은 죽 먹기였어요, "fue comer gachas frías", es decir, muy fácil. También son frecuentes los de cuatro caracteres chinos: 일석이조.`], tip: [`식은 죽 먹기 = very easy.`, `식은 죽 먹기 = pan comido.`], examples: [7, 8], fill: [7, '식은', '뜨거운', '차가운'] },
      { title: '그럼에도 불구하고', meaning: [`linking an argument`, `conectores del discurso`], about: [`Formal connectors open a sentence: 그럼에도 불구하고, "nevertheless"; 게다가, "furthermore"; 결론적으로, "in conclusion". 반면에 contrasts two things.`, `Los conectores formales abren la frase: 그럼에도 불구하고, "sin embargo"; 게다가, "además"; 결론적으로, "en conclusión". 반면에 contrapone dos cosas.`], tip: [`connector + sentence.`, `conector + frase.`], examples: [9, 10], fill: [10, '결론적으로', '반면에', '게다가'] },
    ],
    gloss: `알았더라면|aratdeoramyeon=if (I) had known; 일찍|iljjik=early; 왔을|wasseul=would have come; 거예요|geoyeyo=(future ending); 공부를|gongbureul=studying (as the object); 하지|haji=do (not); 않은|aneun=not having; 것을|geoseul=the fact (as the object); 후회해요|huhoehaeyo=I regret; 정보를|jeongboreul=the information (as the object); 보내|bonae=send; 주시겠어요|jusigesseoyo=would you kindly; 도와주시면|dowajusimyeon=if you help; 정말|jeongmal=really; 감사하겠습니다|gamsahagetseumnida=I would be grateful; 그가|geuga=he (as the subject); 올지|olji=whether (he) will come; 의심스러워요|uisimseureowoyo=I doubt; 잘|jal=well; 지내시길|jinaesigil=that (you) are doing; 바랍니다|baramnida=I hope; 시험은|siheomeun=the exam (as the topic); 식은|sigeun=cooled; 죽|juk=porridge; 먹기였어요|meokgiyeosseoyo=was eating (식은 죽 먹기 = a piece of cake); 그를|geureul=him; 만났어요|mannasseoyo=met; 그럼에도|geureomedo=even so; 불구하고|bulguhago=despite (그럼에도 불구하고 = nevertheless); 증거가|jeunggeoga=evidence (as the subject); 없어요|eopseoyo=there is no; 시간이|sigani=time (as the subject); 필요해요|piryohaeyo=is needed`,
  },
  zh: {
    words: `错误|cuòwù; 后悔|hòuhuǐ; 良机|liángjī; 错过|cuòguò; 承认|chéngrèn; 后果|hòuguǒ; 事业|shìyè; 成功|chénggōng; 失败|shībài; 实现|shíxiàn; 目标|mùbiāo; 努力|nǔlì;
      请求|qǐngqiú; 申请书|shēnqǐngshū; 申请|shēnqǐng; 通知|tōngzhī; 确认|quèrèn; 预约|yùyuē; 感激|gǎnjī; 有空|yǒu kòng; 遗憾的是|yíhàn de shì; 关于|guānyú; 附件|fùjiàn; 尽快|jǐnkuài;
      怀疑|huáiyí; 肯定|kěndìng; 很可能|hěn kěnéng; 不太可能|bú tài kěnéng; 明显|míngxiǎn; 假设|jiǎshè; 希望|xīwàng; 害怕|hàipà; 坚持|jiānchí; 要求|yāoqiú; 可惜|kěxī; 乐意|lèyì;
      小菜一碟|xiǎocài yì dié; 贵得要命|guì de yàomìng; 倾盆大雨|qīngpén dàyǔ; 睡得很香|shuì de hěn xiāng; 一举两得|yì jǔ liǎng dé; 心不在焉|xīn bú zài yān;
      顺便说一下|shùnbiàn shuō yíxià; 故意|gùyì; 偶然|ǒurán; 无论如何|wúlùn rúhé; 一点一点地|yìdiǎn yìdiǎn de; 偶尔|ǒu'ěr;
      论点|lùndiǎn; 证据|zhèngjù; 观点|guāndiǎn; 声称|shēngchēng; 说服|shuōfú; 否认|fǒurèn; 此外|cǐwài; 尽管如此|jǐnguǎn rúcǐ; 而|ér; 因此|yīncǐ; 另一方面|lìng yì fāngmiàn; 总之|zǒngzhī`,
    sentences: `
      要是|yàoshi 我 早|zǎo 知道|zhīdào， 我 就|jiù 早点|zǎodiǎn 来|lái 了|le。
      我 后悔 没有|méiyǒu 多|duō 学习|xuéxí。
      您|nín 能|néng 把|bǎ 资料|zīliào 发|fā 给|gěi 我 吗|ma？
      如果|rúguǒ 您 能 帮忙|bāngmáng， 我 会|huì 非常|fēicháng 感激。
      我 怀疑 他|tā 会 不|bù 会 来。
      希望 您 一切|yíqiè 都|dōu 好|hǎo。
      这|zhè 次|cì 考试|kǎoshì 对|duì 我 来说|láishuō 是|shì 小菜一碟。
      我 偶然 遇到|yùdào 了 他。
      尽管如此， 还是|háishi 没有 证据。
      总之， 我们|wǒmen 需要|xūyào 更多|gèngduō 时间|shíjiān。`,
    grammar: [
      { title: '要是…就', meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use 要是 or 如果 with 早知道, "had I known earlier": 要是我早知道，我就早点来了. 了 at the end shows it is about the past. 后悔没有… is "regret not having…".`, `Para lamentar el pasado se usa 要是 o 如果 con 早知道, "si lo hubiera sabido antes": 要是我早知道，我就早点来了. 了 al final indica que se habla del pasado. 后悔没有… es "lamentar no haber…".`], tip: [`要是早知道，就 … 了.`, `要是早知道，就 … 了.`], examples: [1, 2], fill: [1, '早', '晚', '再'] },
      { title: '您能…吗?', meaning: [`polite requests`, `peticiones corteses`], about: [`Polite requests use 您, the polite "you", and 能…吗?: 您能把资料发给我吗? 把 brings the object before the verb.`, `Las peticiones educadas usan 您, el "usted", y 能…吗?: 您能把资料发给我吗? 把 adelanta el complemento al verbo.`], tip: [`您能 + verb + 吗?`, `您能 + verbo + 吗?`], examples: [3, 4], fill: [3, '您', '她', '它'] },
      { title: '会不会', meaning: [`doubt and hope`, `duda y deseo`], about: [`Doubt something with 怀疑 and a yes-or-no form: 我怀疑他会不会来. 希望 is "to hope": 希望您一切都好.`, `Para dudar de algo se usa 怀疑 con una forma de sí o no: 我怀疑他会不会来. 希望 es "esperar": 希望您一切都好.`], tip: [`怀疑 + 会不会 + verb.`, `怀疑 + 会不会 + verbo.`], examples: [5, 6], fill: [6, '希望', '失望', '绝望'] },
      { title: '小菜一碟', meaning: [`idioms`, `modismos`], about: [`Set phrases are fixed; use them like nouns or adjectives: 考试是小菜一碟, 一举两得. Many come from classical Chinese and have four characters.`, `Las frases hechas son fijas y se usan como sustantivos o adjetivos: 考试是小菜一碟, 一举两得. Muchas vienen del chino clásico y tienen cuatro caracteres.`], tip: [`小菜一碟 = very easy.`, `小菜一碟 = pan comido.`], examples: [7, 8], fill: [7, '小菜一碟', '倾盆大雨', '一举两得'] },
      { title: '尽管如此', meaning: [`linking an argument`, `conectores del discurso`], about: [`Formal connectors open a sentence: 尽管如此, "nevertheless"; 此外, "furthermore"; 总之, "in conclusion". 而 contrasts two halves.`, `Los conectores formales abren la frase: 尽管如此, "sin embargo"; 此外, "además"; 总之, "en conclusión". 而 contrapone dos mitades.`], tip: [`connector + ，+ sentence.`, `conector + ，+ frase.`], examples: [9, 10], fill: [9, '尽管如此', '因为如此', '如果如此'] },
    ],
    gloss: `要是|yàoshi=if; 早|zǎo=early; 知道|zhīdào=to know; 就|jiù=then; 早点|zǎodiǎn=a bit earlier; 来|lái=to come; 了|le=(action done); 没有|méiyǒu=not (have); 多|duō=more, much; 学习|xuéxí=to study; 您|nín=you (polite); 能|néng=can; 把|bǎ=(brings the object before the verb); 资料|zīliào=information, materials; 发|fā=to send; 给|gěi=to give, to; 吗|ma=(question); 如果|rúguǒ=if; 帮忙|bāngmáng=to help; 会|huì=will, would; 非常|fēicháng=very; 他|tā=he; 不|bù=not; 一切|yíqiè=everything; 都|dōu=all; 好|hǎo=good, well; 这|zhè=this; 次|cì=time, occasion; 考试|kǎoshì=exam; 对|duì=to, for; 来说|láishuō=(对…来说 = for, as for); 是|shì=is; 遇到|yùdào=to run into; 还是|háishi=still; 我们|wǒmen=we; 需要|xūyào=to need; 更多|gèngduō=more; 时间|shíjiān=time`,
  },
  ar: {
    words: `خطأ|khaṭaʾ; ندم|nadam; فرصة سانحة|furṣa sāniḥa; يفوّت|yufawwit; يعترف|yaʿtarif; عاقبة|ʿāqiba; مسيرة مهنية|masīra mihaniyya; نجاح|najāḥ; فشل|fashal; يحقق|yuḥaqqiq; هدف|hadaf; جهد|juhd;
      طلب|ṭalab; طلب توظيف|ṭalab tawẓīf; يتقدم بطلب|yataqaddam bi-ṭalab; يُعلم|yuʿlim; يؤكد|yuʾakkid; موعد|mawʿid; ممتن|mumtann; متاح|mutāḥ; للأسف|lil-asaf; بخصوص|bi-khuṣūṣ; مرفق|murfaq; في أقرب وقت ممكن|fī aqrab waqt mumkin;
      يشك|yashukk; متأكد|mutaʾakkid; محتمل|muḥtamal; مستبعد|mustabʿad; واضح|wāḍiḥ; يفترض|yaftariḍ; يأمل|yaʾmul; يخشى|yakhshā; يصر|yuṣirr; يطالب|yuṭālib; من المؤسف|min al-muʾsif; مسرور|masrūr;
      أسهل من شربة ماء|ashal min sharbat māʾ; يكلف ثروة|yukallif tharwa; تمطر بغزارة|tumṭir bi-ghazāra; ينام كالقتيل|yanām kal-qatīl; يضرب عصفورين بحجر واحد|yaḍrib ʿuṣfūrayn bi-ḥajar wāḥid; شارد الذهن|shārid adh-dhihn;
      بالمناسبة|bil-munāsaba; عمداً|ʿamdan; بالصدفة|biṣ-ṣudfa; على أي حال|ʿalā ayy ḥāl; شيئاً فشيئاً|shayʾan fa-shayʾan; من حين لآخر|min ḥīn li-ākhar;
      حجة|ḥujja; دليل|dalīl; وجهة نظر|wijhat naẓar; يزعم|yazʿum; يقنع|yuqniʿ; ينكر|yunkir; علاوة على ذلك|ʿilāwa ʿalā dhālik; ومع ذلك|wa-maʿa dhālik; بينما|baynamā; ونتيجة لذلك|wa-natīja li-dhālik; من ناحية أخرى|min nāḥiya ukhrā; في الختام|fī al-khitām`,
    sentences: `
      لو|law كنت|kuntu أعرف|aʿrif لجئت|la-jiʾtu مبكراً|mubakkiran.
      أندم|andam على|ʿalā أنني|annanī لم|lam أدرس|adrus أكثر|akthar.
      هل|hal يمكنك|yumkinuka أن|an ترسل|tursil لي|lī المعلومات|al-maʿlūmāt من|min فضلك|faḍlak؟
      سأكون|sa-akūn ممتناً|mumtannan لمساعدتك|li-musāʿadatik.
      أشك|ashukk في|fī أنه|annahu سيأتي|sa-yaʾtī.
      آمل|āmul أن تكون|takūn بخير|bi-khayr.
      كان|kāna الامتحان|al-imtiḥān أسهل|ashal من شربة|sharbat ماء|māʾ.
      قابلته|qābaltuhu بالصدفة.
      ومع|wa-maʿa ذلك|dhālik، لا|lā يوجد|yūjad دليل.
      في الختام|al-khitām، نحتاج|naḥtāj إلى|ilā مزيد|mazīd من الوقت|al-waqt.`,
    grammar: [
      { title: 'لو كنت أعرف', meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use لو with a past verb and لـ on the result: لو كنت أعرف لجئت مبكراً, "if I had known, I would have come earlier". لم + a present verb is the past negative: لم أدرس, "I didn't study".`, `Para lamentar el pasado se usa لو con un verbo en pasado y لـ en el resultado: لو كنت أعرف لجئت مبكراً, "si lo hubiera sabido, habría venido antes". لم + verbo en presente es la negación del pasado: لم أدرس, "no estudié".`], tip: [`لم + present verb = didn't.`, `لم + verbo en presente = no (en pasado).`], examples: [1, 2], fill: [2, 'لم', 'لا', 'لن'] },
      { title: 'هل يمكنك…؟', meaning: [`polite requests`, `peticiones corteses`], about: [`Polite requests use هل يمكنك أن + verb, "could you": هل يمكنك أن ترسل لي المعلومات؟ Add من فضلك. سأكون ممتناً is a formal "I would be grateful".`, `Las peticiones educadas usan هل يمكنك أن + verbo, "¿podría…?": هل يمكنك أن ترسل لي المعلومات؟ Se añade من فضلك. سأكون ممتناً es un formal "le estaría agradecido".`], tip: [`هل يمكنك أن + verb؟`, `هل يمكنك أن + verbo؟`], examples: [3, 4], fill: [3, 'يمكنك', 'يمكنني', 'يمكنه'] },
      { title: 'أشك في أن، آمل أن', meaning: [`doubt and hope`, `duda y deseo`], about: [`Doubt and hope are followed by أنّ or أنْ: أشك في أنه سيأتي; آمل أن تكون بخير. After أنْ the verb takes its subjunctive form.`, `La duda y la esperanza van seguidas de أنّ o أنْ: أشك في أنه سيأتي; آمل أن تكون بخير. Tras أنْ el verbo toma su forma de subjuntivo.`], tip: [`آمل أن + present verb.`, `آمل أن + verbo en presente.`], examples: [5, 6], fill: [6, 'آمل', 'أشك', 'أخاف'] },
      { title: 'أسهل من شربة ماء', meaning: [`idioms`, `modismos`], about: [`Idioms are fixed and their verbs change normally: كان أسهل من شربة ماء, "it was easier than a sip of water", that is, very easy; يضرب عصفورين بحجر واحد. Never translate them word for word.`, `Los modismos son fijos y el verbo cambia con normalidad: كان أسهل من شربة ماء, "fue más fácil que un sorbo de agua", es decir, pan comido. Nunca se traducen palabra por palabra.`], tip: [`أسهل من شربة ماء = very easy.`, `أسهل من شربة ماء = pan comido.`], examples: [7, 8], fill: [7, 'شربة', 'شرب', 'شارب'] },
      { title: 'ومع ذلك', meaning: [`linking an argument`, `conectores del discurso`], about: [`Formal connectors open a sentence, followed by a comma: ومع ذلك, "nevertheless"; علاوة على ذلك, "furthermore"; في الختام, "in conclusion". بينما contrasts two halves.`, `Los conectores formales abren la frase, seguidos de coma: ومع ذلك, "sin embargo"; علاوة على ذلك, "además"; في الختام, "en conclusión". بينما contrapone dos mitades.`], tip: [`connector + ، + sentence.`, `conector + ، + frase.`], examples: [9, 10], fill: [10, 'الختام', 'البداية', 'الوسط'] },
    ],
    gloss: `لو|law=if (imagined); كنت|kuntu=I was; أعرف|aʿrif=I know; لجئت|la-jiʾtu=I would have come; أندم|andam=I regret; على|ʿalā=on, about; أنني|annanī=that I; لم|lam=did not; أدرس|adrus=I study; أكثر|akthar=more; هل|hal=(yes-or-no question); يمكنك|yumkinuka=can you; أن|an=to, that; ترسل|tursil=you send; لي|lī=to me; المعلومات|al-maʿlūmāt=the information; من|min=from, of; فضلك|faḍlak=your kindness (من فضلك = please); سأكون|sa-akūn=I will be; ممتناً|mumtannan=grateful; لمساعدتك|li-musāʿadatik=for your help; أشك|ashukk=I doubt; في|fī=in, about; أنه|annahu=that he; سيأتي|sa-yaʾtī=will come; آمل|āmul=I hope; تكون|takūn=you are, you be; بخير|bi-khayr=well; كان|kāna=was; الامتحان|al-imtiḥān=the exam; أسهل|ashal=easier; شربة|sharbat=a sip; ماء|māʾ=water; قابلته|qābaltuhu=I met him; ومع|wa-maʿa=and with (ومع ذلك = nevertheless); ذلك|dhālik=that; لا|lā=no, not; يوجد|yūjad=there is; الختام|al-khitām=the end, the conclusion; نحتاج|naḥtāj=we need; إلى|ilā=to; مزيد|mazīd=more; الوقت|al-waqt=the time`,
  },
  ja: {
    words: `間違い|まちがい; 後悔|こうかい; 機会|きかい; 逃す|のがす; 認める|みとめる; 結果|けっか; キャリア; 成功|せいこう; 失敗|しっぱい; 達成する|たっせいする; 目標|もくひょう; 努力|どりょく;
      依頼|いらい; 申込書|もうしこみしょ; 申し込む|もうしこむ; 知らせる|しらせる; 確認する|かくにんする; 予約|よやく; ありがたい; 空いている|あいている; 残念ながら|ざんねんながら; について; 添付|てんぷ; できるだけ早く|できるだけはやく;
      疑う|うたがう; 確か|たしか; ありそう; ありそうもない; 明らか|あきらか; 仮定する|かていする; 願う|ねがう; 恐れる|おそれる; 主張する|しゅちょうする; 要求する|ようきゅうする; 残念|ざんねん; 喜ぶ|よろこぶ;
      朝飯前|あさめしまえ; 目が飛び出るほど高い|めがとびでるほどたかい; 土砂降り|どしゃぶり; ぐっすり眠る|ぐっすりねむる; 一石二鳥|いっせきにちょう; 上の空|うわのそら;
      ところで; わざと; 偶然|ぐうぜん; とにかく; 少しずつ|すこしずつ; たまに;
      論拠|ろんきょ; 証拠|しょうこ; 観点|かんてん; 言い張る|いいはる; 説得する|せっとくする; 否定する|ひていする; さらに; それにもかかわらず; 一方|いっぽう; その結果|そのけっか; 他方では|たほうでは; 結論として|けつろんとして`,
    sentences: `
      知って[しって] いたら 、 もっと 早く[はやく] 来た[きた] のに 。
      もっと 勉強[べんきょう] すれば よかった と 後悔[こうかい] して います 。
      資料[しりょう] を 送って[おくって] いただけません か 。
      ご 協力[きょうりょく] いただければ ありがたい です 。
      彼[かれ] が 来る[くる] か どう か 疑わしい[うたがわしい] です 。
      お 元気[げんき] で いらっしゃる こと を 願って[ねがって] います 。
      試験[しけん] は 朝飯前[あさめしまえ] でした 。
      偶然[ぐうぜん] 彼[かれ] に 会いました[あいました] 。
      それにもかかわらず 、 証拠[しょうこ] は ありません 。
      結論[けつろん] として 、 もっと 時間[じかん] が 必要[ひつよう] です 。`,
    grammar: [
      { title: '〜たら…のに', meaning: [`past regrets`, `lamentar el pasado`], about: [`For past regrets use the plain past + ら, then のに, "if only": 知っていたら、もっと早く来たのに. 〜ばよかった means "I wish I had": 勉強すればよかった.`, `Para lamentar el pasado se usa el pasado simple + ら y luego のに, "ojalá": 知っていたら、もっと早く来たのに. 〜ばよかった significa "ojalá hubiera": 勉強すればよかった.`], tip: [`〜たら、〜のに.`, `〜たら、〜のに.`], examples: [1, 2], fill: { before: '知っていたら、もっと早く来た', after: '。', options: ['のに', 'ので', 'から'] } },
      { title: '〜ていただけませんか', meaning: [`polite requests`, `peticiones corteses`], about: [`Very polite requests use the て-form + いただけませんか: 送っていただけませんか, "could you kindly send…". ご or お + noun + いただければ is formal: ご協力いただければありがたいです.`, `Las peticiones muy educadas usan la forma て + いただけませんか: 送っていただけませんか, "¿podría enviarme…?". ご u お + sustantivo + いただければ es formal: ご協力いただければありがたいです.`], tip: [`て-form + いただけませんか.`, `forma て + いただけませんか.`], examples: [3, 4], fill: { before: '資料を送って', after: 'か。', options: ['いただけません', 'いただきます', 'くれます'] } },
      { title: '〜かどうか', meaning: [`doubt and hope`, `duda y deseo`], about: [`Doubt whether something is true with かどうか: 来るかどうか疑わしいです. Hopes take 〜ことを願っています: お元気でいらっしゃることを願っています.`, `Para dudar de si algo es cierto se usa かどうか: 来るかどうか疑わしいです. Los deseos llevan 〜ことを願っています.`], tip: [`plain form + かどうか.`, `forma simple + かどうか.`], examples: [5, 6], fill: { before: '彼が来るか', after: 'か疑わしいです。', options: ['どう', 'なに', 'いつ'] } },
      { title: '朝飯前', meaning: [`idioms`, `modismos`], about: [`Idioms are fixed and take the normal endings: 朝飯前でした, "it was before breakfast", that is, very easy. Four-character idioms like 一石二鳥 work like nouns.`, `Los modismos son fijos y llevan las terminaciones normales: 朝飯前でした, "fue antes del desayuno", es decir, pan comido. Los de cuatro caracteres como 一石二鳥 funcionan como sustantivos.`], tip: [`朝飯前 = very easy.`, `朝飯前 = pan comido.`], examples: [7, 8], fill: { before: '試験は', after: 'でした。', options: ['朝飯前', '一石二鳥', '上の空'] } },
      { title: 'それにもかかわらず', meaning: [`linking an argument`, `conectores del discurso`], about: [`Formal connectors open a sentence: それにもかかわらず, "nevertheless"; さらに, "furthermore"; 結論として, "in conclusion". 一方 contrasts two sides.`, `Los conectores formales abren la frase: それにもかかわらず, "sin embargo"; さらに, "además"; 結論として, "en conclusión". 一方 contrapone dos lados.`], tip: [`connector + 、+ sentence.`, `conector + 、+ frase.`], examples: [9, 10], fill: { before: '', after: '、証拠はありません。', options: ['それにもかかわらず', 'だから', 'そのため'] } },
    ],
    gloss: `知って|しって=knowing; いたら=if (I) had been; 来た|きた=came; のに=if only, although; 勉強|べんきょう=study; すれば=if (I) did; よかった=it would have been good; 資料|しりょう=materials, information; 送って|おくって=sending; いただけません=could you not (polite request); ご=(polite prefix); 協力|きょうりょく=cooperation, help; いただければ=if I could receive; 来る|くる=to come; どう=how (かどうか = whether); 疑わしい|うたがわしい=doubtful; お=(polite prefix); 元気|げんき=well, healthy; いらっしゃる=are (very polite); 願って|ねがって=hoping; でした=was; 会いました|あいました=met; ありません=there is not; 結論|けつろん=conclusion; として=as; 時間|じかん=time`,
  },
};
