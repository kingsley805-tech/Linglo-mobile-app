export default {
  title: 'Portuguese',
  words: `olá; tchau; obrigado; por favor; sim; não;
    bom dia; boa noite; amigo; estudante; professor; nome;
    água; café; chá; pão; leite; arroz;
    comer; beber; querer; restaurante; conta; delicioso;
    um; dois; três; quatro; cinco; dez;
    loja; dinheiro; grande; pequeno; caro; barato;
    mãe; pai; irmão; irmã; família; criança;
    casa; cachorro; gato; livro; ter; morar;
    rua; estação; hotel; hospital; aeroporto; cidade;
    esquerda; direita; perto; longe; ir; trem;
    hoje; amanhã; ontem; manhã; noite; semana;
    trabalhar; estudar; ler; assistir; música; filme`,
  sentences: `
    Olá! Qual é o seu nome?
    Meu nome é Ana.
    Prazer em conhecer você.
    Você é estudante?
    Sim, eu sou estudante.
    Ela é professora.
    Eu quero um café, por favor.
    Você quer água?
    Não, obrigado.
    Eu bebo chá.
    O pão está delicioso.
    A conta, por favor.
    Quanto custa?
    Custa dez dólares.
    É muito caro.
    Eu quero dois, por favor.
    A loja é grande.
    Eu tenho dinheiro.
    Esta é a minha família.
    Você tem um irmão?
    Minha mãe é professora.
    Onde você mora?
    Eu moro em uma casa pequena.
    Sim, eu tenho um irmão.
    Onde fica a estação?
    Fica à esquerda.
    O hotel fica perto.
    Fica longe?
    Não, fica perto.
    Eu vou ao aeroporto.
    O que você vai fazer hoje?
    Hoje eu trabalho.
    Amanhã eu vou estudar.
    Você quer assistir a um filme?
    Sim, amanhã à noite.
    Até amanhã!`,
  gloss: `qual=what, which; é=is; o=the (masculine); seu=your; meu=my (masculine); Ana=Ana; prazer=pleasure; em=in; conhecer=to know; você=you; eu=I; sou=am; ela=she; professora=teacher (woman); quero=want; por=for, by; favor=favor; quer=wants; bebo=drink; está=is (state); a=the (feminine), to; quanto=how much; custa=it costs; dólares=dollars; muito=very; tenho=have; esta=this (feminine); minha=my (feminine); tem=has; onde=where; mora=live; moro=live; uma=a (feminine); pequena=small (feminine); fica=is located; à=to the, at; vou=go; ao=to the; que=what; vai=go; fazer=to do; trabalho=work; até=until`,
  grammar: [
    { title: 'eu sou, você é', meaning: ['I am, you are', 'yo soy, tú eres'], about: ['Ser is "to be": eu sou, você é, ela é. In Brazil, você is the everyday "you" and shares its verb form with he and she. Jobs need no word for "a".', 'Ser: eu sou, você é, ela é. En Brasil, você es el «tú» habitual y usa la misma forma verbal que «él» y «ella». Los oficios van sin artículo.'], tip: ['eu sou, você é, ela é', 'eu sou, você é, ela é'], examples: [5, 6, 4], fill: [5, 'sou', 'é', 'está'] },
    { title: 'eu quero, você quer', meaning: ['I want, you want', 'quiero, quieres'], about: ['Say eu quero plus what you want. A question keeps the same word order and only the voice rises: você quer água?', 'Di eu quero más lo que quieres. La pregunta mantiene el orden y solo cambia la entonación: você quer água?'], tip: ['eu quero, você quer', 'eu quero, você quer'], examples: [7, 8, 10], fill: [8, 'quer', 'quero', 'sou'] },
    { title: 'o / a', meaning: ['The word "the"', 'el y la'], about: ['Masculine nouns take o and often end in -o. Feminine nouns take a and often end in -a: o hotel, a loja.', 'Los nombres masculinos llevan o y los femeninos llevan a: o hotel, a loja. Equivalen a «el» y «la».'], tip: ['o pão, a loja', 'o pão, a loja'], examples: [17, 11, 12], fill: [17, 'A', 'O', 'Um'] },
    { title: 'eu tenho, você tem', meaning: ['I have, you have', 'tengo, tienes'], about: ['Ter is "to have": eu tenho, você tem. "My" is meu before masculine and minha before feminine nouns.', 'Ter es «tener»: eu tenho, você tem. «Mi» es meu con nombres masculinos y minha con femeninos.'], tip: ['eu tenho, você tem', 'eu tenho, você tem'], examples: [24, 20, 21], fill: [24, 'tenho', 'tem', 'sou'] },
    { title: 'Onde fica…?', meaning: ['Where is…?', '¿dónde queda…?'], about: ['For places that don\'t move, use fica, "is located": onde fica a estação? Answer with fica perto or fica longe.', 'Para lugares fijos se usa fica, «queda»: onde fica a estação? Responde con fica perto o fica longe.'], tip: ['Onde fica…? Fica…', 'Onde fica…? Fica…'], examples: [25, 27, 26], fill: [25, 'fica', 'sou', 'tenho'] },
    { title: 'vou + verb', meaning: ['I am going to…', 'voy a…'], about: ['Say eu vou plus a verb in its basic form to talk about the future: eu vou estudar.', 'Usa eu vou más un infinitivo para hablar del futuro: eu vou estudar. A diferencia del español, no lleva «a».'], tip: ['eu vou + estudar, comer…', 'eu vou + estudar, comer…'], examples: [33, 30, 31], fill: [33, 'vou', 'sou', 'vai'] },
  ],
  /** Each letter and its name. */
  letters: `A a; B bê; C cê; D dê; E é; F efe; G gê; H agá; I i; J jota; K cá; L ele; M eme; N ene; O ó; P pê; Q quê; R erre; S esse; T tê; U u; V vê; W dáblio; X xis; Y ípsilon; Z zê`,
  /** How each letter's name is pronounced, in IPA, shown under it in the alphabet chart. */
  ipa: `A a; B be; C se; D de; E ɛ; F ˈɛfi; G ʒe; H aˈɡa; I i; J ˈʒɔtɐ; K ka; L ˈɛli; M ˈẽmi; N ˈẽni; O ɔ; P pe; Q ke; R ˈɛʁi; S ˈɛsi; T te; U u; V ve; W ˈdɐbliu; X ʃis; Y ˈipsilõ; Z ze`,
  /** How letter groups in the chart are read out; the rest are spelled letter by letter. */
  spell: {'ã': 'a com til', 'ão': 'a com til, o', 'ç': 'cê cedilha', 'é': 'e com acento agudo', 'ô': 'o com acento circunflexo'},
  chart: {
    id: 'sounds', name: 'Sounds', sample: 'ã',
    chunks: [`
      ã; ah (nasal);; Let the air out through your nose.; irmã; irmã; sister
      ão; ow (nasal);; Like ow in now, through your nose.; pão; pão; bread
      ç; s;; The tail turns c into s.; cabeça; cabeça; head
      lh; ly;; Like lli in million.; filho; filho; son
      nh; ny;; Like ny in canyon.; vinho; vinho; wine`,
    `
      ch; sh;; Like sh in ship.; chuva; chuva; rain
      j; zh;; Like s in pleasure.; hoje; hoje; today
      r; h;; At the start of a word it sounds like h.; rio; rio; river
      é; eh;; Open, like e in bed.; pé; pé; foot
      ô; oh;; Closed and rounded.; avô; avô; grandfather`],
  },
};
