/**
 * The fourth level: the passive, reported speech, imagined situations, describing with who and which, and advice and
 * duty. Every language lists the same 60 words and 10 sentences in the same order (words from 0, sentences from 1):
 * 1 This bridge was built a hundred years ago. 2 The news was announced this morning. 3 She said that she was tired.
 * 4 He promised that he would come. 5 If I were rich, I would travel around the world.
 * 6 If I won the lottery, I would buy a house. 7 The man who lives next door is very kind.
 * 8 The flat that I rent is small. 9 We should protect the environment. 10 It is important to recycle.
 */
export const UNITS = [
  { level: 4, title: 'In the news', subtitle: 'What happened and who did it', lessons: [['News and politics', 6], ['Events', 6]] },
  { level: 4, title: 'Reported speech', subtitle: 'He said that…', lessons: [['Saying things', 6], ['Talk and secrets', 6]] },
  { level: 4, title: 'What if?', subtitle: 'Imagine and dream', lessons: [['Dreams', 6], ['Choices', 6]] },
  { level: 4, title: 'People and places', subtitle: 'Describe in more detail', lessons: [['City life', 6], ['Character', 6]] },
  { level: 4, title: 'The environment', subtitle: 'Should, must and must not', lessons: [['Our planet', 6], ['Advice and rules', 6]] },
];
export const POS = [
  ...Array(6).fill('noun'), ...Array(5).fill('verb'), 'noun',
  ...Array(6).fill('verb'), ...Array(6).fill('noun'),
  'noun', 'noun', 'verb', 'adjective', 'noun', 'verb', 'noun', 'noun', 'noun', 'verb', 'noun', 'noun',
  'noun', 'noun', 'noun', 'verb', 'noun', 'noun', ...Array(6).fill('adjective'),
  'noun', 'noun', 'noun', 'noun', 'verb', 'verb', 'noun', 'verb', 'verb', 'verb', 'adjective', 'adjective',
];
/** Word → the sentence that shows it in use. */
export const EXAMPLES = { 9: 2, 12: 3, 17: 4, 27: 5, 28: 6, 38: 8, 42: 7, 53: 9, 59: 10 };

