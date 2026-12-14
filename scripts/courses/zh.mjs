export default {
  title: 'Chinese',
  words: `你好|nǐ hǎo; 再见|zàijiàn; 谢谢|xièxie; 请|qǐng; 是|shì; 不|bù;
    早上好|zǎoshang hǎo; 晚安|wǎn'ān; 朋友|péngyou; 学生|xuésheng; 老师|lǎoshī; 名字|míngzi;
    水|shuǐ; 咖啡|kāfēi; 茶|chá; 面包|miànbāo; 牛奶|niúnǎi; 米饭|mǐfàn;
    吃|chī; 喝|hē; 要|yào; 餐厅|cāntīng; 账单|zhàngdān; 好吃|hǎochī;
    一|yī; 二|èr; 三|sān; 四|sì; 五|wǔ; 十|shí;
    商店|shāngdiàn; 钱|qián; 大|dà; 小|xiǎo; 贵|guì; 便宜|piányi;
    妈妈|māma; 爸爸|bàba; 哥哥|gēge; 姐姐|jiějie; 家人|jiārén; 孩子|háizi;
    房子|fángzi; 狗|gǒu; 猫|māo; 书|shū; 有|yǒu; 住|zhù;
    街|jiē; 车站|chēzhàn; 酒店|jiǔdiàn; 医院|yīyuàn; 机场|jīchǎng; 城市|chéngshì;
    左边|zuǒbian; 右边|yòubian; 近|jìn; 远|yuǎn; 去|qù; 火车|huǒchē;
    今天|jīntiān; 明天|míngtiān; 昨天|zuótiān; 早上|zǎoshang; 晚上|wǎnshang; 星期|xīngqī;
    工作|gōngzuò; 学习|xuéxí; 看书|kàn shū; 看|kàn; 音乐|yīnyuè; 电影|diànyǐng`,
  sentences: `
    你好！ 你|nǐ 叫|jiào 什么|shénme 名字？
    我|wǒ 叫 安娜|Ānnà。
    很|hěn 高兴|gāoxìng 认识|rènshi 你。
    你 是 学生 吗|ma？
    是， 我 是 学生。
    她|tā 是 老师。
    我 要 一 杯|bēi 咖啡， 谢谢。
    你 要 水 吗？
    不 要， 谢谢。
    我 喝 茶。
    面包 很 好吃。
    请 给|gěi 我 账单。
    多少|duōshao 钱？
    十 美元|měiyuán。
    非常|fēicháng 贵。
    我 要 两|liǎng 个|gè， 谢谢。
    商店 很 大。
    我 有 钱。
    这|zhè 是 我 的|de 家人。
    你 有 哥哥 吗？
    我 妈妈 是 老师。
    你 住 在|zài 哪里|nǎlǐ？
    我 住 在 小 房子 里|lǐ。
    有， 我 有 哥哥。
    车站 在 哪里？
    在 左边。
    酒店 很 近。
    远 吗？
    不 远， 很 近。
    我 去 机场。
    你 今天 做|zuò 什么？
    我 今天 工作。
    我 明天 学习。
    你 想|xiǎng 看 电影 吗？
    好|hǎo， 明天 晚上。
    明天 见|jiàn！`,
  gloss: `你=you; 叫=to be called; 什么=what; 我=I, me; 安娜=Anna; 很=very; 高兴=happy; 认识=to know, to meet; 吗=(makes a question); 她=she; 杯=cup; 给=to give; 多少=how much; 美元=US dollar; 非常=very; 两=two (of something); 个=(counts things); 这=this; 的=(shows whose it is); 在=at, to be at; 哪里=where; 里=inside; 做=to do; 想=would like to; 好=good, OK; 见=to see`,
  grammar: [
    { title: '是', meaning: ['am, is, are', 'ser'], about: ['Use 是 between two nouns to say one is the other: 我是学生. It never changes, whoever you talk about. Add 吗 at the end to make a question.', 'Usa 是 entre dos nombres para decir que uno es el otro: 我是学生. Nunca cambia. Añade 吗 al final para preguntar.'], tip: ['A 是 B', 'A 是 B'], examples: [5, 6, 4], fill: [6, '是', '有', '在'] },
    { title: '吗', meaning: ['Makes a yes/no question', 'Convierte la frase en pregunta'], about: ['Put 吗 at the end of any statement to turn it into a question. Nothing else moves: 你要水 becomes 你要水吗？', 'Pon 吗 al final de cualquier frase para convertirla en pregunta. Nada más cambia: 你要水 pasa a ser 你要水吗？'], tip: ['Statement + 吗？', 'Frase + 吗？'], examples: [8, 10, 7], fill: [8, '吗', '是', '很'] },
    { title: '很', meaning: ['Describing things', 'Describir cosas'], about: ['To describe something, put 很 before the adjective and leave out 是: 商店很大. Here 很 is only a link and often isn\'t translated as "very".', 'Para describir algo, pon 很 delante del adjetivo y no uses 是: 商店很大. Aquí 很 es solo un enlace y no siempre significa «muy».'], tip: ['Thing + 很 + adjective', 'Cosa + 很 + adjetivo'], examples: [17, 11, 15], fill: [17, '很', '是', '有'] },
    { title: '有', meaning: ['have, there is', 'tener, haber'], about: ['有 means "to have". To say you don\'t have something, use 没有, never 不有.', '有 significa «tener». Para decir que no tienes algo se usa 没有, nunca 不有.'], tip: ['Person + 有 + thing', 'Persona + 有 + cosa'], examples: [18, 20, 24], fill: [18, '有', '是', '在'] },
    { title: '在', meaning: ['to be at a place', 'estar en un lugar'], about: ['Use 在 for where something is: 车站在哪里？ Use 是 for what it is and 在 for where it is.', 'Usa 在 para decir dónde está algo: 车站在哪里？ 是 es «ser» y 在 es «estar».'], tip: ['Thing + 在 + place', 'Cosa + 在 + lugar'], examples: [25, 26, 22], fill: [25, '在', '是', '很'] },
    { title: 'Time first', meaning: ['When goes before the verb', 'El tiempo va antes del verbo'], about: ['Say the time right after the person and before the verb: 我明天学习. Verbs never change for past or future, so the time word does that work.', 'Di el tiempo justo después de la persona y antes del verbo: 我明天学习. Los verbos no cambian en pasado ni futuro: lo indica la palabra de tiempo.'], tip: ['Person + time + verb', 'Persona + tiempo + verbo'], examples: [33, 32, 31], fill: [33, '明天', '左边', '哥哥'] },
  ],
  /** Tone marks are read out on their own; the server knows how to say them. */
  spell: { 'ā': 'ā', 'á': 'á', 'ǎ': 'ǎ', 'à': 'à' },
  chart: {
    id: 'pinyin', name: 'Pinyin', sample: 'ā',
    chunks: [`
      ā; high, flat; 妈; First tone: hold one high note.; 妈妈; māma; mother
      á; rising; 麻; Second tone: go up, as if asking "huh?"; 茶; chá; tea
      ǎ; dipping; 马; Third tone: dip low, then come back up.; 你好; nǐ hǎo; hello
      à; falling; 骂; Fourth tone: drop sharply, like a command.; 大; dà; big`,
    `
      zh; j (curled); 知; Curl your tongue back and say j.; 中国; zhōngguó; China
      ch; ch (curled); 吃; Curl your tongue back and say ch.; 车站; chēzhàn; station
      sh; sh (curled); 是; Curl your tongue back and say sh.; 书; shū; book
      r; r (curled); 日; Between r and the s in pleasure.; 人; rén; person
      j; jee; 鸡; Smile and say jee.; 机场; jīchǎng; airport
      q; chee; 七; Smile and say chee.; 钱; qián; money
      x; shee; 西; Smile and say shee.; 小; xiǎo; small
      z; dz; 字; Like ds in kids.; 再见; zàijiàn; goodbye
      c; ts; 次; Like ts in cats, with a puff of air.; 菜; cài; dish`],
  },
};
