import { getParentByBg, pickFreshText, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

function pickOwnedItem(owned: string[], candidates: string[]): string {
  const matched = candidates.filter((item) => owned.includes(item));
  if (matched.length === 0) return candidates[0];
  return matched[randInt(0, matched.length - 1)];
}

// 12–22 歲少年至弱冠期「父母陰暗面」震撼抉擇（後 10 種家世背景）
// 每宗皆扣合在世親人名諱、三選項全無前置門檻且全數觸動心性，揭開親情背後最刺痛的江湖暗面
export const PARENT_DARK_SECRETS_B: MainEventDef[] = [
  // 11. merchant（行商富賈／商賈之女）
  {
    id: 'pdark_merchant',
    title: '鎖倉囤糧・飢民哀號',
    weight: 16,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['merchant'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['merchant']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `大旱封城，城外餓殍枕藉。你無意撞見${who}下令鎖死十座滿糧倉，冷笑稱再餓三日米價便能翻十倍，帳房銅算盤打得脆響。`;
    },
    options: [
      {
        id: 'break_granary',
        label: '深夜盜出倉鑰，砸鎖放糧給城外飢民',
        hint: '耗損家財，守住良心與聲名',
        resolve: (s) => ({
          text: '你撬開糧倉任飢民湧入，次日挨了一記重掌被逐出帳房，卻見滿城老幼含淚朝你家大門磕頭。',
          health: -6,
          silver: -Math.min(s.silver, 120),
          morality: 16,
          fame: 10,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'guard_hoard',
        label: '替親人換上八兩鬼秤，幫著把守糧倉門戶',
        hint: '暴斂重金得鬼秤，心性驟冷',
        resolve: (s) => {
          const p = getParentByBg(s, ['merchant']);
          const who = p ? `${p.role}${p.info.name}` : '家中長輩';
          return {
            text: `米價翻十倍那日銀箱堆滿正堂，${who}遞來那桿「黑心鬼秤」，你握著冰涼秤桿，耳畔卻散不去城外哭聲。`,
            silver: randInt(260, 420),
            comprehension: 4,
            morality: -16,
            addItems: ['黑心鬼秤'],
            addTags: ['視財如命'],
            addTracks: { commerce: 2, intrigue: 1 },
          };
        },
      },
      {
        id: 'steal_ledger',
        label: '默不作聲記下囤糧暗帳，暗中抄走密冊留底',
        hint: '窺破商道陰私，得染血密帳',
        isDefault: true,
        resolve: () => ({
          text: '你沒阻攔也沒搭手，只趁夜抄走記滿官商分潤的「染血密帳」藏進枕底，從此學會先算利害再看人心。',
          comprehension: 8,
          fortune: 3,
          morality: -8,
          addItems: ['染血密帳'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, commerce: 1 },
        }),
      },
    ],
  },

  // 12. escort（鏢局鏢師／鏢局女眷）
  {
    id: 'pdark_escort',
    title: '黑旗通匪・孤女嫁妝',
    weight: 16,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['escort'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['escort']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `荒嶺歇腳夜，你偷聽見${who}與山匪頭子低聲分贓，竟打算明早演戲劫走自家保的孤女嫁妝，連人帶車一併滅口。`;
    },
    options: [
      {
        id: 'warn_orphan',
        label: '趁夜摸到孤女馬車旁，暗塞盤纏放她逃生',
        hint: '冒險救人，練出膽氣與俠心',
        resolve: () => ({
          text: '你割斷繩索送孤女翻崖逃命，自己偽裝遇襲挨了記刀背，回程望著親人陰沉臉色，你始終緊握拳頭不語。',
          health: -8,
          morality: 16,
          fame: 8,
          skills: { qinggong: 5 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'plant_black_flag',
        label: '依親人吩咐插上暗記黑鏢旗，合演一場劫鏢',
        hint: '分得贓銀與黑旗，雙手染垢',
        resolve: () => ({
          text: '山匪見黑旗便準時落石，事後你分得一袋染血首飾與那面「暗記黑鏢旗」，夜裡擦拭旗角血跡卻怎樣也洗不淨。',
          silver: randInt(180, 320),
          morality: -16,
          skills: { qimen: 5 },
          unlockMartial: true,
          addItems: ['暗記黑鏢旗'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'blackmail_bandits',
        label: '半途獨攔分贓山匪，逼交秘旗卻放任親人脫身',
        hint: '狠辣收尾，武功精進心性轉沉',
        isDefault: true,
        resolve: () => ({
          text: '你蒙面在岔路截殺落單匪徒奪回半數銀兩與「暗記黑鏢旗」，既沒揭發親人，也不肯讓外人佔走半文便宜。',
          silver: randInt(110, 190),
          health: -5,
          morality: -9,
          skills: { sword: 5, palm: 3 },
          unlockMartial: true,
          addItems: ['暗記黑鏢旗'],
          addTags: ['睚眥必報'],
          addTracks: { martial: 1, intrigue: 1 },
        }),
      },
    ],
  },

  // 13. instructor（武館教頭／武師傳人）
  {
    id: 'pdark_instructor',
    title: '夜茶廢脈・同門折翼',
    weight: 16,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['instructor'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['instructor']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `寒門大師兄武藝漸成，街坊皆傳他將自立門戶。三更時你撞見${who}往他安神茶裡傾入散功毒粉，手竟穩得不曾發抖。`;
    },
    options: [
      {
        id: 'spill_poison_tea',
        label: '搶先打翻毒茶並推走師兄，獨自承擔親人怒火',
        hint: '挨罰負傷，守住武人風骨',
        resolve: () => ({
          text: '你故意撞翻藥碗暗中塞給師兄避禍銀兩，當夜跪在練武場挨了二十戒尺，脊背淌血卻覺得胸口格外敞亮。',
          health: -10,
          morality: 16,
          fame: 8,
          skills: { neigong: 5 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'deliver_tea_keep_ring',
        label: '咬牙替親人端茶入房，事後收下師兄鐵臂環',
        hint: '得傳武環與勁法，難逃愧疚',
        resolve: (s) => {
          const p = getParentByBg(s, ['instructor']);
          const who = p ? `${p.role}${p.info.name}` : '家中長輩';
          return {
            text: `次日師兄吐血廢功離館，${who}將他遺落的「青雲鐵臂環」套上你手腕，冰鐵貼著脈門，沉得叫你不敢抬眼。`,
            morality: -16,
            skills: { palm: 8, neigong: 4 },
            unlockMartial: true,
            addItems: ['青雲鐵臂環'],
            addTags: ['孤僻執念'],
            addTracks: { martial: 2, intrigue: 1 },
          };
        },
      },
      {
        id: 'secretly_copy_notes',
        label: '不救亦不推波，趁亂偷學師兄行氣法門後藏環',
        hint: '冷眼借勢，悟性拳掌齊進',
        isDefault: true,
        resolve: () => ({
          text: '你沒端茶也沒聲張，只默默拾走師兄摔碎的「青雲鐵臂環」與殘頁手札，在無人後院獨自把那套發勁練到極致。',
          comprehension: 6,
          morality: -10,
          skills: { palm: 6 },
          unlockMartial: true,
          addItems: ['青雲鐵臂環'],
          addTags: ['深沉城府'],
          addTracks: { martial: 1, intrigue: 1 },
        }),
      },
    ],
  },

  // 14. wanderer（落魄劍客／江湖散人）
  {
    id: 'pdark_wanderer',
    title: '五十兩酒・出賣舊恩',
    weight: 16,
    focusTags: ['jianghu', 'martial'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['wanderer'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['wanderer']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      const cause = s.silver >= 300 ? '深冬風雪' : '寒冬斷糧';
      return `${cause}，${who}竟將當年捨命相救的舊友行蹤賣給仇家，只換來五十兩碎銀與兩壺燒刀子，捧著酒壺滿手發顫。`;
    },
    options: [
      {
        id: 'rush_warn_benefactor',
        label: '頂著風雪狂奔破廟報信，冒死替恩人斷後',
        hint: '雪夜負傷，保住一線道義',
        resolve: () => ({
          text: '你踏雪跑破草鞋趕在殺手前引走恩人，肩頭劃開一道血口，回屋見親人醉倒炕邊，只默默熄了油燈。',
          health: -9,
          morality: 18,
          fame: 10,
          skills: { qinggong: 6 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'drink_take_broken_sword',
        label: '幫親人數清賞銀，事後撿回恩人遺落的斷劍',
        hint: '得銀與無主斷劍，心魔深種',
        resolve: () => ({
          text: '你拿那五十兩買了炭火米麵，又趁雪夜從破廟血泊拾回「無主斷劍」，從此練劍極狠，卻再不敢問劍為誰鳴。',
          silver: 50,
          morality: -16,
          skills: { sword: 8 },
          unlockMartial: true,
          addItems: ['無主斷劍'],
          addTags: ['孤僻執念'],
          addTracks: { martial: 1, intrigue: 1 },
        }),
      },
      {
        id: 'take_silver_leave_sword',
        label: '奪走賞銀替恩人立塚，卻把斷劍藏入行囊自修',
        hint: '恩怨自承，劍意染上孤寒',
        isDefault: true,
        resolve: () => ({
          text: '你趕到時破廟只餘餘溫，便拿親人換來的五十兩替恩人草草下葬，獨留那柄「無主斷劍」在懷中夜夜生寒。',
          comprehension: 5,
          morality: -6,
          skills: { sword: 6 },
          unlockMartial: true,
          addItems: ['無主斷劍'],
          addTags: ['背負血仇'],
          addTracks: { karma: 1, martial: 1 },
        }),
      },
    ],
  },

  // 15. noble_sect（名門傳人／世家千金）
  {
    id: 'pdark_noble_sect',
    title: '名門地牢・清譽代價',
    weight: 16,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['noble_sect'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['noble_sect']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `你追一隻白貓闖入祠堂暗室，驚見失寵旁支表兄竟被鎖在鐵籠裡充當試藥活人，${who}正冷聲囑咐僕役莫洩露半分家醜。`;
    },
    options: [
      {
        id: 'free_cousin_expose',
        label: '砸開鐵鎖背表兄逃出世家，當眾揭穿祠堂黑幕',
        hint: '決裂家族遭逐，換得浩然名',
        resolve: (s) => ({
          text: '你背著遍體鱗傷的表兄闖出大門驚動滿城，家門牌匾一夜蒙塵，你也失去月例銀兩，卻終於能坦然呼吸。',
          silver: -Math.min(s.silver, 180),
          health: -5,
          morality: 18,
          fame: 12,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'seal_dungeon_keep_blood',
        label: '替親人重新鎖死暗門，悄悄收起牢牆血書殘頁',
        hint: '保住世家富貴，藏下染血證據',
        resolve: () => ({
          text: '你親手拉上石門替家族遮醜，獲賜百兩壓驚銀與內功心法，只在袖底藏了半張「血書殘頁」，夜半總覺指尖發腥。',
          silver: randInt(150, 260),
          morality: -16,
          skills: { neigong: 6 },
          unlockMartial: true,
          addItems: ['血書殘頁'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'trade_silence_for_power',
        label: '暗送解藥延表兄殘命，卻用血書脅迫親人放權',
        hint: '亦正亦邪，手握權柄與殘頁',
        isDefault: true,
        resolve: () => ({
          text: '你偷偷遞去解藥讓表兄苟活，同時抄下「血書殘頁」向親人換取藏書閣鑰匙，連自己也分不清這是慈悲還是算計。',
          comprehension: 8,
          morality: -8,
          skills: { qimen: 5 },
          unlockMartial: true,
          addItems: ['血書殘頁'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, karma: 1 },
        }),
      },
    ],
  },

  // 16. hero（江湖大俠／江湖女俠）
  {
    id: 'pdark_hero',
    title: '大俠背後・暗箭奪譜',
    weight: 16,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['hero'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['hero']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `滿江湖傳頌${who}當年力挫強敵的俠名，你整理舊箱時卻翻出半截帶毒斷劍與懺悔密札——原是背後偷襲已歸隱的對手才搶得秘笈。`;
    },
    options: [
      {
        id: 'burn_manual_speak_truth',
        label: '當面質詢親人真相，發誓自修絕不碰染血秘笈',
        hint: '打破心中偶像，立下清白俠骨',
        resolve: () => ({
          text: '親人聽罷呆坐良久終未辯解，你摔門離家改習笨拙基礎招式，雖進展緩慢，出劍卻再無半分心虛。',
          morality: 16,
          fame: 6,
          comprehension: 5,
          skills: { sword: 4, neigong: 4 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'hide_letter_master_scroll',
        label: '悄悄焚毀密札保親人清名，帶走斷劍苦修絕學',
        hint: '劍法暴進得斷劍，背負虛名債',
        resolve: () => ({
          text: '你把懺悔信投入炭盆化作飛灰，獨自收起那柄「無主斷劍」夜夜照譜練劍，劍勢日凌，卻總不敢聽旁人誇你俠義。',
          morality: -14,
          fame: 8,
          skills: { sword: 9, neigong: 4 },
          unlockMartial: true,
          addItems: ['無主斷劍'],
          addTags: ['深沉城府'],
          addTracks: { martial: 2, intrigue: 1 },
        }),
      },
      {
        id: 'seek_rival_grave',
        label: '不揭家醜亦不沾虛名，攜斷劍尋故人墳祭拜',
        hint: '獨吞苦澀真相，劍心冷峻孤絕',
        isDefault: true,
        resolve: () => ({
          text: '你未張揚這樁陳年醜事，只在清明攜「無主斷劍」赴荒嶺無名墳前磕了三個頭，從此看透江湖威名多半染塵。',
          comprehension: 6,
          morality: -5,
          skills: { sword: 6 },
          unlockMartial: true,
          addItems: ['無主斷劍'],
          addTags: ['孤僻執念'],
          addTracks: { karma: 1, martial: 1 },
        }),
      },
    ],
  },

  // 17. bandit（綠林好漢／山寨女匪）
  {
    id: 'pdark_bandit',
    title: '綠林假義・血洗流民',
    weight: 16,
    focusTags: ['jianghu', 'martial'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['bandit'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['bandit']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `山寨牌匾高懸「替天行道」，雪夜裡你卻撞見${who}為搶三袋發霉乾糧，竟提刀屠盡破廟裡一戶逃難農民，火光映得刀鋒發紅。`;
    },
    options: [
      {
        id: 'block_blade_save_child',
        label: '揮棍格開染血鋼刀，死死護住角落幼童逃離',
        hint: '重傷叛離山寨，守住人倫底線',
        resolve: () => ({
          text: '你硬生生用臂膀擋下一刀，抱著嚇呆的農家幼童滾下雪坡逃生，背上刀痕至今陰雨發痛，卻沒再回過那座山頭。',
          health: -12,
          morality: 18,
          fame: 8,
          skills: { palm: 5, qinggong: 4 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'help_burn_evidence',
        label: '默然幫親人清點乾糧，收下偽裝用的黑鏢旗',
        hint: '換得匪財黑旗，從此心腸硬冷',
        resolve: () => ({
          text: '你強抑作嘔替寨裡搬走糧袋，並接過栽贓鏢局的「暗記黑鏢旗」，回寨分肉飲酒時，卻覺滿嘴皆是鐵鏽腥氣。',
          silver: randInt(90, 170),
          morality: -18,
          skills: { palm: 6 },
          unlockMartial: true,
          addItems: ['暗記黑鏢旗'],
          addTags: ['好勇鬥狠'],
          addTracks: { intrigue: 1, martial: 1 },
        }),
      },
      {
        id: 'bury_dead_steal_flag',
        label: '待親人離去後掩埋屍骨，暗藏黑旗籌謀另立',
        hint: '冷眼看透綠林，暗積羽翼心計',
        isDefault: true,
        resolve: () => ({
          text: '你含淚替那戶農人挖坑掩土，又拾起親人遺落的「暗記黑鏢旗」藏入懷中，暗忖弱肉強食之世唯實力可自保。',
          comprehension: 5,
          morality: -8,
          skills: { qimen: 5 },
          unlockMartial: true,
          addItems: ['暗記黑鏢旗'],
          addTags: ['孤僻執念'],
          addTracks: { intrigue: 2 },
        }),
      },
    ],
  },

  // 18. poisoner（用毒奇人／苗疆蠱女）
  {
    id: 'pdark_poisoner',
    title: '地窖哀嚎・活人試蠱',
    weight: 16,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['poisoner'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['poisoner']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `每逢陰雨地窖總傳來壓抑哀嚎。你撬開木板望去，竟見${who}鎖著幾名擄來的無辜乞兒當試蠱藥鼎，瓷盅裡毒蟲蠕動不休。`;
    },
    options: [
      {
        id: 'smash_jars_free_beggars',
        label: '深夜砸碎毒盅放走乞兒，忍痛替他們吸除餘毒',
        hint: '身染毒氣損氣血，救下數條命',
        resolve: () => ({
          text: '你撬斷鐵鍊護送乞兒逃出山坳，替重傷孩童敷草解毒時反沾劇毒，高燒三日不退，醒來卻對親人再難開口喚一聲。',
          health: -12,
          morality: 18,
          fame: 6,
          comprehension: 5,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'record_gu_formula',
        label: '按親人指示記錄試蠱藥性，接掌秘製噬魂蠱盅',
        hint: '毒術驟進得蠱盅，仁心漸泯',
        resolve: (s) => {
          const p = getParentByBg(s, ['poisoner']);
          const who = p ? `${p.role}${p.info.name}` : '家中長輩';
          return {
            text: `你忍著耳邊呻吟將毒理抄滿竹簡，${who}把「噬魂蠱盅」交託與你，從此毒功大進，夜夢卻常聞鐵鍊聲。`,
            comprehension: 6,
            morality: -18,
            skills: { qimen: 9, neigong: 3 },
            unlockMartial: true,
            addItems: ['噬魂蠱盅'],
            addTags: ['睚眥必報'],
            addTracks: { craft: 2, intrigue: 1 },
          };
        },
      },
      {
        id: 'replace_with_sedative',
        label: '偷換迷藥減乞兒痛楚，卻暗自偷走蠱盅研習',
        hint: '半念慈悲半貪毒術，心境分裂',
        isDefault: true,
        resolve: () => ({
          text: '你沒敢放人，只暗把劇毒換成安神草讓乞兒少受煎熬，卻順手竊走「噬魂蠱盅」偷學蠱法，連自己都覺面目可憎。',
          comprehension: 5,
          morality: -9,
          skills: { qimen: 7 },
          unlockMartial: true,
          addItems: ['噬魂蠱盅'],
          addTags: ['深沉城府'],
          addTracks: { craft: 1, intrigue: 1 },
        }),
      },
    ],
  },

  // 19. cultist（魔門中人／邪道妖女）
  {
    id: 'pdark_cultist',
    title: '血祭登階・出賣至親',
    weight: 16,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['cultist'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['cultist']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `祭壇火把熊熊，${who}為討教主歡心謀求護法之位，竟笑著迷暈相依為命多年的義兄姐送上祭台，回頭拍你肩頭說這叫識時務。`;
    },
    options: [
      {
        id: 'cut_ropes_flee_altar',
        label: '趁祭火未燃衝台割繩，拚死帶義兄姐殺出教壇',
        hint: '重傷叛教，守住最後一絲情義',
        resolve: () => ({
          text: '你奪刀割斷麻繩與義兄姐殺出一條血路，背上挨了教眾兩掌險些喪命，回首火光中的親人身影，自此恩斷義絕。',
          health: -12,
          morality: 18,
          fame: 8,
          skills: { sword: 5, qinggong: 5 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'kneel_accept_bone_token',
        label: '低頭跪拜接過血祭餘威，收下親人賞的白骨令',
        hint: '得白骨令與魔功，心性冰寒',
        resolve: () => ({
          text: '你垂眼沒敢看祭台方向，雙手接過沾著香灰的「玄陰白骨令」，內力自此森寒暴漲，卻再也不信世間半句親情。',
          morality: -18,
          fame: 6,
          skills: { neigong: 8, palm: 5 },
          unlockMartial: true,
          addItems: ['玄陰白骨令'],
          addTags: ['魔氣入體'],
          addTracks: { martial: 2, intrigue: 1 },
        }),
      },
      {
        id: 'secretly_save_steal_token',
        label: '放火擾亂祭典助義兄姐脫逃，趁亂摸走白骨令',
        hint: '心機狠絕，既救故人亦奪權柄',
        isDefault: true,
        resolve: () => ({
          text: '你點燃帳幔製造大亂放走義兄姐，卻趁沒人察覺將那枚「玄陰白骨令」揣進懷裡，暗忖魔門裡唯有狠人能活。',
          comprehension: 6,
          morality: -8,
          skills: { qimen: 6 },
          unlockMartial: true,
          addItems: ['玄陰白骨令'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, karma: 1 },
        }),
      },
    ],
  },

  // 20. hermit（隱世高人／谷中隱士）
  {
    id: 'pdark_hermit',
    title: '幽谷枯骨・高人真面',
    weight: 16,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['hermit'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['hermit']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `你以為${who}真是不食煙火的世外高人，直到在寒潭底摸出累累白骨與懸賞舊卷——原是廿年前滅門巨寇，至今仍坑殺誤闖採藥人。`;
    },
    options: [
      {
        id: 'lead_herbalist_out',
        label: '深夜引走誤闖谷中的採藥人，決意下山告別',
        hint: '棄絕幽谷清修，守住赤子本心',
        resolve: () => ({
          text: '你趁霧把驚魂未定的採藥人送出山隘，臨行回望竹廬燈火未說一字，哪怕前路再苦，也不願在白骨上學那套清高。',
          morality: 16,
          health: -4,
          fame: 6,
          skills: { qinggong: 5 },
          unlockMartial: true,
          addTags: ['清心寡慾'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'bury_skull_learn_art',
        label: '替親人重設毒陣掩埋枯骨，藏下血書苦練絕藝',
        hint: '得血書殘頁與絕藝，心境幽暗',
        resolve: () => ({
          text: '你幫著把潭邊遺物重新沉底，暗藏一張採藥人臨終寫的「血書殘頁」，從此與親人對弈品茗，卻總覺茶湯發苦。',
          comprehension: 6,
          morality: -16,
          skills: { neigong: 7, qimen: 5 },
          unlockMartial: true,
          addItems: ['血書殘頁'],
          addTags: ['孤僻執念'],
          addTracks: { intrigue: 1, martial: 2 },
        }),
      },
      {
        id: 'keep_evidence_stay_cold',
        label: '不動聲色藏好血書殘頁，暗學絕藝待羽翼豐滿',
        hint: '隱忍沉潛，悟性與內功俱進',
        isDefault: true,
        resolve: () => ({
          text: '你把「血書殘頁」縫進夾襖，表面依舊每日乖順奉茶問道，心底卻悄悄在算哪一日內功大成，能親手了結這筆舊債。',
          comprehension: 8,
          morality: -7,
          skills: { neigong: 6 },
          unlockMartial: true,
          addItems: ['血書殘頁'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, martial: 1 },
        }),
      },
    ],
  },
];

// 7 宗「家門秘物＆門派傳承信物」長遠回響插曲（持有後於人生中後段反覆呼應心境與實戰！）
export const DARK_AND_SECT_ITEM_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_item_blood_ledger',
    title: '密冊暗影',
    triggerLabel: '暗藏秘物',
    weight: 15,
    conditions: {
      minAge: 16,
      requiresAnyItems: ['染血密帳', '克扣軍符'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => {
      const item = pickOwnedItem(s.items, ['染血密帳', '克扣軍符']);
      if (s.morality >= 20) {
        return {
          text: pickFreshText(s, [
            `你匿名抄下「${item}」裡一頁勾結名錄投入巡撫衙門，貪官應聲落馬，心頭陳年陰影稍散。`,
            `重翻「${item}」時你暗中寫信提醒受害商戶避禍，未留姓名，只盼能替家門還清半分舊債。`,
          ]),
          morality: 6,
          fame: 4,
          comprehension: 3,
          addTracks: { karma: 1 },
        };
      }
      return {
        text: pickFreshText(s, [
          `酒樓偶遇「${item}」上名列其中的富商，你只輕提半句舊事，對方便臉色發白奉上封口銀兩。`,
          `你借「${item}」暗記的關卡人脈打點商路，銀兩源源入袋，卻總在數錢時覺得指尖微微發涼。`,
        ]),
        silver: randInt(120, 240),
        morality: -5,
        comprehension: 3,
        addTracks: { intrigue: 1, commerce: 1 },
      };
    },
  },

  {
    id: 'minor_item_dual_pouch',
    title: '藥香毒影',
    triggerLabel: '醫毒秘物',
    weight: 15,
    conditions: {
      minAge: 16,
      requiresAnyItems: ['雙面藥囊', '噬魂蠱盅'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => {
      const item = pickOwnedItem(s.items, ['雙面藥囊', '噬魂蠱盅']);
      if (s.morality >= 15) {
        return {
          text: pickFreshText(s, [
            `行經疫村時你取出「${item}」反推毒理配出解湯，救下數名病童，始信毒物在仁手亦能活人。`,
            `你對著「${item}」夜研以毒攻毒之術，救活一名誤食毒菌的樵夫，奇門醫理因而更上層樓。`,
          ]),
          morality: 5,
          health: 4,
          comprehension: 4,
          skills: { qimen: 4 },
          unlockMartial: true,
        };
      }
      return {
        text: pickFreshText(s, [
          `暗夜裡你開蓋餵養「${item}」中奇毒，毒性愈發精純詭譎，連近身蚊蚋皆無聲墜落窗台。`,
          `客棧遇歹人尋釁，你輕彈「${item}」餘粉令對方四肢發麻退散，奇門毒術更臻陰狠凌厲。`,
        ]),
        morality: -5,
        comprehension: 3,
        skills: { qimen: 5 },
        unlockMartial: true,
        addTracks: { craft: 1 },
      };
    },
  },

  {
    id: 'minor_item_stolen_manuscript',
    title: '紙頁血痕',
    triggerLabel: '染血遺卷',
    weight: 15,
    conditions: {
      minAge: 16,
      requiresAnyItems: ['盜名舊手稿', '血書殘頁'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => {
      const item = pickOwnedItem(s.items, ['盜名舊手稿', '血書殘頁']);
      if (s.morality >= 15) {
        return {
          text: pickFreshText(s, [
            `燈下細讀「${item}」，你尋訪故人後裔暗中歸還名分與遺澤，心境澄明，內息流轉竟豁然貫通。`,
            `你將「${item}」上的沉冤謄寫留存，夜裡打坐回想前人風骨，不覺間悟出幾分沉靜定力。`,
          ]),
          morality: 6,
          comprehension: 5,
          skills: { neigong: 4 },
          unlockMartial: true,
          addTracks: { karma: 1 },
        };
      }
      return {
        text: pickFreshText(s, [
          `你反覆推敲「${item}」字裡行間的破綻與暗語，既窺見江湖險惡，也練就一眼看穿人心的老辣。`,
          `重展「${item}」時墨漬如新，你冷笑將當中失傳秘法盡數記熟，只覺這世道原是成王敗寇。`,
        ]),
        morality: -4,
        comprehension: 6,
        skills: { qimen: 4 },
        unlockMartial: true,
        addTracks: { intrigue: 1 },
      };
    },
  },

  {
    id: 'minor_item_tainted_blade',
    title: '舊物生寒',
    triggerLabel: '家門舊物',
    weight: 15,
    conditions: {
      minAge: 16,
      requiresAnyItems: ['無主斷劍', '暗記黑鏢旗', '血鏽捕快牌', '黑心鬼秤'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => {
      const item = pickOwnedItem(s.items, ['無主斷劍', '暗記黑鏢旗', '血鏽捕快牌', '黑心鬼秤']);
      if (item === '無主斷劍') {
        return {
          text: pickFreshText(s, [
            '雨夜撫拭「無主斷劍」，缺口處隱約映出昔年往事，你揮劍斬落簷雨，劍勢愈發孤峭凌厲。',
            '你在荒林以「無主斷劍」試招，斷刃破風竟帶起淒清嘯聲，心中雖沉，劍道造詣卻暗自精進。',
          ]),
          morality: -3,
          skills: { sword: 5 },
          unlockMartial: true,
        };
      }
      if (item === '黑心鬼秤') {
        return {
          text: pickFreshText(s, [
            '茶肆議價時你摸著袖中「黑心鬼秤」，一眼便識破奸商動了手腳，反手低價收進一批緊俏好貨。',
            '看著「黑心鬼秤」上的暗記，你暗自警醒世道算計，倒在幾樁買賣裡省下不少冤枉銀兩。',
          ]),
          silver: randInt(90, 170),
          comprehension: 3,
          morality: -3,
        };
      }
      return {
        text: pickFreshText(s, [
          `途經險道遇黑道截路，你亮出「${item}」一角，對方竟神色微變放你過關，免去一場惡戰。`,
          `夜宿孤驛摩挲「${item}」，江湖黑白兩道的暗語門道盡浮心頭，令你行事多出幾分冷靜算計。`,
        ]),
        fame: 3,
        comprehension: 4,
        morality: -3,
        skills: { qinggong: 3 },
        unlockMartial: true,
      };
    },
  },

  {
    id: 'minor_item_sect_sword_sheath',
    title: '寒霜鳴鞘',
    triggerLabel: '門派信物：天山寒霜鞘',
    weight: 16,
    conditions: {
      minAge: 16,
      requiresItems: ['天山寒霜鞘'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '拂曉試劍時「天山寒霜鞘」忽生清越寒鳴，霜氣順著腕脈遊走，令你對天山劍意多了層體悟。',
        '客棧中幾名武林後輩認出你腰間「天山寒霜鞘」，紛紛拱手敬茶請教，連帶劍招切磋頗有所得。',
      ]),
      fame: 5,
      comprehension: 3,
      skills: { sword: 5, neigong: 2 },
      unlockMartial: true,
    }),
  },

  {
    id: 'minor_item_sect_bamboo_staff',
    title: '青竹風訊',
    triggerLabel: '門派信物：九節青竹杖',
    weight: 16,
    conditions: {
      minAge: 16,
      requiresItems: ['九節青竹杖'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '市井乞兒認出你手中「九節青竹杖」，暗中遞來江湖密報，助你搶先避開一樁針對行客的陷阱。',
        '你以「九節青竹杖」點地騰躍趕路，步法與杖影彼此呼應，竹杖幫歷代流傳的身法漸漸融會貫通。',
      ]),
      fortune: 4,
      fame: 4,
      skills: { qinggong: 4, palm: 3 },
      unlockMartial: true,
    }),
  },

  {
    id: 'minor_item_sect_relic_mixed',
    title: '傳承信物顯威',
    triggerLabel: '門派傳承信物',
    weight: 16,
    conditions: {
      minAge: 16,
      requiresAnyItems: ['鎮寺沉香尺', '玄陰白骨令', '青雲鐵臂環'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => {
      const item = pickOwnedItem(s.items, ['鎮寺沉香尺', '玄陰白骨令', '青雲鐵臂環']);
      if (item === '鎮寺沉香尺') {
        return {
          text: pickFreshText(s, [
            '靜坐焚香時握著「鎮寺沉香尺」，淡雅木氣寧心定神，久練難破的內息滯塞竟悄然融化。',
            '途遇焦躁武人欲在廟前動粗，你輕舉「鎮寺沉香尺」念聲佛號化解干戈，滿座香客皆生敬意。',
          ]),
          health: 4,
          morality: 5,
          fame: 4,
          skills: { neigong: 5 },
          unlockMartial: true,
        };
      }
      if (item === '玄陰白骨令') {
        return {
          text: pickFreshText(s, [
            '荒郊夜行遇邪道伏兵，你緩緩亮出「玄陰白骨令」，眾人頓時單膝伏地退散，反獻上幾兩孝敬。',
            '月下對著「玄陰白骨令」行功，森寒真氣貫穿經脈，威勢駭人卻令你眉宇間更添幾分陰鷙。',
          ]),
          silver: randInt(60, 120),
          morality: -5,
          fame: 4,
          skills: { neigong: 4, qimen: 3 },
          unlockMartial: true,
        };
      }
      return {
        text: pickFreshText(s, [
          '晨起戴著「青雲鐵臂環」反覆出拳百記，沉重鐵環逼出雙臂暗勁，收勢時掌風竟震落樹梢殘葉。',
          '鎮上少年武徒見你腕間「青雲鐵臂環」慕名切磋，你隨手拆解數招指點要領，自家拳掌亦更圓熟。',
        ]),
        health: 3,
        fame: 4,
        skills: { palm: 6 },
        unlockMartial: true,
      };
    },
  },
];
