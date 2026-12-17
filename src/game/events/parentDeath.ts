import { randInt } from '../eventRunner';
import type { EventEffect, GameState } from '../types';

export interface PassingParentRef {
  role: '父親' | '母親';
  name: string;
  age: number;
  backgroundId: string;
  backgroundLabel: string;
}

// 20 種父母背景各自嘅獨特「離世遺澤／變故」事件
// 設計比例：大部分為正面遺澤（遺產、傳功、密寶、印記、人脈），少部分（約 22%）為壞事或江湖變故
export function resolveParentDeathEvent(
  state: GameState,
  p: PassingParentRef
): EventEffect {
  const isBadTwist = Math.random() < 0.22;

  switch (p.backgroundId) {
    case 'beggar':
      return isBadTwist
        ? {
            text:
              state.silver >= 350
                ? `${p.role}${p.name}（${p.age}歲）在寒夜裡安然辭世，你散銀替親人辦了場體面喪事，悲痛傷身。`
                : `${p.role}${p.name}（${p.age}歲）在寒夜裡撒手人寰，你變賣身邊僅餘之物草草安葬，悲痛傷身。`,
            health: -10,
            silver: -Math.min(state.silver, 30),
          }
        : state.silver >= 350
          ? {
              text: `${p.role}${p.name}（${p.age}歲）臨終前交給你一塊磨得發亮的舊竹牌，原來早年流落市井結下無數底層善緣，街坊紛紛暗中照拂你。`,
              fortune: randInt(10, 16),
              morality: 8,
            }
          : {
              text: `${p.role}${p.name}（${p.age}歲）臨終前交給你一塊磨得發亮的竹牌，原來半生乞討結下無數底層善緣，街坊乞兒紛紛暗中照拂你。`,
              fortune: randInt(10, 16),
              morality: 8,
              addTags: state.tags.includes('乞兒') ? [] : ['乞兒'],
            };

    case 'peasant':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）積勞成疾過世，治喪掏空了家中積蓄，令你一夜長大。`,
            health: -6,
            silver: -Math.min(state.silver, 50),
            comprehension: 4,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）安詳離世，你在整理舊米缸時竟翻出親人省吃儉用攢下的體己銀與一枚古舊平安扣。`,
            silver: randInt(80, 200),
            fortune: 8,
            morality: 8,
          };

    case 'vendor':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）病逝後，昔日幾家貨行趁機上門討債，奪去不少家資。`,
            silver: -Math.min(state.silver, randInt(80, 220)),
            health: -5,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）過世後留下多年經營的攤檔與一筆私房銀，街坊老客對你多有幫襯。`,
            silver: randInt(160, 360),
            comprehension: 5,
          };

    case 'artisan':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）因長年勞損溘然長逝，手藝未及盡傳，令你黯然神傷。`,
            health: -8,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）辭世前將畢生心血打造的精巧機簧圖譜與暗器匣交託於你。`,
            skills: { qimen: randInt(10, 16) },
            unlockMartial: true,
            silver: randInt(120, 260),
            addTags: ['心靈手巧'],
          };

    case 'innkeeper':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）離世後，客棧遭惡霸強佔壓價盤走，你只保住少許盤纏。`,
            silver: -Math.min(state.silver, randInt(100, 260)),
            morality: -4,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）壽終前將客棧帳房積蓄與一本記滿武林秘聞的舊帳冊交給你，南來北往的江湖客皆念舊情。`,
            silver: randInt(320, 680),
            fortune: 10,
            fame: 8,
          };

    case 'scholar':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）鬱鬱而終，只留下滿室發黃典籍與未還的書債。`,
            silver: -Math.min(state.silver, 100),
            health: -6,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）臨終贈你一箱親筆批註的孤本古籍，你挑燈細讀，頓覺豁然貫通。`,
            comprehension: randInt(12, 18),
            morality: 10,
          };

    case 'physician':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）為試新藥不慎染毒辭世，臨終囑咐你行醫濟世切忌逞強。`,
            health: -8,
            morality: 6,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）彌留之際留下三顆珍藏多年的護心保命丸與祖傳醫經，保你氣血長盛。`,
            health: 20,
            skills: { qimen: 10, neigong: 6 },
            unlockMartial: true,
            removeTags: ['暗傷纏身'],
            addTags: ['通曉醫理'],
          };

    case 'constable':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）緝兇時遭劇盜暗算殉職，兇手逃遁江湖，留下一筆血債。`,
            health: -6,
            addTags: ['背負血仇'],
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）仙逝後，衙門感念其一生忠義，發下豐厚撫卹銀並贈你其生前整理的擒拿點穴手記。`,
            silver: randInt(220, 420),
            skills: { palm: 8, qimen: 8 },
            unlockMartial: true,
            fame: 8,
            morality: 8,
          };

    case 'official':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）捲入朝堂黨爭含冤離世，府邸遭查抄大半，家道中落。`,
            silver: -Math.min(state.silver, randInt(350, 900)),
            health: -8,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）告老善終，留下京城舊部人脈與大筆俸祿遺產。`,
            silver: randInt(500, 1100),
            fame: 14,
            comprehension: 6,
          };

    case 'general':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）戰死沙場馬革裹屍，噩耗傳來令你悲慟吐血，誓要強身報國。`,
            health: -12,
            fame: 10,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）辭世前將百戰兵書、戰陣拳訣與朝廷賞賜的黃金盡數留給你。`,
            silver: randInt(350, 750),
            skills: { palm: 14, neigong: 8 },
            unlockMartial: true,
            fame: 14,
          };

    case 'merchant':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）猝逝後，遠行商船又遇風浪沉沒，族親趁機瓜分家業，銀兩驟減。`,
            silver: -Math.min(state.silver, randInt(400, 1000)),
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）安詳辭世，將半生積累的商號紅利與壓箱銀票盡數交你繼承！`,
            silver: randInt(700, 1500),
            fame: 8,
          };

    case 'escort':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）押鏢途中遭黑道劫殺身亡，鏢局為賠償失鏢耗去不少家財。`,
            silver: -Math.min(state.silver, randInt(120, 300)),
            addTags: ['背負血仇'],
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）過世後，四海鏢局同道感念其重義氣，合贈厚禮並傳你走鏢身法與拳腳。`,
            silver: randInt(220, 480),
            skills: { palm: 10, qinggong: 10 },
            unlockMartial: true,
            fame: 10,
          };

    case 'instructor':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）早年與人比武落下的內傷復發逝世，武館隨之散夥。`,
            health: -6,
            silver: -Math.min(state.silver, 100),
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）臨終前將半生從未外傳的壓箱殺招與樁功心要口授於你。`,
            skills: { palm: 16, neigong: 10 },
            unlockMartial: true,
            fame: 8,
          };

    case 'wanderer':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）醉臥雪夜一病不起，身無長物，只留下一柄斷劍與滿腹江湖滄桑。`,
            health: -8,
            comprehension: 4,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）彌留之際忽然雙目如電，將壓抑半生的一套絕世孤劍秘譜託付給你！`,
            skills: { sword: 18, qinggong: 8 },
            unlockMartial: true,
            comprehension: 6,
          };

    case 'noble_sect':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）離世引發世家內訌，旁支奪權將你排擠出主脈，痛失部分家資。`,
            silver: -Math.min(state.silver, randInt(300, 700)),
            health: -6,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）仙逝後留下世家傳承令牌、上乘劍典與豐厚族產，眾長老對你禮敬有加。`,
            silver: randInt(480, 960),
            skills: { sword: 12, neigong: 12 },
            unlockMartial: true,
            fame: 14,
          };

    case 'hero':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）為救無辜百姓力戰群魔而亡，天下同悲，魔道餘孽亦將仇恨記到你頭上。`,
            health: -8,
            fame: 16,
            morality: 10,
            addTags: ['背負血仇'],
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）臨終運起最後一縷真氣替你打通經脈，並將俠名與佩劍傳承於你，江湖群雄紛紛前來憑弔。`,
            skills: { neigong: 16, sword: 14 },
            unlockMartial: true,
            fame: 22,
            morality: 12,
          };

    case 'bandit':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）遭官兵圍剿陣亡，山寨潰散，你連夜奔逃受了驚嚇與輕傷。`,
            health: -12,
            silver: -Math.min(state.silver, 150),
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）過世前悄悄將山寨密窖藏寶圖與草莽輕功秘訣交給你，助你收穫一筆巨財。`,
            silver: randInt(420, 880),
            skills: { qinggong: 12, palm: 8 },
            unlockMartial: true,
            fortune: 8,
          };

    case 'poisoner':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）反噬於奇蠱毒氣辭世，你收殮遺體時不慎沾染餘毒。`,
            health: state.tags.includes('百毒不侵') ? -2 : -16,
            skills: { qimen: 6 },
            unlockMartial: true,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）臨終將畢生煉就的萬毒錦囊與解毒寶典傳給你，奇門造詣暴漲。`,
            skills: { qimen: 18, neigong: 6 },
            unlockMartial: true,
            addTags: ['百毒不侵'],
          };

    case 'cultist':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）在魔門權鬥中遭暗害身亡，教中仇敵趁機派人追殺你，令你負傷遠遁。`,
            health: -16,
            addTags: ['背負血仇'],
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）臨死前以霸道傳功秘術將半生真氣灌注你體內，魔功瞬間大成！`,
            skills: { neigong: 18, qinggong: 12 },
            unlockMartial: true,
            morality: -10,
            fame: 10,
          };

    case 'hermit':
      return isBadTwist
        ? {
            text: `${p.role}${p.name}（${p.age}歲）某日留下一紙「塵緣已盡」便化鶴失蹤，空留深谷寒風令你惘然若失。`,
            health: -6,
            comprehension: 8,
          }
        : {
            text: `${p.role}${p.name}（${p.age}歲）坐化仙逝前於石案留下畢生所悟的無上大道手札，令你內功與悟性同破凡境！`,
            skills: { neigong: 20, qinggong: 10 },
            unlockMartial: true,
            comprehension: 12,
            health: 10,
          };

    default:
      return {
        text: `${p.role}${p.name}（${p.age}歲）與世長辭，你悲痛守孝之餘繼承了些許遺物。`,
        silver: 100,
      };
  }
}
