// Source of truth for the kana charts. Mnemonics are original to Linglo.
// Row format: [rowId, group, [[hiragana, romaji, mnemonic], ...]]; null = gap in the gojūon grid.
export const rows = [
  ['a', 'basic', [['あ','a','An Apple with a stem poking out of the top.'],['い','i','Two eels swimming side by side: Eeee!'],['う','u','An old man bending over: "Ooh, my back!"'],['え','e','An Excited dancer kicking one leg out.'],['お','o','A golfer by the flag: "Oh! A hole in one!"']]],
  ['ka', 'basic', [['か','ka','A Kite cutting sideways through the wind.'],['き','ki','An old Key with two teeth.'],['く','ku','The open beak of a Cuckoo.'],['け','ke','A Keg standing beside its tap.'],['こ','ko','Two Koi curling around each other.']]],
  ['sa', 'basic', [['さ','sa','A Salsa dancer twisting at the hips.'],['し','shi','A fishing hook: She caught one!'],['す','su','A Swing with a loop in its rope.'],['せ','se','A mouth with one tooth, ready to Say something.'],['そ','so','A zigzag of thread: keep Sewing.']]],
  ['ta', 'basic', [['た','ta','It nearly spells "ta" by itself: a t and a little a.'],['ち','chi','A Cheerful face turned to the side.'],['つ','tsu','A giant wave: a Tsunami.'],['て','te','A Telephone pole leaning in the wind.'],['と','to','A Toe with a splinter in it.']]],
  ['na', 'basic', [['な','na','A Knot being tied beside a post.'],['に','ni','A Knee bending next to a wall.'],['ぬ','nu','Noodles looping around chopsticks.'],['ね','ne','A cat with a curled tail at the Net.'],['の','no','A round "NO entry" sign.']]],
  ['ha', 'basic', [['は','ha','A person beside a pole laughing: Ha!'],['ひ','hi','A wide grin: Hee hee!'],['ふ','fu','Mount Fuji puffing out smoke.'],['へ','he','The slope of a Hedge roof.'],['ほ','ho','Like は, but Santa added a hat: Ho ho!']]],
  ['ma', 'basic', [['ま','ma','A Mast with two sails and a rope.'],['み','mi','The number 21: "That is the age for Me!"'],['む','mu','A cow with a curly tail: Moo.'],['め','me','A Messy eye with lashes.'],['も','mo','Catch More fish: a hook with two worms.']]],
  ['ya', 'basic', [['や','ya','A Yak with its horns up.'],null,['ゆ','yu','A Unique fish swimming past.'],null,['よ','yo','A Yo-yo hanging from a finger.']]],
  ['ra', 'basic', [['ら','ra','A Rabbit sitting upright.'],['り','ri','Two Reeds swaying.'],['る','ru','A road that loops: a Route with a roundabout.'],['れ','re','A person bowing, ready to Retreat.'],['ろ','ro','An open Road, with no loop at the end.']]],
  ['wa', 'basic', [['わ','wa','A swan with a round Wing.'],null,null,null,['を','wo','A skater saying "Whoa!" on thin ice.']]],
  ['n', 'basic', [['ん','n','A handwritten letter n.'],null,null,null,null]],
  ['ga', 'dakuten', [['が','ga'],['ぎ','gi'],['ぐ','gu'],['げ','ge'],['ご','go']]],
  ['za', 'dakuten', [['ざ','za'],['じ','ji'],['ず','zu'],['ぜ','ze'],['ぞ','zo']]],
  ['da', 'dakuten', [['だ','da'],['ぢ','ji'],['づ','zu'],['で','de'],['ど','do']]],
  ['ba', 'dakuten', [['ば','ba'],['び','bi'],['ぶ','bu'],['べ','be'],['ぼ','bo']]],
  ['pa', 'dakuten', [['ぱ','pa'],['ぴ','pi'],['ぷ','pu'],['ぺ','pe'],['ぽ','po']]],
  ['kya', 'combo', [['きゃ','kya'],['きゅ','kyu'],['きょ','kyo']]],
  ['sha', 'combo', [['しゃ','sha'],['しゅ','shu'],['しょ','sho']]],
  ['cha', 'combo', [['ちゃ','cha'],['ちゅ','chu'],['ちょ','cho']]],
  ['nya', 'combo', [['にゃ','nya'],['にゅ','nyu'],['にょ','nyo']]],
  ['hya', 'combo', [['ひゃ','hya'],['ひゅ','hyu'],['ひょ','hyo']]],
  ['mya', 'combo', [['みゃ','mya'],['みゅ','myu'],['みょ','myo']]],
  ['rya', 'combo', [['りゃ','rya'],['りゅ','ryu'],['りょ','ryo']]],
  ['gya', 'combo', [['ぎゃ','gya'],['ぎゅ','gyu'],['ぎょ','gyo']]],
  ['ja', 'combo', [['じゃ','ja'],['じゅ','ju'],['じょ','jo']]],
  ['bya', 'combo', [['びゃ','bya'],['びゅ','byu'],['びょ','byo']]],
  ['pya', 'combo', [['ぴゃ','pya'],['ぴゅ','pyu'],['ぴょ','pyo']]],
];

