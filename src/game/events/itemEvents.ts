import { pickFreshText, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 「持有物品（寶物行囊）」專屬事件與插曲：
// 玩家可透過花銀兩、冒受傷風險、或權衡取捨獲得不同物品；
// 持有物品即刻增益屬性之餘，更可觸發專屬插曲、奇遇與特定結局！
export const ITEM_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'item_ancient_tomb_relic',
    title: '深山廢塚奇寶',
    weight: 6,
    conditions: {
      minAge: 18,
      maxAge: 52,
      minFortune: 38,
      forbidsItems: ['金絲軟甲'],
      once: true,
    },
    description:
      '山崩震開一座前朝無名古塚，墓室石台上並排放著一件寒光流轉的「金絲軟甲」與一卷密蠟封口的「前朝密令」，但四周毒瘴翻湧且有江湖豪客正趕來爭奪！',
    options: [
      {
        id: 'grab_armor_risk',
        label: '屏息衝入毒瘴硬搶「金絲軟甲」並殺出重圍！',
        hint: '冒受傷與中毒之險，奪得貼身護甲',
        resolve: (s) => ({
          text: '你強忍毒瘴嗆喉搶走「金絲軟甲」順勢突圍，雖受了些皮外內傷，卻換得一件刀槍難入的保命奇寶！',
          health: s.tags.includes('百毒不侵') ? -5 : -15,
          skills: s.martialUnlocked ? { qinggong: 4 } : undefined,
          addItems: ['金絲軟甲'],
        }),
      },
      {
        id: 'buy_secret_edict',
        label: '不硬拚，花三百兩向搶先得手的黑衣客暗中買下「前朝密令」',
        hint: '破財免傷，手握可調動暗閣耳目的玄鐵密令',
        available: (s) => s.silver >= 300,
        resolve: (s) => ({
          text: '你沒跟群雄血拚，只在山腳茶攤不動聲色用三百兩買下那枚染塵的「前朝密令」，暗中記住了密令背後的暗號！',
          silver: -Math.min(s.silver, 300),
          comprehension: 4,
          addItems: ['前朝密令'],
        }),
      },
      {
        id: 'decode_tomb_mural',
        label: '不爭石台重寶，趁群雄混戰時臨摹墓壁機關陣圖與前朝碑文',
        hint: '微吸餘瘴，換取大幅悟性、奇門與身法造詣',
        resolve: () => ({
          text: '你趁各方豪客在石台前大打出手，疾速記下墓壁上的九宮避瘴陣圖與步法碑刻，從容由側道脫身，奇門造詣大進！',
          health: -3,
          comprehension: 7,
          fame: 5,
          skills: { qimen: 7, qinggong: 3 },
          unlockMartial: true,
        }),
      },
      {
        id: 'leave_tomb',
        label: '見好就收，趁亂在塚口撿幾塊碎銀便抽身離去',
        hint: '安穩無虞，不捲入奪寶血戰',
        isDefault: true,
        resolve: () => ({
          text: '你深知懷璧其罪，沒貪古塚重寶，只順手拾起幾塊前朝碎銀便全身而退。',
          silver: 90,
          health: 2,
        }),
      },
      {
        id: 'secret_iron_sword_cleave',
        label: '拔出「玄鐵名劍」一記沉雄劍氣劈散毒瘴、震退群雄，盡收軟甲與密令',
        hint: '持有玄鐵名劍者方具此等威勢',
        isSecret: true,
        available: (s) =>
          (s.items ?? []).includes('玄鐵名劍') || s.tags.includes('玄鐵名劍'),
        resolve: () => ({
          text: '玄鐵重劍橫掃而出，沉雄劍風竟將墓口毒瘴一分為二，在場豪客無不駭然退避！你不費吹灰之力兼得「金絲軟甲」與「前朝密令」，劍威名動四方！',
          fame: 16,
          comprehension: 5,
          skills: { sword: 8, neigong: 5 },
          unlockMartial: true,
          addItems: ['金絲軟甲', '前朝密令'],
        }),
      },
    ],
  },
  {
    id: 'item_jade_secret_map',
    title: '古玉生紋・藏寶密室',
    weight: 20,
    conditions: {
      minAge: 20,
      requiresItems: ['無名古玉'],
      once: true,
    },
    description:
      '你隨身攜帶的「無名古玉」在沾到山泉水後竟浮現出細密山形刻痕！順著紋路尋去，竟在瀑布後找到一處佈滿積灰的隱士石室。',
    options: [
      {
        id: 'take_lotus_and_manual',
        label: '取走石匣中封存完好的「千年雪蓮」與半卷導氣心法',
        hint: '大補氣血延壽並精進內功',
        isDefault: true,
        resolve: () => ({
          text: '石室深處竟冰封著一株靈氣逼人的「千年雪蓮」！你小心收入行囊並記下石壁心法，體魄與內力雙雙大進！',
          health: 18,
          skills: { neigong: 10, qinggong: 5 },
          unlockMartial: true,
          addItems: ['千年雪蓮'],
        }),
      },
      {
        id: 'trade_secret_for_silver',
        label: '只取走石室黃金六百兩，將古玉留歸原主石碑前',
        hint: '換取大筆現銀與心安',
        resolve: () => ({
          text: '你向隱士遺骨三拜，只取走六百兩黃金並把無名古玉放回石案，從此財力大厚。',
          silver: 600,
          morality: 6,
          removeItems: ['無名古玉'],
        }),
      },
      {
        id: 'copy_mural_preserve_tomb',
        label: '不動金銀與雪蓮，只靜心參透石壁全套奇門陣法與身法後重封石室',
        hint: '留寶予後人，大幅精進悟性、奇門、輕功與心性',
        resolve: () => ({
          text: '你不貪身外財寶，在石室靜坐三日盡數悟透壁上奇門步法與劍意，隨後恭敬重封洞口離去，胸懷與武學皆上層樓。',
          comprehension: 8,
          morality: 10,
          fame: 6,
          skills: { qimen: 9, qinggong: 8, sword: 5 },
          unlockMartial: true,
        }),
      },
    ],
  },
];

