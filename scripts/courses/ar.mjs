export default {
  title: 'Arabic',
  // Words (from 1) whose shared example sentence uses a different form: no match to show.
  noExample: [68],
  words: `مرحباً|marhaban; مع السلامة|maʿa s-salāma; شكراً|shukran; من فضلك|min faḍlak; نعم|naʿam; لا|lā;
    صباح الخير|ṣabāḥ al-khayr; تصبح على خير|tuṣbiḥ ʿalā khayr; صديق|ṣadīq; طالب|ṭālib; معلم|muʿallim; اسم|ism;
    ماء|māʾ; قهوة|qahwa; شاي|shāy; خبز|khubz; حليب|ḥalīb; أرز|aruzz;
    يأكل|yaʾkul; يشرب|yashrab; يريد|yurīd; مطعم|maṭʿam; فاتورة|fātūra; لذيذ|ladhīdh;
    واحد|wāḥid; اثنان|ithnān; ثلاثة|thalātha; أربعة|arbaʿa; خمسة|khamsa; عشرة|ʿashara;
    متجر|matjar; مال|māl; كبير|kabīr; صغير|ṣaghīr; غالٍ|ghālin; رخيص|rakhīṣ;
    أم|umm; أب|ab; أخ|akh; أخت|ukht; عائلة|ʿāʾila; طفل|ṭifl;
    بيت|bayt; كلب|kalb; قطة|qiṭṭa; كتاب|kitāb; يملك|yamlik; يسكن|yaskun;
    شارع|shāriʿ; محطة|maḥaṭṭa; فندق|funduq; مستشفى|mustashfā; مطار|maṭār; مدينة|madīna;
    يسار|yasār; يمين|yamīn; قريب|qarīb; بعيد|baʿīd; يذهب|yadhhab; قطار|qiṭār;
    اليوم|al-yawm; غداً|ghadan; أمس|ams; صباح|ṣabāḥ; ليل|layl; أسبوع|usbūʿ;
    يعمل|yaʿmal; يدرس|yadrus; يقرأ|yaqraʾ; يشاهد|yushāhid; موسيقى|mūsīqā; فيلم|film`,
  sentences: `
    مرحباً! ما|mā اسمك|ismuk؟
    اسمي|ismī آنا|Ānā.
    تشرفت|tasharraft بلقائك|bi-liqāʾik.
    هل|hal أنت|anta طالب؟
    نعم، أنا|anā طالب.
    هي|hiya معلمة|muʿallima.
    أريد|urīd قهوة من|min فضلك|faḍlak.
    هل تريد|turīd ماء؟
    لا، شكراً.
    أنا أشرب|ashrab الشاي|ash-shāy.
    الخبز|al-khubz لذيذ.
    الفاتورة|al-fātūra من فضلك.
    كم|kam السعر|as-siʿr؟
    السعر عشرة دولارات|dūlārāt.
    السعر غالٍ جداً|jiddan.
    أريد اثنين|ithnayn من فضلك.
    المتجر|al-matjar كبير.
    عندي|ʿindī مال.
    هذه|hādhihi عائلتي|ʿāʾilatī.
    هل عندك|ʿindak أخ؟
    أمي|ummī معلمة.
    أين|ayna تسكن|taskun؟
    أسكن|askun في|fī بيت صغير.
    نعم، عندي أخ.
    أين المحطة|al-maḥaṭṭa؟
    على|ʿalā اليسار|al-yasār.
    الفندق|al-funduq قريب.
    هل هو|huwa بعيد؟
    لا، هو قريب.
    أنا ذاهب|dhāhib إلى|ilā المطار|al-maṭār.
    ماذا|mādhā تفعل|tafʿal اليوم؟
    أنا أعمل|aʿmal اليوم.
    أنا سأدرس|sa-adrus غداً.
    هل تريد مشاهدة|mushāhadat فيلم؟
    نعم، غداً ليلاً|laylan.
    أراك|arāk غداً!`,
  gloss: `ما=what; اسمك=your name; اسمي=my name; آنا=Ana; تشرفت=I am honored; بلقائك=to meet you; هل=(makes a question); أنت=you; أنا=I; هي=she; معلمة=teacher (woman); أريد=I want; من=from; فضلك=your kindness; تريد=you want; أشرب=I drink; الشاي=the tea; الخبز=the bread; الفاتورة=the bill; كم=how much; السعر=the price; دولارات=dollars; جداً=very; اثنين=two; المتجر=the shop; عندي=I have; هذه=this (feminine); عائلتي=my family; عندك=you have; أمي=my mother; أين=where; تسكن=you live; أسكن=I live; في=in; المحطة=the station; على=on; اليسار=the left; الفندق=the hotel; هو=it, he; ذاهب=going; إلى=to; المطار=the airport; ماذا=what; تفعل=you do; أعمل=I work; سأدرس=I will study; مشاهدة=watching; ليلاً=at night; أراك=I see you`,
  grammar: [
    { title: 'أنا طالب', meaning: ['I am a student: no word for "am"', 'Soy estudiante: sin verbo «ser»'], about: ['Arabic has no word for am, is or are in the present. Just put the two parts side by side: أنا طالب, literally "I student". Feminine words often end in ة.', 'En árabe no se dice «soy» ni «es» en presente. Basta con poner las dos partes juntas: أنا طالب, literalmente «yo estudiante». Las palabras femeninas suelen acabar en ة.'], tip: ['Person + noun, with nothing between.', 'Persona + nombre, sin nada en medio.'], examples: [5, 6, 4], fill: [5, 'أنا', 'هي', 'هل'] },
    { title: 'أريد', meaning: ['I want', 'quiero'], about: ['The start of an Arabic verb shows the person: أ for "I" in أريد, and ت for "you" in تريد. So "I" itself can be left out.', 'El principio del verbo indica la persona: أ para «yo» en أريد y ت para «tú» en تريد. Por eso el pronombre puede omitirse.'], tip: ['أ… = I, ت… = you', 'أ… = yo, ت… = tú'], examples: [7, 8, 10], fill: [7, 'أريد', 'تريد', 'أنت'] },
    { title: 'الـ', meaning: ['The word "the"', 'el y la'], about: ['Attach ال to the front of a noun for "the": متجر is "a shop" and المتجر is "the shop". Before some letters, such as ش, the l is written but not heard.', 'Une ال al principio del nombre para decir «el» o «la»: متجر es «una tienda» y المتجر, «la tienda». Delante de algunas letras, como ش, la l se escribe pero no suena.'], tip: ['ال + noun = the', 'ال + nombre = el, la'], examples: [17, 11, 14], fill: [17, 'المتجر', 'عندي', 'هذه'] },
    { title: 'عندي', meaning: ['I have', 'tengo'], about: ['Arabic says "at me" for "I have": عندي. "At you" is عندك. The ending ـي also means "my": أمي, "my mother".', 'En árabe «tengo» se dice «junto a mí»: عندي. «Tienes» es عندك. La terminación ـي también significa «mi»: أمي, «mi madre».'], tip: ['عندي = I have, عندك = you have', 'عندي = tengo, عندك = tienes'], examples: [24, 18, 20], fill: [24, 'عندي', 'عندك', 'أنا'] },
    { title: 'أين', meaning: ['Where', 'dónde'], about: ['Ask with أين plus the place: أين المحطة؟ Again, there is no word for "is".', 'Pregunta con أين más el lugar: أين المحطة؟ De nuevo, no hay ninguna palabra para «está».'], tip: ['أين + place + ؟', 'أين + lugar + ؟'], examples: [25, 27, 26], fill: [25, 'أين', 'كم', 'هل'] },
    { title: 'سـ', meaning: ['will', 'futuro'], about: ['Attach س to the front of a present verb to talk about the future: أدرس is "I study" and سأدرس is "I will study".', 'Une س al principio de un verbo en presente para hablar del futuro: أدرس es «estudio» y سأدرس, «estudiaré».'], tip: ['س + verb = will', 'س + verbo = futuro'], examples: [33, 32, 31], fill: [33, 'سأدرس', 'أعمل', 'أسكن'] },
  ],
  chart: {
    id: 'arabic', name: 'Arabic', sample: 'ع',
    chunks: [`
      ا; a; ألف; A tall, straight line: a long ah.; أب; ab; father
      ب; b; باء; A bowl with one dot below: b for below.; بيت; bayt; house
      ت; t; تاء; Two dots on top: t for two.; تمر; tamr; dates
      ث; th; ثاء; Three dots: th as in three.; ثلاثة; thalātha; three
      ج; j; جيم; A dot in the belly: j for jewel.; جمل; jamal; camel
      ح; ḥ; حاء; No dot: a breathy h, as if fogging a mirror.; حليب; ḥalīb; milk
      خ; kh; خاء; A dot on top: kh, like clearing your throat.; خبز; khubz; bread`,
    `
      د; d; دال; A bent elbow: d.; درس; dars; lesson
      ذ; dh; ذال; The elbow with a dot: th as in this.; ذهب; dhahab; gold
      ر; r; راء; A sliding curve: a rolled r.; رجل; rajul; man
      ز; z; زاي; The curve with a buzzing dot: z.; زيت; zayt; oil
      س; s; سين; Three little teeth: a hissing s.; سمك; samak; fish
      ش; sh; شين; Teeth with three dots: sh.; شاي; shāy; tea
      ص; ṣ; صاد; A heavy s, with your tongue low.; صباح; ṣabāḥ; morning`,
    `
      ض; ḍ; ضاد; A heavy d, the sound Arabic is famous for.; ضوء; ḍawʾ; light
      ط; ṭ; طاء; A heavy t.; طالب; ṭālib; student
      ظ; ẓ; ظاء; A heavy version of th in this.; ظرف; ẓarf; envelope
      ع; ʿ; عين; Squeeze your throat gently. It has no English match.; عين; ʿayn; eye
      غ; gh; غين; A gargled g, like a French r.; غرفة; ghurfa; room
      ف; f; فاء; One dot on top: f.; فندق; funduq; hotel
      ق; q; قاف; Two dots on top: a k from deep in the throat.; قهوة; qahwa; coffee`,
    `
      ك; k; كاف; A k with a little k inside.; كتاب; kitāb; book
      ل; l; لام; A tall hook: l.; ليل; layl; night
      م; m; ميم; A small closed loop, like closed lips: m.; ماء; māʾ; water
      ن; n; نون; A deep bowl with one dot above: n.; نار; nār; fire
      ه; h; هاء; A soft, easy h.; هاتف; hātif; phone
      و; w; واو; W, or a long oo.; ولد; walad; boy
      ي; y; ياء; Two dots below: y, or a long ee.; يد; yad; hand`],
  },
};