/** dakuten row -> the plain row it is built from */
export const voicedFrom = { ga: 'ka', za: 'sa', da: 'ta', ba: 'ha', pa: 'ha' };

export const kataMnemonics = {a:'An Axe head with a handle.',i:'An Easel seen from the side.',u:'A Uniform cap with a button.',e:'An Elevator shaft: floor, cable, floor.',o:'An Opera singer, arms wide, one leg forward.',ka:'A sharper か: the Kite lost its tail.',ki:'A Key with no loop at the end.',ku:'A Cook\'s hat tipped to one side.',ke:'A slanted letter K.',ko:'Two Corners of a box.',sa:'A Saddle over a fence rail.',shi:'A smiling face looking up: She is happy.',su:'A coat hanger for your Suit.',se:'A Seat leaning back.',so:'One needle and a thread: Sew downward.',ta:'A kite with a Tab in the middle.',chi:'A Cheerleader with arms out.',tsu:'Two raindrops and a falling wave: Tsunami.',te:'A Telephone pole with wires.',to:'A Totem pole with one wing.',na:'A Knife crossing a board.',ni:'Two lines: Knee to knee.',nu:'A fork catching one Noodle.',ne:'A Necktie on a hanger.',no:'A single slash: No!',ha:'Two sides of a roof: Ha, it fell apart!',hi:'A Heel resting on the floor.',fu:'A Flag flying without its pole.',he:'The same hill as hiragana へ.',ho:'A Holy cross shining.',ma:'A Mama bird\'s open beak.',mi:'Three arrows flying at Me.',mu:'A cow\'s Muzzle.',me:'An X marks the Meeting place.',mo:'More lines on the hook than before.',ya:'A Yacht\'s sail.',yu:'A U-boat periscope on the water.',yo:'A backward E: Yo, turn around!',ra:'A Ramen bowl under a lid.',ri:'Two Reeds, straight and stiff.',ru:'Two Roots growing down.',re:'A bent Ray of light.',ro:'A square Road sign.',wa:'A Wine glass without its stem.',wo:'A wall cracked: Whoa!',n:'One eye and a smile from below: Nnn.'};

