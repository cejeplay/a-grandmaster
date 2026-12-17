import type { GameState, MainEventDef } from '../types';

type ParentSide = {
  role: '父親' | '母親';
  key: 'father' | 'mother';
  name: string;
  label: string;
};

function makeParentSides(state: GameState): { father: ParentSide; mother: ParentSide } {
  const f = state.character.father;
  const m = state.character.mother;
  return {
    father: {
      role: '父親',
      key: 'father',
      name: f.name,
      label: f.backgroundLabel,
    },
    mother: {
      role: '母親',
      key: 'mother',
      name: m.name,
      label: m.backgroundLabel,
    },
  };
}

function matchParentPair(
  state: GameState,
  groupA: string[],
  groupB: string[]
): { a: ParentSide; b: ParentSide } | null {
  if (!state.fatherAlive || !state.motherAlive) return null;
  const fBg = state.character.father.backgroundId;
  const mBg = state.character.mother.backgroundId;
  const { father, mother } = makeParentSides(state);
  if (groupA.includes(fBg) && groupB.includes(mBg)) {
    return { a: father, b: mother };
  }
  if (groupA.includes(mBg) && groupB.includes(fBg)) {
    return { a: mother, b: father };
  }
  return null;
}

function resolvePair(
  state: GameState,
  groupA: string[],
  groupB: string[]
): { a: ParentSide; b: ParentSide } {
  const matched = matchParentPair(state, groupA, groupB);
  if (matched) return matched;
  const { father, mother } = makeParentSides(state);
  return { a: father, b: mother };
}

function parentCall(p: ParentSide): string {
  return `${p.role}${p.name}`;
}

const ORTHODOX_GROUP = ['noble_sect', 'hero', 'instructor', 'escort'];
const UNORTHODOX_GROUP = ['cultist', 'poisoner', 'bandit'];
const COURT_GROUP = ['constable', 'official', 'general'];
const OUTLAW_GROUP = ['bandit', 'cultist', 'poisoner', 'wanderer'];
const HEALER_SCHOLAR_GROUP = ['physician', 'scholar'];
const POISON_CULT_GROUP = ['poisoner', 'cultist'];
const WEALTHY_NOBLE_GROUP = ['merchant', 'official', 'noble_sect', 'general'];
const HUMBLE_COMMON_GROUP = ['beggar', 'peasant', 'vendor', 'artisan'];
const LITERATI_GROUP = ['scholar', 'official'];
const MARTIAL_WITH_GENERAL_GROUP = ['escort', 'instructor', 'wanderer', 'hero', 'general'];
const HERMIT_GROUP = ['hermit'];
const WORLDLY_GROUP = [
  'beggar',
  'peasant',
  'vendor',
  'artisan',
  'innkeeper',
  'scholar',
  'physician',
  'constable',
  'official',
  'general',
  'merchant',
  'escort',
  'instructor',
  'wanderer',
  'noble_sect',
  'hero',
  'bandit',
  'poisoner',
  'cultist',
];
const SHOPKEEPER_GROUP = ['innkeeper', 'merchant', 'vendor'];
const PURE_MARTIAL_GROUP = ['escort', 'instructor', 'wanderer', 'hero', 'noble_sect'];
const TRADE_GROUP = ['merchant', 'innkeeper'];
const CAREGIVER_GROUP = ['physician', 'scholar', 'artisan'];
const FIGHTER_LAW_GROUP = ['escort', 'instructor', 'wanderer', 'hero', 'general', 'constable'];

