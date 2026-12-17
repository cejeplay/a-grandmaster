import { getTotalMartial } from '../attributes';
import { clamp, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';
import { createMaster } from './masters';

// 富豪散財 → 心性善良 → 出家入般若寺（原創禪宗武學線）
export const CHARITY_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'charity_great_famine',
    title: '大災開倉',
    weight: 6,
    focusTags: ['cultivate'],
    conditions: {
      minAge: 18,
      minSilver: 1800,
      minMorality: 10, // 兇殘或冷漠之輩唔會無端端起念頭賑災
      once: true,
    },
    description:
      '連年大旱，城外湧入數千飢民，餓殍遍野。你手中握有大筆銀兩，若傾囊買糧施粥，足以救活一城百姓。',
    options: [
      {
        id: 'donate_all',
        label: '散盡家財，開倉放糧賑災',
        hint: '失去絕大部分銀兩，大幅提升心性（善）與名望',
        resolve: (s) => {
          const spent = Math.max(1000, Math.round(s.silver * 0.88));
          return {
            text: `你散出 ${spent} 兩銀子購糧設棚施粥三個月，救活無數災民，百姓紛紛跪拜稱頌你為活菩薩。`,
            silver: -spent,
            morality: 48,
            fame: 24,
            addTags: ['散盡家財', '佛緣深厚'],
          };
        },
      },
      {
        id: 'donate_some',
        label: '捐出三百兩聊表心意',
        hint: '適度行善，保住家底',
        resolve: () => ({
          text: '你捐出三百兩銀子資助粥棚，積下一樁善緣。',
          silver: -300,
          morality: 18,
          fame: 8,
        }),
      },
      {
        id: 'work_relief_famine',
        label: '以工代賑，出資兩百兩雇災民修橋開荒並按日發糧',
        hint: '務實濟世，兼顧家底與民心',
        isDefault: true,
        resolve: () => ({
          text: '你不願坐視災民坐吃山空，出資兩百兩組織災民築堤修渠，按工發米。既救活了人手又留下一座利民石橋，商界與百姓皆服你的手腕。',
          silver: -200,
          morality: 12,
          fame: 10,
          comprehension: 4,
        }),
      },
      {
        id: 'secret_monk_almsgiving',
        label: '以出家僧人身份敲響寺鐘化緣，號召十方信眾與商號共開義倉賑災',
        hint: '身具佛門戒德方可感召眾善',
        isSecret: true,
        triggerBadge: '印記',
        available: (s) => s.tags.includes('出家僧人'),
        resolve: (s) => ({
          text: '你身披袈裟沿街托缽化緣，城中富商感念你清修德望紛紛開倉跟進，你僅出兩百兩香火底銀便籌得千石義糧，慈名傳遍九州！',
          silver: -Math.min(s.silver, 200),
          morality: 38,
          fame: 26,
          fortune: 6,
          skills: { neigong: 6, palm: 4 },
          unlockMartial: true,
          addTags: ['佛緣深厚'],
        }),
      },
    ],
  },
  {
    id: 'charity_monastery_call',
    title: '古剎鐘聲・佛門接引',
    weight: (s) => 10 + (s.tags.includes('佛緣深厚') ? 10 : 0),
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 16,
      minMorality: 45,
      forbidsTags: ['出家僧人', '般若寺弟子', '般若寺高僧', '清淨庵弟子', '清淨庵禪師'],
      requiresSect: false,
      once: true,
    },
    description: (s) =>
      s.gender === '女'
        ? '你仁德廣布，這日行至雲深古剎「清淨庵」，庵中老住持師太見你眉間清氣縈繞、慈悲為懷，合十問你可願斬斷紅塵，削髮為尼、潛修禪武。'
        : '你仁德廣布，這日行至深山古剎「般若寺」，寺中老方丈見你眉間清氣縈繞、慈悲為懷，合十問你可願斬斷紅塵，剃度出家、潛修禪武。',
    options: (s) => {
      const isFemale = s.gender === '女';
      const sectName = isFemale ? '清淨庵' : '般若寺';
      const initRank = isFemale ? '靜室沙彌尼' : '掃地沙彌';
      const discipleTag = isFemale ? '清淨庵弟子' : '般若寺弟子';
      return [
        {
          id: 'become_monk',
          label: isFemale
            ? '削髮為尼，拜入清淨庵修練禪武'
            : '剃度出家，拜入般若寺修練禪武',
          hint: `獲得「出家僧人」「${discipleTag}」，習得上乘佛門內功`,
          resolve: (st) => {
            const compFactor = 0.65 + (st.comprehension / 100) * 0.85;
            const gain = clamp(randInt(8, 14) * compFactor, 6, 18);
            const master = !st.master ? createMaster('zen_abbot') : undefined;
            return {
              text: isFemale
                ? `你在觀音寶殿削髮為尼，正式拜入「清淨庵」${master ? `，拜${master.name}為師` : ''}，每日誦經練氣，得傳鎮庵佛門心法。`
                : `你在大雄寶殿落髮為僧，正式拜入「般若寺」${master ? `，拜${master.name}為師` : ''}，每日誦經練氣，得傳鎮寺佛門心法。`,
              health: 10,
              skills: { neigong: gain, palm: Math.round(gain * 0.7) },
              unlockMartial: true,
              morality: 15,
              fame: 10,
              setSect: sectName,
              setSectRank: initRank,
              setMaster: master,
              addTags: ['出家僧人', discipleTag],
            };
          },
        },
        {
          id: 'lay_disciple',
          label: `願做俗家善信，只留${isFemale ? '庵' : '寺'}聽經三月`,
          hint: '不出家，略增健康與心性',
          resolve: () => ({
            text: `你婉拒剃度，在${sectName}帶髮聽經三月，心境澄明，氣血大順。`,
            health: 12,
            morality: 10,
            skills: { neigong: 6 },
            unlockMartial: true,
          }),
        },
        {
          id: 'donate_incense_vow',
          label: `添上五十兩香火銀，立誓在紅塵行俠濟世後拜別${isFemale ? '師太' : '方丈'}`,
          hint: '不入空門，結佛門善緣並增心性與機緣',
          isDefault: true,
          resolve: (st) => ({
            text: `你向${isFemale ? '老住持師太' : '老方丈'}深深一揖並奉上香火銀，言明紅塵亦是道場；對方微笑贈你一串沉香佛珠目送下山。`,
            silver: -Math.min(st.silver, 50),
            morality: 10,
            fame: 6,
            fortune: 4,
          }),
        },
      ];
    },
  },
  {
    id: 'charity_sutra_pavilion',
    title: '藏經閣悟禪',
    weight: 22,
    conditions: {
      minAge: 26,
      requiresAnyTags: ['般若寺弟子', '清淨庵弟子'],
      forbidsTags: ['般若寺高僧', '清淨庵禪師'],
      minMorality: 65,
      minMartial: 160,
      once: true,
    },
    description: (s) =>
      s.sect === '清淨庵' || s.gender === '女'
        ? '你在清淨庵苦修多年，住持師太特許你入藏經閣頂層靜坐七日，參悟歷代高人留下的無上禪功。'
        : '你在般若寺苦修多年，老方丈特許你入藏經閣頂層靜坐七日，參悟歷代高僧留下的無上易筋禪功。',
    options: (s) => {
      const isFemale = s.sect === '清淨庵' || s.gender === '女';
      return [
        {
          id: 'meditate_sutra',
          label: '靜坐七日，以慈悲心化暴戾武學',
          hint: `成為${isFemale ? '清淨庵禪師' : '般若寺高僧'}，內功、拳掌與健康雙雙飛躍`,
          resolve: (st) => {
            const gain = clamp(10 + Math.round(st.comprehension * 0.1), 10, 18);
            return {
              text: isFemale
                ? '七日禪定過後，你將佛理融入武道，舉手投足皆帶慈悲禪意，獲眾尼尊為「清淨庵禪師」！'
                : '七日禪定過後，你將佛理融入武道，舉手投足皆帶慈悲禪意，獲眾僧尊為「般若寺高僧」！',
              health: 18,
              skills: { neigong: gain, palm: Math.round(gain * 0.65), qimen: 6 },
              morality: 18,
              fame: 24,
              setSectRank: isFemale ? '藏經閣禪師' : '藏經閣高僧',
              removeTags: ['般若寺弟子', '清淨庵弟子'],
              addTags: [isFemale ? '清淨庵禪師' : '般若寺高僧'],
            };
          },
        },
        {
          id: 'copy_sutras_heal',
          label: '不急於閉關破境，改在閣中抄經研藥，兼為山民僧眾調理暗疾',
          hint: '平和養氣，大補健康、悟性與內功',
          isDefault: true,
          resolve: () => ({
            text: `你在藏經閣抄經研藥七日，替數位老${isFemale ? '比丘尼' : '僧人'}與山下樵夫疏通陳年病灶，心境如水、內息更見醇厚。`,
            health: 14,
            morality: 14,
            comprehension: 5,
            skills: { neigong: 5 },
          }),
        },
        {
          id: 'debate_zen_elders',
          label: '邀閣中數位宿老機鋒對答三日，從禪武辯難中另闢蹊徑',
          hint: '略耗心神，大幅增進悟性、名望與奇門掌法',
          resolve: () => ({
            text: '三日機鋒辯難妙語連珠，眾宿老無不拊掌嘆服；你於言辭交鋒之間忽通奇門破勢之妙，眼界大開。',
            health: -4,
            comprehension: 8,
            fame: 12,
            morality: 10,
            skills: { qimen: 7, palm: 5 },
          }),
        },
      ];
    },
  },
  {
    id: 'charity_dark_temptation',
    title: '黑市血契',
    weight: 9,
    conditions: {
      minAge: 16,
      maxMorality: 20,
      forbidsTags: ['出家僧人'],
      cooldown: 16,
      maxTriggersPerLife: 2,
    },
    description:
      '一名黑衣豪商暗中尋你，願出重金八百兩，請你替他截殺一名押運官銀的商隊頭領。',
    options: [
      {
        id: 'take_contract',
        label: '接下血契，奪財為先',
        hint: '得大筆銀兩，但心性大跌（趨向魔道）',
        resolve: (s) => {
          const win = getTotalMartial(s.skills) + randInt(0, 80) >= 120;
          if (win) {
            return {
              text: '你在荒林伏擊得手，取回八百兩酬金，江湖漸漸傳出你心狠手辣之名。',
              silver: 800,
              morality: -34,
              fame: 10,
              skills: s.martialUnlocked ? { qimen: 5, qinggong: 4 } : undefined,
            };
          }
          return {
            text: '商隊護衛比想像中強悍，你事敗受傷狼狽逃走，仍落得惡名。',
            health: -24,
            morality: -20,
          };
        },
      },
      {
        id: 'report_warn',
        label: '暗中向商隊報信示警',
        hint: '提升心性與少許名望',
        resolve: () => ({
          text: '你趁夜給商隊送去密信，助他們改道避禍，商隊頭領留下一百兩謝禮。',
          silver: 100,
          morality: 20,
          fame: 8,
        }),
      },
      {
        id: 'extort_employer',
        label: '拒絕替他賣命，反手揪住買兇把柄勒索一百八十兩封口銀',
        hint: '不染血債卻也走灰道，淨賺現銀但微損心性',
        isDefault: true,
        resolve: () => ({
          text: '你冷冷收起他遞來的暗記血契，笑言若不想這份筆跡明天出現在州府大堂，便拿封口銀來換。黑衣豪商面色鐵青，咬牙付了一百八十兩匆匆遁走。',
          silver: 180,
          morality: -8,
          comprehension: 3,
          fame: 4,
        }),
      },
    ],
  },
];