// 持有物品專屬「次要插曲」——持有期間持續產生實戰／奇遇回饋！
export const ITEM_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_item_golden_armor',
    title: '軟甲護身',
    triggerLabel: '寶物：金絲軟甲',
    weight: 16,
    conditions: {
      requiresItems: ['金絲軟甲'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '夜渡荒橋時遭蒙面暗殺，對方匕首刺在胸口竟被貼身「金絲軟甲」彈開，你反手制敵大獲全勝！',
        '與豪強切磋時誤中暗勁，幸賴「金絲軟甲」卸去大半勁力，毫髮無傷。',
      ]),
      health: 6,
      fame: 5,
      skills: s.martialUnlocked ? { neigong: 3 } : undefined,
    }),
  },
  {
    id: 'minor_item_medical_book',
    title: '青囊濟世',
    triggerLabel: '寶物：青囊醫典',
    weight: 16,
    conditions: {
      requiresItems: ['青囊醫典'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你按「青囊醫典」偏方自配藥浴調理經脈，氣血順暢許多，連奇門穴理亦有新悟。',
        '途經村鎮遇奇病蔓延，你照「青囊醫典」開方救治，獲鄉民重謝診金。',
      ]),
      health: 10,
      silver: randInt(50, 110),
      skills: s.martialUnlocked ? { qimen: 4 } : undefined,
      morality: 5,
    }),
  },
  {
    id: 'minor_item_wine_pot',
    title: '玉壺會友',
    triggerLabel: '寶物：白玉酒壺',
    weight: 15,
    conditions: {
      requiresItems: ['白玉酒壺'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '酒館裡一名過路怪客聞到你「白玉酒壺」異香，硬要拿兩式壓箱步法換你三杯好酒！',
        '你攜「白玉酒壺」月下獨酌，意外結交一名落魄劍客，互贈心得賓主盡歡。',
      ]),
      fortune: 4,
      skills: s.martialUnlocked ? { qinggong: 4, palm: 3 } : undefined,
      fame: 4,
    }),
  },
  {
    id: 'minor_item_secret_edict',
    title: '暗閣密報',
    triggerLabel: '寶物：前朝密令',
    weight: 16,
    conditions: {
      requiresItems: ['前朝密令'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你亮出「前朝密令」查清幾家豪門暗盤行情，順手做了一筆穩賺不賠的買賣。',
        '神秘信使憑「前朝密令」暗記向你遞來九州武林密報，令你洞察各方底細。',
      ]),
      silver: randInt(120, 260),
      comprehension: 4,
      fame: 5,
    }),
  },
  {
    id: 'minor_item_snow_lotus',
    title: '雪蓮養元',
    triggerLabel: '寶物：千年雪蓮',
    weight: 16,
    conditions: {
      requiresItems: ['千年雪蓮'],
      minAge: 36,
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你以溫酒沖服一片「千年雪蓮」花瓣，頓覺丹田暖洋洋如回壯年，衰老之氣盡消！',
        '入冬氣血稍弱，你取出一絲「千年雪蓮」溫養心脈，精氣神立時煥然一新。',
      ]),
      health: 16,
      skills: s.martialUnlocked ? { neigong: 4 } : undefined,
    }),
  },
  {
    id: 'minor_item_family_scripture',
    title: '重讀家經',
    triggerLabel: '寶物：家傳心經',
    weight: 14,
    conditions: {
      minAge: 12,
      requiresItems: ['家傳心經'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '雨夜孤燈下你重翻「家傳心經」，竟讀出當年年少時未曾看懂的導氣心訣。',
        '心緒浮躁之際，你展開「家傳心經」默誦三遍，頓覺靈台清明、內息平順。',
      ]),
      comprehension: 5,
      health: 4,
      skills: s.martialUnlocked ? { neigong: 4 } : undefined,
    }),
  },
  {
    id: 'minor_item_family_jade',
    title: '玉墜安神',
    triggerLabel: '寶物：慈親玉墜',
    weight: 14,
    conditions: {
      minAge: 12,
      requiresItems: ['慈親玉墜'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '夜行荒嶺遇險之際，你摸了摸胸口溫熱的「慈親玉墜」頓時定下心神，逢凶化吉避過一劫。',
        '他鄉冷月下望著「慈親玉墜」想起家中舊事，心中積鬱盡消、氣色紅潤許多。',
      ]),
      health: 8,
      fortune: 4,
      morality: 3,
    }),
  },
  {
    id: 'minor_item_family_dagger',
    title: '短刃出鞘',
    triggerLabel: '寶物：祖傳短刃',
    weight: 14,
    conditions: {
      minAge: 12,
      requiresItems: ['祖傳短刃'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '窄巷遇劫匪近身，你反手拔出「祖傳短刃」一閃削斷對方繩索，俐落脫身！',
        '你閒時擦拭「祖傳短刃」揣摩近身快攻手法，劍路與奇門暗進。',
      ]),
      skills: s.martialUnlocked ? { sword: 4, qimen: 3 } : undefined,
      fame: 4,
    }),
  },
];