export const LANGS = {
  en: {
    words: `news; journalist; government; election; law; event; to build; to destroy; to discover; to announce; to elect; accident;
      to say; to tell; to ask; to answer; to explain; to promise; conversation; message; rumour; truth; lie; secret;
      dream; wish; to win; rich; lottery; to imagine; choice; chance; decision; to decide; risk; future;
      neighbourhood; building; flat; to rent; traffic; noise; kind; honest; lazy; generous; polite; selfish;
      environment; pollution; energy; rubbish; to recycle; to protect; advice; to avoid; to allow; to forbid; necessary; important`,
    sentences: `
      This bridge was built a hundred years ago.
      The news was announced this morning.
      She said that she was tired.
      He promised that he would come.
      If I were rich, I would travel around the world.
      If I won the lottery, I would buy a house.
      The man who lives next door is very kind.
      The flat that I rent is small.
      We should protect the environment.
      It is important to recycle.`,
    grammar: [
      { title: 'was built', meaning: [`the passive`, `la voz pasiva`], about: [`Make the passive with be + past participle: the bridge was built, the news was announced. Use it when who did it is unknown or unimportant; add by to name them.`, `La pasiva se forma con be + participio: the bridge was built, the news was announced. Se usa cuando no se sabe o no importa quién lo hizo; by indica quién.`], tip: [`be + past participle.`, `be + participio.`], examples: [1, 2], fill: [1, 'built', 'build', 'building'] },
      { title: 'She said that …', meaning: [`reported speech`, `el estilo indirecto`], about: [`When you report what someone said, the verb usually moves one step into the past: "I am tired" → she said that she was tired. Will becomes would.`, `Al contar lo que alguien dijo, el verbo suele retroceder un paso al pasado: "I am tired" → she said that she was tired. Will pasa a would.`], tip: [`am / is → was, will → would.`, `am / is → was, will → would.`], examples: [3, 4], fill: [3, 'was', 'is', 'be'] },
      { title: 'If I were rich', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`For an imagined situation use if + past, then would: if I won the lottery, I would buy a house. With be, were is used for everyone: if I were rich.`, `Para una situación imaginaria se usa if + pasado y luego would: if I won the lottery, I would buy a house. Con be se usa were para todas las personas: if I were rich.`], tip: [`if + past, would + verb.`, `if + pasado, would + verbo.`], examples: [5, 6], fill: [5, 'were', 'am', 'be'] },
      { title: 'who, that', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`Join a description to a noun with who for people and that or which for things: the man who lives next door, the flat that I rent.`, `Una descripción se une al sustantivo con who para personas y that o which para cosas: the man who lives next door, the flat that I rent.`], tip: [`person + who, thing + that.`, `persona + who, cosa + that.`], examples: [7, 8], fill: [7, 'who', 'which', 'what'] },
      { title: 'should', meaning: [`advice and duty`, `consejos y deberes`], about: [`Should gives advice and says what is right: we should protect the environment. It never changes and takes the bare verb. It is important to + verb says the same more strongly.`, `Should da consejos y dice lo correcto: we should protect the environment. No cambia y va con el verbo sin to. It is important to + verbo lo dice con más fuerza.`], tip: [`should + verb, with no to.`, `should + verbo, sin to.`], examples: [9, 10], fill: [9, 'should', 'must to', 'ought'] },
    ],
    gloss: `this=este; bridge=puente; was=fue, era; built=construido; hundred=cien; years=años; ago=hace; news=noticia; announced=anunciada; morning=mañana; she=ella; said=dijo; that=que; tired=cansada; he=él; promised=prometió; would=(condicional); come=venir; if=si; were=fuera; rich=rico; travel=viajar; around=alrededor de; world=mundo; won=ganara; lottery=lotería; buy=comprar; house=casa; man=hombre; who=que (personas); lives=vive; next=al lado (next door = de al lado); door=puerta; very=muy; kind=amable; flat=piso; rent=alquilo; small=pequeño; we=nosotros; should=deberíamos; protect=proteger; environment=medio ambiente; it=ello; important=importante; to=(infinitivo); recycle=reciclar`,
  },
  es: {
    words: `noticias; periodista; gobierno; elecciones; ley; acontecimiento; construir; destruir; descubrir; anunciar; elegir; accidente;
      decir; contar; preguntar; responder; explicar; prometer; conversación; mensaje; rumor; verdad; mentira; secreto;
      sueño; deseo; ganar; rico; lotería; imaginar; opción; oportunidad; decisión; decidir; riesgo; futuro;
      barrio; edificio; piso; alquilar; tráfico; ruido; amable; honrado; vago; generoso; educado; egoísta;
      medio ambiente; contaminación; energía; basura; reciclar; proteger; consejo; evitar; permitir; prohibir; necesario; importante`,
    sentences: `
      Este puente fue construido hace cien años.
      La noticia se anunció esta mañana.
      Dijo que estaba cansada.
      Prometió que vendría.
      Si fuera rico, viajaría por todo el mundo.
      Si ganara la lotería, compraría una casa.
      El hombre que vive al lado es muy amable.
      El piso que alquilo es pequeño.
      Deberíamos proteger el medio ambiente.
      Es importante reciclar.`,
    grammar: [
      { title: 'fue construido', meaning: [`the passive`], about: [`The passive is ser + participle, and the participle agrees: fue construido, fueron construidas. Everyday Spanish prefers se + verb: se anunció la noticia.`], tip: [`ser + participle, or se + verb.`], examples: [1, 2], fill: [1, 'construido', 'construyó', 'construir'] },
      { title: 'dijo que estaba', meaning: [`reported speech`], about: [`Reporting moves the verb back: "estoy cansada" → dijo que estaba cansada. The future becomes the conditional: "vendré" → prometió que vendría.`], tip: [`está → estaba, vendrá → vendría.`], examples: [3, 4], fill: [3, 'estaba', 'está', 'estará'] },
      { title: 'si fuera rico', meaning: [`imagined situations`], about: [`For an imagined situation use si + imperfect subjunctive, then the conditional: si fuera rico, viajaría. Never use the conditional right after si.`], tip: [`si + fuera / tuviera, conditional.`], examples: [5, 6], fill: [5, 'fuera', 'sería', 'soy'] },
      { title: 'que', meaning: [`describing with who and which`], about: [`Que joins a description to a noun, for people and things alike: el hombre que vive al lado, el piso que alquilo. After a preposition use el que or quien: la chica con quien hablo.`], tip: [`noun + que + description.`], examples: [7, 8], fill: [7, 'que', 'quien', 'cual'] },
      { title: 'deberíamos', meaning: [`advice and duty`], about: [`Deber + infinitive says what you must do; the conditional deberíamos softens it into advice. Es importante + infinitive takes no de: es importante reciclar.`], tip: [`debería + infinitive = should.`], examples: [9, 10], fill: [9, 'Deberíamos', 'Deber', 'Debido'] },
    ],
    gloss: `este=this; puente=bridge; fue=was; construido=built; hace=ago; cien=a hundred; años=years; la=the; noticia=news; se=(passive), oneself; anunció=announced; esta=this; mañana=morning, tomorrow; dijo=said; que=that, who; estaba=was; cansada=tired; prometió=promised; vendría=would come; si=if; fuera=were; rico=rich; viajaría=I would travel; por=around, through; todo=all, whole; el=the; mundo=world; ganara=I won; lotería=lottery; compraría=I would buy; una=a; casa=house; hombre=man; vive=lives; al=to the; lado=side (al lado = next door); es=is; muy=very; amable=kind; piso=flat; alquilo=I rent; pequeño=small; deberíamos=we should; proteger=to protect; medio=half, means (medio ambiente = environment); ambiente=environment; importante=important; reciclar=to recycle`,
  },
  fr: {
    words: `actualités; journaliste; gouvernement; élections; loi; événement; construire; détruire; découvrir; annoncer; élire; accident;
      dire; raconter; demander; répondre; expliquer; promettre; conversation; message; rumeur; vérité; mensonge; secret;
      rêve; souhait; gagner; riche; loto; imaginer; choix; chance; décision; décider; risque; avenir;
      quartier; immeuble; appartement; louer; circulation; bruit; gentil; honnête; paresseux; généreux; poli; égoïste;
      environnement; pollution; énergie; déchets; recycler; protéger; conseil; éviter; permettre; interdire; nécessaire; important`,
    sentences: `
      Ce pont a été construit il y a cent ans.
      La nouvelle a été annoncée ce matin.
      Elle a dit qu'elle était fatiguée.
      Il a promis qu'il viendrait.
      Si j'étais riche, je ferais le tour du monde.
      Si je gagnais au loto, j'achèterais une maison.
      L'homme qui habite à côté est très gentil.
      L'appartement que je loue est petit.
      Nous devrions protéger l'environnement.
      Il est important de recycler.`,
    grammar: [
      { title: 'a été construit', meaning: [`the passive`, `la voz pasiva`], about: [`The passive is être + participle, and the participle agrees: le pont a été construit, la nouvelle a été annoncée. On + an active verb is a common alternative: on a annoncé la nouvelle.`, `La pasiva es être + participio, que concuerda: le pont a été construit, la nouvelle a été annoncée. On + verbo activo es una alternativa frecuente: on a annoncé la nouvelle.`], tip: [`être + participle, which agrees.`, `être + participio, que concuerda.`], examples: [1, 2], fill: [2, 'annoncée', 'annoncé', 'annoncer'] },
      { title: 'elle a dit que', meaning: [`reported speech`, `el estilo indirecto`], about: [`Reporting moves the verb back: "je suis fatiguée" → elle a dit qu'elle était fatiguée. The future becomes the conditional: viendra → viendrait.`, `Al contar lo dicho, el verbo retrocede: "je suis fatiguée" → elle a dit qu'elle était fatiguée. El futuro pasa a condicional: viendra → viendrait.`], tip: [`est → était, viendra → viendrait.`, `est → était, viendra → viendrait.`], examples: [3, 4], fill: [3, 'était', 'est', 'sera'] },
      { title: `si j'étais riche`, meaning: [`imagined situations`, `situaciones imaginarias`], about: [`For an imagined situation use si + imparfait, then the conditional: si j'étais riche, je ferais le tour du monde. Never use the conditional right after si.`, `Para una situación imaginaria se usa si + imparfait y luego el condicional: si j'étais riche, je ferais le tour du monde. Nunca va condicional justo tras si.`], tip: [`si + imparfait, conditional.`, `si + imparfait, condicional.`], examples: [5, 6], fill: [5, 'ferais', 'fais', 'fera'] },
      { title: 'qui, que', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`Qui is the subject of the next verb: l'homme qui habite à côté. Que is its object: l'appartement que je loue. Both work for people and things.`, `Qui es el sujeto del verbo siguiente: l'homme qui habite à côté. Que es su complemento: l'appartement que je loue. Los dos sirven para personas y cosas.`], tip: [`qui + verb, que + subject + verb.`, `qui + verbo, que + sujeto + verbo.`], examples: [7, 8], fill: [8, 'que', 'qui', 'dont'] },
      { title: 'nous devrions', meaning: [`advice and duty`, `consejos y deberes`], about: [`Devoir + infinitive says what you must do; the conditional devrions softens it into advice. Il est important de + infinitive.`, `Devoir + infinitivo expresa obligación; el condicional devrions lo convierte en consejo. Il est important de + infinitivo.`], tip: [`devrais / devrions + infinitive = should.`, `devrais / devrions + infinitivo = debería.`], examples: [9, 10], fill: [9, 'devrions', 'devoir', 'dû'] },
    ],
    gloss: `ce=this; pont=bridge; a=has; été=been; construit=built; il=it, he; y=there (il y a = ago); cent=a hundred; ans=years; la=the; nouvelle=news; annoncée=announced; matin=morning; elle=she; dit=said; qu'elle=that she; était=was; fatiguée=tired; promis=promised; qu'il=that he; viendrait=would come; si=if; j'étais=I were; riche=rich; je=I; ferais=would do; le=the; tour=tour (faire le tour du monde = travel around the world); du=of the; monde=world; gagnais=won; au=at the; loto=lottery; j'achèterais=I would buy; une=a; maison=house; l'homme=the man; qui=who; habite=lives; à=to, at; côté=side (à côté = next door); est=is; très=very; gentil=kind; l'appartement=the flat; que=that, which; loue=rent; petit=small; nous=we; devrions=should; protéger=to protect; l'environnement=the environment; important=important; de=to, of; recycler=to recycle`,
  },
  de: {
    words: `Nachrichten; Journalist; Regierung; Wahl; Gesetz; Ereignis; bauen; zerstören; entdecken; ankündigen; wählen; Unfall;
      sagen; erzählen; fragen; antworten; erklären; versprechen; Gespräch; Nachricht; Gerücht; Wahrheit; Lüge; Geheimnis;
      Traum; Wunsch; gewinnen; reich; Lotto; sich vorstellen; Auswahl; Chance; Entscheidung; entscheiden; Risiko; Zukunft;
      Viertel; Gebäude; Wohnung; mieten; Verkehr; Lärm; freundlich; ehrlich; faul; großzügig; höflich; egoistisch;
      Umwelt; Verschmutzung; Energie; Müll; recyceln; schützen; Rat; vermeiden; erlauben; verbieten; notwendig; wichtig`,
    sentences: `
      Diese Brücke wurde vor hundert Jahren gebaut.
      Die Nachricht wurde heute Morgen angekündigt.
      Sie sagte, dass sie müde sei.
      Er versprach, dass er kommen würde.
      Wenn ich reich wäre, würde ich um die Welt reisen.
      Wenn ich im Lotto gewinnen würde, würde ich ein Haus kaufen.
      Der Mann, der nebenan wohnt, ist sehr freundlich.
      Die Wohnung, die ich miete, ist klein.
      Wir sollten die Umwelt schützen.
      Es ist wichtig, Müll zu recyceln.`,
    grammar: [
      { title: 'wurde gebaut', meaning: [`the passive`, `la voz pasiva`], about: [`The passive is werden + participle at the end: die Brücke wurde gebaut, die Nachricht wurde angekündigt. Von names who did it: von der Stadt.`, `La pasiva es werden + participio al final: die Brücke wurde gebaut, die Nachricht wurde angekündigt. Von indica quién lo hizo: von der Stadt.`], tip: [`wurde + … + participle.`, `wurde + … + participio.`], examples: [1, 2], fill: [1, 'wurde', 'wird', 'werden'] },
      { title: 'sie sei müde', meaning: [`reported speech`, `el estilo indirecto`], about: [`Careful German reports speech in the Konjunktiv I: sie sagte, dass sie müde sei. A future is reported with würde: er versprach, dass er kommen würde.`, `El alemán cuidado usa el Konjunktiv I en el estilo indirecto: sie sagte, dass sie müde sei. El futuro se transmite con würde: er versprach, dass er kommen würde.`], tip: [`ist → sei, wird → würde.`, `ist → sei, wird → würde.`], examples: [3, 4], fill: [3, 'sei', 'sein', 'seid'] },
      { title: 'wenn ich reich wäre', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`Imagined situations use the Konjunktiv II: wäre, hätte, or würde + infinitive: wenn ich reich wäre, würde ich um die Welt reisen.`, `Las situaciones imaginarias usan el Konjunktiv II: wäre, hätte, o würde + infinitivo: wenn ich reich wäre, würde ich um die Welt reisen.`], tip: [`wenn … wäre / hätte, würde …`, `wenn … wäre / hätte, würde …`], examples: [5, 6], fill: [5, 'wäre', 'war', 'bin'] },
      { title: 'der, die, das', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`The relative pronoun matches the noun and sends the verb to the end: der Mann, der nebenan wohnt; die Wohnung, die ich miete. Commas go around the clause.`, `El pronombre relativo concuerda con el sustantivo y manda el verbo al final: der Mann, der nebenan wohnt; die Wohnung, die ich miete. La oración va entre comas.`], tip: [`noun, der / die / das … verb,`, `sustantivo, der / die / das … verbo,`], examples: [7, 8], fill: [8, 'die', 'der', 'das'] },
      { title: 'sollten', meaning: [`advice and duty`, `consejos y deberes`], about: [`Sollten, "should", gives advice; the infinitive goes to the end: wir sollten die Umwelt schützen. Es ist wichtig, … zu + infinitive.`, `Sollten, "deberíamos", da consejos; el infinitivo va al final: wir sollten die Umwelt schützen. Es ist wichtig, … zu + infinitivo.`], tip: [`sollte + … + infinitive.`, `sollte + … + infinitivo.`], examples: [9, 10], fill: [9, 'sollten', 'gesollt', 'sollte'] },
    ],
    gloss: `diese=this; Brücke=bridge; wurde=was, became; vor=ago; hundert=hundred; Jahren=years; gebaut=built; die=the, that, which; heute=today; Morgen=morning; angekündigt=announced; sie=she; sagte=said; dass=that; sei=is (reported); er=he; versprach=promised; kommen=to come; würde=would; wenn=if; ich=I; wäre=were; um=around; Welt=world; reisen=to travel; im=in the; ein=a; Haus=house; kaufen=to buy; der=the, who; Mann=man; nebenan=next door; wohnt=lives; ist=is; sehr=very; miete=rent; klein=small; wir=we; sollten=should; es=it; zu=to`,
  },
  it: {
    words: `notizie; giornalista; governo; elezioni; legge; evento; costruire; distruggere; scoprire; annunciare; eleggere; incidente;
      dire; raccontare; chiedere; rispondere; spiegare; promettere; conversazione; messaggio; pettegolezzo; verità; bugia; segreto;
      sogno; desiderio; vincere; ricco; lotteria; immaginare; scelta; occasione; decisione; decidere; rischio; futuro;
      quartiere; palazzo; appartamento; affittare; traffico; rumore; gentile; onesto; pigro; generoso; educato; egoista;
      ambiente; inquinamento; energia; spazzatura; riciclare; proteggere; consiglio; evitare; permettere; vietare; necessario; importante`,
    sentences: `
      Questo ponte è stato costruito cento anni fa.
      La notizia è stata annunciata stamattina.
      Ha detto che era stanca.
      Ha promesso che sarebbe venuto.
      Se fossi ricco, viaggerei per il mondo.
      Se vincessi alla lotteria, comprerei una casa.
      L'uomo che abita qui accanto è molto gentile.
      L'appartamento che affitto è piccolo.
      Dovremmo proteggere l'ambiente.
      È importante riciclare.`,
    grammar: [
      { title: 'è stato costruito', meaning: [`the passive`, `la voz pasiva`], about: [`The passive is essere + participle, and the participle agrees: il ponte è stato costruito, la notizia è stata annunciata.`, `La pasiva es essere + participio, que concuerda: il ponte è stato costruito, la notizia è stata annunciata.`], tip: [`essere + participle, which agrees.`, `essere + participio, que concuerda.`], examples: [1, 2], fill: [2, 'annunciata', 'annunciato', 'annunciare'] },
      { title: 'ha detto che era', meaning: [`reported speech`, `el estilo indirecto`], about: [`Reporting moves the verb back: "sono stanca" → ha detto che era stanca. A future becomes the past conditional: verrò → ha promesso che sarebbe venuto.`, `Al contar lo dicho, el verbo retrocede: "sono stanca" → ha detto che era stanca. El futuro pasa al condicional compuesto: verrò → ha promesso che sarebbe venuto.`], tip: [`è → era, verrà → sarebbe venuto.`, `è → era, verrà → sarebbe venuto.`], examples: [3, 4], fill: [3, 'era', 'è', 'sarà'] },
      { title: 'se fossi ricco', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`For an imagined situation use se + congiuntivo imperfetto, then the conditional: se fossi ricco, viaggerei. Never use the conditional right after se.`, `Para una situación imaginaria se usa se + congiuntivo imperfetto y luego el condicional: se fossi ricco, viaggerei. Nunca va condicional justo tras se.`], tip: [`se + fossi / avessi, conditional.`, `se + fossi / avessi, condicional.`], examples: [5, 6], fill: [5, 'fossi', 'sarei', 'sono'] },
      { title: 'che', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`Che joins a description to a noun, for people and things: l'uomo che abita qui accanto, l'appartamento che affitto. After a preposition use cui: la persona con cui parlo.`, `Che une una descripción al sustantivo, para personas y cosas: l'uomo che abita qui accanto. Tras una preposición se usa cui: la persona con cui parlo.`], tip: [`noun + che + description.`, `sustantivo + che + descripción.`], examples: [7, 8], fill: [8, 'che', 'cui', 'quale'] },
      { title: 'dovremmo', meaning: [`advice and duty`, `consejos y deberes`], about: [`Dovere + infinitive says what you must do; the conditional dovremmo softens it into advice. È importante + infinitive.`, `Dovere + infinitivo expresa obligación; el condicional dovremmo lo convierte en consejo. È importante + infinitivo.`], tip: [`dovrei / dovremmo + infinitive = should.`, `dovrei / dovremmo + infinitivo = debería.`], examples: [9, 10], fill: [9, 'Dovremmo', 'Dovere', 'Dovuto'] },
    ],
    gloss: `questo=this; ponte=bridge; è=is, has; stato=been; costruito=built; cento=a hundred; anni=years; fa=ago; la=the; notizia=news; stata=been; annunciata=announced; stamattina=this morning; ha=has; detto=said; che=that, who; era=was; stanca=tired; promesso=promised; sarebbe=would; venuto=come; se=if; fossi=I were; ricco=rich; viaggerei=I would travel; per=around, through; il=the; mondo=world; vincessi=I won; alla=at the; lotteria=lottery; comprerei=I would buy; una=a; casa=house; l'uomo=the man; abita=lives; qui=here; accanto=next to (qui accanto = next door); molto=very; gentile=kind; l'appartamento=the flat; affitto=I rent; piccolo=small; dovremmo=we should; proteggere=to protect; l'ambiente=the environment; importante=important; riciclare=to recycle`,
  },
  pt: {
    words: `notícias; jornalista; governo; eleições; lei; acontecimento; construir; destruir; descobrir; anunciar; eleger; acidente;
      dizer; contar; perguntar; responder; explicar; prometer; conversa; mensagem; boato; verdade; mentira; segredo;
      sonho; desejo; ganhar; rico; loteria; imaginar; escolha; oportunidade; decisão; decidir; risco; futuro;
      bairro; prédio; apartamento; alugar; trânsito; barulho; gentil; honesto; preguiçoso; generoso; educado; egoísta;
      meio ambiente; poluição; energia; lixo; reciclar; proteger; conselho; evitar; permitir; proibir; necessário; importante`,
    sentences: `
      Esta ponte foi construída há cem anos.
      A notícia foi anunciada hoje de manhã.
      Ela disse que estava cansada.
      Ele prometeu que viria.
      Se eu fosse rico, viajaria pelo mundo.
      Se eu ganhasse na loteria, compraria uma casa.
      O homem que mora ao lado é muito gentil.
      O apartamento que eu alugo é pequeno.
      Nós deveríamos proteger o meio ambiente.
      É importante reciclar.`,
    grammar: [
      { title: 'foi construída', meaning: [`the passive`, `la voz pasiva`], about: [`The passive is ser + participle, and the participle agrees: a ponte foi construída, a notícia foi anunciada. Por names who did it: pela prefeitura.`, `La pasiva es ser + participio, que concuerda: a ponte foi construída, a notícia foi anunciada. Por indica quién lo hizo: pela prefeitura.`], tip: [`ser + participle, which agrees.`, `ser + participio, que concuerda.`], examples: [1, 2], fill: [1, 'construída', 'construído', 'construir'] },
      { title: 'disse que estava', meaning: [`reported speech`, `el estilo indirecto`], about: [`Reporting moves the verb back: "estou cansada" → ela disse que estava cansada. The future becomes the conditional: virei → ele prometeu que viria.`, `Al contar lo dicho, el verbo retrocede: "estou cansada" → ela disse que estava cansada. El futuro pasa al condicional: virei → ele prometeu que viria.`], tip: [`está → estava, virá → viria.`, `está → estava, virá → viria.`], examples: [3, 4], fill: [3, 'estava', 'está', 'estará'] },
      { title: 'se eu fosse rico', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`For an imagined situation use se + imperfect subjunctive, then the conditional: se eu fosse rico, viajaria; se eu ganhasse, compraria.`, `Para una situación imaginaria se usa se + imperfecto de subjuntivo y luego el condicional: se eu fosse rico, viajaria; se eu ganhasse, compraria.`], tip: [`se + fosse / tivesse, conditional.`, `se + fosse / tivesse, condicional.`], examples: [5, 6], fill: [5, 'fosse', 'seria', 'sou'] },
      { title: 'que', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`Que joins a description to a noun, for people and things: o homem que mora ao lado, o apartamento que eu alugo. After a preposition, people take quem: a pessoa com quem falo.`, `Que une una descripción al sustantivo, para personas y cosas: o homem que mora ao lado. Tras una preposición, las personas llevan quem: a pessoa com quem falo.`], tip: [`noun + que + description.`, `sustantivo + que + descripción.`], examples: [7, 8], fill: [8, 'que', 'quem', 'qual'] },
      { title: 'deveríamos', meaning: [`advice and duty`, `consejos y deberes`], about: [`Dever + infinitive says what you must do; the conditional deveríamos softens it into advice. É importante + infinitive.`, `Dever + infinitivo expresa obligación; el condicional deveríamos lo convierte en consejo. É importante + infinitivo.`], tip: [`deveria + infinitive = should.`, `deveria + infinitivo = debería.`], examples: [9, 10], fill: [9, 'deveríamos', 'dever', 'devido'] },
    ],
    gloss: `esta=this; ponte=bridge; foi=was; construída=built; há=ago; cem=a hundred; anos=years; a=the; notícia=news; anunciada=announced; hoje=today; de=of, in; manhã=morning; ela=she; disse=said; que=that, who; estava=was; cansada=tired; ele=he; prometeu=promised; viria=would come; se=if; eu=I; fosse=were; rico=rich; viajaria=I would travel; pelo=around the, through the; mundo=world; ganhasse=I won; na=in the; loteria=lottery; compraria=I would buy; uma=a; casa=house; o=the; homem=man; mora=lives; ao=to the; lado=side (ao lado = next door); é=is; muito=very; gentil=kind; apartamento=flat; alugo=I rent; pequeno=small; nós=we; deveríamos=we should; proteger=to protect; meio=means, half (meio ambiente = environment); ambiente=environment; importante=important; reciclar=to recycle`,
  },
  ko: {
    words: `뉴스|nyuseu; 기자|gija; 정부|jeongbu; 선거|seongeo; 법|beop; 사건|sageon; 짓다|jitda; 파괴하다|pagoehada; 발견하다|balgyeonhada; 발표하다|balpyohada; 선출하다|seonchulhada; 사고|sago;
      말하다|malhada; 알려 주다|allyeo juda; 묻다|mutda; 대답하다|daedapada; 설명하다|seolmyeonghada; 약속하다|yaksokada; 대화|daehwa; 메시지|mesiji; 소문|somun; 진실|jinsil; 거짓말|geojitmal; 비밀|bimil;
      꿈|kkum; 소원|sowon; 당첨되다|dangcheomdoeda; 부자|buja; 복권|bokgwon; 상상하다|sangsanghada; 선택|seontaek; 기회|gihoe; 결정|gyeoljeong; 결정하다|gyeoljeonghada; 위험|wiheom; 미래|mirae;
      동네|dongne; 건물|geonmul; 아파트|apateu; 빌리다|billida; 교통|gyotong; 소음|soeum; 친절하다|chinjeolhada; 정직하다|jeongjikada; 게으르다|geeureuda; 너그럽다|neogeureopda; 예의 바르다|yeui bareuda; 이기적이다|igijeogida;
      환경|hwangyeong; 오염|oyeom; 에너지|eneoji; 쓰레기|sseuregi; 재활용하다|jaehwaryonghada; 보호하다|bohohada; 조언|joeon; 피하다|pihada; 허락하다|heorakada; 금지하다|geumjihada; 필수적이다|pilsujeogida; 중요하다|jungyohada`,
    sentences: `
      이|i 다리는|darineun 백|baek 년|nyeon 전에|jeone 지어졌어요|jieojyeosseoyo.
      그|geu 소식은|sosigeun 오늘 아침에|achime 발표됐어요|balpyodwaesseoyo.
      그녀는 피곤하다고|pigonhadago 말했어요|malhaesseoyo.
      그는|geuneun 오겠다고|ogetdago 약속했어요|yaksokaesseoyo.
      제가|jega 부자라면|bujaramyeon 세계를|segyereul 여행할|yeohaenghal 텐데요|tendeyo.
      복권에|bokgwone 당첨된다면|dangcheomdoendamyeon 집을|jibeul 살|sal 텐데요.
      옆집에|yeopjibe 사는|saneun 남자는|namjaneun 아주 친절해요|chinjeolhaeyo.
      제가 빌린|billin 아파트는|apateuneun 작아요|jagayo.
      우리는 환경을|hwangyeongeul 보호해야|bohohaeya 해요|haeyo.
      재활용하는|jaehwaryonghaneun 것이|geosi 중요해요|jungyohaeyo.`,
    grammar: [
      { title: '-아/어지다, -되다', meaning: [`the passive`, `la voz pasiva`], about: [`Many verbs become passive with 아지다 or 어지다: 짓다 → 지어지다, "be built". Verbs in 하다 swap it for 되다: 발표하다 → 발표되다, "be announced".`, `Muchos verbos se hacen pasivos con 아지다 o 어지다: 짓다 → 지어지다, "ser construido". Los verbos en 하다 lo cambian por 되다: 발표하다 → 발표되다.`], tip: [`하다 → 되다.`, `하다 → 되다.`], examples: [1, 2], fill: [2, '발표됐어요', '발표했어요', '발표해요'] },
      { title: '-다고 했어요', meaning: [`reported speech`, `el estilo indirecto`], about: [`Report a statement with 다고 + 말했어요 or 했어요: 피곤하다고 말했어요, "she said she was tired". A promise takes 겠다고: 오겠다고 약속했어요.`, `Lo dicho se transmite con 다고 + 말했어요 o 했어요: 피곤하다고 말했어요, "dijo que estaba cansada". Una promesa lleva 겠다고: 오겠다고 약속했어요.`], tip: [`statement + 다고 말했어요.`, `frase + 다고 말했어요.`], examples: [3, 4], fill: [3, '피곤하다고', '피곤해서', '피곤하면'] },
      { title: '-라면 … 텐데요', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`For an imagined situation use (이)라면 after a noun or ㄴ다면 after a verb, and end with (으)ㄹ 텐데요, "would": 부자라면 여행할 텐데요.`, `Para una situación imaginaria se usa (이)라면 tras un sustantivo o ㄴ다면 tras un verbo, y se termina con (으)ㄹ 텐데요, "haría": 부자라면 여행할 텐데요.`], tip: [`… 라면 / 다면, … ㄹ 텐데요.`, `… 라면 / 다면, … ㄹ 텐데요.`], examples: [5, 6], fill: [5, '부자라면', '부자라서', '부자지만'] },
      { title: '사는 남자', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`Korean puts the description before the noun: 옆집에 사는 남자, "the man who lives next door". 는 is for the present and (으)ㄴ for the past: 제가 빌린 아파트, "the flat I rented".`, `El coreano pone la descripción delante del sustantivo: 옆집에 사는 남자, "el hombre que vive al lado". 는 es para el presente y (으)ㄴ para el pasado: 제가 빌린 아파트.`], tip: [`description + 는 / ㄴ + noun.`, `descripción + 는 / ㄴ + sustantivo.`], examples: [7, 8], fill: [7, '사는', '산', '살'] },
      { title: '-아야/어야 해요', meaning: [`advice and duty`, `consejos y deberes`], about: [`Verb + 아야 해요 or 어야 해요 means "must, have to": 보호해야 해요. 는 것이 중요해요 means "it is important to": 재활용하는 것이 중요해요.`, `Verbo + 아야 해요 o 어야 해요 significa "hay que, deber": 보호해야 해요. 는 것이 중요해요 significa "es importante": 재활용하는 것이 중요해요.`], tip: [`stem + 아야/어야 해요.`, `raíz + 아야/어야 해요.`], examples: [9, 10], fill: [9, '보호해야', '보호하면', '보호해서'] },
    ],
    gloss: `이|i=this; 다리는|darineun=the bridge (as the topic); 년|nyeon=year; 지어졌어요|jieojyeosseoyo=was built; 그|geu=that, he; 소식은|sosigeun=the news (as the topic); 아침에|achime=in the morning; 발표됐어요|balpyodwaesseoyo=was announced; 피곤하다고|pigonhadago=that (she) is tired; 말했어요|malhaesseoyo=said; 그는|geuneun=he (as the topic); 오겠다고|ogetdago=that (he) will come; 약속했어요|yaksokaesseoyo=promised; 부자라면|bujaramyeon=if (I) were rich; 세계를|segyereul=the world (as the object); 여행할|yeohaenghal=would travel; 텐데요|tendeyo=would (imagined); 복권에|bokgwone=in the lottery; 당첨된다면|dangcheomdoendamyeon=if (I) won; 집을|jibeul=a house (as the object); 살|sal=would buy; 옆집에|yeopjibe=next door; 사는|saneun=who lives; 남자는|namjaneun=the man (as the topic); 친절해요|chinjeolhaeyo=is kind; 빌린|billin=rented; 아파트는|apateuneun=the flat (as the topic); 작아요|jagayo=is small; 환경을|hwangyeongeul=the environment (as the object); 보호해야|bohohaeya=must protect; 재활용하는|jaehwaryonghaneun=recycling; 것이|geosi=thing (as the subject); 중요해요|jungyohaeyo=is important`,
  },
  zh: {
    words: `新闻|xīnwén; 记者|jìzhě; 政府|zhèngfǔ; 选举|xuǎnjǔ; 法律|fǎlǜ; 事件|shìjiàn; 建|jiàn; 破坏|pòhuài; 发现|fāxiàn; 宣布|xuānbù; 选|xuǎn; 事故|shìgù;
      说|shuō; 告诉|gàosu; 问|wèn; 回答|huídá; 解释|jiěshì; 答应|dāying; 对话|duìhuà; 消息|xiāoxi; 谣言|yáoyán; 真相|zhēnxiàng; 谎话|huǎnghuà; 秘密|mìmì;
      梦想|mèngxiǎng; 愿望|yuànwàng; 赢|yíng; 有钱|yǒuqián; 彩票|cǎipiào; 想象|xiǎngxiàng; 选择|xuǎnzé; 机会|jīhuì; 决定|juédìng; 做决定|zuò juédìng; 风险|fēngxiǎn; 未来|wèilái;
      社区|shèqū; 大楼|dàlóu; 公寓|gōngyù; 租|zū; 交通|jiāotōng; 噪音|zàoyīn; 善良|shànliáng; 诚实|chéngshí; 懒|lǎn; 大方|dàfang; 有礼貌|yǒu lǐmào; 自私|zìsī;
      环境|huánjìng; 污染|wūrǎn; 能源|néngyuán; 垃圾|lājī; 回收|huíshōu; 保护|bǎohù; 建议|jiànyì; 避免|bìmiǎn; 允许|yǔnxǔ; 禁止|jìnzhǐ; 必要|bìyào; 重要|zhòngyào`,
    sentences: `
      这|zhè 座|zuò 桥|qiáo 是|shì 一百 年|nián 前|qián 建 的|de。
      这 个|gè 消息 是 今天 早上|zǎoshang 宣布 的。
      她|tā 说 她 很|hěn 累|lèi。
      他|tā 答应 他 会|huì 来|lái。
      如果|rúguǒ 我 有钱， 我 就|jiù 会 去|qù 环游|huányóu 世界|shìjiè。
      如果 我 中|zhòng 了|le 彩票， 我 就 会 买|mǎi 一 套|tào 房子|fángzi。
      住|zhù 在|zài 隔壁|gébì 的 那|nà 个 男人 很 善良。
      我 租 的 公寓 很 小|xiǎo。
      我们 应该|yīnggāi 保护 环境。
      回收 垃圾 很 重要。`,
    grammar: [
      { title: '是…的', meaning: [`the passive`, `la voz pasiva`], about: [`To stress when or how something was done, wrap it in 是…的: 这座桥是一百年前建的. 被 also makes a passive, mostly for something unpleasant: 我的钱包被偷了.`, `Para destacar cuándo o cómo se hizo algo, se rodea con 是…的: 这座桥是一百年前建的. 被 también forma la pasiva, sobre todo para algo desagradable: 我的钱包被偷了.`], tip: [`是 + when / how + verb + 的.`, `是 + cuándo / cómo + verbo + 的.`], examples: [1, 2], fill: [1, '的', '了', '过'] },
      { title: '她说…', meaning: [`reported speech`, `el estilo indirecto`], about: [`Chinese reports speech with no change of tense: 她说她很累, "she said she was tired". 会 shows a promise about the future: 他答应他会来.`, `El chino transmite lo dicho sin cambiar el tiempo: 她说她很累, "dijo que estaba cansada". 会 indica una promesa de futuro: 他答应他会来.`], tip: [`说 + what was said.`, `说 + lo que se dijo.`], examples: [3, 4], fill: [4, '会', '在', '了'] },
      { title: '如果…就会', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`Real and imagined conditions look the same: 如果我有钱，我就会去环游世界. The context and 会, "would", show that it is a dream.`, `Las condiciones reales e imaginarias se forman igual: 如果我有钱，我就会去环游世界. El contexto y 会, "haría", muestran que es un sueño.`], tip: [`如果 …，就会 ….`, `如果 …，就会 ….`], examples: [5, 6], fill: [6, '彩票', '发票', '车票'] },
      { title: '…的 + noun', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`The description goes before the noun with 的: 住在隔壁的那个男人, "the man who lives next door"; 我租的公寓, "the flat I rent".`, `La descripción va delante del sustantivo con 的: 住在隔壁的那个男人, "el hombre que vive al lado"; 我租的公寓, "el piso que alquilo".`], tip: [`description + 的 + noun.`, `descripción + 的 + sustantivo.`], examples: [7, 8], fill: [8, '的', '了', '得'] },
      { title: '应该', meaning: [`advice and duty`, `consejos y deberes`], about: [`应该, "should", goes before the verb: 我们应该保护环境. A whole action can be the subject of a sentence: 回收垃圾很重要.`, `应该, "deberíamos", va delante del verbo: 我们应该保护环境. Una acción entera puede ser el sujeto: 回收垃圾很重要.`], tip: [`应该 + verb.`, `应该 + verbo.`], examples: [9, 10], fill: [9, '应该', '可能', '已经'] },
    ],
    gloss: `这|zhè=this; 座|zuò=(measure word for bridges and buildings); 桥|qiáo=bridge; 是|shì=is; 年|nián=year; 前|qián=before, ago; 的|de=(marks a description), 's; 个|gè=(measure word); 早上|zǎoshang=morning; 她|tā=she; 很|hěn=very; 累|lèi=tired; 他|tā=he; 会|huì=will, would; 来|lái=to come; 如果|rúguǒ=if; 就|jiù=then; 去|qù=to go; 环游|huányóu=to travel around; 世界|shìjiè=world; 中|zhòng=to win (a prize); 了|le=(action done); 买|mǎi=to buy; 套|tào=(measure word for flats and houses); 房子|fángzi=house; 住|zhù=to live; 在|zài=at, in; 隔壁|gébì=next door; 那|nà=that; 小|xiǎo=small; 我们|wǒmen=we; 应该|yīnggāi=should`,
  },
  ar: {
    words: `أخبار|akhbār; صحفي|ṣaḥafī; حكومة|ḥukūma; انتخابات|intikhābāt; قانون|qānūn; حدث|ḥadath; يبني|yabnī; يدمر|yudammir; يكتشف|yaktashif; يعلن|yuʿlin; ينتخب|yantakhib; حادث|ḥādith;
      قال|qāla; يخبر|yukhbir; يسأل|yasʾal; يجيب|yujīb; يشرح|yashraḥ; يعد|yaʿid; محادثة|muḥādatha; رسالة|risāla; إشاعة|ishāʿa; حقيقة|ḥaqīqa; كذبة|kidhba; سر|sirr;
      حلم|ḥulm; أمنية|umniya; يربح|yarbaḥ; غني|ghanī; يانصيب|yānaṣīb; يتخيل|yatakhayyal; اختيار|ikhtiyār; فرصة|furṣa; قرار|qarār; يقرر|yuqarrir; مخاطرة|mukhāṭara; مستقبل|mustaqbal;
      حي|ḥayy; مبنى|mabnā; شقة|shaqqa; يستأجر|yastaʾjir; زحمة|zaḥma; ضجيج|ḍajīj; لطيف|laṭīf; صادق|ṣādiq; كسول|kasūl; كريم|karīm; مهذب|muhadhdhab; أناني|anānī;
      البيئة|al-bīʾa; تلوث|talawwuth; طاقة|ṭāqa; نفايات|nifāyāt; يعيد التدوير|yuʿīd at-tadwīr; يحمي|yaḥmī; نصيحة|naṣīḥa; يتجنب|yatajannab; يسمح|yasmaḥ; يمنع|yamnaʿ; ضروري|ḍarūrī; مهم|muhimm`,
    sentences: `
      بُني|buniya هذا|hādhā الجسر|al-jisr قبل|qabla مئة|miʾat عام|ʿām.
      أُعلن|uʿlina الخبر|al-khabar صباح|ṣabāḥ اليوم|al-yawm.
      قالت|qālat إنها|innahā متعبة|mutʿaba.
      وعد|waʿada بأنه|bi-annahu سيأتي|sa-yaʾtī.
      لو|law كنت|kuntu غنياً|ghaniyyan لسافرت|la-sāfartu حول|ḥawla العالم|al-ʿālam.
      لو ربحت|rabiḥtu اليانصيب|al-yānaṣīb لاشتريت|la-shtaraytu بيتاً|baytan.
      الرجل|ar-rajul الذي|alladhī يسكن|yaskun بجانبنا|bi-jānibinā لطيف جداً|jiddan.
      الشقة|ash-shaqqa التي|allatī أستأجرها|astaʾjiruhā صغيرة|ṣaghīra.
      يجب|yajib أن|an نحمي|naḥmī البيئة.
      إعادة|iʿādat التدوير|at-tadwīr مهمة|muhimma.`,
    grammar: [
      { title: 'بُني، أُعلن', meaning: [`the passive`, `la voz pasiva`], about: [`The passive changes the vowels of the verb: بَنى, he built → بُنِيَ, it was built; أعلَن → أُعلِن, it was announced. Without vowel marks it looks the same, so the context tells you.`, `La pasiva cambia las vocales del verbo: بَنى, construyó → بُنِيَ, fue construido; أعلَن → أُعلِن, fue anunciado. Sin vocales escritas se ve igual, así que lo indica el contexto.`], tip: [`ـُـِـ vowels = passive.`, `vocales ـُـِـ = pasiva.`], examples: [1, 2], fill: [2, 'أُعلن', 'يعلن', 'سيعلن'] },
      { title: 'قالت إنها', meaning: [`reported speech`, `el estilo indirecto`], about: [`Report a statement with قال and then إنّ with a pronoun ending: قالت إنها متعبة, "she said she was tired". A promise takes بأنّ: وعد بأنه سيأتي.`, `Lo dicho se transmite con قال y luego إنّ con un pronombre unido: قالت إنها متعبة, "dijo que estaba cansada". Una promesa lleva بأنّ: وعد بأنه سيأتي.`], tip: [`قال + إنّ + ـه / ـها.`, `قال + إنّ + ـه / ـها.`], examples: [3, 4], fill: [3, 'إنها', 'إنه', 'إنني'] },
      { title: 'لو', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`لو is for imagined situations: لو كنت غنياً لسافرت, "if I were rich, I would travel". The result starts with لـ and uses the past.`, `لو se usa para situaciones imaginarias: لو كنت غنياً لسافرت, "si fuera rico, viajaría". El resultado empieza por لـ y va en pasado.`], tip: [`لو + past, لـ + past.`, `لو + pasado, لـ + pasado.`], examples: [5, 6], fill: [5, 'لو', 'هل', 'لأن'] },
      { title: 'الذي، التي', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`الذي is "who, which" after a masculine noun and التي after a feminine one: الرجل الذي يسكن بجانبنا, الشقة التي أستأجرها. They follow only a noun with الـ.`, `الذي es "que" tras un sustantivo masculino y التي tras uno femenino: الرجل الذي يسكن بجانبنا, الشقة التي أستأجرها. Solo van tras un sustantivo con الـ.`], tip: [`masculine + الذي, feminine + التي.`, `masculino + الذي, femenino + التي.`], examples: [7, 8], fill: [8, 'التي', 'الذي', 'الذين'] },
      { title: 'يجب أن', meaning: [`advice and duty`, `consejos y deberes`], about: [`يجب أن + a present verb means "must, should": يجب أن نحمي البيئة. The noun of an action can be the subject: إعادة التدوير مهمة, "recycling is important".`, `يجب أن + verbo en presente significa "hay que, deber": يجب أن نحمي البيئة. El nombre de una acción puede ser el sujeto: إعادة التدوير مهمة.`], tip: [`يجب أن + present verb.`, `يجب أن + verbo en presente.`], examples: [9, 10], fill: [9, 'يجب', 'يحب', 'يجد'] },
    ],
    gloss: `بُني|buniya=was built; هذا|hādhā=this; الجسر|al-jisr=the bridge; قبل|qabla=before, ago; مئة|miʾat=a hundred; عام|ʿām=year; أُعلن|uʿlina=was announced; الخبر|al-khabar=the news; صباح|ṣabāḥ=morning; قالت|qālat=she said; إنها|innahā=that she; متعبة|mutʿaba=tired; وعد|waʿada=he promised; بأنه|bi-annahu=that he; سيأتي|sa-yaʾtī=will come; لو|law=if (imagined); غنياً|ghaniyyan=rich; لسافرت|la-sāfartu=I would travel; حول|ḥawla=around; العالم|al-ʿālam=the world; ربحت|rabiḥtu=I won; اليانصيب|al-yānaṣīb=the lottery; لاشتريت|la-shtaraytu=I would buy; بيتاً|baytan=a house; الرجل|ar-rajul=the man; الذي|alladhī=who, which; يسكن|yaskun=lives; بجانبنا|bi-jānibinā=next to us; الشقة|ash-shaqqa=the flat; التي|allatī=which, who; أستأجرها|astaʾjiruhā=I rent it; صغيرة|ṣaghīra=small; يجب|yajib=must; أن|an=to, that; نحمي|naḥmī=we protect; إعادة|iʿādat=returning (إعادة التدوير = recycling); التدوير|at-tadwīr=recycling; مهمة|muhimma=important`,
  },
  ja: {
    words: `ニュース; 記者|きしゃ; 政府|せいふ; 選挙|せんきょ; 法律|ほうりつ; 出来事|できごと; 建てる|たてる; 壊す|こわす; 発見する|はっけんする; 発表する|はっぴょうする; 選ぶ|えらぶ; 事故|じこ;
      言う|いう; 伝える|つたえる; 聞く|きく; 答える|こたえる; 説明する|せつめいする; 約束する|やくそくする; 会話|かいわ; メッセージ; うわさ; 真実|しんじつ; うそ; 秘密|ひみつ;
      夢|ゆめ; 願い|ねがい; 当たる|あたる; お金持ち|おかねもち; 宝くじ|たからくじ; 想像する|そうぞうする; 選択|せんたく; チャンス; 決定|けってい; 決める|きめる; 危険|きけん; 未来|みらい;
      近所|きんじょ; 建物|たてもの; アパート; 借りる|かりる; 交通|こうつう; 騒音|そうおん; 親切|しんせつ; 正直|しょうじき; 怠け者|なまけもの; 気前がいい|きまえがいい; 礼儀正しい|れいぎただしい; わがまま;
      環境|かんきょう; 汚染|おせん; エネルギー; ごみ; リサイクルする; 守る|まもる; アドバイス; 避ける|さける; 許可する|きょかする; 禁止する|きんしする; 必要|ひつよう; 大切|たいせつ`,
    sentences: `
      この 橋[はし] は 百年前[ひゃくねんまえ] に 建てられました[たてられました] 。
      その ニュース は 今朝[けさ] 発表されました[はっぴょうされました] 。
      彼女[かのじょ] は 疲れた[つかれた] と 言いました[いいました] 。
      彼[かれ] は 来る[くる] と 約束しました[やくそくしました] 。
      お金持ち[おかねもち] なら 、 世界中[せかいじゅう] を 旅行[りょこう] します 。
      宝くじ[たからくじ] が 当たったら[あたったら] 、 家[いえ] を 買います[かいます] 。
      隣[となり] に 住んで[すんで] いる 男[おとこ] の 人[ひと] は とても 親切[しんせつ] です 。
      私[わたし] が 借りて[かりて] いる アパート は 狭い[せまい] です 。
      環境[かんきょう] を 守る[まもる] べき です 。
      リサイクル は 大切[たいせつ] です 。`,
    grammar: [
      { title: '〜られる', meaning: [`the passive`, `la voz pasiva`], about: [`The passive ending is れる or られる: 建てる → 建てられる, 発表する → 発表される. Politely: 建てられました, "was built".`, `La terminación pasiva es れる o られる: 建てる → 建てられる, 発表する → 発表される. En forma cortés: 建てられました, "fue construido".`], tip: [`る-verbs + られる, する → される.`, `verbos en る + られる, する → される.`], examples: [1, 2], fill: { before: 'この橋は百年前に', after: '。', options: ['建てられました', '建てました', '建てます'] } },
      { title: '〜と言いました', meaning: [`reported speech`, `el estilo indirecto`], about: [`Report with と + 言いました: 疲れたと言いました, "she said she was tired". The words inside keep the tense the speaker used. Promises: 来ると約束しました.`, `Lo dicho se transmite con と + 言いました: 疲れたと言いました. Lo que va dentro mantiene el tiempo que usó el hablante. Promesas: 来ると約束しました.`], tip: [`what was said + と言いました.`, `lo dicho + と言いました.`], examples: [3, 4], fill: { before: '彼女は疲れた', after: '言いました。', options: ['と', 'を', 'が'] } },
      { title: 'なら・たら', meaning: [`imagined situations`, `situaciones imaginarias`], about: [`For imagined or hoped-for situations use なら after a noun and たら after a verb: お金持ちなら, 宝くじが当たったら.`, `Para situaciones imaginarias o deseadas se usa なら tras un sustantivo y たら tras un verbo: お金持ちなら, 宝くじが当たったら.`], tip: [`noun + なら, verb + たら.`, `sustantivo + なら, verbo + たら.`], examples: [5, 6], fill: { before: 'お金持ち', after: '、世界中を旅行します。', options: ['なら', 'だから', 'でも'] } },
      { title: '住んでいる人', meaning: [`describing with who and which`, `oraciones de relativo`], about: [`The description goes right before the noun, in the plain form: 隣に住んでいる男の人, "the man who lives next door"; 私が借りているアパート. Inside it, が marks who does it.`, `La descripción va justo delante del sustantivo, en forma simple: 隣に住んでいる男の人, "el hombre que vive al lado"; 私が借りているアパート. Dentro, が marca quién lo hace.`], tip: [`plain form + noun.`, `forma simple + sustantivo.`], examples: [7, 8], fill: { before: '私が', after: 'いるアパートは狭いです。', options: ['借りて', '借りる', '借りた'] } },
      { title: '〜べきです', meaning: [`advice and duty`, `consejos y deberes`], about: [`Dictionary form + べきです means "should, ought to": 環境を守るべきです. For gentler advice use 〜たほうがいいです.`, `Forma de diccionario + べきです significa "se debería": 環境を守るべきです. Para un consejo más suave se usa 〜たほうがいいです.`], tip: [`verb + べきです.`, `verbo + べきです.`], examples: [9, 10], fill: { before: '環境を守る', after: 'です。', options: ['べき', 'ため', 'ほう'] } },
    ],
    gloss: `橋|はし=bridge; 百年前|ひゃくねんまえ=a hundred years ago; 建てられました|たてられました=was built; その=that; 今朝|けさ=this morning; 発表されました|はっぴょうされました=was announced; 疲れた|つかれた=tired; 言いました|いいました=said; 約束しました|やくそくしました=promised; なら=if (it were); 世界中|せかいじゅう=all over the world; 当たったら|あたったら=if (I) won; 買います|かいます=buy; 住んで|すんで=living; いる=is (doing); 借りて|かりて=renting; 狭い|せまい=small (of a room); べき=should; リサイクル=recycling; 大切|たいせつ=important`,
  },
};
