import { pickFreshText, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 隨「銀兩檔次」分級解鎖嘅財富專屬事件庫：
// - 小康檔（250+ 兩）：買武學殘頁、買秘丹得體質印記
// - 殷實檔（750+ 兩）：重金聘名師、請名匠鑄神兵/暗器、宴請四海豪傑得人脈印記
// - 巨富檔（1600+ 兩）：地下絕學拍賣、買續命靈蓮、開辦武堂/義莊
// - 富可敵國檔（3000+ 兩）：買斷前朝大內武庫總綱、獲「武庫傳人」印記
export const SILVER_TIER_MAIN_EVENTS: MainEventDef[] = [
  // ===== 檔次 1：小康（250 – 900 兩） =====
  {
    id: 'silver_t1_bookshop_scroll',
    title: '舊書肆暗格秘頁',
    weight: 11,
    conditions: {
      minAge: 14,
      maxAge: 55,
      minSilver: 260,
      maxSilver: 1100,
      cooldown: 14,
      maxTriggersPerLife: 2,
    },
    description:
      '舊書肆掌櫃見你出手闊綽，壓低聲音從櫃底暗格捧出兩件壓箱貨：一冊無名武學殘頁（220 兩），與一卷前朝名士的手抄兵法雜記（180 兩）。',
    options: [
      {
        id: 'buy_martial_pages',
        label: '花 220 兩買下無名武學殘頁細細參悟',
        hint: '實質精進武功，助你打開武學門道',
        resolve: (s) => {
          const pick = randInt(0, 2);
          const skills =
            pick === 0
              ? { sword: 7, qinggong: 4 }
              : pick === 1
                ? { palm: 7, neigong: 4 }
                : { qimen: 7, neigong: 4 };
          return {
            text: pickFreshText(s, [
              '你花二百二十兩買回殘頁挑燈夜讀，竟從發黃字裡行間拼湊出數式精妙招路！',
              '掌櫃這次掏出的竟是另一派遺失的點穴行氣圖，你買回細參數月，武功再進一籌！',
            ]),
            silver: -Math.min(s.silver, 220),
            skills,
            unlockMartial: true,
          };
        },
      },
      {
        id: 'buy_strategy_notes',
        label: '花 180 兩購下名士雜記充實見識',
        hint: '提升悟性與少許名望',
        resolve: (s) => ({
          text: '你讀遍古今兵法世情，思緒豁然開朗，言談間多了幾分沉穩氣度。',
          silver: -Math.min(s.silver, 180),
          comprehension: randInt(6, 10),
          fame: 4,
        }),
      },
      {
        id: 'browse_and_leave',
        label: '不買高價暗貨，只花 20 兩向掌櫃打聽近來坊間珍本流向',
        hint: '省下大筆銀兩，換取見聞與後續機緣',
        isDefault: true,
        resolve: (s) => ({
          text: '你細看兩眼覺得標價虛高，只掏了二十兩茶資與掌櫃閒聊半晌，倒摸清了不少江湖黑市的門道。',
          silver: -Math.min(s.silver, 20),
          comprehension: 4,
          fortune: 4,
        }),
      },
      {
        id: 'buy_worst_deed',
        label: '花 80 兩買下掌櫃牆角無人問津的冷門商情舊簿試手氣',
        hint: '可能發掘自己驚人的反向商業直覺',
        resolve: (s) => ({
          text: '你照舊簿挑中最看好的商行剛押了點小錢，該商行隔天竟然倒閉！你痛悟自己「天生倒反」，反向操作反倒賺回一筆！',
          silver: 90 - Math.min(s.silver, 80),
          comprehension: 6,
          addTags: ['天生倒反'],
        }),
      },
    ],
  },
  {
    id: 'silver_t1_rare_pill',
    title: '藥坊私藏靈丹',
    weight: 10,
    conditions: {
      minAge: 16,
      maxAge: 62,
      minSilver: 420,
      once: true,
    },
    description:
      '城中老字號藥坊掌櫃悄悄找上你，說剛收得一顆西域「百草避毒丹」（300 兩），服之可洗伐雜質、令百毒難侵。',
    options: [
      {
        id: 'buy_antidote_pill',
        label: '豪付 300 兩買下百草避毒丹當場服下',
        hint: '大補健康，祛除暗傷並有機會煉就「百毒不侵」',
        resolve: (s) => ({
          text: '丹藥入口清香撲鼻、直透經脈！你渾身積寒與暗傷盡散，自此對尋常毒物生出極強抗性。',
          silver: -Math.min(s.silver, 300),
          health: 18,
          removeTags: ['暗傷纏身'],
          addTags: ['百毒不侵'],
        }),
      },
      {
        id: 'buy_half_formula',
        label: '不買整顆奇丹，改出 90 兩抄錄幾帖日常解毒藥膳古方',
        hint: '花費較省，溫和補益氣血並增長醫理悟性',
        resolve: (s) => ({
          text: '你花九十兩抄下藥坊私藏的清毒藥膳方回家煎煮調理，雖未成百毒不侵之軀，身子倒也健朗不少。',
          silver: -Math.min(s.silver, 90),
          health: 10,
          comprehension: 4,
        }),
      },
      {
        id: 'inspect_and_decline',
        label: '細察丹藥成色疑其來路不明，婉謝掌櫃並自配清熱茶飲',
        hint: '分文不花，謹慎避險兼略養身骨',
        isDefault: true,
        resolve: () => ({
          text: '你對來歷不明的西域秘丹心存戒心，拱手婉謝後自去抓了些尋常清熱草茶飲用，安穩無憂。',
          health: 4,
          comprehension: 2,
        }),
      },
    ],
  },

  // ===== 檔次 2：殷實（750 – 2000 兩） =====
  {
    id: 'silver_t2_hire_private_coach',
    title: '重金聘請落魄名宿',
    weight: 17,
    conditions: {
      minAge: 16,
      maxAge: 52,
      minSilver: 700,
      cooldown: 15,
      maxTriggersPerLife: 2,
    },
    description:
      '你打聽到城外破院住著一位曾威震江湖的退隱名宿，如今晚景清貧。若肯奉上 650 兩束脩重金禮聘，他願傾囊指點你一整年！',
    options: [
      {
        id: 'hire_inner_sword',
        label: '奉上 650 兩，請名宿專授內功與劍法精要',
        hint: '大幅突破內功與劍法',
        resolve: (s) => ({
          text: '名宿收下重金後傾盡畢生所學為你拆解經脈與劍意，一年苦修勝過常人十年摸索！',
          silver: -Math.min(s.silver, 650),
          skills: { neigong: 10, sword: 10 },
          unlockMartial: true,
          comprehension: 3,
        }),
      },
      {
        id: 'hire_palm_qimen',
        label: '奉上 650 兩，請名宿專授拳掌與奇門點穴',
        hint: '大幅突破拳掌與奇門',
        resolve: (s) => ({
          text: '名宿每日親手餵招拆解發勁與點穴奇門，令你實戰手段脫胎換骨！',
          silver: -Math.min(s.silver, 650),
          skills: { palm: 10, qimen: 10 },
          unlockMartial: true,
          comprehension: 3,
        }),
      },
      {
        id: 'decline_hire',
        label: '省下重金束脩，只提兩斤上好春茶登門拜訪、以禮請益',
        hint: '花費極少，結一份善緣並得名宿隻字點撥',
        isDefault: true,
        resolve: (s) => ({
          text: '你提了兩斤上好春茶前去拜訪，名宿感念你的禮數，閒談間亦點撥了兩句。',
          silver: -Math.min(s.silver, 20),
          morality: 4,
          comprehension: 2,
        }),
      },
    ],
  },
  {
    id: 'silver_t2_master_forge',
    title: '神兵坊定鑄名器',
    weight: 17,
    conditions: {
      minAge: 18,
      maxAge: 58,
      minSilver: 800,
      forbidsTags: ['玄鐵名劍', '千機暗器'],
      once: true,
    },
    description:
      '聞名天下的鑄兵大師偶得一塊天外玄鐵，明言誰願出價 750 兩，便可替其量身鍛造一柄絕世名劍或一套精巧無比的「千機暗器」。',
    options: [
      {
        id: 'forge_sword',
        label: '出銀 750 兩鍛造「玄鐵名劍」',
        hint: '獲「玄鐵名劍」寶物，精進劍法與名望',
        resolve: (s) => ({
          text: '七七四十九日爐火不熄，一柄沉雄如墨的玄鐵長劍出爐！你揮劍試鋒，劍氣竟斬斷三寸青石！',
          silver: -Math.min(s.silver, 750),
          skills: { sword: 10 },
          unlockMartial: true,
          fame: 12,
          addTags: ['玄鐵名劍'],
          addItems: ['玄鐵名劍'],
        }),
      },
      {
        id: 'forge_hidden_weapon',
        label: '出銀 750 兩打造「千機暗器」',
        hint: '獲「千機暗器」印記，大幅精進奇門與身法',
        resolve: (s) => ({
          text: '鑄兵大師替你打造出一具藏於袖底的精巧機簧匣，連發七枚無聲透骨針，江湖人聞之色變！',
          silver: -Math.min(s.silver, 750),
          skills: { qimen: 12, qinggong: 4 },
          unlockMartial: true,
          fame: 10,
          addTags: ['千機暗器'],
          addItems: ['千機暗器'],
        }),
      },
      {
        id: 'skip_forge',
        label: '謝絕定鑄神兵，改請大師指點護刃養劍與辨鐵之道',
        hint: '不破大財，反增悟性與少許劍理修養',
        isDefault: true,
        resolve: () => ({
          text: '你笑稱兵刃重在用而不重在奢，誠心向大師請教聽鐵辨鋒之術，倒也長了不少見識。',
          comprehension: 5,
          skills: { sword: 3 },
        }),
      },
      {
        id: 'slippery_test_sword',
        label: '不買神兵，只請大師讓你空手試揮架上鐵劍——結果手汗一滑飛劍削斷屋樑！',
        hint: '手汗太誇張，竟無意間練出驚人飛劍手感',
        resolve: () => ({
          text: '你一緊張掌心「手汗如泉」，試劍時長劍直接旋轉飛出二十步削斷半截橫樑！大師驚呼御劍奇才，忙贈你兩式奇門手法！',
          skills: { sword: 8, qimen: 7 },
          unlockMartial: true,
          addTags: ['手汗如泉'],
        }),
      },
    ],
  },
  {
    id: 'silver_t2_grand_banquet',
    title: '一擲千金・宴請四海',
    weight: 16,
    conditions: {
      minAge: 20,
      maxAge: 58,
      minSilver: 700,
      forbidsTags: ['四海人脈', '出家僧人'],
      once: true,
    },
    description:
      '江南第一大酒樓「望月樓」正逢武林群雄過境。若你肯豪擲 550 兩包場設宴廣結善緣，必能在三教九流間打通無數人脈。',
    options: [
      {
        id: 'host_banquet',
        label: '豪擲 550 兩包樓設宴，廣交天下英豪',
        hint: '獲得「四海人脈」印記，大幅提升名望',
        resolve: (s) => ({
          text: '望月樓燈火通明三日不絕，上至名門執事、下至漕幫頭目皆舉杯稱兄道弟，從此你四海皆有門路！',
          silver: -Math.min(s.silver, 550),
          fame: 18,
          fortune: 6,
          addTags: ['四海人脈'],
        }),
      },
      {
        id: 'small_table_treat',
        label: '不鋪張包場，只花 120 兩邀幾位投緣遊俠共飲切磋',
        hint: '花費較省，結交真誠俠友兼增名望心性',
        resolve: (s) => ({
          text: '你在偏廳擺了一桌好酒好菜與幾名直爽豪客暢談江湖，雖未聲震全城，卻交下幾位過命之交。',
          silver: -Math.min(s.silver, 120),
          fame: 8,
          morality: 5,
          skills: s.martialUnlocked ? { palm: 3, qinggong: 3 } : undefined,
        }),
      },
      {
        id: 'eavesdrop_in_corner',
        label: '花 15 兩在二樓雅座獨酌，暗聽各派豪客的江湖風聲',
        hint: '花費極低，安靜積攢見聞與機緣',
        isDefault: true,
        resolve: (s) => ({
          text: '你在二樓靠欄處自斟自飲，把樓下各路幫派的恩怨動向聽了個七七八八，心中自有算計。',
          silver: -Math.min(s.silver, 15),
          comprehension: 5,
          fortune: 4,
        }),
      },
      {
        id: 'anonymous_tab_pay',
        label: '因不善寒暄，悄悄塞 300 兩替全樓免單後翻窗溜走',
        hint: '避開尷尬應酬又省下大筆銀兩，反留下神秘高人佳話',
        isSecret: true,
        available: (s) => s.tags.includes('極度社恐'),
        resolve: (s) => ({
          text: '你望著滿樓豪傑頭皮發麻，乾脆偷偷塞給掌櫃三百兩包下今日酒水便從後窗一溜煙遁走！眾豪客結帳時得知有神秘高人代付全單卻連影兒都不見，愈發敬你深不可測，四處傳揚你的盛名！',
          silver: -Math.min(s.silver, 300),
          fame: 24,
          fortune: 8,
          morality: 8,
          addTags: ['四海人脈'],
        }),
      },
    ],
  },

  // ===== 檔次 3：巨富（1,600+ 兩） =====
  {
    id: 'silver_t3_underground_vault_auction',
    title: '千金密會・絕世奇珍',
    weight: 10,
    conditions: {
      minAge: 24,
      maxAge: 64,
      minSilver: 2200,
      once: true,
    },
    description:
      '唯有身家過千金者方能收到的鎏金密帖送入府中——地下奇珍會今夜壓軸拍賣兩件傳說之物：失傳已久的《太清總綱》全本（1,500 兩），以及可令枯木逢春的「千年天山雪蓮」（1,400 兩）。',
    options: [
      {
        id: 'buy_supreme_manual',
        label: '豪擲 1,500 兩拍下《太清總綱》全本',
        hint: '五門武學多方精進，大幅突破修為',
        resolve: (s) => ({
          text: '全場富豪望而卻步，你面不改色舉牌奪得《太清總綱》！閉門細研數月後，周身武學融會貫通、突飛猛進！',
          silver: -Math.min(s.silver, 1500),
          skills: { neigong: 12, sword: 8, palm: 8, qinggong: 6 },
          unlockMartial: true,
          fame: 10,
        }),
      },
      {
        id: 'buy_snow_lotus',
        label: '豪擲 1,400 兩買下千年天山雪蓮固本延年',
        hint: '氣血回滿、祛除暗傷，並大幅增長內力',
        resolve: (s) => ({
          text: '千年雪蓮化入溫酒服下，如暖陽流遍百骸，不僅暗疾全消，連白髮都似黑了幾分，你還將餘瓣小心封存！',
          silver: -Math.min(s.silver, 1400),
          health: 40,
          skills: { neigong: 10 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
          addItems: ['千年雪蓮'],
        }),
      },
      {
        id: 'skip_secret_auction',
        label: '隱身屏風後冷眼觀禮，暗記各家豪門出價底牌與動向',
        hint: '分文未花，增長洞察悟性與後續機緣',
        isDefault: true,
        resolve: () => ({
          text: '你靜觀各方豪紳一擲千金爭奪奇珍，將幾家隱世勢力的底細與脈絡一一記在心底。',
          comprehension: 6,
          fortune: 4,
        }),
      },
      {
        id: 'barter_ancient_jade',
        label: '出示貼身「無名古玉」請拍賣主事驗看，以古玉折價直取《太清總綱》',
        hint: '以神秘舊物折抵千兩巨款，再貼 500 兩輕鬆抱得絕學歸',
        isSecret: true,
        available: (s) => s.items.includes('無名古玉'),
        resolve: (s) => ({
          text: '主事接過你懷中的「無名古玉」頓時神色大變，低聲稱此乃前朝皇室密藏信物，願當場折銀千兩！你僅補五百兩便將《太清總綱》全本收入囊中，還讓主事欠下你一份天大人情！',
          removeItems: ['無名古玉'],
          silver: -Math.min(s.silver, 500),
          skills: { neigong: 14, sword: 9, palm: 9, qinggong: 7 },
          unlockMartial: true,
          fame: 16,
          fortune: 6,
        }),
      },
    ],
  },

  // ===== 檔次 4：富可敵國（3,000+ 兩） =====
  {
    id: 'silver_t4_imperial_martial_archive',
    title: '傾城秘購・前朝大內武庫',
    weight: 24,
    conditions: {
      minAge: 28,
      maxAge: 68,
      minSilver: 3000,
      forbidsTags: ['武庫傳人'],
      once: true,
    },
    description:
      '一名流落江南的前朝內廷老太監秘密找上你——他手中藏著當年宮變帶出的「前朝大內武庫總錄」，匯集百家絕學精要，非 2,800 兩現銀不賣！',
    options: [
      {
        id: 'buy_imperial_archive',
        label: '豪擲 2,800 兩買斷前朝大內武庫總錄！',
        hint: '散盡巨財換取百家絕學與「武庫傳人」印記',
        resolve: (s) => ({
          text: '你點齊二十八箱白銀換回沉甸甸的紫檀書匣！自此天下各派精妙招式盡收眼底，成為獨一無二的「武庫傳人」！',
          silver: -Math.min(s.silver, 2800),
          comprehension: 10,
          skills: { neigong: 12, palm: 10, sword: 10, qinggong: 8, qimen: 10 },
          unlockMartial: true,
          fame: 18,
          addTags: ['武庫傳人'],
          addItems: ['前朝武庫錄'],
        }),
      },
      {
        id: 'pay_to_browse_one_night',
        label: '不買斷原本以避禍端，改出 600 兩借閱一夜速記精要',
        hint: '大幅節省銀兩，穩步提升多門武學與悟性',
        resolve: (s) => ({
          text: s.tags.includes('雙目失明')
            ? '你與老太監議定六百兩請其連夜口誦至黎明，憑過人耳力將數家最合己用的運勁心要牢記於心，既得真傳又不沾懷璧之險。'
            : '你與老太監議定六百兩借閱一夜，秉燭疾讀至黎明，將數家最合己用的運勁心要牢記於心，既得真傳又不沾懷璧之險。',
          silver: -Math.min(s.silver, 600),
          comprehension: 8,
          skills: { neigong: 7, sword: 5, palm: 5, qimen: 5 },
          unlockMartial: true,
          fame: 6,
        }),
      },
      {
        id: 'refuse_and_send_off',
        label: '深知懷璧其罪，婉拒交易並贈老太監 50 兩盤纏送其遠去',
        hint: '守住滿庫現銀，積善結緣增心性與機緣',
        isDefault: true,
        resolve: (s) => ({
          text: '你婉謝這樁足以引來殺身之禍的驚天交易，只贈五十兩盤纏助老太監另謀生路，老太監臨行深深一揖而去。',
          silver: -Math.min(s.silver, 50),
          morality: 8,
          fortune: 5,
        }),
      },
    ],
  },
];

// 銀兩與財富印記專屬「次要插曲」（清楚顯示由銀兩或買返嚟嘅印記觸發！）
export const SILVER_TIER_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_four_seas_network',
    title: '四海門路',
    triggerLabel: '印記：四海人脈',
    weight: 16,
    conditions: {
      requiresTags: ['四海人脈'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '昔日望月樓結交的漕幫頭目派人送來兩箱上好補品與江湖密信，令你受益匪淺。',
        '你憑四海人脈在各地商號與武林間左右逢源，順手賺回一筆不菲潤筆銀。',
      ]),
      silver: randInt(90, 220),
      health: 5,
      fame: 4,
    }),
  },
  {
    id: 'minor_thousand_mechanism_weapon',
    title: '袖箭驚敵',
    triggerLabel: '印記：千機暗器',
    weight: 16,
    conditions: {
      requiresTags: ['千機暗器'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '黑林突遭歹徒圍堵，你衣袖微拂放出三枚千機銀針封住對方兵刃，不費吹灰之力化解危機。',
        '你於燈下重新調校千機暗器機簧，靈機一動悟出更詭異的暗器發勁手法。',
      ]),
      skills: { qimen: 5 },
      fame: 4,
    }),
  },
  {
    id: 'minor_imperial_archive_insight',
    title: '武庫百家',
    triggerLabel: '印記：武庫傳人',
    weight: 18,
    conditions: {
      requiresTags: ['武庫傳人'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你重翻前朝大內武庫孤本，將失傳的點穴法與自家招數互為印證，功力再進一步！',
        '偶遇罕見異派高手切磋，你早已在武庫總錄見過其破綻，三招便佔盡上風！',
      ]),
      skills: { neigong: 4, sword: 4, qimen: 4 },
      fame: 6,
    }),
  },
  {
    id: 'minor_money_buys_care',
    title: '千金養身',
    triggerLabel: '銀兩 ≥ 1200 兩',
    weight: 13,
    conditions: {
      minAge: 35,
      minSilver: 1200,
      maxHealth: 85,
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你手頭寬裕，常年以老山參與燕窩藥膳調養身子，氣血遠比尋常同齡人硬朗。',
        '入冬前你重金請名醫上門把脈開方，提前化解了一場風寒舊疾。',
      ]),
      silver: -Math.min(s.silver, 90),
      health: randInt(9, 15),
    }),
  },
];
