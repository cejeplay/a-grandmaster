import { pickFreshText, randInt } from '../eventRunner';
import { TAG_POOLS } from '../tagPools';
import type { MainEventDef, MinorEventDef } from '../types';

// 「低數值」專屬事件、插曲與反轉結局鏈：
// 令玩家保持「低悟性 / 低機緣 / 低名望 / 低武功 / 低健康」同樣有豐富事件、印記與結局，
// 每個數值「高」同「低」都有佢獨特嘅遊戲意義！
export const LOW_STAT_MAIN_EVENTS: MainEventDef[] = [
  // ===== 1. 低悟性（≤ 36）：大智若愚・傻人傻福 =====
  {
    id: 'low_comp_simple_mind',
    title: '石壁呆畫・大智若愚',
    weight: 15,
    conditions: {
      minAge: 15,
      maxAge: 55,
      maxComprehension: 30,
      forbidsTags: ['大智若愚'],
      once: true,
    },
    description:
      '古廟後壁刻有一幅晦澀難懂的前朝奇圖，數十位聰明絕頂的高手苦思冥想反而一個個走火入魔。你根本看不懂旁邊的玄奧口訣，只傻乎乎照著圖裡火柴人伸懶腰的姿勢照做了一遍。',
    options: [
      {
        id: 'imitate_honestly',
        label: '不去瞎猜口訣，老老實實照著小人伸懶腰比劃完',
        hint: '心無雜念，反倒可能歪打正著',
        resolve: () => ({
          text: '誰料那篇口訣根本是前人故意寫來騙聰明人的陷阱！你心無雜念照圖比劃，竟瞬間打通數道暗脈，眾高手看得目瞪口呆，稱你「大智若愚」！',
          health: 12,
          fortune: 10,
          skills: { neigong: 12, palm: 8 },
          unlockMartial: true,
          addTags: ['大智若愚'],
        }),
      },
      {
        id: 'copy_picture_sell',
        label: '掏出炭筆把呆畫臨摹成小人圖冊，拿到廟口集市售予遊童',
        hint: '不強求武藝，輕鬆換筆現銀',
        isDefault: true,
        resolve: () => ({
          text: '你把圖畫臨摹成幾張可愛小人畫賣給廟外遊童，雖沒悟出武功，倒賺了一筆舒心小錢。',
          silver: 90,
          health: 4,
          addTags: ['大智若愚'],
        }),
      },
      {
        id: 'help_dizzy_masters',
        label: '不管壁上畫什麼，先把身旁走火入魔的高手扶去喝茶順氣',
        hint: '行善結緣，反獲眾高手酬謝',
        resolve: () => ({
          text: '你見幾位聰明高手悶頭苦想憋得臉色發紫，索性端來幾碗涼茶挨個拍背順氣，眾人清醒後羞愧又感激，紛紛塞給你謝銀！',
          morality: 10,
          fame: 6,
          silver: 70,
          addTags: ['大智若愚'],
        }),
      },
    ],
  },

  // ===== 2. 低機緣（≤ 34）：倒霉透頂・逆運硬骨 =====
  {
    id: 'low_fortune_jinx_reversal',
    title: '諸事不宜・逆運硬骨',
    weight: 16,
    conditions: {
      minAge: 16,
      maxAge: 58,
      maxFortune: 28,
      forbidsTags: ['逆運硬骨'],
      once: true,
    },
    description:
      '這一年你簡直喝涼水都塞牙：趕路遇斷橋、投店遇走水、連買個饅頭都掉進泥坑。換作旁人早已怨天尤人，你卻冷靜下來——既然老天從不幫自己，那便一分一毫全靠雙手硬扛！',
    options: [
      {
        id: 'forge_grit',
        label: '不信天命不靠運氣，迎著暴雨徒手攀崖蹚出活路！',
        hint: '略耗氣力，煉就極強意志與務實本領',
        resolve: () => ({
          text: '你咬緊牙關在暴雨裡硬生生劈出一條山路，從此養成萬事留三手、絕不僥倖的「逆運硬骨」！別人靠天吃飯，你靠自己活命。',
          health: -6,
          comprehension: 8,
          skills: { neigong: 8, qinggong: 6 },
          unlockMartial: true,
          fame: 6,
          addTags: ['逆運硬骨'],
        }),
      },
      {
        id: 'stay_cautious',
        label: '認清流年不利，果斷加固門窗、囤糧修灶以備不測',
        hint: '穩紮穩打，靠謹慎躲過人禍天災',
        isDefault: true,
        resolve: () => ({
          text: '你早早把門窗釘牢、囤好米糧柴火，結果真躲過一場席捲鄰縣的流寇之亂，倒也安然無恙。',
          health: 6,
          silver: 60,
          comprehension: 4,
          addTags: ['逆運硬骨'],
        }),
      },
      {
        id: 'warn_travelers',
        label: '把一路踩過的暗坑畫成《行路避險圖》貼在渡口，兼收茶資',
        hint: '化霉運為經驗，既助旅人又賺盤纏',
        resolve: () => ({
          text: '你把自己吃過的虧畫成密密麻麻的避險圖掛在茶棚，往來客商照圖避開數處塌方黑店，紛紛留下厚賞誇你實誠！',
          silver: 95,
          morality: 8,
          fame: 4,
          addTags: ['逆運硬骨'],
        }),
      },
    ],
  },

  // ===== 3. 低名望（≤ 15，22 歲以上）：大隱於市・無名閒人 =====
  {
    id: 'low_fame_invisible_man',
    title: '茶攤聽秘・無名之利',
    weight: 16,
    conditions: {
      minAge: 24,
      maxAge: 62,
      minFame: 0,
      maxFame: 24,
      forbidsTags: ['無名閒人'],
      once: true,
    },
    description:
      '你在官道茶攤啃著大餅，隔壁桌兩名黑衣高手正壓低聲音商議劫奪貪官密帳——因為你平庸低調、在江湖上毫無名氣，兩人連眼皮都懶得抬一下，竟把裝著密信的錦囊順手掉在你腳邊！',
    options: [
      {
        id: 'stay_invisible_profit',
        label: '不動聲色用腳蓋住錦囊，待人走後暗中取走銀票與秘記',
        hint: '低調發財或得奇巧心得，不顯山露水',
        resolve: () => ({
          text: '你若無其事吃完大餅才俯身拾起錦囊，裡頭竟有二百五十兩銀票與半頁點穴手法，偏偏全江湖沒人知道是你拿的！你徹底體會到「無名閒人」的妙處。',
          silver: 250,
          skills: { qimen: 6 },
          unlockMartial: true,
          addTags: ['無名閒人'],
        }),
      },
      {
        id: 'anonymous_tip',
        label: '趁人不備把密信塞給路過清官，深藏功與名',
        hint: '暗行善事而不張揚名望',
        isDefault: true,
        resolve: () => ({
          text: '你連名字都沒留便幫清官截獲貪墨鐵證，事後照舊回茶攤吃麵，一身輕鬆成了真正的「無名閒人」。',
          morality: 12,
          health: 6,
          addTags: ['無名閒人'],
        }),
      },
      {
        id: 'swap_fake_note',
        label: '悄悄調包錦囊裡的密信，讓兩路黑衣人自相猜忌、坐收漁利',
        hint: '借無名之利巧施計謀，增悟性與奇門見識',
        resolve: () => ({
          text: '你趁兩人起身付茶錢的瞬間換走密信只塞進一張空白菜單，事後兩幫黑衣人互相火併，你則拿著真密信換了一筆暗中懸賞銀，照舊沒人知曉是你動的手！',
          comprehension: 8,
          silver: 140,
          skills: { qimen: 4 },
          addTags: ['無名閒人'],
        }),
      },
      {
        id: 'secret_nameless_jade',
        label: '認出錦囊暗紋與懷中「無名古玉」吻合，循線悄悄掘出前朝密藏一角！',
        hint: '憑古玉解開錦囊暗記，低調大發奇財',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('無名古玉'),
        resolve: () => ({
          text: '你瞥見錦囊內襯的古紋竟與隨身「無名古玉」嚴絲合縫！待黑衣人走遠，你照著玉紋對出官道古井的暗格機關，不動聲色搬走一匣前朝金銀與奇門手札，全江湖依然無人記起你的名字！',
          silver: 420,
          fortune: 12,
          comprehension: 8,
          skills: { qimen: 6 },
          unlockMartial: true,
          addTags: ['無名閒人'],
        }),
      },
    ],
  },

  // ===== 4. 低武功／無武功（≤ 40，24 歲以上）：口才破殺局 =====
  {
    id: 'low_martial_wit_survival',
    title: '三寸舌鋒・不戰而屈',
    weight: 18,
    conditions: {
      minAge: 24,
      maxAge: 62,
      maxMartial: 40,
      once: true,
    },
    description:
      '兩名煞氣騰騰的江洋大盜在你落腳的客棧抽刀相向，眼看刀鋒就要波及你這手無縛雞之力的普通客商。你既打不過左邊那個，也跑不贏右邊那個。',
    options: [
      {
        id: 'talk_them_down',
        label: '笑瞇瞇端上兩碗老酒，三言兩語把兩人忽悠成結拜兄弟！',
        hint: '不靠拳腳靠腦袋，贏得銀兩與市井見識',
        resolve: () => ({
          text: '你張口便套近乎稱兩人皆出自同一祖師門下、又替他們算清打壞客棧要賠多少官銀，兩個莽漢聽得一愣一愣竟然收刀稱兄道弟，還塞給你一百二十兩謝茶銀！',
          silver: 120,
          comprehension: 8,
          addTags: ['市井油滑'],
        }),
      },
      {
        id: 'slip_away',
        label: '趁兩人互罵的空檔撥開後窗木栓，拎起包袱貼牆溜之大吉',
        hint: '見機行事，毫髮無傷兼練就溜身門道',
        isDefault: true,
        resolve: () => ({
          text: '你深諳三十六計走為上策，悄無聲息翻窗順著屋簷滑落小巷，連客棧掌櫃事後都誇你機靈。',
          health: 4,
          fortune: 4,
          skills: { qinggong: 3 },
        }),
      },
      {
        id: 'shout_constables',
        label: '一把拉開大門朝街口高喊「總捕頭帶隊巡街啦」，嚇退雙盜！',
        hint: '狐假虎威解危，保住客棧並得掌櫃酬謝',
        resolve: () => ({
          text: '你嗓門一出，兩名大盜還當真撞見官兵圍捕，慌不擇路撞破窗戶逃命！掌櫃感激你保住桌椅碗筷，硬塞給你一包碎銀。',
          morality: 8,
          silver: 85,
          fame: 4,
        }),
      },
      {
        id: 'secret_comedy_flaw_save',
        label: '索性豁出去放開自身奇招，靠「奇異臭狐／烏鴉毒嘴」當場攪黃殺局！',
        hint: '以奇特體質化險為夷，令兩名悍匪不戰自潰',
        isSecret: true,
        available: (s) =>
          s.tags.includes('奇異臭狐') || s.tags.includes('烏鴉毒嘴'),
        resolve: (s) => ({
          text: s.tags.includes('奇異臭狐')
            ? '你二話不說抬臂大步擠到兩人中間勸架，一股直衝天靈蓋的濃烈奇味瞬間燻得兩名江洋大盜淚流滿面、棄刀奪門而逃，客棧上下連忙塞銀子請你趕緊收功！'
            : '你張口一句「二位這兩把寶刀印堂發黑，今日怕要齊齊斷柄摔個狗吃屎」，話音未落兩人竟真踩滑酒漬雙雙折刀摔暈！掌櫃敬若神明，奉上厚銀相謝！',
          silver: 220,
          fortune: 10,
          fame: 8,
          comprehension: 6,
          addTags: ['市井油滑'],
        }),
      },
    ],
  },

  // ===== 5. 低健康（≤ 45）：久病成醫・藥罐奇人 =====
  {
    id: 'low_health_chronic_sage',
    title: '久病成醫・以弱勝強',
    weight: 22,
    conditions: {
      minAge: 16,
      maxAge: 64,
      maxHealth: 45,
      forbidsTags: ['藥罐奇人'],
      once: true,
    },
    description:
      '你身子底子孱弱、長年與藥罐為伍，卻也在無數次病痛煎熬中摸透了百草藥性與省力呼吸法——既然拼不過蠻力，何不專研醫道養生與借力打力之術？',
    options: [
      {
        id: 'master_medicine_way',
        label: '把病床當書房，徹底鑽研出一套自救養生法門',
        hint: '穩住健康，獲「藥罐奇人」與醫理根基',
        resolve: () => ({
          text: '你久病成良醫，自創的慢息養氣法竟奇蹟般穩住了體內元氣，甚至能替鄰里開方治奇病，人稱「藥罐奇人」！',
          health: 22,
          comprehension: 6,
          skills: { neigong: 6, qimen: 5 },
          addTags: ['藥罐奇人', '通曉醫理'],
        }),
      },
      {
        id: 'rest_quietly',
        label: '戒絕熬夜與逞強，嚴守卯時曬背、溫粥調脾的靜養規律',
        hint: '專心調補底子，穩妥恢復氣色',
        isDefault: true,
        resolve: () => ({
          text: '你定下嚴格作息，日出曬背、日落飲溫粥，放下所有逞強念頭專心調養整整一年，氣色竟慢慢紅潤起來。',
          health: 18,
          fortune: 4,
          addTags: ['藥罐奇人'],
        }),
      },
      {
        id: 'sell_tonic_notes',
        label: '把多年試藥避忌寫成《病榻忌口錄》售予藥鋪，以文養身',
        hint: '換得銀兩抓好藥，兼具進財與調養之效',
        resolve: () => ({
          text: '藥鋪掌櫃看過你親身試出來的食補忌口冊拍案叫絕，花重金買下抄本贈客，你也趁機替自己抓了幾副好補藥。',
          health: 14,
          silver: 120,
          comprehension: 4,
          addTags: ['藥罐奇人'],
        }),
      },
    ],
  },

  // ==================== 低數值結局鏈 A：無名掃地仙 / 市井老狐狸 ====================
  // 觸發條件：名望偏低（≤ 22）且同時集齊 2 個以上 LOW_KEY 印記（唔會單靠一個低數值就觸發！）
  {
    id: 'end_low_fame_act1',
    title: '街角殘局・隨口點破',
    weight: 18,
    conditions: {
      minAge: 28,
      maxAge: 65,
      minFame: 0,
      maxFame: 34,
      minTagsFrom: { pool: TAG_POOLS.LOW_KEY, count: 2 },
      once: true,
    },
    description:
      '城西茶館外，一位久負盛名的白髮宗師正對著一盤殘局與一道武學難題愁眉不展。無人認得低調平凡的你，你路過時只隨口嘀咕了一句大白話，那宗師竟如遭雷擊、當場頓悟！',
    options: [
      {
        id: 'vanish_quietly',
        label: '擺擺手笑說「我瞎說的」，轉身照舊買菜回家',
        hint: '深藏不露，反倒令外人越猜越玄乎',
        resolve: () => ({
          text: '你提著兩把青菜晃悠悠走了，身後白髮宗師卻對著你的背影深深作揖，堅信你必是隱世百年的絕頂高人！',
          health: 6,
          fortune: 6,
          addFlags: ['chain_low_fame_1'],
        }),
      },
      {
        id: 'collect_tea_tip',
        label: '笑呵呵收下白髮宗師硬塞的五十兩謝茶銀，轉頭買肉加菜',
        hint: '不攬高人虛名，拿點現銀改善伙食',
        isDefault: true,
        resolve: () => ({
          text: '你雖一頭霧水，見白銀送上門哪有不收之理？道聲謝便拎著銀子去割了兩斤醬肉，沒把這段插曲放在心上。',
          silver: 50,
          health: 4,
        }),
      },
      {
        id: 'ask_basic_stretch',
        label: '婉拒銀兩，只請老宗師隨手教兩式治腰痠的導引呼吸法',
        hint: '以閒談換得紮實養氣法門',
        resolve: () => ({
          text: '老宗師見你不貪銀兩越發敬佩，恭恭敬敬演示了兩式上乘吐納法才拜別，你照著練下來竟真治好了老腰痠，還無意中入了內功門徑！',
          health: 8,
          skills: { neigong: 5 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'end_low_fame_act2',
    title: '群雄苦尋・無名掃地客',
    weight: 22,
    conditions: {
      requiresFlags: ['chain_low_fame_1'],
      minFlagAgeGap: { flag: 'chain_low_fame_1', years: 5 },
      minFame: 0,
      maxFame: 38,
      once: true,
    },
    description:
      '當年那句隨口大白話越傳越神，整個武林如今都在苦苦尋找傳說中的「青菜無名高人」！數十位掌門甚至天天擠在你常去的茶寮打聽消息，卻沒一個人多看正在角落掃地嗑瓜子的你一眼。',
    options: [
      {
        id: 'ending_nameless_sweeper',
        label: '繼續裝傻掃地曬太陽，笑看群雄找你找上一輩子！',
        hint: '大隱於市，享受最逍遙的無名人生',
        isDefault: true,
        resolve: (s) => ({
          text: '你拎著竹掃帚笑而不語，眼看各派宗師在你面前爭論「無名高人究竟是何方神聖」整整三十年，硬是沒人猜到真相，堪稱江湖最大冷笑話！',
          setEnding: {
            id: 'ending_low_fame_sweeper',
            title: '無名掃地翁',
            epitaph: `${s.character.name}一生不求虛名，於 ${s.age} 歲隱於茶寮市井；全武林苦尋傳說中的「無名高人」數十載，卻無人發覺那人正是每日在門前笑呵呵掃地的尋常老者。`,
            category: 'ordinary',
          },
        }),
      },
      {
        id: 'ending_nameless_teahouse_fox',
        label: '趁熱打鐵開間「無名高人同款涼茶鋪」，大賺群雄銀兩！',
        hint: '借勢發一筆開心橫財，笑傲市井',
        resolve: (s) => ({
          text: '你掛出「據說無名高人最愛喝這碗涼茶」的木牌，三教九流擠破門檻來沾仙氣！你一邊數銀票一邊暗笑：沒錯，高人本人現在正親自給你們找零呢！',
          setEnding: {
            id: 'ending_low_fame_fox',
            title: '市井老狐',
            epitaph: `${s.character.name}於 ${s.age} 歲憑一場啼笑皆非的江湖誤會開起涼茶名鋪，不露姓名卻賺盡天下武林人的銀兩，富足安樂地笑看紅塵一生。`,
            category: 'wealth',
          },
        }),
      },
      {
        id: 'slip_out_of_town',
        label: '趁茶寮人聲鼎沸悄悄收拾細軟，換座城池繼續當無名客',
        hint: '避開熱鬧風波，拿筆積蓄另尋清靜處闖蕩',
        resolve: () => ({
          text: '你見茶寮天天擠滿找高人的江湖客吵得沒法午睡，索性低價轉掉破凳子、揣好盤纏換到隔壁安靜小城，繼續逍遙自在過自己的日子。',
          silver: 260,
          health: 10,
          fortune: 10,
          comprehension: 6,
        }),
      },
    ],
  },

  // ==================== 低數值結局鏈 B：大智若愚・傻福通天 / 逆運凡胎・手掰天命 ====================
  // 觸發條件：低悟性（≤ 36）或低機緣（≤ 34），且必須同時集齊 2 個以上 UNDERDOG 印記！
  {
    id: 'end_underdog_act1',
    title: '笨辦法・破死局',
    weight: 18,
    conditions: {
      minAge: 28,
      maxAge: 62,
      minTagsFrom: { pool: TAG_POOLS.UNDERDOG, count: 2 },
      once: true,
      custom: (s) => s.comprehension <= 36 || s.fortune <= 34,
    },
    description:
      '連年大旱令三縣顆粒無收，名士算卦說此地絕脈無解、奇人試過幾次也搖頭嘆氣離去。你不信邪也不懂那些大道理，扛起一把鐵鎬就對著乾涸山壁死磕起來。',
    options: [
      {
        id: 'keep_digging',
        label: '管他什麼天命絕脈，老子每天鑿十錘，鑿他個十年！',
        hint: '極耗心血，卻可能創造連天才都做不到的奇蹟',
        resolve: () => ({
          text: '旁人笑你傻、說你命硬折騰，你卻風雨無阻日日揮鎬。漸漸地，附近百姓被你的傻勁打動，也跟著扛起鋤頭排在你身後。',
          health: -8,
          morality: 14,
          addFlags: ['chain_underdog_1'],
        }),
      },
      {
        id: 'haul_water_team',
        label: '改率村中青壯組成輪班挑水隊，先保住鄰里這季活路',
        hint: '務實濟急，護住氣力並得鄉親感激',
        isDefault: true,
        resolve: () => ({
          text: '你自知不能把全村指望押在硬石頭上，乾脆牽頭排班去十里外河谷挑水，硬是幫鄉親扛過最難熬的三個月。',
          morality: 8,
          health: 4,
          silver: 60,
        }),
      },
      {
        id: 'dig_rain_cisterns',
        label: '不與石壁死磕，領著鄉親在陰窪深挖蓄水窖接引山霧露水',
        hint: '另闢蹊徑解旱情，增長見識與德望',
        resolve: () => ({
          text: '你找來老農一起在背陰山窪挖出數座深窖蓄住夜露與零星陣雨，雖沒開出大泉，也救活了大半莊稼。',
          comprehension: 6,
          morality: 10,
          fame: 4,
        }),
      },
    ],
  },
  {
    id: 'end_underdog_act2',
    title: '愚公破壁・天命低頭',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_underdog_1'],
      minFlagAgeGap: { flag: 'chain_underdog_1', years: 6 },
      once: true,
    },
    description:
      '數載春秋如一日，就在你揮下第一萬記鐵鎬的清晨，堅硬山壁轟然崩開——清澈冰涼的地下靈泉噴湧而出，竟還衝出一座藏滿前朝救災糧券與古法的暗窟，三縣萬民歡聲雷動！',
    options: [
      {
        id: 'ending_simple_blessing',
        label: '撓撓頭憨笑：「我也沒多想，反正看著石頭不順眼就一直敲！」',
        hint: '大智若愚，傻福通天',
        available: (s) => s.comprehension <= 45 || s.tags.includes('大智若愚') || s.tags.includes('憨直愚鈍'),
        resolve: (s) => ({
          text: '滿堂飽學名士聽完你的大實話集體啞口無言——世人算計一生求不到的機緣與功德，全讓你用最笨、最實誠的辦法給敲開了！',
          setEnding: {
            id: 'ending_underdog_simple_blessing',
            title: '傻福通天',
            epitaph: `${s.character.name}天資木訥卻赤誠無偽，於 ${s.age} 歲以最笨的苦功鑿開地下靈泉救活三縣萬民，令無數聰明人自愧不如，後世傳頌「傻人自有傻福」。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'ending_defy_fate',
        label: '滿手血泡高舉酒碗敬蒼天：「我一生沒靠過運氣，全是自己掙的！」',
        hint: '以凡胎硬骨逆轉命數，震動人心',
        isDefault: true,
        resolve: (s) => ({
          text: '你一生時運不濟、處處坎坷，卻硬是憑著一雙布滿老繭的手逼得老天低頭！三縣立碑為你刻像，書曰：「天不予運，我自開天。」',
          setEnding: {
            id: 'ending_underdog_defy_fate',
            title: '手掰天命',
            epitaph: `${s.character.name}生來命途多舛、無甚天賦奇運，卻於 ${s.age} 歲憑驚人硬骨鑿山引泉、逆轉死局，成為凡人以雙手戰勝天命的千古佳話。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'share_vouchers_stay',
        label: '將暗窟裡的救災糧券盡數分發三縣災民，拎回舊鐵鎬續行江湖',
        hint: '功成不居，帶著滿身德望與善果繼續人生',
        resolve: () => ({
          text: '你把糧券交給鄉老造冊放糧，謝絕立碑築祠的盛情，拍拍衣上石粉又背起包袱走向遠方，一路上所過處處皆有百姓熱情送茶遞餅。',
          morality: 22,
          fame: 18,
          health: 12,
          fortune: 12,
          silver: 240,
        }),
      },
      {
        id: 'study_ancient_scrolls',
        label: '託鄉賢主持放糧引水，自己細讀暗窟石壁留存的前朝古法',
        hint: '兼濟百姓又獲古窟傳承，大幅精進修為',
        resolve: () => ({
          text: '你把泉水與糧券交給鄉親打理，自己就著火把將暗窟石壁上的前朝導引圖一筆一畫記在心裡，竟連破數道武學關隘！',
          comprehension: 10,
          skills: { neigong: 10, palm: 8 },
          unlockMartial: true,
          health: 10,
          morality: 14,
        }),
      },
    ],
  },
];

// 低數值專屬「次要插曲」（清楚顯示由低悟性／低機緣／低名望觸發！）
export const LOW_STAT_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_low_comp_bliss',
    title: '無思無慮',
    triggerLabel: '悟性 ≤ 35',
    weight: 14,
    conditions: {
      minAge: 14,
      maxComprehension: 35,
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '旁人整夜琢磨陰謀詭計愁白了頭，你壓根沒聽懂他們在吵什麼，倒頭便睡得香甜無比。',
        '你看不懂複雜招式口訣，乾脆只反覆練最基礎的一拳一式，反倒把底子砸得格外結實。',
      ]),
      health: randInt(5, 9),
      skills: s.martialUnlocked ? { palm: 2, neigong: 2 } : undefined,
    }),
  },
  {
    id: 'minor_low_fortune_caution',
    title: '步步為營',
    triggerLabel: '機緣 ≤ 32',
    weight: 14,
    conditions: {
      minAge: 15,
      maxFortune: 32,
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你深知自己向來倒霉，進店先驗酒、過橋先試木，結果真讓你提前揪出一夥下蒙汗藥的黑店歹徒！',
        '因為從不指望天上掉餡餅，你一眼看穿街頭「免費送秘笈」的騙局，還順手幫傻書生保住了盤纏。',
      ]),
      comprehension: 4,
      silver: randInt(30, 80),
      morality: 4,
    }),
  },
  {
    id: 'minor_low_fame_peace',
    title: '無名自在',
    triggerLabel: '名望 ≤ 15',
    weight: 13,
    conditions: {
      minAge: 22,
      maxFame: 15,
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '江湖正邪打得頭破血流，卻沒半個人記得你這無名小卒，你安安心心在家曬被煮茶度過太平一年。',
        '你低調行事無人盯梢，在市井裡悄悄做成一筆安穩買賣，既賺銀兩又沒惹半點麻煩。',
      ]),
      health: 5,
      silver: randInt(35, 90),
    }),
  },
];
