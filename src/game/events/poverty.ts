import { getTotalMartial } from '../attributes';
import { clamp, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';
import { createMaster } from './masters';

// 貧窮 → 乞丐 → 竹杖幫弟子 → 成為幫主（原創江湖群丐線）
export const POVERTY_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'poverty_starvation_beggar',
    title: '飢寒交迫',
    weight: 28,
    conditions: {
      minAge: 7,
      maxSilver: 15,
      forbidsTags: ['乞兒', '竹杖幫弟子', '竹杖幫幫主', '出家僧人'],
      cooldown: 6,
    },
    description:
      '你身無分文，連續三日滴米未進，倒臥在破廟門前奄奄一息。一名滿頭亂髮的老乞丐遞來半個冷饅頭，笑問你可願拜他為師，跟他沿街討飯。',
    options: [
      {
        id: 'become_beggar',
        label: '接過饅頭，拜老乞丐為師',
        hint: '保住性命並獲得「乞兒」印記，開啟底層江湖之路',
        resolve: () => ({
          text: '你狼吞虎嚥啃下冷饅頭，磕頭拜了老乞丐為師，自此成為街頭乞兒。',
          health: 4,
          addTags: ['乞兒'],
        }),
      },
      {
        id: 'labor_for_meal',
        label: '謝絕入夥，強撐病體到碼頭替腳夫扛包換碗熱粥',
        hint: '耗損體力但靠雙手掙得溫飽與少許工錢，不入乞門',
        resolve: (s) => ({
          text: '你搖頭謝過老乞丐，咬牙摸黑去江畔碼頭替商船扛了半宿麻包，總算換回兩碗熱粥與幾吊工錢。',
          health: -12,
          silver: 22,
          morality: 4,
          skills: s.martialUnlocked ? { palm: 2 } : undefined,
        }),
      },
      {
        id: 'endure_hunger',
        label: '咬牙拒收嗟來之食，獨自赴荒郊掘草根熬過寒夜',
        hint: '極易餓傷身子，甚至有餓死之險，但守住一身傲骨',
        isDefault: true,
        resolve: (s) => {
          const dmg = randInt(24, 38);
          return {
            text:
              s.health - dmg <= 0
                ? '你咬牙拒收嗟來之食，最終在寒夜裡體力耗盡，倒在破廟雪地之中。'
                : '你推開饅頭強撐著爬出破廟，啃了幾口樹皮熬過大雪，卻元氣大傷。',
            health: -dmg,
            morality: 6,
            addTags: s.health - dmg > 0 ? ['餓殍餘生'] : [],
          };
        },
      },
    ],
  },
  {
    id: 'poverty_join_bamboo_gang',
    title: '竹杖傳藝',
    weight: (s) => 16 + Math.round(s.fortune * 0.2),
    conditions: {
      minAge: 12,
      requiresTags: ['乞兒'],
      forbidsTags: ['竹杖幫弟子', '竹杖幫幫主'],
      requiresSect: false,
      once: true,
    },
    description:
      '你跟隨老乞丐走南闖北，這日撞見他以一根青竹杖輕描淡寫擊退三名惡霸。他哈哈一笑，原來竟是天下第一大幫「竹杖幫」的七袋長老，問你可願正式入幫習武。',
    options: [
      {
        id: 'join_gang',
        label: '正式加入竹杖幫，學青竹杖法與剛猛掌功',
        hint: '成為竹杖幫弟子，開啟武功與江湖名望',
        resolve: (s) => {
          const compFactor = 0.65 + (s.comprehension / 100) * 0.85;
          const gain = clamp(randInt(8, 14) * compFactor, 6, 18);
          const master = !s.master ? createMaster('beggar_elder') : undefined;
          return {
            text: `你正式拜入「竹杖幫」${master ? `，拜長老${master.name}為師` : ''}，得傳獨門棍法與剛猛掌勁，從此在群丐間站穩腳跟。`,
            skills: { palm: gain, qinggong: Math.round(gain * 0.55), neigong: Math.round(gain * 0.45) },
            unlockMartial: true,
            fame: 10,
            morality: 8,
            setSect: '竹杖幫',
            setSectRank: '一袋弟子',
            setMaster: master,
            addTags: ['竹杖幫弟子'],
          };
        },
      },
      {
        id: 'exchange_intel_only',
        label: '只願作外圍耳目互通消息，以此換他指點幾手脫身輕功',
        hint: '不入幫派不受拘束，兼得輕功底子與些許酬銀',
        resolve: () => ({
          text: '老長老笑道你性子野得像陣風，爽快傳你幾式巷戰輕身步法，並按月給了你一筆打聽市井消息的潤筆銀。',
          skills: { qinggong: 7, palm: 3 },
          unlockMartial: true,
          silver: 45,
          fortune: 4,
        }),
      },
      {
        id: 'stay_free',
        label: '拱手辭謝入幫美意，甘作四海無拘的逍遙散丐',
        hint: '保住自在身骨，增心性與機緣',
        isDefault: true,
        resolve: () => ({
          text: '你不願受幫規束縛，向老長老敬了一碗濁酒便笑著揮手別過，繼續雲遊四方。',
          health: 6,
          morality: 5,
          fortune: 3,
        }),
      },
    ],
  },
  {
    id: 'poverty_gang_leader',
    title: '君山聚義・爭奪幫主',
    weight: 26,
    conditions: {
      minAge: 22,
      requiresTags: ['竹杖幫弟子'],
      forbidsTags: ['竹杖幫幫主'],
      minMartial: 180,
      minFame: 30,
      once: true,
    },
    description:
      '竹杖幫老幫主退隱江湖，幫中長老在君山召開聚義大會，欲從眾弟子中推舉新任幫主。群丐見你武功出眾、義氣深重，紛紛推你上台一戰。',
    options: [
      {
        id: 'challenge_leader',
        label: '執竹杖登台，角逐幫主之位',
        hint: '整體武功、拳掌與名望夠高即可執掌天下第一大幫',
        resolve: (s) => {
          const score = getTotalMartial(s.skills) + s.skills.palm * 0.8 + s.fame + randInt(0, 40);
          if (score >= 280) {
            return {
              text: '你連挫三位長老與勁敵，接過鎮幫青竹杖，正式成為「竹杖幫幫主」，號令天下數萬弟子！',
              health: -10,
              skills: { palm: 12, neigong: 8, qinggong: 6 },
              fame: 32,
              morality: 10,
              silver: 300,
              setSectRank: '幫主',
              removeTags: ['乞兒', '竹杖幫弟子'],
              addTags: ['竹杖幫幫主'],
            };
          }
          return {
            text: '你在聚義台上與勁敵激戰數十合，終因功力稍遜半籌落敗，但英勇之氣仍贏得眾人敬重。',
            health: -22,
            skills: { palm: 8 },
            fame: 10,
          };
        },
      },
      {
        id: 'recommend_and_be_elder',
        label: '力薦德望最隆的師兄繼位，自請任七袋長老專司分舵傳藝',
        hint: '不爭幫主免受重傷，穩獲長老高職、名望與賞銀',
        resolve: () => ({
          text: '你高風亮節力挺師兄掌印，新任幫主感激不盡，當場冊封你為「七袋長老」執掌各舵武學考較！',
          setSectRank: '七袋長老',
          morality: 12,
          fame: 14,
          silver: 120,
          skills: { palm: 6, neigong: 4 },
        }),
      },
      {
        id: 'decline_leader',
        label: '拱手謙讓幫主大位，願退居幕後輔佐新主圖個清靜',
        hint: '遠離權位紛爭，涵養心性與氣血',
        isDefault: true,
        resolve: () => ({
          text: '你婉拒爭奪幫主，甘心在幫中輔佐新主，落得一身清靜，群丐更敬你淡泊名利。',
          morality: 10,
          fame: 6,
          health: 4,
        }),
      },
      {
        id: 'rally_four_seas_allies',
        label: '憑「四海人脈」邀來各地商號與漕幫頭目親赴君山作保，不戰定群心',
        hint: '四方豪傑齊為你站台，毫髮無傷執掌天下第一大幫',
        isSecret: true,
        available: (s) => s.tags.includes('四海人脈'),
        resolve: () => ({
          text: '你修書一封，江南商號大掌櫃與南北漕幫頭目竟聯袂親上君山替你作保！連最頑固的幾位元老也心悅誠服，當場雙手奉上鎮幫青竹杖，共尊你為「竹杖幫幫主」！',
          skills: { palm: 10, neigong: 8, qinggong: 6 },
          fame: 38,
          morality: 12,
          silver: 450,
          setSectRank: '幫主',
          removeTags: ['乞兒', '竹杖幫弟子'],
          addTags: ['竹杖幫幫主'],
        }),
      },
    ],
  },
];