/** Example words: [word, romaji, meaning]. Matched to the kana they contain. */
export const words = [
  ['あめ','ame','rain'],['あさ','asa','morning'],['いぬ','inu','dog'],['いえ','ie','house'],['うみ','umi','sea'],['うた','uta','song'],['えき','eki','station'],['え','e','picture'],['おちゃ','ocha','tea'],['おかね','okane','money'],['かさ','kasa','umbrella'],['かぜ','kaze','wind'],['き','ki','tree'],['きつね','kitsune','fox'],['くも','kumo','cloud'],['くるま','kuruma','car'],['いけ','ike','pond'],['けさ','kesa','this morning'],['こえ','koe','voice'],['ねこ','neko','cat'],['さかな','sakana','fish'],['さくら','sakura','cherry blossom'],['しお','shio','salt'],['うし','ushi','cow'],['すし','sushi','sushi'],['いす','isu','chair'],['せかい','sekai','world'],['せんせい','sensei','teacher'],['そら','sora','sky'],['うそ','uso','lie'],['たまご','tamago','egg'],['いち','ichi','one'],['くち','kuchi','mouth'],['つき','tsuki','moon'],['くつ','kutsu','shoes'],['て','te','hand'],['てがみ','tegami','letter'],['とり','tori','bird'],['ひと','hito','person'],['なつ','natsu','summer'],['はな','hana','flower'],['にく','niku','meat'],['かに','kani','crab'],['ぬの','nuno','cloth'],['のり','nori','seaweed'],['はこ','hako','box'],['はる','haru','spring'],['ひる','hiru','noon'],['ふゆ','fuyu','winter'],['ふね','fune','boat'],['へや','heya','room'],['へそ','heso','navel'],['ほし','hoshi','star'],['ほん','hon','book'],['まど','mado','window'],['まち','machi','town'],['みず','mizu','water'],['みみ','mimi','ear'],['むし','mushi','insect'],['さむい','samui','cold'],['め','me','eye'],['もも','momo','peach'],['もり','mori','forest'],['やま','yama','mountain'],['ゆき','yuki','snow'],['よる','yoru','night'],['よこ','yoko','side'],['りす','risu','squirrel'],['さる','saru','monkey'],['れきし','rekishi','history'],['はれ','hare','sunny weather'],['しろ','shiro','white'],['くろ','kuro','black'],['わたし','watashi','I'],['わに','wani','crocodile'],['かわ','kawa','river'],['ほんをよむ','hon o yomu','to read a book'],['みずをのむ','mizu o nomu','to drink water'],['にほん','nihon','Japan'],
  ['がっこう','gakkō','school'],['ながい','nagai','long'],['かぎ','kagi','key'],['うさぎ','usagi','rabbit'],['ぎんこう','ginkō','bank'],['かぐ','kagu','furniture'],['すぐ','sugu','soon'],['げんき','genki','healthy'],['かげ','kage','shadow'],['ごはん','gohan','rice, meal'],['りんご','ringo','apple'],['ざっし','zasshi','magazine'],['ひざ','hiza','knee'],['じかん','jikan','time'],['ひつじ','hitsuji','sheep'],['ちず','chizu','map'],['ぜんぶ','zenbu','all'],['かぞく','kazoku','family'],['ぞう','zō','elephant'],['だれ','dare','who'],['ともだち','tomodachi','friend'],['はなぢ','hanaji','nosebleed'],['つづく','tsuzuku','to continue'],['でんわ','denwa','telephone'],['うで','ude','arm'],['どこ','doko','where'],['こども','kodomo','child'],['かばん','kaban','bag'],['ばんごう','bangō','number'],['へび','hebi','snake'],['ゆび','yubi','finger'],['ぶた','buta','pig'],['べんとう','bentō','boxed lunch'],['なべ','nabe','pot'],['ぼうし','bōshi','hat'],['つぼ','tsubo','jar'],['はっぱ','happa','leaf'],['かんぱい','kanpai','cheers'],['えんぴつ','enpitsu','pencil'],['てんぷら','tenpura','tempura'],['ほっぺ','hoppe','cheek'],['しっぽ','shippo','tail'],['さんぽ','sanpo','a walk'],
  ['おきゃくさん','okyaku-san','guest'],['きゅう','kyū','nine'],['きょう','kyō','today'],['しゃしん','shashin','photo'],['でんしゃ','densha','train'],['しゅみ','shumi','hobby'],['しょくじ','shokuji','meal'],['おもちゃ','omocha','toy'],['ちゅうい','chūi','caution'],['ちょっと','chotto','a little'],['にゃあ','nyā','meow'],['にゅうがく','nyūgaku','entering school'],['にょうぼう','nyōbō','wife'],['ひゃく','hyaku','hundred'],['ひゅうひゅう','hyūhyū','whistling wind'],['ひょう','hyō','leopard'],['みゃく','myaku','pulse'],['みゅうず','myūzu','muse'],['みょうじ','myōji','surname'],['りゃくず','ryakuzu','rough sketch'],['りゅう','ryū','dragon'],['りょこう','ryokō','travel'],['ぎゃく','gyaku','reverse'],['ぎゅうにゅう','gyūnyū','milk'],['きんぎょ','kingyo','goldfish'],['じゃま','jama','obstacle'],['じゅう','jū','ten'],['まじょ','majo','witch'],['さんびゃく','sanbyaku','three hundred'],['びゅうびゅう','byūbyū','howling wind'],['びょういん','byōin','hospital'],['ろっぴゃく','roppyaku','six hundred'],['ぴゅうぴゅう','pyūpyū','whistling'],['はっぴょう','happyō','presentation'],
  ['アイス','aisu','ice cream'],['アメリカ','amerika','America'],['イギリス','igirisu','UK'],['タイ','tai','Thailand'],['ウール','ūru','wool'],['ソウル','souru','Seoul'],['エアコン','eakon','air conditioner'],['エレベーター','erebētā','elevator'],['オレンジ','orenji','orange'],['ラジオ','rajio','radio'],['カメラ','kamera','camera'],['カラオケ','karaoke','karaoke'],['ギター','gitā','guitar'],['キウイ','kiui','kiwi'],['スキー','sukī','skiing'],['クラス','kurasu','class'],['ミルク','miruku','milk'],['ケーキ','kēki','cake'],['コーヒー','kōhī','coffee'],['ココア','kokoa','cocoa'],['サラダ','sarada','salad'],['サッカー','sakkā','soccer'],['メキシコ','mekishiko','Mexico'],['スープ','sūpu','soup'],['セーター','sētā','sweater'],['ソース','sōsu','sauce'],['タクシー','takushī','taxi'],['チーズ','chīzu','cheese'],['ツアー','tsuā','tour'],['テスト','tesuto','test'],['ホテル','hoteru','hotel'],['トマト','tomato','tomato'],['ナイフ','naifu','knife'],['バナナ','banana','banana'],['テニス','tenisu','tennis'],['カヌー','kanū','canoe'],['ネクタイ','nekutai','necktie'],['ノート','nōto','notebook'],['ピアノ','piano','piano'],['ハワイ','hawai','Hawaii'],['ヒーター','hītā','heater'],['フランス','furansu','France'],['ヘリ','heri','helicopter'],['マラソン','marason','marathon'],['ゲーム','gēmu','game'],['メモ','memo','memo'],['タイヤ','taiya','tire'],['ユーロ','yūro','euro'],['ヨガ','yoga','yoga'],['ライオン','raion','lion'],['リボン','ribon','ribbon'],['ルール','rūru','rule'],['レモン','remon','lemon'],['ロボット','robotto','robot'],['ワイン','wain','wine'],['パン','pan','bread'],['ガラス','garasu','glass'],['グラム','guramu','gram'],['ゴルフ','gorufu','golf'],['ピザ','piza','pizza'],['サイズ','saizu','size'],['ゼロ','zero','zero'],['リゾート','rizōto','resort'],['ダンス','dansu','dance'],['デパート','depāto','department store'],['ドア','doa','door'],['バス','basu','bus'],['ビール','bīru','beer'],['テレビ','terebi','TV'],['ブーツ','būtsu','boots'],['ベッド','beddo','bed'],['ボール','bōru','ball'],['プール','pūru','pool'],['ペン','pen','pen'],['ポスト','posuto','mailbox'],['キャンプ','kyanpu','camping'],['キューバ','kyūba','Cuba'],['シャワー','shawā','shower'],['シャツ','shatsu','shirt'],['シュート','shūto','shot'],['ショップ','shoppu','shop'],['チャンス','chansu','chance'],['チューリップ','chūrippu','tulip'],['チョコ','choko','chocolate'],['ニュース','nyūsu','news'],['ヒューズ','hyūzu','fuse'],['ミャンマー','myanmā','Myanmar'],['ミュージカル','myūjikaru','musical'],['リュック','ryukku','backpack'],['ギャラリー','gyararī','gallery'],['ジャム','jamu','jam'],['ジュース','jūsu','juice'],['ジョギング','jogingu','jogging'],['インタビュー','intabyū','interview'],['コンピューター','konpyūtā','computer'],['キョロキョロ','kyorokyoro','looking around'],['ニャー','nyā','meow'],['ニョッキ','nyokki','gnocchi'],['ヒャッホー','hyahhō','yahoo!'],['ヒョウ','hyō','leopard'],['ミョウガ','myōga','Japanese ginger'],['リャマ','ryama','llama'],['マトリョーシカ','matoryōshika','nesting doll'],['レギュラー','regyurā','regular'],['ギョーザ','gyōza','dumplings'],['ビャンビャン','byanbyan','biang-biang noodles'],['ピョンピョン','pyonpyon','hop, hop'],
];