// 10–24 歲「雙親合璧・家門羈絆」事件：需雙親健在，依父母出身組合（無分父左母右）觸發
export const PARENT_PAIR_EVENTS: MainEventDef[] = [
  // 1. 正邪死局・霜刃相向
  {
    id: 'ppair_orthodox_vs_unorthodox',
    title: '正邪死局・霜刃相向',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, ORTHODOX_GROUP, UNORTHODOX_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, ORTHODOX_GROUP, UNORTHODOX_GROUP);
      return `雪夜庭院殺氣驟起，${parentCall(p.a)}與${parentCall(p.b)}封塵多年的正邪舊怨終究引爆，霜刃與幽芒隔雪相對，皆紅著眼要你擇邊而立。`;
    },
    options: (s) => {
      const p = resolvePair(s, ORTHODOX_GROUP, UNORTHODOX_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'side_unorthodox',
          label: `偏向${b}，聯手擊退${a}`,
          hint: '偏幫邪道，痛失正道親人',
          resolve: () => ({
            text: `暗勁破雪而出，${a}收勢不及倒於雪泊。你拾起染血斷劍，只見${b}抱屍痛哭，滿院寒雪一夜染紅。`,
            killParent: p.a.key,
            morality: -20,
            unlockMartial: true,
            skills: { neigong: 10, qimen: 8 },
            addTags: ['魔氣入體'],
            addItems: ['無主斷劍'],
            addTracks: { martial: 2, intrigue: 1 },
          }),
        },
        {
          id: 'side_orthodox',
          label: `站在${a}身旁，舉劍指向${b}`,
          hint: '大義滅親，痛失邪道親人',
          resolve: () => ({
            text: `劍光落定，${b}含笑任刃穿胸，臨終只塞給你一頁血書。${a}跌坐雪中老淚縱橫，從此你夜夜夢迴難安。`,
            killParent: p.b.key,
            morality: 10,
            fame: 14,
            unlockMartial: true,
            skills: { sword: 10, neigong: 8 },
            addTags: ['俠義肝膽'],
            addItems: ['血書殘頁'],
            addTracks: { martial: 2, karma: 1 },
          }),
        },
        {
          id: 'step_between',
          label: '張開雙臂撲入雙刃之間，以身攔阻',
          hint: '重傷攔刀，泣血保全雙親',
          isDefault: true,
          resolve: () => ({
            text: `雙勁交錯震傷你的經脈，血濺雪地。${a}與${b}駭然棄兵相擁痛哭，多年死結終在你的血泊前化開。`,
            health: -22,
            morality: 20,
            comprehension: 8,
            unlockMartial: true,
            skills: { neigong: 10 },
            addTags: ['赤子仁心'],
            addTracks: { karma: 2, martial: 1 },
          }),
        },
      ];
    },
  },

  // 2. 官匪殊途・血夜追捕
  {
    id: 'ppair_court_vs_outlaw',
    title: '官匪殊途・血夜追捕',
    weight: 20,
    focusTags: ['jianghu', 'cultivate'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, COURT_GROUP, OUTLAW_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, COURT_GROUP, OUTLAW_GROUP);
      return `三更朱紅海捕文書直抵家門，${parentCall(p.b)}過往案底在${parentCall(p.a)}眼皮底下曝光。院外火把合圍，雙親握著腰牌與暗器死寂對視。`;
    },
    options: (s) => {
      const p = resolvePair(s, COURT_GROUP, OUTLAW_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'help_outlaw_escape',
          label: `助${b}破窗突圍，任${a}留守斷後`,
          hint: '劫圍脫逃，痛失官場親人',
          resolve: () => ({
            text: `${a}獨擋追兵力竭身亡，臨死前反手鎖上院門。你與${b}踏雪逃亡，懷中只剩半面黑鏢旗與刻骨血仇。`,
            killParent: p.a.key,
            unlockMartial: true,
            skills: { qinggong: 14 },
            morality: -12,
            addTags: ['背負血仇'],
            addItems: ['暗記黑鏢旗'],
            addTracks: { martial: 1, intrigue: 2 },
          }),
        },
        {
          id: 'turn_in_outlaw',
          label: `冷面引兵拿下${b}，保住家門清白`,
          hint: '舉報得厚賞，痛失江湖親人',
          resolve: () => ({
            text: `${b}未發一語便束手就縛，秋後問斬那日${a}滿頭白髮。官府賞下厚銀與鐵牌，冷宅從此再無半分暖意。`,
            killParent: p.b.key,
            silver: 280,
            fame: 16,
            morality: -14,
            addTags: ['深沉城府'],
            addItems: ['血鏽捕快牌'],
            addTracks: { intrigue: 2, commerce: 1 },
          }),
        },
        {
          id: 'burn_warrant_flee',
          label: '一把火燒毀文書，連夜帶雙親潛逃',
          hint: '散財棄名，全家連夜遠遁',
          isDefault: true,
          resolve: (st) => ({
            text: `火舌吞沒紅箋，你變賣家當賄通城門小吏，拉著${a}與${b}在霧中隱姓埋名，雖失名利卻守住了一家團圓。`,
            silver: -Math.min(st.silver, 180),
            fame: -12,
            morality: 14,
            unlockMartial: true,
            skills: { qinggong: 10 },
            addTags: ['四海人脈'],
            addTracks: { karma: 2 },
          }),
        },
      ];
    },
  },

  // 3. 醫毒同爐・生死試藥
  {
    id: 'ppair_physician_vs_poisoner',
    title: '醫毒同爐・生死試藥',
    weight: 20,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, HEALER_SCHOLAR_GROUP, POISON_CULT_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, HEALER_SCHOLAR_GROUP, POISON_CULT_GROUP);
      return `時疫肆虐城郊，${parentCall(p.a)}熬著溫和湯藥，${parentCall(p.b)}卻暗傾劇毒入爐欲以毒攻毒。藥霧翻湧，兩人為這碗生死湯爭得面紅耳赤。`;
    },
    options: (s) => {
      const p = resolvePair(s, HEALER_SCHOLAR_GROUP, POISON_CULT_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'pour_out_poison',
          label: `護住${a}，當場傾倒整爐毒藥`,
          hint: '守正行醫，獲醫典增心性',
          isDefault: true,
          resolve: () => ({
            text: `你奪過藥杓傾去毒汁，${b}默然離去，${a}含淚將珍藏的青囊醫典託付於你，叮囑救人必先守心。`,
            morality: 16,
            health: 8,
            addTags: ['通曉醫理'],
            addItems: ['青囊醫典'],
            addTracks: { craft: 2, karma: 1 },
          }),
        },
        {
          id: 'drink_venom_cure',
          label: `端起${b}的毒湯一飲而盡，親身試藥`,
          hint: '以身試毒傷體，煉百毒之軀',
          resolve: () => ({
            text: `烈毒貫腹如萬針穿心，雙親徹夜聯手施針催功才將你拉回鬼門關。痊癒後百毒難侵，${b}亦贈你雙面藥囊。`,
            health: -16,
            unlockMartial: true,
            skills: { qimen: 14, neigong: 8 },
            morality: -6,
            addTags: ['百毒不侵'],
            addItems: ['雙面藥囊'],
            addTracks: { martial: 2, craft: 1 },
          }),
        },
        {
          id: 'split_internal_external',
          label: '勸雙親分釜煎製，內服清毒外敷拔瘟',
          hint: '調和醫毒，悟性奇門雙進',
          resolve: () => ({
            text: `你折中分方，清湯內調、毒膏外敷，竟真止住城郊疫勢。${a}與${b}相視一笑，終於放下多年醫毒之爭。`,
            comprehension: 12,
            unlockMartial: true,
            skills: { qimen: 10 },
            morality: 8,
            addTags: ['通曉醫理'],
            addTracks: { craft: 2, karma: 1 },
          }),
        },
      ];
    },
  },

  // 4. 門第鴻溝・一碗粗茶
  {
    id: 'ppair_rich_vs_poor',
    title: '門第鴻溝・一碗粗茶',
    weight: 20,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, WEALTHY_NOBLE_GROUP, HUMBLE_COMMON_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, WEALTHY_NOBLE_GROUP, HUMBLE_COMMON_GROUP);
      return `${parentCall(p.a)}家的富貴族親設宴相聚，席間卻冷嘲${parentCall(p.b)}出身微寒、粗手粗腳。${parentCall(p.b)}垂首捏緊粗布衣角，只默默倒茶不語。`;
    },
    options: (s) => {
      const p = resolvePair(s, WEALTHY_NOBLE_GROUP, HUMBLE_COMMON_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'rebuke_wealthy_kin',
          label: `高舉茶碗敬${b}，當眾斥責勢利族親`,
          hint: '損財護親，揚名且鍛硬骨',
          resolve: (st) => ({
            text: `你朗聲道寒門雙手最乾淨，拂袖拒領族親紅封。雖少了往來財路，歸途上${b}眼眶微紅，把你手攥得滾燙。`,
            silver: -Math.min(st.silver, 120),
            morality: 16,
            fame: 12,
            addTags: ['逆運硬骨'],
            addTracks: { karma: 2 },
          }),
        },
        {
          id: 'swallow_pride_massage',
          label: '隱忍陪笑周旋席間，散宴後默默為親揉肩',
          hint: '忍辱得財，長悟性與城府',
          resolve: () => ({
            text: `你收下族親打發的銀封，夜深才跪坐燈下替${b}輕捶痠肩。${a}倚門嘆息，你暗記今夜每一張嘴臉。`,
            silver: 200,
            comprehension: 10,
            morality: -4,
            addTags: ['深沉城府'],
            addTracks: { commerce: 1, intrigue: 2 },
          }),
        },
        {
          id: 'serve_coarse_tea',
          label: `端出${b}手焙粗茶與麥餅，笑敬滿堂賓客`,
          hint: '巧化尷尬，增福緣與人脈',
          isDefault: true,
          resolve: () => ({
            text: `麥香混著山茶熱氣撲面，連最挑剔的老族長都連讚暖胃。${a}趁勢誇讚${b}持家有道，滿席冷眼盡化春風。`,
            morality: 12,
            fortune: 10,
            health: 6,
            addTags: ['四海人脈'],
            addTracks: { karma: 1, commerce: 1 },
          }),
        },
      ];
    },
  },

  // 5. 文武之爭・折筆藏劍
  {
    id: 'ppair_scholar_vs_martial',
    title: '文武之爭・折筆藏劍',
    weight: 20,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, LITERATI_GROUP, MARTIAL_WITH_GENERAL_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, LITERATI_GROUP, MARTIAL_WITH_GENERAL_GROUP);
      return `${parentCall(p.a)}夜夜逼你苦讀經史，${parentCall(p.b)}卻黎明偷遞木劍教你扎馬。今夜東窗事發，書案前狼毫與木劍並排而列，雙親各不相讓。`;
    },
    options: (s) => {
      const p = resolvePair(s, LITERATI_GROUP, MARTIAL_WITH_GENERAL_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'pick_up_brush',
          label: `走近${a}身側，端坐研墨提筆`,
          hint: '專攻文道，大增悟性與名望',
          resolve: () => ({
            text: `你落筆沉穩、文思泉湧，${a}撫鬚大慰。${b}嘴上哼著酸儒無用，轉身卻悄悄替你把漏風窗紙糊得嚴實。`,
            comprehension: 16,
            morality: 8,
            fame: 8,
            addTags: ['過目不忘'],
            addTracks: { craft: 2 },
          }),
        },
        {
          id: 'raise_wooden_sword',
          label: `拾起木劍向${b}行禮，立志習武`,
          hint: '專精武藝，得劍掌內功造詣',
          resolve: () => ({
            text: `${b}大笑拉你入庭拆招，掌風劍意傾囊相授。${a}雖板臉數日，卻默默抄了一本兵書秘策壓在你枕下。`,
            unlockMartial: true,
            skills: { sword: 10, palm: 8, neigong: 6 },
            morality: 4,
            addTags: ['天生劍心'],
            addTracks: { martial: 2 },
          }),
        },
        {
          id: 'calligraphy_sword_rhymes',
          label: '以狼毫揮寫武訣，順勢化筆鋒為劍勢',
          hint: '文武雙修，令雙親破顏而笑',
          isDefault: true,
          resolve: () => ({
            text: `筆走龍蛇間藏著劍意頓挫，${a}讚你字骨清奇，${b}拍案叫好說步法暗合。書房燈火下，一家三口笑作一團。`,
            comprehension: 10,
            unlockMartial: true,
            skills: { sword: 8, neigong: 6 },
            morality: 12,
            health: 6,
            addTracks: { martial: 1, craft: 1 },
          }),
        },
      ];
    },
  },

  // 6. 歸隱紅塵・山門離合
  {
    id: 'ppair_hermit_vs_world',
    title: '歸隱紅塵・山門離合',
    weight: 20,
    focusTags: ['cultivate', 'wealth'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, HERMIT_GROUP, WORLDLY_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, HERMIT_GROUP, WORLDLY_GROUP);
      return `${parentCall(p.a)}厭倦塵囂欲攜家深隱雲山，${parentCall(p.b)}卻眷戀人間煙火與街坊溫情。行囊已理好一半，兩人佇立門檻，把決定權交給你。`;
    },
    options: (s) => {
      const p = resolvePair(s, HERMIT_GROUP, WORLDLY_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'mountain_retreat',
          label: `隨${a}入山結廬，靜修一載`,
          hint: '深山清修，精進內輕與悟性',
          resolve: () => ({
            text: `你在松濤雲海間隨${a}吐納行步，心境澄明、內息暴漲。翌年下山時，${b}早已備好滿桌熱菜在巷口守候。`,
            unlockMartial: true,
            skills: { neigong: 14, qinggong: 8 },
            comprehension: 10,
            morality: 6,
            addTags: ['山野靈覺'],
            addTracks: { martial: 2, whimsy: 1 },
          }),
        },
        {
          id: 'stay_in_town',
          label: `陪${b}留守市井，奔走撐起家計`,
          hint: '入世持家，增銀兩與四海緣',
          resolve: () => ({
            text: `你陪${b}走街串巷、廣結善緣，家中煙火日漸興旺。${a}獨遊山林月餘，終是掛念紅塵熱飯，提著野果歸來。`,
            silver: 240,
            fame: 8,
            morality: 12,
            health: 6,
            addTags: ['四海人脈'],
            addTracks: { commerce: 2, karma: 1 },
          }),
        },
        {
          id: 'half_mountain_cottage',
          label: '提議在近郊半山築竹舍，兼得山嵐與煙火',
          hint: '兩全其美，得玉墜增福壽',
          isDefault: true,
          resolve: () => ({
            text: `半山竹籬推窗見雲、下坡即市，${a}聽風煮茶、${b}趕集添菜。雙親欣慰不已，將慈親玉墜親手繫於你頸間。`,
            health: 10,
            fortune: 12,
            comprehension: 8,
            morality: 14,
            addItems: ['慈親玉墜'],
            addTracks: { karma: 2, whimsy: 1 },
          }),
        },
      ];
    },
  },

  // 7. 客棧風波・護店聯手
  {
    id: 'ppair_innkeeper_vs_martial',
    title: '客棧風波・護店聯手',
    weight: 20,
    focusTags: ['wealth', 'martial'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, SHOPKEEPER_GROUP, PURE_MARTIAL_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, SHOPKEEPER_GROUP, PURE_MARTIAL_GROUP);
      return `地痞闖進${parentCall(p.a)}的店鋪掀桌勒索，卻不知布簾後磨刀的${parentCall(p.b)}曾是成名江湖好手。${parentCall(p.b)}殺氣微動，${parentCall(p.a)}朝你暗遞眼色。`;
    },
    options: (s) => {
      const p = resolvePair(s, SHOPKEEPER_GROUP, PURE_MARTIAL_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'slick_banter_fleece',
          label: `攔住${b}，幫${a}巧言套話撈財`,
          hint: '巧計脫身，大賺銀兩與悟性',
          resolve: () => ({
            text: `你遞上好酒順著吹捧，哄得醉漢自吐黑道私貨落腳處。${a}順手截胡大賺一筆，連${b}都笑罵你們鬼精。`,
            silver: 240,
            comprehension: 10,
            morality: -4,
            addTags: ['市井油滑'],
            addTracks: { commerce: 2, intrigue: 1 },
          }),
        },
        {
          id: 'grab_bench_fight',
          label: `抄起長凳與${b}並肩迎敵，掃清地痞`,
          hint: '快意出手，傷體增拳輕俠名',
          resolve: () => ({
            text: `你與${b}一左一右掀翻眾惡霸，雖肩頭挨了記悶棍，整條長街卻拍手叫好。${a}嘴上心疼桌椅，轉頭便燉了大骨湯。`,
            health: -8,
            unlockMartial: true,
            skills: { palm: 10, qinggong: 8 },
            fame: 14,
            morality: 12,
            addTags: ['俠義肝膽'],
            addTracks: { martial: 2, karma: 1 },
          }),
        },
        {
          id: 'laxative_wine',
          label: '暗將巴豆粉投入酒壺，順手抄記對方腰牌',
          hint: '暗算退敵，得奇門銀兩城府',
          isDefault: true,
          resolve: () => ({
            text: `地痞喝完沒半柱香便捂腹狂奔，遺落的銀袋與幫派暗記全落你手。${a}算清帳目，${b}默默記下了那幫派名號。`,
            unlockMartial: true,
            skills: { qimen: 10 },
            silver: 150,
            morality: 2,
            addTags: ['深沉城府'],
            addTracks: { intrigue: 2, commerce: 1 },
          }),
        },
      ];
    },
  },

  // 8. 柴米雙影・寒冬一燈
  {
    id: 'ppair_common_warmth',
    title: '柴米雙影・寒冬一燈',
    weight: 20,
    focusTags: ['cultivate', 'wealth'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, HUMBLE_COMMON_GROUP, HUMBLE_COMMON_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, HUMBLE_COMMON_GROUP, HUMBLE_COMMON_GROUP);
      return `大雪封巷，炭盆將熄。半夜醒來，你看見${parentCall(p.a)}與${parentCall(p.b)}縮在單衣裡分食冷粥，卻把唯一厚棉被與溫熱紅薯悄悄蓋在你身旁。`;
    },
    options: (s) => {
      const p = resolvePair(s, HUMBLE_COMMON_GROUP, HUMBLE_COMMON_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'swear_honest_grit',
          label: '含淚立誓，必憑雙手勤苦帶雙親走出寒窯',
          hint: '立志自強，增心性體悟與微財',
          resolve: () => ({
            text: `次日起你天未亮便幫工拾柴，磨出一手厚繭卻攢下第一筆安家銀。${a}與${b}摸著你的掌心，眼角笑出淚花。`,
            morality: 16,
            health: 6,
            comprehension: 6,
            silver: 90,
            addTags: ['逆運硬骨'],
            addTracks: { karma: 2, commerce: 1 },
          }),
        },
        {
          id: 'vow_climb_any_means',
          label: '牢記刺骨寒意，暗誓不擇手段也要出人頭地',
          hint: '執念逐利，得銀兩悟性城府',
          resolve: () => ({
            text: '你沒出聲，只把那夜的冷意刻進骨髓。往後你精算每一文錢、不惜踩人上位，家中漸漸寬裕，心卻再難回暖。',
            comprehension: 10,
            morality: -10,
            silver: 150,
            addTags: ['視財如命', '深沉城府'],
            addTracks: { commerce: 2, intrigue: 2 },
          }),
        },
        {
          id: 'pull_brazier_stories',
          label: '拉起棉被將火盆挪到中間，陪雙親說笑到天明',
          hint: '圍爐同暖，大增仁心與體福',
          isDefault: true,
          resolve: () => ({
            text: '你硬把紅薯掰成三份塞進雙親手裡，一家三口擠在孤燈下說著來年趣事。屋外風雪呼號，屋內卻暖得像春天。',
            health: 12,
            morality: 18,
            fortune: 10,
            addTags: ['赤子仁心'],
            addTracks: { karma: 2, whimsy: 1 },
          }),
        },
      ];
    },
  },

  // 9. 雙劍合璧・家傳切磋
  {
    id: 'ppair_dual_martial',
    title: '雙劍合璧・家傳切磋',
    weight: 20,
    focusTags: ['martial'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, PURE_MARTIAL_GROUP, PURE_MARTIAL_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, PURE_MARTIAL_GROUP, PURE_MARTIAL_GROUP);
      return `秋月如銀，${parentCall(p.a)}與${parentCall(p.b)}在院中興起對拆，雙招如流雲飛瀑默契無雙。收勢回眸間，兩人含笑招手要你下場接招。`;
    },
    options: (s) => {
      const p = resolvePair(s, PURE_MARTIAL_GROUP, PURE_MARTIAL_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'charge_combined_strike',
          label: '大喝一聲直衝合擊中心，以硬碰硬',
          hint: '硬接雙招，微傷卻大進武藝',
          resolve: () => ({
            text: `你被雙親合力震退數步、氣血翻騰，卻在硬撼間摸透了勁力轉換。${a}與${b}連聲叫好，直讚後生可畏。`,
            health: -10,
            unlockMartial: true,
            skills: { palm: 10, sword: 10, neigong: 8 },
            fame: 10,
            morality: 4,
            addTracks: { martial: 3 },
          }),
        },
        {
          id: 'feint_collide',
          label: '假意賣破綻晃步誘敵，讓雙親招式互撞',
          hint: '奇招取巧，精進輕功奇門',
          resolve: () => ({
            text: `你一個貼地滑步溜出合圍，反叫${a}與${b}掌劍相撞險些掀翻石桌。兩人哭笑不得，卻服了你的機靈身法。`,
            unlockMartial: true,
            skills: { qinggong: 10, qimen: 8 },
            comprehension: 10,
            morality: -2,
            addTags: ['心靈手巧'],
            addTracks: { martial: 2, whimsy: 1 },
          }),
        },
        {
          id: 'sketch_merged_manual',
          label: '靜觀步法破綻，提筆繪出雙招合流圖譜',
          hint: '融會貫通，得家傳心經與悟性',
          isDefault: true,
          resolve: () => ({
            text: `你將兩家武學互補之處細細繪成小冊，${a}與${b}翻閱後驚喜交加，鄭重把家傳心經交由你保管修習。`,
            comprehension: 14,
            unlockMartial: true,
            skills: { neigong: 12 },
            morality: 8,
            addItems: ['家傳心經'],
            addTracks: { martial: 2, craft: 1 },
          }),
        },
      ];
    },
  },

  // 10. 魔巢家宴・血脈暗湧
  {
    id: 'ppair_dual_unorthodox',
    title: '魔巢家宴・血脈暗湧',
    weight: 20,
    focusTags: ['jianghu', 'martial'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, UNORTHODOX_GROUP, UNORTHODOX_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, UNORTHODOX_GROUP, UNORTHODOX_GROUP);
      return `冷血賞金獵人循跡夜襲家門，卻落入${parentCall(p.a)}與${parentCall(p.b)}佈下的死陣。雙親並未急著動手，只冷冷看著你，考校你的選擇。`;
    },
    options: (s) => {
      const p = resolvePair(s, UNORTHODOX_GROUP, UNORTHODOX_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'toss_poison_smoke',
          label: '揚手撒出迷魂毒煙困敵，遞上短匕',
          hint: '狠辣入魔，得蠱盅與奇門輕功',
          resolve: () => ({
            text: `紫煙封喉間獵人倒地抽搐，${a}與${b}眼中泛起滿意的幽光，當夜將祖傳噬魂蠱盅傳於你手。`,
            unlockMartial: true,
            skills: { qimen: 12, qinggong: 8 },
            morality: -20,
            fame: -10,
            addTags: ['魔氣入體'],
            addItems: ['噬魂蠱盅'],
            addTracks: { martial: 2, intrigue: 2 },
          }),
        },
        {
          id: 'kick_lantern_free_hunter',
          label: '一腳踢翻燈籠放走獵人，甘受雙親重罰',
          hint: '捨身守義，重傷大增俠心',
          resolve: () => ({
            text: `獵人借暗逃生，你跪在堂前生受雙親鞭責至皮開肉綻。雖渾身是血，${a}與${b}甩鞭離去時卻未再逼你沾血。`,
            health: -16,
            morality: 20,
            fame: 10,
            addTags: ['俠義肝膽', '逆運硬骨'],
            addTracks: { karma: 3 },
          }),
        },
        {
          id: 'bribe_fake_warrant',
          label: '重銀賄賂獵人並偽造假文書，讓他回報已伏誅',
          hint: '破財消災，長悟性城府人脈',
          isDefault: true,
          resolve: (st) => ({
            text: `你不動聲色以銀兩買通獵人、偽造屍檢文書交差。${a}與${b}見兵不血刃解了死局，對你的手段刮目相看。`,
            silver: -Math.min(st.silver, 120),
            comprehension: 12,
            morality: -6,
            addTags: ['深沉城府', '四海人脈'],
            addTracks: { intrigue: 2, commerce: 1 },
          }),
        },
      ];
    },
  },

  // 11. 官商暗契・銀權風暴
  {
    id: 'ppair_merchant_vs_court',
    title: '官商暗契・銀權風暴',
    weight: 20,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, TRADE_GROUP, COURT_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, TRADE_GROUP, COURT_GROUP);
      return `欽差突降查帳，直指${parentCall(p.a)}的商號密冊與${parentCall(p.b)}的官署公文暗相勾連。案卷堆滿燭台，雙親面如土色，連夜召你商議對策。`;
    },
    options: (s) => {
      const p = resolvePair(s, TRADE_GROUP, COURT_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'forge_famine_ledgers',
          label: '通宵偽造賑災平糶帳冊，天衣無縫遮掩過關',
          hint: '瞞天過海得財，獲密帳損心',
          resolve: () => ({
            text: '你摹仿筆跡做平假帳，欽差翻查竟挑不出破綻。危機平息後你獨收那本染血密帳，銀庫滿溢卻徹夜難眠。',
            silver: 340,
            comprehension: 12,
            morality: -14,
            addTags: ['深沉城府'],
            addItems: ['染血密帳'],
            addTracks: { commerce: 2, intrigue: 2 },
          }),
        },
        {
          id: 'donate_real_relief',
          label: '力勸雙親捐出半數家財實打實賑災，以功抵過',
          hint: '散財救民，大增名望與仁心',
          isDefault: true,
          resolve: (st) => ({
            text: `糧車連夜開進災區，百姓跪道稱頌。欽差見民心所向只得輕放，${a}與${b}雖銀囊驟空，眉宇卻前所未有地舒展。`,
            silver: -Math.min(st.silver, 320),
            fame: 18,
            morality: 18,
            addTags: ['散盡家財', '四海人脈'],
            addTracks: { karma: 3, commerce: 1 },
          }),
        },
        {
          id: 'dig_up_envoy_dirt',
          label: '動用商路眼線挖出欽差秘辛，私下逼其收手',
          hint: '以毒攻毒得銀，略損名望',
          resolve: () => ({
            text: `你循商幫暗線查到欽差私買田產的把柄，遞上一封無名信便令其草草結案。${a}與${b}鬆了口氣，暗驚你手段老辣。`,
            fame: -8,
            morality: -10,
            comprehension: 10,
            silver: 200,
            addTags: ['市井油滑'],
            addTracks: { intrigue: 2, commerce: 1 },
          }),
        },
      ];
    },
  },

  // 12. 醫武相依・夜縫刀傷
  {
    id: 'ppair_physician_vs_martial',
    title: '醫武相依・夜縫刀傷',
    weight: 20,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 10,
      maxAge: 24,
      once: true,
      custom: (s) => matchParentPair(s, CAREGIVER_GROUP, FIGHTER_LAW_GROUP) !== null,
    },
    description: (s) => {
      const p = resolvePair(s, CAREGIVER_GROUP, FIGHTER_LAW_GROUP);
      return `暴雨午夜，${parentCall(p.b)}捂著深可見骨的刀傷踉蹌歸家。${parentCall(p.a)}雙手顫抖著穿針引線，邊落淚邊顫聲斥罵，卻捨不得停下手上救治。`;
    },
    options: (s) => {
      const p = resolvePair(s, CAREGIVER_GROUP, FIGHTER_LAW_GROUP);
      const a = parentCall(p.a);
      const b = parentCall(p.b);
      return [
        {
          id: 'learn_dressing_wounds',
          label: '跪在燭旁遞藥學縫傷，立誓守護這個家',
          hint: '習醫護親，增仁心醫理悟性',
          isDefault: true,
          resolve: () => ({
            text: `你穩穩托住油燈，看${a}一針一線合攏血口，牢記每一味止血草藥。${b}摸著你的頭苦笑，滿屋藥香竟壓過血腥。`,
            morality: 16,
            comprehension: 8,
            health: 6,
            addTags: ['通曉醫理', '赤子仁心'],
            addTracks: { craft: 2, karma: 2 },
          }),
        },
        {
          id: 'train_in_rain_blade',
          label: '拾起帶血長刀衝入雨中練到天明，誓作家人盾牌',
          hint: '冒雨苦練，傷體大進武藝',
          resolve: () => ({
            text: `你在瓢潑大雨中揮刀劈水至力竭，掌心磨出血泡。晨光微露時，${b}帶傷起身指點招式，${a}默默遞來熱薑湯。`,
            health: -8,
            unlockMartial: true,
            skills: { sword: 10, palm: 8, neigong: 6 },
            morality: 10,
            addTags: ['俠義肝膽'],
            addTracks: { martial: 2, karma: 1 },
          }),
        },
        {
          id: 'slash_rival_stables',
          label: '趁夜摸進仇家馬廄放火斷馬腳，替親出這口惡氣',
          hint: '夜襲報復，增輕功奇門結仇',
          resolve: () => ({
            text: '火光沖天而起，你趁亂割斷馬索遁入雨幕，次日仇家雞飛狗跳。歸家洗去煙灰，你卻隱隱感到血債才剛開頭。',
            unlockMartial: true,
            skills: { qinggong: 10, qimen: 6 },
            morality: -12,
            fame: 8,
            addTags: ['背負血仇'],
            addTracks: { martial: 1, intrigue: 2 },
          }),
        },
      ];
    },
  },
];
