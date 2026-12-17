import { getParentByBg, randInt } from '../eventRunner';
import type { GameState, MainEventDef } from '../types';

interface OriginParentRef {
  role: string;
  name: string;
  alive: boolean;
  ref: string;
}

function getOriginParent(s: GameState, bg: string): OriginParentRef {
  const fatherMatch = s.character.father.backgroundId === bg;
  const motherMatch = s.character.mother.backgroundId === bg;
  if (fatherMatch && motherMatch) {
    if (!s.fatherAlive && s.motherAlive) {
      const role = '母親';
      const name = s.character.mother.name;
      return { role, name, alive: true, ref: `${role}${name}` };
    }
    const role = '父親';
    const name = s.character.father.name;
    const alive = s.fatherAlive;
    return { role, name, alive, ref: alive ? `${role}${name}` : `昔日${role}${name}` };
  }
  if (fatherMatch) {
    const role = '父親';
    const name = s.character.father.name;
    const alive = s.fatherAlive;
    return { role, name, alive, ref: alive ? `${role}${name}` : `昔日${role}${name}` };
  }
  if (motherMatch) {
    const role = '母親';
    const name = s.character.mother.name;
    const alive = s.motherAlive;
    return { role, name, alive, ref: alive ? `${role}${name}` : `昔日${role}${name}` };
  }
  return { role: '家中長輩', name: '', alive: false, ref: '昔日家中長輩' };
}