export const similar = {
  hiragana: [['あ','お'],['い','り'],['き','さ','ち'],['は','ほ','け'],['ぬ','め'],['ね','れ','わ'],['る','ろ'],['く','へ'],['う','つ'],['こ','に'],['た','な']],
  katakana: [['シ','ツ'],['ソ','ン','リ'],['ク','ケ','タ'],['ウ','ワ','フ'],['コ','ユ','ヨ','ロ'],['ア','マ','ヤ'],['チ','テ'],['ナ','メ','ヌ'],['ル','レ'],['サ','セ']],
};

/** Kanji used by the course: [char, meaning, on, kun, compounds[[word, reading, meaning]], Spanish meaning] */
export const kanji = [
  ['一','one','イチ','ひと(つ)',[['一月','いちがつ','January'],['一人','ひとり','one person']], 'uno'],
  ['二','two','ニ','ふた(つ)',[['二月','にがつ','February'],['二人','ふたり','two people']], 'dos'],
  ['三','three','サン','みっ(つ)',[['三月','さんがつ','March'],['三人','さんにん','three people']], 'tres'],
  ['日','sun, day','ニチ','ひ',[['日本','にほん','Japan'],['今日','きょう','today']], 'sol, día'],
  ['本','book, origin','ホン','もと',[['本','ほん','book'],['日本人','にほんじん','Japanese person']], 'libro, origen'],
  ['人','person','ジン','ひと',[['人','ひと','person'],['三人','さんにん','three people']], 'persona'],
  ['学','study','ガク','まな(ぶ)',[['学生','がくせい','student'],['大学','だいがく','university']], 'estudiar'],
  ['生','life, birth','セイ','い(きる)',[['先生','せんせい','teacher'],['生活','せいかつ','daily life']], 'vida, nacer'],
  ['先','ahead, previous','セン','さき',[['先生','せんせい','teacher'],['先月','せんげつ','last month']], 'antes, anterior'],
  ['水','water','スイ','みず',[['水','みず','water'],['水曜日','すいようび','Wednesday']], 'agua'],
  ['四', 'four', 'シ', 'よん・よっ(つ)', [['四月', 'しがつ', 'April'], ['四人', 'よにん', 'four people']], 'cuatro'],
  ['五', 'five', 'ゴ', 'いつ(つ)', [['五月', 'ごがつ', 'May'], ['五人', 'ごにん', 'five people']], 'cinco'],
  ['六', 'six', 'ロク', 'むっ(つ)', [['六月', 'ろくがつ', 'June'], ['六時', 'ろくじ', 'six o\'clock']], 'seis'],
  ['七', 'seven', 'シチ', 'なな(つ)', [['七月', 'しちがつ', 'July'], ['七時', 'しちじ', 'seven o\'clock']], 'siete'],
  ['八', 'eight', 'ハチ', 'やっ(つ)', [['八月', 'はちがつ', 'August'], ['八時', 'はちじ', 'eight o\'clock']], 'ocho'],
  ['九', 'nine', 'キュウ・ク', 'ここの(つ)', [['九月', 'くがつ', 'September'], ['九時', 'くじ', 'nine o\'clock']], 'nueve'],
  ['十', 'ten', 'ジュウ', 'とお', [['十月', 'じゅうがつ', 'October'], ['十時', 'じゅうじ', 'ten o\'clock']], 'diez'],
  ['食', 'eat, food', 'ショク', 'た(べる)', [['食べます', 'たべます', 'to eat'], ['食事', 'しょくじ', 'meal']], 'comer, comida'],
  ['見', 'see', 'ケン', 'み(る)', [['見ます', 'みます', 'to see'], ['花見', 'はなみ', 'cherry-blossom viewing']], 'ver'],
  ['書', 'write', 'ショ', 'か(く)', [['書きます', 'かきます', 'to write'], ['辞書', 'じしょ', 'dictionary']], 'escribir'],
  ['行', 'go', 'コウ', 'い(く)', [['行きます', 'いきます', 'to go'], ['銀行', 'ぎんこう', 'bank']], 'ir'],
  ['来', 'come', 'ライ', 'く(る)', [['来ます', 'きます', 'to come'], ['来月', 'らいげつ', 'next month']], 'venir'],
  ['車', 'car, wheel', 'シャ', 'くるま', [['車', 'くるま', 'car'], ['電車', 'でんしゃ', 'train']], 'coche, rueda'],
  ['大', 'big', 'ダイ', 'おお(きい)', [['大きい', 'おおきい', 'big'], ['大学', 'だいがく', 'university']], 'grande'],
  ['小', 'small', 'ショウ', 'ちい(さい)', [['小さい', 'ちいさい', 'small'], ['小学校', 'しょうがっこう', 'elementary school']], 'pequeño'],
  ['高', 'tall, expensive', 'コウ', 'たか(い)', [['高い', 'たかい', 'expensive, tall'], ['高校', 'こうこう', 'high school']], 'alto, caro'],
  ['山', 'mountain', 'サン', 'やま', [['山', 'やま', 'mountain'], ['火山', 'かざん', 'volcano']], 'montaña'],
  ['川', 'river', 'セン', 'かわ', [['川', 'かわ', 'river'], ['小川', 'おがわ', 'stream']], 'río'],
  ['雨', 'rain', 'ウ', 'あめ', [['雨', 'あめ', 'rain'], ['大雨', 'おおあめ', 'heavy rain']], 'lluvia'],
  ['話', 'speak, story', 'ワ', 'はな(す)', [['話します', 'はなします', 'to speak'], ['電話', 'でんわ', 'telephone']], 'hablar, historia'],
  ['聞', 'hear, ask', 'ブン', 'き(く)', [['聞きます', 'ききます', 'to listen'], ['新聞', 'しんぶん', 'newspaper']], 'oír, preguntar'],
  ['名', 'name', 'メイ', 'な', [['名前', 'なまえ', 'name'], ['有名', 'ゆうめい', 'famous']], 'nombre'],
  ['父', 'father', 'フ', 'ちち', [['父', 'ちち', '(my) father'], ['お父さん', 'おとうさん', 'father (polite)']], 'padre'],
  ['母', 'mother', 'ボ', 'はは', [['母', 'はは', '(my) mother'], ['お母さん', 'おかあさん', 'mother (polite)']], 'madre'],
  ['子', 'child', 'シ', 'こ', [['子供', 'こども', 'child'], ['女の子', 'おんなのこ', 'girl']], 'niño'],
];