export const POVERTY_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_beggar_rumor',
    title: '市井耳目',
    triggerLabel: (s) => (s.tags.includes('竹杖幫弟子') ? '印記：竹杖幫弟子' : '印記：乞兒'),
    weight: 14,
    conditions: {
      requiresAnyTags: ['乞兒', '竹杖幫弟子'],
      cooldown: 4,
    },
    resolve: (s) => {
      const earned = randInt(8, 25);
      return {
        text: '你在茶館牆角聽見幾名江湖客低聲談論武林招式破綻，暗記於心，又討得幾吊碎銀。',
        silver: earned,
        skills: s.martialUnlocked ? { qinggong: randInt(1, 3), palm: randInt(1, 2) } : undefined,
        fame: 2,
      };
    },
  },
  {
    id: 'minor_broke_winter',
    title: '寒冬斷炊',
    triggerLabel: '銀兩 ≤ 8 兩',
    weight: 16,
    conditions: {
      minAge: 10,
      maxSilver: 8,
      forbidsTags: ['出家僧人', '竹杖幫幫主'],
      cooldown: 3,
    },
    resolve: () => ({
      text: '隆冬時節囊中空空如也，你只能挨餓受凍，身子落了點虛寒。',
      health: -randInt(6, 12),
    }),
  },
  {
    id: 'minor_gang_leader_tribute',
    title: '群丐傳訊',
    triggerLabel: '印記：竹杖幫幫主',
    weight: 14,
    conditions: {
      requiresTags: ['竹杖幫幫主'],
      cooldown: 4,
    },
    resolve: () => ({
      text: '各地分舵弟子快馬呈報江湖動向，並獻上珍貴傷藥與見聞，令你眼界與內息俱進。',
      health: 5,
      skills: { palm: 3, neigong: 3 },
      fame: 5,
    }),
  },
];