// 江湖豪俠、綠林、用毒、魔門與隱世五大出身三幕長線（5 線 × 3 幕 = 15 事件）
export const PARENT_ARC_JIANGHU_DARK: MainEventDef[] = [
  // =========================================================================
  // 1. hero（江湖大俠／江湖女俠）—— 俠名之債
  // =========================================================================
  {
    id: 'pstory_hero_1',
    title: '盛名之下・木撥浪鼓',
    weight: 13,
    focusTags: ['jianghu', 'cultivate'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['hero'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['hero']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `坊間皆讚${who}行俠仗義，深夜你卻撞見親人枯坐燈下，撫著一只褪色孩童木撥浪鼓，久久不敢丟棄。`;
    },
    options: [
      {
        id: 'hero_1_ask_story',
        label: '靜坐身旁低聲發問，記下木鼓背後的舊事',
        hint: '窺見俠名暗影，增悟性俠氣內功',
        resolve: () => ({
          text: '親人良久嘆息，說起當年一役曾誤傷無辜人家，卻沒說清姓氏。你默默記下這只木鼓，心頭頓覺俠名沉重。',
          comprehension: 8,
          morality: 10,
          fame: 4,
          skills: { neigong: 4 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2 },
          addFlags: ['pstory_hero_1'],
        }),
      },
      {
        id: 'hero_1_hide_rattle',
        label: '悄悄替親人收起木鼓，替其瞞住外人耳目',
        hint: '守住家門清譽，增城府與機緣',
        isDefault: true,
        resolve: () => ({
          text: '你不動聲色取布包好木鼓鎖入櫃底。往後聽人歌頌親人俠名，你只淡笑不語，眼底卻比同齡人多了幾分沉靜。',
          comprehension: 6,
          fortune: 6,
          morality: -8,
          fame: 8,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'hero_1_burn_rattle',
        label: '勸親人焚去舊物，莫讓往事拖累眼前盛名',
        hint: '斷捨舊愧得銀劍，心性轉冷',
        resolve: () => ({
          text: '火舌吞沒木鼓那刻，親人別過臉去，卻塞給你一袋盤纏囑你闖蕩江湖。你明白盛名從來容不得半點軟弱。',
          silver: randInt(90, 150),
          morality: -12,
          fame: 10,
          skills: { sword: 5 },
          unlockMartial: true,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 1, martial: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_hero_2',
    title: '攔路冷劍・舊戰冤魂',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_hero_1'],
      minFlagAgeGap: { flag: 'pstory_hero_1', years: 6 },
      martialUnlocked: true,
      minMartial: 55,
    },
    description: (s) => {
      const p = getOriginParent(s, 'hero');
      return `荒橋暮色裡，一名冷眼少俠橫劍攔路，腰懸殘破木鼓——當年${p.ref}最負盛名的一戰，竟誤殺了他生父！`;
    },
    options: [
      {
        id: 'hero_2_pay_amends',
        label: '當場散財厚恤並下拜賠罪，求以銀兩化解',
        hint: '破財折名求和，換得片刻安寧',
        isDefault: true,
        resolve: (s) => ({
          text: '你傾囊奉上厚銀並深深一揖，少俠冷笑揮劍斬斷木鼓繫繩，留下一句「俠名原是銀子買的」轉身沒入暮色。',
          silver: -Math.min(s.silver, 240),
          morality: 6,
          fame: -12,
          comprehension: 8,
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'hero_2_disarm_force',
        label: '先發制人震飛其佩劍，斥其莫污親人清名',
        hint: '強勢退敵揚名，劍內漲損心性',
        resolve: () => ({
          text: '你搶先出手十招震落對方長劍，逼退來人保住家門威名。只是橋面那只斷裂木鼓，總令你收劍時心緒難平。',
          health: -10,
          morality: -14,
          fame: 14,
          skills: { sword: 12, neigong: 6 },
          unlockMartial: true,
          addTags: ['好勇鬥狠'],
          addTracks: { martial: 2 },
        }),
      },
      {
        id: 'hero_2_accept_duel',
        label: '報出真名接下戰帖，約他查清舊案再決生死',
        hint: '直面血債負傷，劍內心性俱進',
        resolve: () => ({
          text: '你硬接三招試探，肩頭見血仍朗聲應下日後了斷！少俠眼神微震，收劍約你他日秋雨荒亭見分曉。',
          health: -12,
          morality: 12,
          fame: 10,
          comprehension: 8,
          skills: { sword: 10, neigong: 8 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { martial: 2, karma: 2 },
          addFlags: ['pstory_hero_2'],
        }),
      },
    ],
  },
  {
    id: 'pstory_hero_3',
    title: '秋雨了債・俠骨真偽',
    weight: 105,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_hero_2'],
      minFlagAgeGap: { flag: 'pstory_hero_2', years: 6 },
      minMartial: 115,
    },
    description: (s) => {
      const p = getOriginParent(s, 'hero');
      return `秋雨漫過荒亭，冷眼少俠按劍久候，聲稱今日非要拿${p.ref}傳人之血，祭奠亡父十年冤魂！`;
    },
    options: [
      {
        id: 'hero_3_take_three_strikes',
        label: '棄劍受他三擊不還手，以己血債抵父輩錯',
        hint: '重創洗冤，大漲仁心心性俠名',
        resolve: () => ({
          text: '三劍過後你滿身染血仍巍然不動，少俠長劍落地、掩面泣別。從此江湖盛傳你真俠無偽，仁心照徹風雨。',
          health: -22,
          morality: 28,
          fame: 24,
          addTags: ['赤子仁心'],
          addTracks: { karma: 4 },
        }),
      },
      {
        id: 'hero_3_defeat_and_clear',
        label: '亮劍堂堂擊敗對方，立誓為其父平反昭雪',
        hint: '力壓對手，劍內大進並揚正名',
        isDefault: true,
        resolve: () => ({
          text: '雨幕中劍光翻飛，你以堂皇正劍壓制對方而不傷其命，當眾立誓重查舊案還其家清白，劍道與俠名雙雙大成！',
          health: -10,
          morality: 16,
          fame: 20,
          skills: { sword: 14, neigong: 10 },
          unlockMartial: true,
          addTracks: { martial: 3, karma: 2 },
        }),
      },
      {
        id: 'hero_3_silence_witness',
        label: '趁雨夜痛下殺手滅口，誓死保住家門盛名',
        hint: '狠手奪銀保名，損德背負血仇',
        resolve: () => ({
          text: '荒亭血水隨雨流入泥溝，你搜走他身上盤纏並毀去舊證。親人俠名從此完美無瑕，唯你夢裡日夜劍聲不絕。',
          morality: -24,
          silver: 500,
          fame: 10,
          addTags: ['背負血仇'],
          addTracks: { intrigue: 3 },
        }),
      },
    ],
  },

  // =========================================================================
  // 2. bandit（綠林好漢／山寨女匪）—— 黑旗舊部
  // =========================================================================
  {
    id: 'pstory_bandit_1',
    title: '烈酒舊傷・黑旗山名',
    weight: 13,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['bandit'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['bandit']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `破院裡${who}與兩名刀疤山寨舊友痛飲，醉笑拍你肩頭：「世道若爛透了，老山頭還認你名字！」`;
    },
    options: [
      {
        id: 'bandit_1_drink_contacts',
        label: '連敬三碗烈酒，打聽山道暗號與江湖門路',
        hint: '結交綠林舊部，得銀人脈拳掌',
        isDefault: true,
        resolve: () => ({
          text: '兩名悍漢大笑教你幾句山林切口，還塞來一把碎銀作見面禮。你年紀雖輕，三教九流的門道卻已摸清幾分。',
          silver: randInt(70, 120),
          morality: -8,
          fame: 4,
          skills: { palm: 5 },
          unlockMartial: true,
          addTags: ['四海人脈'],
          addTracks: { intrigue: 1, commerce: 1 },
        }),
      },
      {
        id: 'bandit_1_spar_iron_bone',
        label: '接過舊黑旗角，請兩位叔伯拆招練硬功',
        hint: '熬痛練骨，得硬骨拳掌輕功',
        resolve: () => ({
          text: '兩名老漢見你眼神帶狠，大喜按你紮馬對練至深夜，臨別把半角黑旗留給你，誇你天生是扛事的硬骨頭！',
          health: -6,
          morality: -6,
          skills: { palm: 6, qinggong: 4 },
          unlockMartial: true,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 2 },
          addFlags: ['pstory_bandit_1'],
        }),
      },
      {
        id: 'bandit_1_refuse_outlaw',
        label: '冷臉勸酒客散去，直言不想再沾綠林是非',
        hint: '劃清草莽界線，心性清明增名',
        resolve: () => ({
          text: '兩名刀疤漢一愣，隨即大笑起身拱手道「孩子有志氣」。親人望著你離去的背影沉默良久，卻也沒再多勸。',
          morality: 14,
          fame: 8,
          comprehension: 6,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2 },
        }),
      },
    ],
  },
  {
    id: 'pstory_bandit_2',
    title: '夜馬求援・黑山圍剿',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_bandit_1'],
      minFlagAgeGap: { flag: 'pstory_bandit_1', years: 6 },
      martialUnlocked: true,
      minMartial: 45,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'bandit');
      return `深夜血馬撞開客店，信使捧著${p.ref}舊日黑旗跪喊：貪官領縣兵合圍老山寨，舊部危在旦夕！`;
    },
    options: [
      {
        id: 'bandit_2_ride_aid',
        label: '抄起兵刃跨馬夜奔，親赴黑山口接應舊部',
        hint: '連夜馳援負傷，大漲掌輕人脈',
        resolve: () => ({
          text: '你冒雨殺透縣兵外圍哨卡，負傷衝上山寨與殘部匯合！眾漢子見你亮出黑旗熱血沸騰，誓要與你共闖生死關！',
          health: -14,
          morality: 10,
          fame: 12,
          skills: { palm: 10, qinggong: 8 },
          unlockMartial: true,
          addTags: ['四海人脈'],
          addTracks: { martial: 2, karma: 2 },
          addFlags: ['pstory_bandit_2'],
        }),
      },
      {
        id: 'bandit_2_bribe_escape',
        label: '暗中擲銀買通縣兵糧官，悄悄放開逃路',
        hint: '破財救人保身，增悟性與城府',
        resolve: (s) => ({
          text: '你連夜打點官倉頭目故意漏守北隘，讓半數山寨兄弟趁亂遁走。既未沾身官司，又算對得起當年的酒情。',
          silver: -Math.min(s.silver, 260),
          morality: 6,
          comprehension: 10,
          fame: 6,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, commerce: 1 },
        }),
      },
      {
        id: 'bandit_2_sell_messenger',
        label: '將信使交予官府領賞，徹底撇清綠林關係',
        hint: '出賣舊部得重銀，損德染惡名',
        isDefault: true,
        resolve: () => ({
          text: '你反手制住信使送往縣衙領了懸賞銀票。從此官道上再無人敢把你當匪類，只是暗巷總傳來冷冽唾聲。',
          silver: randInt(320, 460),
          morality: -20,
          fame: -14,
          skills: { palm: 8 },
          unlockMartial: true,
          addTags: ['視財如命'],
          addTracks: { commerce: 2, intrigue: 2 },
        }),
      },
    ],
  },
  {
    id: 'pstory_bandit_3',
    title: '隘口決戰・招安或反旗',
    weight: 105,
    focusTags: ['martial', 'jianghu', 'wealth'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_bandit_2'],
      minFlagAgeGap: { flag: 'pstory_bandit_2', years: 6 },
      minMartial: 100,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'bandit');
      return `官軍大陣壓境黑山隘口，火把連天！${p.ref}留下的百餘黑旗死士齊望著你，等一句招安、血戰或散夥！`;
    },
    options: [
      {
        id: 'bandit_3_amnesty_guards',
        label: '隻身入營周旋談判，替眾兄弟換來合法鏢行',
        hint: '化匪為正，大漲名望心性人脈',
        isDefault: true,
        resolve: () => ({
          text: '你憑威名與鐵證逼退貪官、促成朝廷招安，讓黑旗舊部改掛官准護商旗號，江湖官場無不敬你義薄雲天！',
          fame: 26,
          morality: 22,
          comprehension: 10,
          addTags: ['四海人脈'],
          addTracks: { karma: 3, intrigue: 2 },
        }),
      },
      {
        id: 'bandit_3_blazing_breakout',
        label: '點燃狼煙率眾浴血突圍，重立黑旗據守山林',
        hint: '血戰奪銀損德，掌輕大幅暴漲',
        resolve: () => ({
          text: '你一馬當先殺破官軍中陣、劫下軍資銀車衝入深山！黑旗再揚百里，拳風身法經此一役臻至化境。',
          health: -14,
          skills: { palm: 14, qinggong: 10 },
          unlockMartial: true,
          silver: 850,
          morality: -16,
          fame: 14,
          addTracks: { martial: 4, commerce: 2 },
        }),
      },
      {
        id: 'bandit_3_betray_pass',
        label: '暗開隘口放官軍入寨，獨吞厚賞與滿山財貨',
        hint: '背義換巨銀城府，心性大墜',
        resolve: () => ({
          text: '隘口火光衝天，你冷眼看著舊部潰散，袖中卻多了朝廷重賞與千兩銀票。從此無人敢輕視你的毒辣手段。',
          silver: 1000,
          morality: -26,
          fame: -16,
          addTags: ['深沉城府'],
          addTracks: { commerce: 3, intrigue: 3 },
        }),
      },
    ],
  },

  // =========================================================================
  // 3. poisoner（用毒奇人／苗疆蠱女）—— 母蠱之約
  // =========================================================================
  {
    id: 'pstory_poisoner_1',
    title: '銀蚣飲露・苗寨舊約',
    weight: 13,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['poisoner'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['poisoner']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `晨霧未散，${who}以指尖朝露餵養寸長銀蚣，低聲告誡你：「苗疆長老從不會忘記逃離聖壇的弟子。」`;
    },
    options: [
      {
        id: 'poisoner_1_study_antidote',
        label: '翻閱藥簍苦學解毒方，只求救人不受制',
        hint: '精研醫理仁心，增悟性與奇門',
        resolve: () => ({
          text: '你避開劇毒不碰，專挑解毒草藥苦記性味。親人雖嘆你心太善，卻仍傾囊相授配藥心法。',
          comprehension: 8,
          morality: 14,
          skills: { qimen: 5 },
          unlockMartial: true,
          addTags: ['通曉醫理'],
          addTracks: { craft: 2, karma: 1 },
        }),
      },
      {
        id: 'poisoner_1_build_immunity',
        label: '細記銀蚣習性與避毒訣，暗煉抗毒體質',
        hint: '試毒微傷，得百毒不侵奇內',
        isDefault: true,
        resolve: () => ({
          text: '你咬牙試服微毒草汁配合吐納，數月後寒熱不侵，連親人見了都驚嘆你竟天生適合這門詭譎傳承。',
          health: -6,
          morality: -6,
          skills: { qimen: 6, neigong: 4 },
          unlockMartial: true,
          addTags: ['百毒不侵'],
          addTracks: { craft: 2 },
        }),
      },
      {
        id: 'poisoner_1_blood_pact',
        label: '以指血試蠱問清苗寨淵源，願代親人承約',
        hint: '承接毒脈微傷，奇門悟性並進',
        resolve: () => ({
          text: '一滴指血引得銀蚣繞腕不傷，親人震驚之下將苗疆秘紋圖樣託付於你。你知道這場血約遲早要由你親手了結。',
          health: -6,
          morality: -8,
          comprehension: 6,
          skills: { qimen: 8 },
          unlockMartial: true,
          addTags: ['百毒不侵'],
          addTracks: { craft: 2, intrigue: 1 },
          addFlags: ['pstory_poisoner_1'],
        }),
      },
    ],
  },
  {
    id: 'pstory_poisoner_2',
    title: '夜笛尋香・聖壇追使',
    weight: 75,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_poisoner_1'],
      minFlagAgeGap: { flag: 'pstory_poisoner_1', years: 6 },
      forbidsTags: ['出家僧人'],
      custom: (s) =>
        s.skills.qimen >= 20 ||
        s.tags.includes('百毒不侵') ||
        s.tags.includes('通曉醫理'),
    },
    description: (s) => {
      const p = getOriginParent(s, 'poisoner');
      return `荒林夜霧忽起異香，苗疆聖壇使者循味而至，冷聲逼你交還${p.ref}帶走的禁毒秘術，否則赴五毒試煉！`;
    },
    options: [
      {
        id: 'poisoner_2_smoke_escape',
        label: '施放迷煙奇藥甩開追使，隱跡避其鋒芒',
        hint: '脫身保平安，奇門輕功並進',
        isDefault: true,
        resolve: () => ({
          text: '你連拋三枚自製煙丸擾亂毒蟲嗅覺，連夜遁出百里。雖免了一場血禍，往後行路卻須時時提防暗箭。',
          comprehension: 6,
          fame: -6,
          skills: { qimen: 10, qinggong: 8 },
          unlockMartial: true,
          addTracks: { craft: 2, intrigue: 1 },
        }),
      },
      {
        id: 'poisoner_2_accept_trial',
        label: '當面硬解使者三道奇毒，接下聖壇五毒試煉',
        hint: '硬抗劇毒負傷，大漲奇內悟性',
        resolve: () => ({
          text: '你咬牙逼出臂上黑血反制使者銀蛇！使者色變拋下骨牌，冷言他日苗疆聖壇開鼎，看你能否活著走出五毒陣！',
          health: -14,
          comprehension: 10,
          fame: 10,
          skills: { qimen: 14, neigong: 6 },
          unlockMartial: true,
          addTags: ['逆運硬骨'],
          addTracks: { craft: 3, martial: 1 },
          addFlags: ['pstory_poisoner_2'],
        }),
      },
      {
        id: 'poisoner_2_steal_pouch',
        label: '偽稱願交秘術套近乎，趁夜反手偷走毒囊',
        hint: '巧計奪銀與藥囊，損德增城府',
        resolve: (s) => ({
          text: '你佯裝順從備酒款待，趁使者鬆懈一舉點倒搜走財貨與「雙面藥囊」遠遁，手段之狠連毒門也為之側目。',
          silver: randInt(240, 380),
          morality: -16,
          skills: { qimen: 12 },
          unlockMartial: true,
          addItems: s.items.includes('雙面藥囊') ? undefined : ['雙面藥囊'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, craft: 2 },
        }),
      },
    ],
  },
  {
    id: 'pstory_poisoner_3',
    title: '五毒聖壇・母蠱了約',
    weight: 105,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_poisoner_2'],
      minFlagAgeGap: { flag: 'pstory_poisoner_2', years: 6 },
      forbidsTags: ['出家僧人'],
      custom: (s) => s.skills.qimen >= 40 || s.tags.includes('百毒不侵'),
    },
    description: (s) => {
      const p = getOriginParent(s, 'poisoner');
      return `苗疆石壇毒煙翻湧，五位長老圍坐黑鼎，命你了斷${p.ref}當年的背誓舊債——入鼎試命，或交出毒脈！`;
    },
    options: [
      {
        id: 'poisoner_3_cauldron_master',
        label: '縱身入五毒鼎熬過七刻，以平輩之尊震服群老',
        hint: '重創煉蠱，暴漲奇內奪噬魂蠱盅',
        resolve: (s) => ({
          text: '毒霧蝕骨如焚，你卻憑驚人內息反噬鼎中群蟲！五位長老震駭俯首，親奉「噬魂蠱盅」，從此苗疆認你為尊！',
          health: -18,
          skills: { qimen: 16, neigong: 10 },
          unlockMartial: true,
          fame: 18,
          addItems: s.items.includes('噬魂蠱盅') ? undefined : ['噬魂蠱盅'],
          addTags: ['百毒不侵'],
          addTracks: { craft: 4, martial: 2 },
        }),
      },
      {
        id: 'poisoner_3_universal_antidote',
        label: '當場煉出百蠱同解靈方，以醫道終結世代恩怨',
        hint: '化毒為醫，大漲心性悟性得藥囊',
        resolve: (s) => ({
          text: '一碗清藥竟解盡聖壇百年積毒，眾長老嘆服之下銷毀追殺令，贈你「雙面藥囊」，一脈舊恨就此煙消雲散。',
          morality: 24,
          comprehension: 18,
          fame: 16,
          addItems: s.items.includes('雙面藥囊') ? undefined : ['雙面藥囊'],
          addTags: ['通曉醫理'],
          addTracks: { craft: 3, karma: 3 },
        }),
      },
      {
        id: 'poisoner_3_poison_elders',
        label: '搶先在長老茶盞落無色奇毒，反客為主奪庫藏',
        hint: '毒倒眾老奪銀精奇門，大損心性',
        isDefault: true,
        resolve: () => ({
          text: '聖壇諸老剛舉盞便全身僵麻，你冷笑搜刮壇中重銀與禁方揚長而去。苗疆自此聞你名號色變，再不敢言追討！',
          morality: -24,
          skills: { qimen: 22 },
          unlockMartial: true,
          silver: 600,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 3, craft: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // 4. cultist（魔門中人／邪道妖女）—— 血印宿命
  // =========================================================================
  {
    id: 'pstory_cultist_1',
    title: '耳後血蓮・魔門秘契',
    weight: 13,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['cultist'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['cultist']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `沐浴對鏡時，你驚覺耳後浮出一朵淡紅蓮印。${who}神色驟沉，低語此印牽連魔門古契，命你切莫示人！`;
    },
    options: [
      {
        id: 'cultist_1_awaken_mark',
        label: '靜心催動氣血感應血蓮，暗探魔門秘契來歷',
        hint: '引動陰脈微傷，得魔氣與內功',
        resolve: () => ({
          text: '氣血撞上耳後紅蓮竟如冰火翻湧，親人急忙運功壓下，低嘆你終究逃不過魔門宿命，只得傳你護心秘訣。',
          health: -6,
          morality: -10,
          comprehension: 6,
          skills: { neigong: 8 },
          unlockMartial: true,
          addTags: ['魔氣入體'],
          addTracks: { martial: 2, intrigue: 1 },
          addFlags: ['pstory_cultist_1'],
        }),
      },
      {
        id: 'cultist_1_scorch_mark',
        label: '咬牙以烈酒熱針炙淡紅印，誓不向邪門低頭',
        hint: '忍痛灼印，大增心性與硬骨',
        resolve: () => ({
          text: '你強忍灼膚劇痛不吭一聲，雖未能徹底抹去蓮印，卻在親人震動的目光中煉出一身不屈傲骨。',
          health: -10,
          morality: 14,
          skills: { neigong: 5 },
          unlockMartial: true,
          addTags: ['逆運硬骨'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'cultist_1_hide_mark',
        label: '蓄髮遮住耳後印記，悄悄打聽魔門派系暗流',
        hint: '韜光養晦，增悟性機緣偏城府',
        isDefault: true,
        resolve: () => ({
          text: '你從此垂髮遮耳不露半點異狀，暗地裡卻留心江湖邪派傳聞，小小年紀便學會將鋒芒藏於袖底。',
          comprehension: 8,
          fortune: 6,
          morality: -6,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
        }),
      },
    ],
  },
  {
    id: 'pstory_cultist_2',
    title: '黑袍跪迎・少主或祭品',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_cultist_1'],
      minFlagAgeGap: { flag: 'pstory_cultist_1', years: 6 },
      martialUnlocked: true,
      minMartial: 50,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'cultist');
      return `魔門內亂血雨腥風，三名黑袍長老攔路齊跪，指你耳後血蓮繼承${p.ref}血契——非登尊位，便是祭品！`;
    },
    options: [
      {
        id: 'cultist_2_slay_and_flee',
        label: '反手擊殺領頭黑袍突圍遠遁，徹底遠離魔門',
        hint: '殺敵脫身負傷，揚正名精輕內',
        resolve: () => ({
          text: '你驟然發難擊斃領頭長老殺出夜林，魔門眾徒一時膽寒不敢追擊。你雖脫離是非渦心，耳後血蓮卻隱隱發燙。',
          health: -14,
          morality: 16,
          fame: 14,
          skills: { neigong: 10, qinggong: 8 },
          unlockMartial: true,
          addTracks: { martial: 2, karma: 2 },
        }),
      },
      {
        id: 'cultist_2_take_bribe',
        label: '收下長老奉上的投誠重銀，卻敷衍拖延不赴約',
        hint: '詐得重銀與城府，損德微跌名',
        isDefault: true,
        resolve: () => ({
          text: '你假作應承先捲走三名長老的軍資銀票，轉身便遁入他省消聲匿跡，留得魔門兩派互相猜忌不休。',
          silver: randInt(340, 480),
          morality: -14,
          fame: -8,
          comprehension: 8,
          addTags: ['深沉城府'],
          addTracks: { commerce: 2, intrigue: 2 },
        }),
      },
      {
        id: 'cultist_2_accept_altar',
        label: '冷笑收下血壇邀帖，親赴總壇看看誰是獵物',
        hint: '硬闖魔渦微傷，暴漲內功輕功',
        resolve: () => ({
          text: '你指尖燃起陰寒內勁震退眾長老，冷聲應下血壇之約！三名黑袍驚懼叩首，你亦從交鋒中窺得魔門心法奧秘。',
          health: -10,
          morality: -8,
          fame: 10,
          skills: { neigong: 12, qinggong: 8 },
          unlockMartial: true,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 3, intrigue: 1 },
          addFlags: ['pstory_cultist_2'],
        }),
      },
    ],
  },
  {
    id: 'pstory_cultist_3',
    title: '血壇之夜・破印登尊',
    weight: 105,
    focusTags: ['martial', 'jianghu', 'wealth'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_cultist_2'],
      minFlagAgeGap: { flag: 'pstory_cultist_2', years: 6 },
      minMartial: 110,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'cultist');
      return `殘月照徹魔門血壇，兩派高手刀兵相向，齊望著身負${p.ref}血印的你——毀壇斷命、登位號令，皆在一念！`;
    },
    options: [
      {
        id: 'cultist_3_shatter_altar',
        label: '傾盡內力震碎血壇並炙滅蓮印，徹底斬斷魔緣',
        hint: '重傷破印，大漲心性名望與內功',
        isDefault: true,
        resolve: () => ({
          text: '血壇在驚雷般的掌勁中轟然崩裂，耳後蓮印化作青煙消散！正道聞訊無不敬服，你自此氣海清明、一身坦蕩。',
          health: -20,
          morality: 26,
          fame: 24,
          skills: { neigong: 20 },
          unlockMartial: true,
          removeTags: ['魔氣入體'],
          addTracks: { martial: 3, karma: 3 },
        }),
      },
      {
        id: 'cultist_3_seize_throne',
        label: '踏血登壇鎮壓兩派長老，執掌魔門暗影鐵軍',
        hint: '登尊奪白骨令重銀，內輕大漲',
        resolve: (s) => ({
          text: '你雷霆出手震懾全場，奪下「玄陰白骨令」與教中重金，群魔伏地稱尊！從此黑白兩道無不忌憚你的威勢。',
          skills: { neigong: 14, qinggong: 12 },
          unlockMartial: true,
          addItems: s.items.includes('玄陰白骨令') ? undefined : ['玄陰白骨令'],
          morality: -22,
          silver: 750,
          fame: 14,
          addTracks: { martial: 3, intrigue: 3 },
        }),
      },
      {
        id: 'cultist_3_loot_treasury',
        label: '暗挑兩派死鬥至兩敗俱傷，獨捲總壇金庫遁去',
        hint: '坐收漁利得巨金，大增悟性城府',
        resolve: () => ({
          text: '你三言兩語引爆兩派火併，趁血光蔽月之際搬空總壇千年密庫揚長而去，留下一地焦土與滿江湖驚嘆。',
          silver: 1100,
          comprehension: 16,
          morality: -14,
          addTags: ['深沉城府'],
          addTracks: { commerce: 4, intrigue: 3 },
        }),
      },
    ],
  },

  // =========================================================================
  // 5. hermit（隱世高人／谷中隱士）—— 封劍之約
  // =========================================================================
  {
    id: 'pstory_hermit_1',
    title: '寒雁過谷・封劍舊話',
    weight: 13,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['hermit'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['hermit']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `秋風捲葉，${who}負手望著孤雁掠過山谷，輕嘆當年封劍歸隱，只因雪嶺之上有一位舊敵始終未曾赴約。`;
    },
    options: [
      {
        id: 'hermit_1_listen_wind',
        label: '聽風觀雁靜悟谷中劍氣，不問紅塵勝負得失',
        hint: '靜修靈覺心性，增悟性與內功',
        resolve: () => ({
          text: '你閉目聆聽松濤雁鳴，竟覺天地氣機與呼吸暗合。親人含笑點頭，傳你一段吐納心訣，教你在山谷涵養靈氣。',
          comprehension: 8,
          morality: 12,
          skills: { neigong: 6 },
          unlockMartial: true,
          addTags: ['山野靈覺'],
          addTracks: { martial: 1, karma: 1 },
        }),
      },
      {
        id: 'hermit_1_trace_blade',
        label: '追問雪嶺舊敵招式，折枝臨摹親人殘劍',
        hint: '痴心問劍，大增悟性劍內與執念',
        resolve: () => ({
          text: '親人神色微動，折下枯竹隨手劃出三道凌厲空痕。你日夜揣摩那股寂寥劍意，心底悄然生出問鼎絕巔之念。',
          comprehension: 10,
          morality: -4,
          skills: { sword: 7, neigong: 3 },
          unlockMartial: true,
          addTags: ['孤僻執念'],
          addTracks: { martial: 2 },
          addFlags: ['pstory_hermit_1'],
        }),
      },
      {
        id: 'hermit_1_tend_valley',
        label: '勸親人放下舊怨安享清幽，細心照料山居',
        hint: '孝親養生，增健康心性與福緣',
        isDefault: true,
        resolve: () => ({
          text: '你烹泉煮茶替親人暖去舊寒，親人釋然長笑，將半生採藥養氣心得盡數相授，山谷歲月愈發安寧溫潤。',
          health: 8,
          morality: 14,
          fortune: 8,
          addTags: ['山野靈覺'],
          addTracks: { karma: 2 },
        }),
      },
    ],
  },
  {
    id: 'pstory_hermit_2',
    title: '霜髮下山・雪嶺問劍',
    weight: 75,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_hermit_1'],
      minFlagAgeGap: { flag: 'pstory_hermit_1', years: 6 },
      martialUnlocked: true,
      minMartial: 55,
      minComprehension: 45,
    },
    description: (s) => {
      const p = getOriginParent(s, 'hermit');
      return `飛雪古道上，霜髮絕頂宗師踏雲而來，點名尋${p.ref}赴當年劍約——瞥見你起手架勢，雙目驟然大亮！`;
    },
    options: [
      {
        id: 'hermit_2_meet_finger_sword',
        label: '凝神接住宗師三記指劍試探，應下雲巔之約',
        hint: '硬接絕學微傷，暴漲劍內悟性',
        resolve: () => ({
          text: '三道無形指風擦肩掠過，你以親人殘勢穩穩化開！霜髮宗師大笑拂袖，約你數年後登臨雲巔續完那場未竟之戰！',
          health: -12,
          comprehension: 12,
          fame: 14,
          skills: { sword: 14, neigong: 8 },
          unlockMartial: true,
          addTags: ['天生劍心'],
          addTracks: { martial: 3 },
          addFlags: ['pstory_hermit_2'],
        }),
      },
      {
        id: 'hermit_2_offer_tea',
        label: '謙辭盛名奉上山泉清茶，只討教武學真解',
        hint: '以禮請益，增悟性心性與內功',
        isDefault: true,
        resolve: () => ({
          text: '霜髮宗師飲罷清茶嘆息而笑，隨口點破你周身三處行氣滯點便負手返山。雖未赴戰，你卻如撥雲見日。',
          comprehension: 14,
          morality: 12,
          health: 6,
          skills: { neigong: 12 },
          unlockMartial: true,
          addTracks: { martial: 2, karma: 1 },
        }),
      },
      {
        id: 'hermit_2_memorize_steps',
        label: '趁宗師演練起手式暗記步法，隨即施輕功遠去',
        hint: '偷師脫身，大進輕功機緣略損德',
        resolve: () => ({
          text: '你記下他雪中踏步的玄妙軌跡便借霧遠遁。宗師望著你的背影啞然失笑，未加追攔，你卻已得三分絕世身法。',
          morality: -8,
          fortune: 10,
          comprehension: 8,
          skills: { qinggong: 14 },
          unlockMartial: true,
          addTracks: { martial: 2, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_hermit_3',
    title: '雲巔劍會・一諾百年',
    weight: 105,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_hermit_2'],
      minFlagAgeGap: { flag: 'pstory_hermit_2', years: 6 },
      minMartial: 125,
      minComprehension: 60,
    },
    description: (s) => {
      const p = getOriginParent(s, 'hermit');
      return `萬丈雲海翻湧，霜髮宗師橫劍獨立石崖，靜候${p.ref}後人登峰——半生封劍之約，今日終將落幕！`;
    },
    options: [
      {
        id: 'hermit_3_duel_for_parent',
        label: '代親人拔劍登崖，與霜髮宗師傾力一戰了約',
        hint: '負傷論劍，劍內悟名真元大漲',
        resolve: () => ({
          text: '百招過後雲開日出，雙劍同鳴而止！宗師撫鬚長笑「不虛此生」，你傷雖未癒，體內真元與劍道卻已脫胎換骨！',
          health: -16,
          skills: { sword: 16, neigong: 12 },
          unlockMartial: true,
          comprehension: 16,
          fame: 26,
          addTags: ['先天真元'],
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'hermit_3_flute_tea_parley',
        label: '於雪崖煮茶吹笛代親致意，令兩代高手釋懷',
        hint: '以茶釋懷，增壽心性悟性得雪蓮',
        isDefault: true,
        resolve: (s) => ({
          text: '笛聲清越散盡半生勝負執念，霜髮宗師含淚收劍，贈你絕壁「千年雪蓮」飄然歸隱，兩家心結從此冰釋。',
          health: 20,
          morality: 22,
          comprehension: 20,
          fame: 14,
          addItems: s.items.includes('千年雪蓮') ? undefined : ['千年雪蓮'],
          addTracks: { karma: 4 },
        }),
      },
      {
        id: 'hermit_3_forge_new_school',
        label: '靜觀宗師未發之劍勢，融匯家學自創一派新宗',
        hint: '旁觀悟道開宗，內輕機緣大漲',
        resolve: () => ({
          text: '你未急著動手，反從他呼吸與劍意間悟破剛柔界限，即席演練一套全新身法心訣，令宗師拍案讚絕！',
          skills: { neigong: 14, qinggong: 10 },
          unlockMartial: true,
          fortune: 16,
          comprehension: 10,
          fame: 16,
          addTracks: { martial: 4, intrigue: 1 },
        }),
      },
    ],
  },
];