export const CHARITY_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_good_reputation_herb',
    title: '善緣回報',
    triggerLabel: '心性仁善（≥ +40）',
    weight: 15,
    conditions: {
      minAge: 14,
      minMorality: 40,
      cooldown: 4,
    },
    resolve: (s) => ({
      text:
        s.eventTriggerCount['minor_good_reputation_herb']
          ? '曾受你照拂的藥農特地翻山越嶺送來一包野山參與陳年蜂蜜，替你補氣養身。'
          : '昔日受過你恩惠的鄉親上門致謝，送來山中採得的老參與草藥。',
      health: randInt(5, 10),
      fame: 3,
    }),
  },
  {
    id: 'minor_monk_zen',
    title: '晨鐘暮鼓',
    triggerLabel: '印記：出家僧人',
    weight: 15,
    conditions: {
      requiresTags: ['出家僧人'],
      cooldown: 3,
    },
    resolve: (s) => ({
      text:
        s.eventTriggerCount['minor_monk_zen']
          ? '秋雨夜裡你伴著青燈木魚靜誦佛經，經脈中浮躁戾氣盡化平和真元。'
          : '你在古剎晨鐘暮鼓之間打坐吐納，雜念盡消，內息愈發醇厚。',
      health: 5,
      skills: { neigong: 3, palm: 2 },
      morality: 4,
    }),
  },
  {
    id: 'minor_evil_bounty',
    title: '正道圍堵',
    triggerLabel: '心性惡名（≤ -45）',
    weight: 14,
    conditions: {
      minAge: 16,
      maxMorality: -45,
      cooldown: 5,
    },
    resolve: (s) => {
      const strong = getTotalMartial(s.skills) >= 180;
      return strong
        ? {
            text: '幾名自命正道的少俠聯手攔路除魔，反被你三招震飛，惡名更盛。',
            health: -4,
            skills: { palm: 3, neigong: 2 },
            fame: 8,
            morality: -6,
          }
        : {
            text: '你因惡名在外，行宿客棧時遭正道俠客突襲，負傷逃遁。',
            health: -14,
            fame: 4,
          };
    },
  },
];
