import { getTotalMartial } from '../attributes';
import { pickFreshText, randInt } from '../eventRunner';
import type { MinorEventDef } from '../types';

// 通用屬性／印記／父母背景驅動嘅「次要事件（插曲）」池
// 全部自動發生、唔打斷節奏，但全部都會實質改變屬性！
export const GENERAL_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_wealth_burglar',
    title: '夜賊潛宅',
    triggerLabel: '銀兩 ≥ 1800 兩',
    weight: 14,
    conditions: {
      minAge: 14,
      minSilver: 1800,
      cooldown: 5,
    },
    resolve: (s) => {
      if (getTotalMartial(s.skills) >= 120) {
        return {
          text: '深夜有飛賊潛入偷銀，被你當場擒住，反從賊人身上搜出些許贓銀。',
          silver: randInt(40, 120),
          fame: 4,
        };
      }
      const stolen = Math.min(s.silver, randInt(120, 380));
      return {
        text: `因財帛露白，深夜遭飛賊光顧，失竊 ${stolen} 兩銀子。`,
        silver: -stolen,
      };
    },
  },
  {
    id: 'minor_old_injury_flare',
    title: '舊傷復發',
    triggerLabel: '印記：暗傷纏身',
    weight: 18,
    conditions: {
      requiresTags: ['暗傷纏身'],
      cooldown: 3,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '陰雨連綿，體內舊日暗傷隱隱作痛，氣血頓感不暢。',
        '入秋轉涼，昔年留下的舊創隱痛難安，令你不得不減慢行功。',
      ]),
      health: -randInt(5, 10),
    }),
  },
  {
    id: 'minor_poison_immune',
    title: '毒酒無恙',
    triggerLabel: '印記：百毒不侵',
    weight: 16,
    conditions: {
      requiresTags: ['百毒不侵'],
      minAge: 14,
      cooldown: 6,
    },
    resolve: () => ({
      text: '客棧中有人暗在茶壺下迷藥，你憑百毒不侵之體安然無恙，順手將歹徒交送官府獲賞。',
      silver: randInt(40, 90),
      fame: 5,
      morality: 4,
    }),
  },
  {
    id: 'minor_fame_challenge',
    title: '後輩慕名',
    triggerLabel: '名望 ≥ 40',
    weight: 15,
    conditions: {
      minFame: 40,
      martialUnlocked: true,
      cooldown: 4,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '有少年俠客慕名登門請教招式，你隨手點撥幾句，教學相長之下頗有心得。',
        '城中武館年輕教頭拎著好茶前來討教發勁法門，拆招間反令你悟出兩處新變化。',
      ]),
      skills: { palm: randInt(1, 3), sword: randInt(1, 3) },
      fame: 4,
      silver: randInt(20, 60),
    }),
  },
  {
    id: 'minor_vendetta_ambush',
    title: '暗箭難防',
    triggerLabel: '印記：背負血仇',
    weight: 16,
    conditions: {
      requiresTags: ['背負血仇'],
      cooldown: 5,
    },
    resolve: (s) =>
      getTotalMartial(s.skills) >= 160 || s.skills.qinggong >= 50
        ? {
            text: '仇家派出的殺手在暗巷放冷箭，被你聽風辨位揮袖擋下，反添一段威名。',
            fame: 6,
            skills: { qinggong: 3, qimen: 2 },
          }
        : {
            text: '仇家耳目仍未罷休，你在郊外遭冷箭擦傷肩頭。',
            health: -randInt(8, 15),
          },
  },
  {
    id: 'minor_physician_parent_care',
    title: '慈親配藥',
    triggerLabel: '父母背景：醫道',
    weight: 13,
    conditions: {
      maxAge: 35,
      maxHealth: 85,
      requiresParentBg: ['physician'],
      cooldown: 4,
      custom: (s) =>
        (s.fatherAlive && s.character.father.backgroundId === 'physician') ||
        (s.motherAlive && s.character.mother.backgroundId === 'physician'),
    },
    resolve: (s) => {
      const p =
        s.fatherAlive && s.character.father.backgroundId === 'physician'
          ? { role: '父親', info: s.character.father }
          : { role: '母親', info: s.character.mother };
      return {
        text: `${p.role}${p.info.name}見你面色略倦，親手煎了一副溫補草藥湯給你調理。`,
        health: randInt(6, 12),
      };
    },
  },
  {
    id: 'minor_innkeeper_gossip',
    title: '客棧風聲',
    triggerLabel: '父母背景：客棧',
    weight: 12,
    conditions: {
      maxAge: 30,
      requiresParentBg: ['innkeeper'],
      cooldown: 4,
    },
    resolve: () => ({
      text: '家中客棧南來北往客商雲集，你幫手算帳聽聞不少江湖門道，順手賺了些打賞。',
      silver: randInt(25, 70),
      fame: 2,
    }),
  },
  {
    id: 'minor_high_fortune_find',
    title: '路拾奇珍',
    triggerLabel: '高機緣（≥ 68）',
    weight: 12,
    conditions: {
      minAge: 10,
      minFortune: 68,
      cooldown: 6,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '山行時無意間在石縫裡掘得一株百年何首烏，服下或售出皆是大益。',
        '你在古寺塌牆邊躲雨，竟發現一隻埋藏多年的青銅藥匣，裡頭藏著兩枚溫潤補丹。',
      ]),
      health: 8,
      silver: randInt(60, 140),
    }),
  },
  {
    id: 'minor_high_comprehension_spark',
    title: '觸類旁通',
    triggerLabel: '高悟性（≥ 68）',
    weight: 13,
    conditions: {
      minAge: 12,
      minComprehension: 68,
      martialUnlocked: true,
      cooldown: 5,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你望著簷前落雨與秋風掃葉，忽然靈光一閃，對手中武學招式多了一層領悟。',
        '夜半聽溪水擊石之聲，你心有所感，反覆拆解舊招竟化繁為簡。',
      ]),
      skills: { neigong: randInt(2, 4), sword: randInt(2, 4) },
    }),
  },
  // 11 歲後在世父母羈絆插曲（讓父母喺成年後唔會人間蒸發！）
  {
    id: 'minor_living_parents_letter',
    title: '家書寄平安',
    triggerLabel: '在世父母',
    weight: 13,
    conditions: {
      minAge: 14,
      maxAge: 52,
      cooldown: 9,
      maxTriggersPerLife: 2,
      custom: (s) => s.fatherAlive || s.motherAlive,
    },
    resolve: (s) => {
      const pickFather = s.fatherAlive && (!s.motherAlive || Math.random() < 0.5);
      const role = pickFather ? '父親' : '母親';
      const name = pickFather ? s.character.father.name : s.character.mother.name;
      return {
        text: pickFreshText(s, [
          `${role}${name}託商隊捎來一封家書與幾件親手縫補的冬衣，叮囑你在外切莫逞強、早些報個平安。`,
          `秋風起時收到${role}${name}寄來的家鄉臘味與兩包安神茶葉，字字句句皆是牽掛，令你心頭一暖。`,
        ]),
        health: randInt(5, 9),
        morality: 3,
      };
    },
  },
  {
    id: 'minor_visit_parents_home',
    title: '歸省探雙親',
    triggerLabel: '在世父母',
    weight: 12,
    conditions: {
      minAge: 20,
      maxAge: 55,
      cooldown: 11,
      maxTriggersPerLife: 2,
      custom: (s) => s.fatherAlive || s.motherAlive,
    },
    resolve: (s) => {
      const both = s.fatherAlive && s.motherAlive;
      const who = both
        ? `父親${s.character.father.name}與母親${s.character.mother.name}`
        : s.fatherAlive
          ? `父親${s.character.father.name}`
          : `母親${s.character.mother.name}`;
      const gift = Math.min(s.silver, 30);
      return {
        text: pickFreshText(s, [
          `你抽空回鄉探望${who}，陪著吃了幾頓熱騰騰的家常飯，臨走時悄悄在枕邊留了些補貼銀。`,
          `年關前你提著藥材與點心返家探望${who}，燈火下閒話家常數日，疲憊一掃而空。`,
        ]),
        silver: -gift,
        health: randInt(6, 10),
        morality: 5,
      };
    },
  },
];
