export default {
  title: 'Korean',
  // Words (from 1) whose shared example sentence uses a different form: no match to show.
  noExample: [30, 33],
  words: `안녕하세요|annyeonghaseyo; 안녕히 가세요|annyeonghi gaseyo; 감사합니다|gamsahamnida; 주세요|juseyo; 네|ne; 아니요|aniyo;
    좋은 아침이에요|joeun achimieyo; 안녕히 주무세요|annyeonghi jumuseyo; 친구|chingu; 학생|haksaeng; 선생님|seonsaengnim; 이름|ireum;
    물|mul; 커피|keopi; 차|cha; 빵|ppang; 우유|uyu; 밥|bap;
    먹다|meokda; 마시다|masida; 원하다|wonhada; 식당|sikdang; 계산서|gyesanseo; 맛있다|masitda;
    하나|hana; 둘|dul; 셋|set; 넷|net; 다섯|daseot; 열|yeol;
    가게|gage; 돈|don; 크다|keuda; 작다|jakda; 비싸다|bissada; 싸다|ssada;
    어머니|eomeoni; 아버지|abeoji; 남동생|namdongsaeng; 여동생|yeodongsaeng; 가족|gajok; 아이|ai;
    집|jip; 강아지|gangaji; 고양이|goyangi; 책|chaek; 있다|itda; 살다|salda;
    길|gil; 역|yeok; 호텔|hotel; 병원|byeongwon; 공항|gonghang; 도시|dosi;
    왼쪽|oenjjok; 오른쪽|oreunjjok; 가깝다|gakkapda; 멀다|meolda; 가다|gada; 기차|gicha;
    오늘|oneul; 내일|naeil; 어제|eoje; 아침|achim; 밤|bam; 주|ju;
    일하다|ilhada; 공부하다|gongbuhada; 읽다|ikda; 보다|boda; 음악|eumak; 영화|yeonghwa`,
  sentences: `
    안녕하세요! 이름이|ireumi 뭐예요|mwoyeyo?
    제|je 이름은|ireumeun 아나예요|anayeyo.
    만나서|mannaseo 반가워요|bangawoyo.
    학생이에요|haksaengieyo?
    네, 저는|jeoneun 학생이에요.
    그분은|geubuneun 선생님이에요|seonsaengnimieyo.
    커피|keopi 한|han 잔|jan 주세요.
    물을|mureul 원해요|wonhaeyo?
    아니요, 괜찮아요|gwaenchanayo.
    저는 차를|chareul 마셔요|masyeoyo.
    빵이|ppangi 맛있어요|masisseoyo.
    계산서 주세요.
    얼마예요|eolmayeyo?
    십|sip 달러예요|dalleoyeyo.
    아주|aju 비싸요|bissayo.
    두|du 개|gae 주세요.
    가게가|gagega 커요|keoyo.
    저는 돈이|doni 있어요|isseoyo.
    우리|uri 가족이에요|gajogieyo.
    남동생이|namdongsaengi 있어요?
    어머니는|eomeonineun 선생님이에요.
    어디에|eodie 살아요|sarayo?
    저는 작은|jageun 집에|jibe 살아요.
    네, 남동생이 있어요.
    역이|yeogi 어디예요|eodiyeyo?
    왼쪽에|oenjjoge 있어요.
    호텔이|hoteri 가까워요|gakkawoyo.
    멀어요|meoreoyo?
    아니요, 가까워요.
    저는 공항에|gonghange 가요|gayo.
    오늘 뭐|mwo 해요|haeyo?
    저는 오늘 일해요|ilhaeyo.
    내일 공부할|gongbuhal 거예요|geoyeyo.
    영화를|yeonghwareul 볼래요|bollaeyo?
    네, 내일 밤에요|bameyo.
    내일 봐요|bwayo!`,
  gloss: `이름이=name (subject); 뭐예요=what is it?; 제=my; 이름은=name (topic); 아나예요=am Ana; 만나서=by meeting; 반가워요=am glad; 학생이에요=am/are a student; 저는=I (topic); 그분은=that person (polite); 선생님이에요=is a teacher; 한=one; 잔=cup; 물을=water (object); 원해요=want; 괜찮아요=it is fine, no thanks; 차를=tea (object); 마셔요=drink; 빵이=bread (subject); 맛있어요=is delicious; 얼마예요=how much is it?; 십=ten; 달러예요=is … dollars; 아주=very; 비싸요=is expensive; 두=two; 개=(counts things); 가게가=shop (subject); 커요=is big; 돈이=money (subject); 있어요=have, there is; 우리=our, my; 가족이에요=is family; 남동생이=younger brother (subject); 어머니는=mother (topic); 어디에=where; 살아요=live; 작은=small; 집에=in a house; 역이=station (subject); 어디예요=where is it?; 왼쪽에=on the left; 호텔이=hotel (subject); 가까워요=is near; 멀어요=is far; 공항에=to the airport; 가요=go; 뭐=what; 해요=do; 일해요=work; 공부할=will study; 거예요=is going to; 영화를=movie (object); 볼래요=want to watch; 밤에요=at night; 봐요=see`,
  grammar: [
    { title: '이에요 / 예요', meaning: ['am, is, are', 'ser'], about: ['Attach 이에요 after a consonant or 예요 after a vowel to say what something is. The person is often left out, and a question only needs a rising voice.', 'Añade 이에요 tras consonante o 예요 tras vocal para decir qué es algo. La persona suele omitirse, y para preguntar basta con subir la voz.'], tip: ['Noun + 이에요/예요, all one word.', 'Nombre + 이에요/예요, todo junto.'], examples: [5, 6, 2], fill: [5, '학생이에요', '이름은', '괜찮아요'] },
    { title: '을 / 를', meaning: ['Marks what the action is done to', 'Marca el objeto de la acción'], about: ['The verb comes last in Korean. Attach 을 after a consonant or 를 after a vowel to the thing you drink, want or watch.', 'En coreano el verbo va al final. Añade 을 tras consonante o 를 tras vocal a lo que bebes, quieres o ves.'], tip: ['Thing + 을/를 + verb', 'Cosa + 을/를 + verbo'], examples: [10, 8, 7], fill: [10, '차를', '차는', '차에'] },
    { title: '이 / 가', meaning: ['Marks the subject', 'Marca el sujeto'], about: ['Attach 이 after a consonant or 가 after a vowel to the thing you are describing: 가게가 커요, "the shop is big". Words like "big" act as verbs.', 'Añade 이 tras consonante o 가 tras vocal a lo que describes: 가게가 커요, «la tienda es grande». Palabras como «grande» funcionan como verbos.'], tip: ['Thing + 이/가 + description', 'Cosa + 이/가 + descripción'], examples: [17, 11, 15], fill: [17, '가게가', '가게를', '가게에'] },
    { title: '있어요', meaning: ['have, there is', 'tener, haber'], about: ['있어요 means both "I have" and "there is". The thing takes 이 or 가: 돈이 있어요. The opposite is 없어요.', '있어요 significa «tengo» y también «hay». La cosa lleva 이 o 가: 돈이 있어요. Lo contrario es 없어요.'], tip: ['Thing + 이/가 있어요', 'Cosa + 이/가 있어요'], examples: [24, 18, 20], fill: [24, '있어요', '커요', '가요'] },
    { title: '에', meaning: ['to, at, in', 'a, en'], about: ['Attach 에 to a place to say where something is or where you are going: 왼쪽에 있어요, 공항에 가요.', 'Añade 에 a un lugar para decir dónde está algo o adónde vas: 왼쪽에 있어요, 공항에 가요.'], tip: ['Place + 에', 'Lugar + 에'], examples: [30, 26, 23], fill: [30, '공항에', '공항을', '공항이'] },
    { title: '거예요', meaning: ['going to', 'voy a…'], about: ['For plans, put ㄹ or 을 on the verb and add 거예요: 공부할 거예요, "I am going to study". To suggest something, ask with 래요?', 'Para planes, añade ㄹ o 을 al verbo y luego 거예요: 공부할 거예요, «voy a estudiar». Para proponer algo, pregunta con 래요?'], tip: ['Verb + ㄹ/을 거예요', 'Verbo + ㄹ/을 거예요'], examples: [33, 34, 32], fill: [33, '거예요', '있어요', '커요'] },
  ],
  /** Names of the consonants, read out for their letters. Vowels are their own names. */
  spell: {'ㄱ': '기역', 'ㄴ': '니은', 'ㄷ': '디귿', 'ㄹ': '리을', 'ㅁ': '미음', 'ㅂ': '비읍', 'ㅅ': '시옷', 'ㅇ': '이응', 'ㅈ': '지읒', 'ㅊ': '치읓', 'ㅋ': '키읔', 'ㅌ': '티읕', 'ㅍ': '피읖', 'ㅎ': '히읗'},
  chart: {
    id: 'hangul', name: 'Hangul', sample: '한',
    chunks: [`
      ㅏ; a; 아; The short arm points right, like a person facing the door: ah.; 아이; ai; child
      ㅑ; ya; 야; Two arms add a y: ya.; 야구; yagu; baseball
      ㅓ; eo; 어; The arm points left. Say uh with an open mouth.; 어머니; eomeoni; mother
      ㅕ; yeo; 여; Two arms on the left add a y: yuh.; 여자; yeoja; woman
      ㅗ; o; 오; The arm points up over the line: oh.; 오늘; oneul; today
      ㅛ; yo; 요; Two arms up add a y: yo.; 요리; yori; cooking
      ㅜ; u; 우; The arm hangs down: oo.; 우유; uyu; milk
      ㅠ; yu; 유; Two arms down add a y: yoo.; 유리; yuri; glass
      ㅡ; eu; 으; A flat line for flat lips: uh, teeth nearly closed.; 은행; eunhaeng; bank
      ㅣ; i; 이; A tall line for a tall ee.; 이름; ireum; name`,
    `
      ㄱ; g; 가; The shape of the tongue's back rising: g.; 가게; gage; shop
      ㄴ; n; 나; The tongue tip touches behind the teeth: n.; 나무; namu; tree
      ㄷ; d; 다; Like ㄴ with a lid: d.; 다리; dari; bridge
      ㄹ; r; 라; A winding tongue, between r and l.; 라면; ramyeon; ramen
      ㅁ; m; 마; A closed mouth: m.; 물; mul; water
      ㅂ; b; 바; A mouth with lips parting: b.; 밥; bap; rice
      ㅅ; s; 사; Air passing between the teeth: s.; 사과; sagwa; apple`,
    `
      ㅇ; ng; 앙; Silent at the start of a syllable, ng at the end.; 방; bang; room
      ㅈ; j; 자; Like ㅅ with a roof: j.; 집; jip; house
      ㅊ; ch; 차; Like ㅈ with an extra puff of air: ch.; 차; cha; tea
      ㅋ; k; 카; Like ㄱ with a puff of air: k.; 커피; keopi; coffee
      ㅌ; t; 타; Like ㄷ with a puff of air: t.; 토끼; tokki; rabbit
      ㅍ; p; 파; Like ㅂ with a puff of air: p.; 포도; podo; grapes
      ㅎ; h; 하; A breath under a hat: h.; 학생; haksaeng; student`],
  },
};
