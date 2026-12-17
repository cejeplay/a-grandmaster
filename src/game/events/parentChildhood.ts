import { randInt } from '../eventRunner';
import type { EventEffect, GameState } from '../types';

export interface ChildhoodParentRef {
  role: '父親' | '母親';
  name: string;
  backgroundId: string;
  backgroundLabel: string;
}

export interface ParentChildhoodEventDef {
  id: string;
  backgrounds: string[];
  minAge?: number;
  maxAge?: number;
  weight: number; // 一般事件 10–14；極端稀有印記事件 3–4
  once?: boolean;
  resolve: (state: GameState, parent: ChildhoodParentRef) => EventEffect;
}

// 1–10 歲父母事件庫（徹底去平庸化：每條事件皆有鮮明取捨或單一專精）
// 類型涵蓋：純加悟性 / 純加機緣 / 大加悟性減機緣 / 大加機緣減悟性 / 雙加但扣健康 / 純資源或武功
export const PARENT_CHILDHOOD_EVENTS: ParentChildhoodEventDef[] = [
  // ===== 嬰幼兒期（1–3 歲）通用事件，杜絕 1–2 歲重複「平安長大一歲」 =====
  {
    id: 'ch_infant_grab_test',
    backgrounds: [
      'beggar', 'peasant', 'vendor', 'artisan', 'innkeeper',
      'scholar', 'physician', 'constable', 'official', 'general',
      'merchant', 'escort', 'instructor', 'wanderer', 'noble_sect',
      'hero', 'bandit', 'poisoner', 'cultist', 'hermit',
    ],
    minAge: 1,
    maxAge: 2,
    weight: 14,
    once: true,
    resolve: (s, p) => {
      const blind = s.tags.includes('雙目失明');
      const roll = randInt(0, 2);
      if (roll === 0) {
        return {
          text: blind
            ? `週歲抓周禮上，你在${p.role}${p.name}面前伸手摸索便精準抓住一卷舊書與算籌，滿屋賓客讚你心思奇敏。`
            : `週歲抓周禮上，你在${p.role}${p.name}面前毫不猶豫抓起一卷舊書與算籌，滿屋賓客讚你聰慧過人。`,
          comprehension: randInt(7, 12),
        };
      }
      if (roll === 1) {
        return {
          text: `週歲抓周時你一把抓住木劍與銅鈴搖得叮噹作響，${p.role}${p.name}大笑稱你天生帶幾分江湖福氣。`,
          fortune: randInt(7, 12),
        };
      }
      return {
        text: blind
          ? `牙牙學語之際，${p.role}${p.name}抱著你四處串門，你豎起耳朵傾聽街巷人聲鳥鳴，反應格外機敏。`
          : `牙牙學語之際，${p.role}${p.name}抱著你四處串門，你睜大雙眼打量紅塵百態，哭聲洪亮身子結實。`,
        health: 4,
        fortune: randInt(5, 9),
      };
    },
  },
  {
    id: 'ch_infant_first_steps',
    backgrounds: [
      'beggar', 'peasant', 'vendor', 'artisan', 'innkeeper',
      'scholar', 'physician', 'constable', 'official', 'general',
      'merchant', 'escort', 'instructor', 'wanderer', 'noble_sect',
      'hero', 'bandit', 'poisoner', 'cultist', 'hermit',
    ],
    minAge: 1,
    maxAge: 3,
    weight: 12,
    once: true,
    resolve: (s, p) => ({
      text: s.tags.includes('雙目失明')
        ? `${p.role}${p.name}牽著你學步認物，你摔了幾跤卻不哭不鬧，反倒靜靜伏地細聽風聲與蟲鳴整整一下午。`
        : `${p.role}${p.name}牽著你學步認物，你摔了幾跤卻不哭不鬧，反而盯著地上爬行的螞蟻看了整整一下午。`,
      comprehension: randInt(6, 11),
    }),
  },
  {
    id: 'ch_toddler_lullaby',
    backgrounds: [
      'beggar', 'peasant', 'vendor', 'artisan', 'innkeeper',
      'scholar', 'physician', 'constable', 'official', 'general',
      'merchant', 'escort', 'instructor', 'wanderer', 'noble_sect',
      'hero', 'bandit', 'poisoner', 'cultist', 'hermit',
    ],
    minAge: 1,
    maxAge: 4,
    weight: 11,
    once: true,
    resolve: (_s, p) => ({
      text: `夏夜蟬鳴陣陣，${p.role}${p.name}搖著蒲扇輕哼古老童謠哄你入睡，你聽著聽著竟咯咯笑著沉沉睡去。`,
      health: 5,
      fortune: randInt(5, 9),
      morality: 3,
    }),
  },
  {
    id: 'ch_toddler_fever_care',
    backgrounds: [
      'beggar', 'peasant', 'vendor', 'artisan', 'innkeeper',
      'scholar', 'physician', 'constable', 'official', 'general',
      'merchant', 'escort', 'instructor', 'wanderer', 'noble_sect',
      'hero', 'bandit', 'poisoner', 'cultist', 'hermit',
    ],
    minAge: 2,
    maxAge: 5,
    weight: 10,
    once: true,
    resolve: (_s, p) => ({
      text: `換季時你發了兩日低燒，${p.role}${p.name}寸步不離拿濕帕子替你擦額降溫；退燒後你精神反倒更足了。`,
      health: 4,
      fortune: randInt(5, 8),
      morality: 4,
    }),
  },
  {
    id: 'ch_toddler_rain_puddle',
    backgrounds: [
      'beggar', 'peasant', 'vendor', 'artisan', 'innkeeper',
      'scholar', 'physician', 'constable', 'official', 'general',
      'merchant', 'escort', 'instructor', 'wanderer', 'noble_sect',
      'hero', 'bandit', 'poisoner', 'cultist', 'hermit',
    ],
    minAge: 2,
    maxAge: 5,
    weight: 10,
    once: true,
    resolve: (s, p) => ({
      text: s.tags.includes('天生跛足')
        ? `雨後廊下積了淺水，${p.role}${p.name}折了幾隻紙船放進水窪漂著，你拍手追著水紋看了好久。`
        : `雨後庭院積滿泥水，你趁${p.role}${p.name}轉身光腳踩得泥花四濺，雖挨了兩句輕斥，身子卻皮實了不少。`,
      health: 5,
      comprehension: randInt(4, 8),
    }),
  },
  {
    id: 'ch_toddler_kite_wind',
    backgrounds: [
      'beggar', 'peasant', 'vendor', 'artisan', 'innkeeper',
      'scholar', 'physician', 'constable', 'official', 'general',
      'merchant', 'escort', 'instructor', 'wanderer', 'noble_sect',
      'hero', 'bandit', 'poisoner', 'cultist', 'hermit',
    ],
    minAge: 3,
    maxAge: 5,
    weight: 10,
    once: true,
    resolve: (s, p) => ({
      text: s.tags.includes('雙目失明')
        ? `春風拂面，${p.role}${p.name}牽著你的手放紙鳶，讓你隔著繃緊的線軸細細感受風勢忽緊忽鬆。`
        : `春日暖風裡，${p.role}${p.name}帶著你把紙鳶放上晴空，你拉著線軸笑得滿臉通紅，跑得滿頭大汗。`,
      health: 4,
      fortune: randInt(6, 10),
    }),
  },
  {
    id: 'ch_toddler_story_night',
    backgrounds: [
      'beggar', 'peasant', 'vendor', 'artisan', 'innkeeper',
      'scholar', 'physician', 'constable', 'official', 'general',
      'merchant', 'escort', 'instructor', 'wanderer', 'noble_sect',
      'hero', 'bandit', 'poisoner', 'cultist', 'hermit',
    ],
    minAge: 3,
    maxAge: 5,
    weight: 11,
    once: true,
    resolve: (s, p) => ({
      text: s.tags.includes('憨直愚鈍')
        ? `燈下${p.role}${p.name}講起山精鬼怪與俠客故事，你眨巴著眼追問「那俠客晚上吃飽飯了沒」，逗得滿屋大笑。`
        : `油燈下${p.role}${p.name}給你講起九州見聞與江湖掌故，你托著腮聽得入神，心頭埋下一顆好奇種子。`,
      comprehension: s.tags.includes('憨直愚鈍') ? randInt(2, 4) : randInt(6, 10),
      fortune: randInt(4, 8),
    }),
  },
  // ===== 共用事件 =====
  {
    // 雙加但扣健康：苦難磨礪
    id: 'ch_shared_winter_poverty',
    backgrounds: ['beggar', 'peasant', 'vendor', 'wanderer'],
    minAge: 4,
    weight: 10,
    once: true,
    resolve: (s, p) =>
      s.silver >= 250
        ? {
            text: `暴雪封路三日，你隨${p.role}${p.name}把家中多餘熱粥與乾糧分給街頭受凍流民，見盡人間疾苦，心智漸漸懂事。`,
            silver: -Math.min(s.silver, randInt(20, 45)),
            comprehension: randInt(7, 11),
            fortune: randInt(7, 11),
            morality: 6,
          }
        : {
            text: `暴雪封路斷糧三日，${p.role}${p.name}把最後半塊乾糧讓給你。你在飢寒交迫中熬了過來，雖凍弱了底子，卻更懂惜命。`,
            health: -randInt(8, 12),
            silver: -Math.min(s.silver, randInt(4, 15)),
            comprehension: randInt(7, 11),
            fortune: randInt(7, 11),
          },
  },
  {
    // 大加機緣、減悟性：貪玩看熱鬧卻撞彩
    id: 'ch_shared_temple_fair',
    backgrounds: ['peasant', 'vendor', 'artisan', 'innkeeper', 'constable'],
    minAge: 3,
    weight: 10,
    once: true,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}帶你逛廟會，你整日只顧著追耍猴戲與糖畫，把教過的字全忘光，卻偏偏在戲台下撿到一塊不知哪位高人遺落的溫潤玉佩。`,
      fortune: randInt(14, 20),
      comprehension: -randInt(5, 8),
    }),
  },
  {
    // 純銀兩：富貴壓歲
    id: 'ch_shared_wealthy_allowance',
    backgrounds: ['merchant', 'official', 'noble_sect', 'innkeeper'],
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}今年進帳頗豐，大手筆替你置辦私產並存下一大筆壓歲銀兩。`,
      silver: randInt(100, 260),
    }),
  },
  {
    // 大加悟性、減機緣：埋首苦讀不問世事
    id: 'ch_shared_private_tutor',
    backgrounds: ['scholar', 'official', 'merchant', 'noble_sect', 'physician'],
    minAge: 6,
    weight: 11,
    resolve: (s, p) =>
      s.tags.includes('憨直愚鈍')
        ? {
            text: `${p.role}${p.name}將你關在書房督背四書五經，你捧書念到滿頭大汗卻只記住開頭三句，倒也磨出幾分踏實耐性。`,
            morality: 5,
            fortune: randInt(5, 9),
          }
        : {
            text: `${p.role}${p.name}將你關在書房嚴督背誦四書五經，你整年足不出戶、錯失無數外頭熱鬧，腦子卻被磨得異常靈光。`,
            comprehension: randInt(14, 20),
            fortune: -randInt(5, 8),
          },
  },
  {
    // 純武功根基（略耗體力）
    id: 'ch_shared_horse_stance',
    backgrounds: ['escort', 'instructor', 'general', 'hero', 'noble_sect', 'constable'],
    minAge: 5,
    weight: 12,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}天未亮便把你拎到院中紮馬步、練呼吸，操練得筋疲力盡，但拳掌與內息總算開了竅。`,
      health: -3,
      skills: { neigong: randInt(3, 6), palm: randInt(3, 6) },
      unlockMartial: true,
    }),
  },
  {
    // 純機緣：門縫結江湖緣
    id: 'ch_shared_jianghu_guests',
    backgrounds: ['innkeeper', 'hero', 'escort', 'wanderer', 'bandit', 'cultist'],
    minAge: 3,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}的神秘江湖故友深夜來訪，見你乖巧遞酒，大笑著拍拍你肩膀說「日後遇難報我名號」。`,
      fortune: randInt(11, 17),
    }),
  },
  {
    // 純健康＋少許機緣：深山採藥
    id: 'ch_shared_mountain_forage',
    backgrounds: ['peasant', 'physician', 'hermit', 'poisoner', 'bandit'],
    minAge: 4,
    weight: 10,
    resolve: (_s, p) => ({
      text: `你整季隨${p.role}${p.name}跋涉深山吸納草木清氣，意外撞見靈泉飲了兩口，體魄健壯非常。`,
      health: randInt(5, 10),
      fortune: randInt(8, 12),
    }),
  },

  // ===== 1. 流民乞丐 / 流落孤女 (beggar) =====
  {
    // 純悟性／惜福（按家底與性格動態切換，富貴人家絕不帶去城門討飯！）
    id: 'ch_beggar_alley',
    backgrounds: ['beggar'],
    minAge: 5,
    weight: 13,
    resolve: (s, p) => {
      const isSimple = s.tags.includes('憨直愚鈍');
      if (s.silver >= 200) {
        return {
          text: `${p.role}${p.name}帶你到城門外給流民施粥，輕聲說起昔年流落街頭的苦楚，叮囑你身在溫飽也不忘惜福。`,
          silver: -15,
          morality: 6,
          comprehension: isSimple ? randInt(2, 4) : randInt(6, 10),
          fortune: isSimple ? randInt(7, 11) : randInt(3, 6),
        };
      }
      if (isSimple) {
        return {
          text: `你跟著${p.role}${p.name}在城門角落討生活，雖聽不懂大人彎彎繞繞，憨厚笑臉卻總讓路人多塞給你半個熱饅頭。`,
          health: 3,
          morality: 5,
          fortune: randInt(9, 14),
        };
      }
      return {
        text: `你跟著${p.role}${p.name}在城門討生活，漸漸學會察言觀色辨認善心客，比同齡孩童早早懂事。`,
        comprehension: randInt(9, 14),
        silver: randInt(8, 18),
      };
    },
  },
  {
    // 純機緣：怪老頭賞雞
    id: 'ch_beggar_kind_elder',
    backgrounds: ['beggar'],
    minAge: 3,
    weight: 12,
    resolve: (_s, p) => ({
      text: `破廟避雨時，一名醉醺醺的怪老頭把半隻叫花雞塞給你與${p.role}${p.name}，臨走時竟往你懷裡塞了顆溫熱的無名藥丸。`,
      health: 5,
      fortune: randInt(13, 19),
    }),
  },
  {
    // 極端印記：市井油滑（加悟性減心性）
    id: 'ch_beggar_extreme_streetwise',
    backgrounds: ['beggar', 'vendor'],
    minAge: 5,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `你在三教九流間替${p.role}${p.name}見風使舵、隨機應變，小小年紀已練出一副圓滑機變的性子！`,
      comprehension: randInt(10, 14),
      silver: randInt(10, 35),
      morality: -6,
      addTags: ['市井油滑'],
    }),
  },

  // ===== 2. 平凡農夫 / 平凡農婦 (peasant) =====
  {
    // 純健康與銀兩：豐收
    id: 'ch_peasant_harvest',
    backgrounds: ['peasant'],
    weight: 12,
    resolve: (_s, p) => ({
      text: `今年風調雨順穀倉大滿，你幫${p.role}${p.name}曬穀收麥，吃得飽睡得香，身子長得結實。`,
      health: randInt(4, 8),
      silver: randInt(12, 30),
    }),
  },
  {
    // 旱災（家貧典當農具；家富則出糧濟鄰）
    id: 'ch_peasant_drought',
    backgrounds: ['peasant'],
    minAge: 4,
    weight: 9,
    resolve: (s, p) =>
      s.silver >= 250
        ? {
            text: `天降大旱田地龜裂，${p.role}${p.name}心繫鄉鄰，撥出些許家底買糧接濟佃戶，你跟著分米記帳深知稼穡艱難。`,
            silver: -35,
            morality: 8,
            comprehension: randInt(4, 8),
          }
        : {
            text: `天降大旱田地龜裂，${p.role}${p.name}典當農具才勉強換回幾斗粗糠，家底幾乎見空。`,
            health: -randInt(6, 10),
            silver: -Math.min(s.silver, randInt(10, 30)),
          },
  },
  {
    // 傻福事件：大加機緣、減悟性
    id: 'ch_peasant_ox_luck',
    backgrounds: ['peasant'],
    minAge: 6,
    weight: 10,
    once: true,
    resolve: (_s, p) => ({
      text: `你不愛認字只顧著幫${p.role}${p.name}在山坡放牛打盹，醒來卻見牛蹄竟刨出一隻前朝古瓷碗，被路過客商高價買走。`,
      fortune: randInt(14, 19),
      comprehension: -randInt(4, 7),
      silver: randInt(25, 65),
    }),
  },
  {
    // 極端印記：天生蠻力
    id: 'ch_peasant_extreme_bull',
    backgrounds: ['peasant', 'artisan'],
    minAge: 6,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `你日日替${p.role}${p.name}扛重柴挑滿桶井水，竟練出一雙連壯漢都自愧不如的「天生蠻力」！`,
      health: 8,
      skills: { palm: 8 },
      unlockMartial: true,
      addTags: ['天生蠻力'],
    }),
  },

  // ===== 3. 市井小販 / 市井婦人 (vendor) =====
  {
    // 大加悟性、減機緣：精打細算
    id: 'ch_vendor_abacus',
    backgrounds: ['vendor'],
    minAge: 6,
    weight: 13,
    resolve: (_s, p) => ({
      text: `你日日蹲在攤檔替${p.role}${p.name}撥算盤、錙銖必較，頭腦變得極為精明，卻少了一份隨緣自在的赤子氣。`,
      silver: randInt(20, 55),
      comprehension: randInt(14, 19),
      fortune: -randInt(5, 8),
    }),
  },
  {
    // 純機緣：古怪銅錢
    id: 'ch_vendor_odd_trinket',
    backgrounds: ['vendor'],
    minAge: 3,
    weight: 11,
    resolve: (_s, p) => ({
      text: `收攤時${p.role}${p.name}在泥縫裡拾得一枚刻滿奇異篆文的古錢給你掛在頸間，從此每逢小災總能逢凶化吉。`,
      fortune: randInt(12, 18),
    }),
  },

  // ===== 4. 手藝工匠 / 織布繡娘 (artisan) =====
  {
    // 純悟性：靜心鑽研
    id: 'ch_artisan_craft',
    backgrounds: ['artisan'],
    minAge: 6,
    weight: 13,
    resolve: (_s, p) => ({
      text: `你看著${p.role}${p.name}專注雕木飛針，學會沉心靜氣剖析結構，對世間器物脈絡一點就通。`,
      silver: randInt(15, 45),
      comprehension: randInt(11, 17),
    }),
  },
  {
    // 奇門入門＋純機緣
    id: 'ch_artisan_secret_mechanism',
    backgrounds: ['artisan'],
    minAge: 5,
    weight: 10,
    resolve: (_s, p) => ({
      text: `有黑袍奇人重金請${p.role}${p.name}修補精巧機關匣，你在旁幫手遞工具，順勢窺得幾分奇門機巧。`,
      silver: randInt(40, 95),
      skills: { qimen: randInt(4, 8) },
      unlockMartial: true,
      fortune: randInt(6, 10),
    }),
  },
  {
    // 極端印記：心靈手巧
    id: 'ch_artisan_extreme_nimble',
    backgrounds: ['artisan'],
    minAge: 6,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `你跟隨${p.role}${p.name}練出一雙穩如磐石、疾如穿花的巧手，獲得「心靈手巧」印記！`,
      comprehension: 10,
      skills: { qimen: 6 },
      unlockMartial: true,
      addTags: ['心靈手巧'],
    }),
  },

  // ===== 5. 客棧掌櫃 / 客棧老闆娘 (innkeeper) =====
  {
    // 純武功＋機緣：大堂劍客交鋒
    id: 'ch_innkeeper_brawl',
    backgrounds: ['innkeeper'],
    minAge: 6,
    weight: 12,
    resolve: (_s, p) => ({
      text: `大堂兩名絕頂劍客一言不合拔劍過招，${p.role}${p.name}護你躲在櫃檯後，你卻透過木縫目睹了一生難遇的劍影輕功！`,
      skills: { sword: 5, qinggong: 5 },
      unlockMartial: true,
      fortune: randInt(9, 14),
    }),
  },
  {
    // 純銀兩：打賞
    id: 'ch_innkeeper_tip',
    backgrounds: ['innkeeper'],
    minAge: 6,
    weight: 11,
    resolve: (_s, p) => ({
      text: `你機靈地幫${p.role}${p.name}招呼豪闊鏢頭添茶送酒，對方大喜之下甩手賞下一錠雪花銀。`,
      silver: randInt(50, 140),
    }),
  },

  // ===== 6. 私塾先生 / 書香門第 (scholar) =====
  {
    // 純悟性爆發
    id: 'ch_scholar_classics',
    backgrounds: ['scholar'],
    minAge: 6,
    weight: 14,
    resolve: (s, p) =>
      s.tags.includes('憨直愚鈍')
        ? {
            text: `${p.role}${p.name}教你背誦古文，你磕磕絆絆背完卻把意思全記混，逗得先生搖頭苦笑，倒也多得幾分厚道。`,
            morality: 5,
            fortune: randInt(7, 11),
          }
        : {
            text: `${p.role}${p.name}教你拆解古文義理，你觸類旁通，常問出令老學究拍案叫絕的獨到見解。`,
            comprehension: randInt(13, 19),
          },
  },
  {
    // 純機緣：舊書箱翻出秘記
    id: 'ch_scholar_old_scroll',
    backgrounds: ['scholar'],
    minAge: 5,
    weight: 10,
    resolve: (_s, p) => ({
      text: `你在${p.role}${p.name}塵封已久的舊書箱底層，竟翻出一頁夾在詩集裡的無名道家導氣殘篇。`,
      fortune: randInt(10, 16),
      skills: { neigong: 4 },
      unlockMartial: true,
    }),
  },
  {
    // 極端印記：過目不忘（純高悟性）
    id: 'ch_scholar_extreme_photographic',
    backgrounds: ['scholar', 'official'],
    minAge: 6,
    weight: 3,
    once: true,
    resolve: (s, p) =>
      s.tags.includes('憨直愚鈍')
        ? {
            text: `${p.role}${p.name}教你背誦典籍，你雖記不住文言大意，卻總能一字不差背下街頭兒歌與菜譜，令長輩哭笑不得。`,
            fortune: randInt(10, 15),
            morality: 4,
          }
        : {
            text: `${p.role}${p.name}驚覺你竟能將整本典籍一字不差倒背如流——你自幼覺醒罕見的「過目不忘」！`,
            comprehension: randInt(16, 22),
            addTags: ['過目不忘'],
          },
  },

  // ===== 7. 遊方郎中 / 採藥醫女 (physician) =====
  {
    // 純悟性＋健康：背穴道藥方
    id: 'ch_physician_herbs',
    backgrounds: ['physician'],
    minAge: 6,
    weight: 13,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}教你背誦百草藥性與周身三百六十五處大穴，醫道穴理爛熟於心。`,
      health: 4,
      comprehension: randInt(11, 16),
    }),
  },
  {
    // 純機緣＋銀兩＋心性：救重傷俠客
    id: 'ch_physician_save_stranger',
    backgrounds: ['physician'],
    minAge: 4,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}深夜救活一名滿身刀傷的蒙面大俠，對方留下百兩診金並鄭重記下了你的名字。`,
      silver: randInt(90, 220),
      fortune: randInt(12, 18),
      morality: 8,
    }),
  },
  {
    // 極端印記：通曉醫理
    id: 'ch_physician_extreme_medical',
    backgrounds: ['physician'],
    minAge: 6,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `長年隨${p.role}${p.name}望聞問切，你小小年紀竟已能獨自開方施針，獲得「通曉醫理」！`,
      health: 6,
      skills: { qimen: 6 },
      unlockMartial: true,
      addTags: ['通曉醫理'],
    }),
  },

  // ===== 8. 官府捕快 / 衙門女眷 (constable) =====
  {
    // 純悟性：推理破案
    id: 'ch_constable_patrol',
    backgrounds: ['constable'],
    minAge: 6,
    weight: 13,
    resolve: (s, p) =>
      s.tags.includes('憨直愚鈍')
        ? {
            text: `你愛聽${p.role}${p.name}講述抓賊故事，雖記不清案情曲折，卻牢牢記住做人不可欺善怕惡。`,
            morality: 8,
            fortune: randInt(6, 10),
          }
        : {
            text: `你愛聽${p.role}${p.name}講述江湖懸案，竟單憑幾句供詞就點破真兇破綻，心思縝密非常。`,
            comprehension: randInt(11, 17),
            morality: 5,
          },
  },
  {
    // 純武功：衙門擒拿
    id: 'ch_constable_capture_skills',
    backgrounds: ['constable'],
    minAge: 5,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}教你衙門拿人點穴的實戰散手，雖不好看卻招招直指要害。`,
      skills: { palm: randInt(4, 7), qimen: randInt(3, 6) },
      unlockMartial: true,
    }),
  },

  // ===== 9. 朝廷文官 / 官宦千金 (official) =====
  {
    // 大加悟性、減機緣：官場權謀
    id: 'ch_official_politics',
    backgrounds: ['official'],
    minAge: 6,
    weight: 13,
    resolve: (s, p) =>
      s.tags.includes('憨直愚鈍')
        ? {
            text: `你在屏風後聽${p.role}${p.name}與同僚你來我往說了半日官話，聽得雲裡霧裡打起瞌睡，反倒躲過許多煩心事。`,
            health: 4,
            fortune: randInt(7, 12),
          }
        : {
            text: `你在屏風後聽透${p.role}${p.name}與同僚的勾心鬥角，早早洞悉權謀人心，卻也變得多疑算計，少了幾分隨心造化。`,
            comprehension: randInt(15, 21),
            fortune: -randInt(6, 9),
            fame: 4,
          },
  },
  {
    // 雙加但破財受挫：朝堂貶官
    id: 'ch_official_demotion',
    backgrounds: ['official'],
    minAge: 6,
    weight: 6,
    resolve: (s, p) => ({
      text: `朝堂政爭波及，${p.role}${p.name}慘遭罰俸外放，府中門庭冷落，你大起大落之間看破不少世情。`,
      silver: -Math.min(s.silver, randInt(160, 420)),
      comprehension: randInt(9, 14),
    }),
  },

  // ===== 10. 邊關將領 / 將門之女 (general) =====
  {
    // 純武功＋健康：校場操練
    id: 'ch_general_camp',
    backgrounds: ['general'],
    minAge: 7,
    weight: 14,
    resolve: (_s, p) => ({
      text: `你在${p.role}${p.name}的邊關校場隨軍士練長拳硬功，日曬雨淋之下筋骨如鐵。`,
      health: 5,
      skills: { palm: randInt(5, 9), neigong: randInt(3, 6) },
      unlockMartial: true,
    }),
  },
  {
    // 雙加但扣健康：邊關烽火死裡逃生
    id: 'ch_general_border_raid',
    backgrounds: ['general'],
    minAge: 5,
    weight: 8,
    resolve: (_s, p) => ({
      text: `敵騎夜襲烽火漫天，${p.role}${p.name}殺出重圍護你脫險。你在箭雨中受了驚傷，卻從生死一線間覺醒驚人膽識與氣運。`,
      health: -randInt(8, 13),
      comprehension: randInt(8, 12),
      fortune: randInt(10, 15),
      fame: 6,
    }),
  },
  {
    // 極端印記：軍旅鐵骨
    id: 'ch_general_extreme_iron',
    backgrounds: ['general', 'instructor'],
    minAge: 6,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `在${p.role}${p.name}近乎苛酷的軍中操練下，你竟鍛出一身耐打抗痛的「軍旅鐵骨」！`,
      health: 10,
      skills: { palm: 8, neigong: 6 },
      unlockMartial: true,
      addTags: ['軍旅鐵骨'],
    }),
  },

  // ===== 11. 行商富賈 / 商賈之女 (merchant) =====
  {
    // 大加機緣、減悟性：錦衣玉食貪玩巡遊
    id: 'ch_merchant_caravan',
    backgrounds: ['merchant'],
    minAge: 4,
    weight: 12,
    resolve: (_s, p) => ({
      text: `你跟著${p.role}${p.name}的商隊吃喝玩樂遊山玩水，功課荒廢不少，卻一路結識奇人異客、好運連連。`,
      silver: randInt(120, 300),
      fortune: randInt(14, 19),
      comprehension: -randInt(4, 7),
    }),
  },
  {
    // 純武功：重金請護院教拳
    id: 'ch_merchant_bodyguard',
    backgrounds: ['merchant'],
    minAge: 5,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}重金聘請成名武師護院，你拿珍稀零嘴換來護院私授實戰拳腳與輕身法。`,
      skills: { palm: randInt(4, 7), qinggong: randInt(3, 5) },
      unlockMartial: true,
    }),
  },
  {
    // 極端印記：財緣亨通
    id: 'ch_merchant_extreme_gold',
    backgrounds: ['merchant'],
    minAge: 5,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `自幼在金銀帳房中打滾，${p.role}${p.name}驚嘆你對商機與財氣天生敏感，獲得「財緣亨通」！`,
      silver: randInt(260, 520),
      addTags: ['財緣亨通'],
    }),
  },

  // ===== 12. 鏢局鏢師 / 鏢局女眷 (escort) =====
  {
    // 純悟性：辨兵器切口
    id: 'ch_escort_yard',
    backgrounds: ['escort'],
    minAge: 6,
    weight: 13,
    resolve: (_s, p) => ({
      text: `鏢局院中刀槍林立，${p.role}${p.name}逐一拆解各派兵器招路與江湖暗語，你一點便透。`,
      comprehension: randInt(10, 16),
    }),
  },
  {
    // 純武功＋機緣：跟押近鏢
    id: 'ch_escort_journey',
    backgrounds: ['escort'],
    minAge: 6,
    weight: 11,
    resolve: (_s, p) => ({
      text: `你跟隨${p.role}${p.name}押了一趟近鏢，沿途見識綠林豪客以武會友，收穫不淺。`,
      fortune: randInt(9, 14),
      skills: { qinggong: randInt(3, 6), palm: randInt(2, 5) },
      unlockMartial: true,
      morality: 6,
    }),
  },

  // ===== 13. 武館教頭 / 武師傳人 (instructor) =====
  {
    // 純武功：木人樁
    id: 'ch_instructor_wooden_dummy',
    backgrounds: ['instructor'],
    minAge: 6,
    weight: 14,
    resolve: (_s, p) => ({
      text: `武館喊殺震天，你日夜對著木人樁模仿${p.role}${p.name}發勁拆招，拳掌功底紮實遠超同齡。`,
      skills: { palm: randInt(6, 10), neigong: randInt(3, 6) },
      unlockMartial: true,
    }),
  },
  {
    // 純悟性：觀踢館變招
    id: 'ch_instructor_challenger',
    backgrounds: ['instructor'],
    minAge: 5,
    weight: 11,
    resolve: (_s, p) => ({
      text: `外地武師登門踢館，${p.role}${p.name}後發先至破招取勝，你盯著勝負電光火石的一瞬竟悟出破招之理！`,
      comprehension: randInt(12, 18),
      fame: 3,
    }),
  },

  // ===== 14. 落魄劍客 / 江湖散人 (wanderer) =====
  {
    // 純劍法＋悟性：醉演竹劍
    id: 'ch_wanderer_broken_sword',
    backgrounds: ['wanderer'],
    minAge: 6,
    weight: 13,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}醉酒後折竹演劍，你凝神細觀那股蕭索劍意，對劍理大有所悟。`,
      skills: { sword: randInt(6, 11) },
      unlockMartial: true,
      comprehension: randInt(8, 13),
    }),
  },
  {
    // 大加機緣、減悟性：四海瘋跑撞奇運
    id: 'ch_wanderer_drifting',
    backgrounds: ['wanderer'],
    weight: 12,
    resolve: (_s, p) => ({
      text: `你隨${p.role}${p.name}四海漂泊從不進學堂，連字都認不全，卻偏偏處處遇見千載難逢的江湖奇事。`,
      fortune: randInt(16, 22),
      comprehension: -randInt(4, 7),
    }),
  },
  {
    // 極端印記：天生劍心
    id: 'ch_wanderer_extreme_sword_heart',
    backgrounds: ['wanderer', 'hero'],
    minAge: 6,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `你隨手一枝枯木竟接住${p.role}${p.name}戲耍劈來的一劍，渾然天成，覺醒罕見的「天生劍心」！`,
      comprehension: 10,
      skills: { sword: 10 },
      unlockMartial: true,
      addTags: ['天生劍心'],
    }),
  },

  // ===== 15. 名門傳人 / 世家千金 (noble_sect) =====
  {
    // 純武功＋健康：宗族洗髓
    id: 'ch_noble_lineage',
    backgrounds: ['noble_sect'],
    minAge: 5,
    weight: 13,
    resolve: (_s, p) => ({
      text: `世家規矩森嚴，${p.role}${p.name}請宗族長老以靈藥替你洗髓築基，直接打下名門內功與劍術底子。`,
      health: 6,
      skills: { neigong: randInt(5, 9), sword: randInt(4, 7) },
      unlockMartial: true,
      fame: 4,
    }),
  },
  {
    // 純悟性：藏書樓秘笈筆記
    id: 'ch_noble_library',
    backgrounds: ['noble_sect'],
    minAge: 5,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}特許你進入家傳藏書樓翻閱前人武學批註，對各家招數原理融會貫通。`,
      comprehension: randInt(12, 18),
    }),
  },

  // ===== 16. 江湖大俠 / 江湖女俠 (hero) =====
  {
    // 純機緣＋名望：白髮名宿賜福
    id: 'ch_hero_senior_blessing',
    backgrounds: ['hero'],
    minAge: 3,
    weight: 13,
    resolve: (_s, p) => ({
      text: `一名白髮武林名宿感念${p.role}${p.name}大義，探訪時順手以純陽真氣替你疏通筋脈並贈言結緣。`,
      health: 5,
      fortune: randInt(13, 19),
      fame: 6,
    }),
  },
  {
    // 純心性＋悟性：俠義身教
    id: 'ch_hero_righteousness',
    backgrounds: ['hero'],
    minAge: 6,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}行俠仗義歸來，將江湖是非與武道本心講給你聽，你深明大義、心智豁達。`,
      comprehension: randInt(8, 13),
      morality: 14,
      fame: 4,
    }),
  },

  // ===== 17. 綠林好漢 / 山寨女匪 (bandit) =====
  {
    // 大加機緣、減悟性：山寨野性撒野
    id: 'ch_bandit_fortress',
    backgrounds: ['bandit'],
    minAge: 6,
    weight: 13,
    resolve: (_s, p) => ({
      text: `你在山寨跟${p.role}${p.name}與眾草莽大口吃肉、滿山撒野，壓根不肯靜心讀半行書，卻練出驚人野性直覺與好運。`,
      health: 4,
      fortune: randInt(14, 19),
      comprehension: -randInt(4, 7),
      skills: { qinggong: randInt(3, 6) },
      unlockMartial: true,
    }),
  },
  {
    // 純銀兩＋扣心性：劫富分贓
    id: 'ch_bandit_loot',
    backgrounds: ['bandit'],
    minAge: 6,
    weight: 10,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}劫下貪官車隊凱旋，分了一包雪花銀與奇巧暗器給你當玩具。`,
      silver: randInt(70, 180),
      morality: -6,
    }),
  },

  // ===== 18. 用毒奇人 / 苗疆蠱女 (poisoner) =====
  {
    // 純悟性＋奇門：辨毒物
    id: 'ch_poisoner_bugs',
    backgrounds: ['poisoner'],
    minAge: 6,
    weight: 13,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}教你剖析百種毒蟲毒草的相生相剋之理，你思維詭譎靈動，奇門天賦漸顯。`,
      comprehension: randInt(10, 15),
      skills: { qimen: randInt(3, 6) },
      unlockMartial: true,
    }),
  },
  {
    // 雙加但扣健康：毒湯洗髓
    id: 'ch_poisoner_bath',
    backgrounds: ['poisoner'],
    minAge: 6,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}以烈性毒草煎湯替你浸泡筋骨，你痛得滿頭冷汗差點昏厥，撐過去後竟隱約感應奇門玄機。`,
      health: -randInt(8, 13),
      comprehension: randInt(7, 11),
      fortune: randInt(8, 12),
      skills: { qimen: 5 },
      unlockMartial: true,
    }),
  },
  {
    // 極端印記：百毒不侵
    id: 'ch_poisoner_extreme_immune',
    backgrounds: ['poisoner'],
    minAge: 5,
    weight: 4,
    once: true,
    resolve: (_s, p) => ({
      text: `你誤吞${p.role}${p.name}煉製的奇毒藥丸竟九死一生熬了過來，從此體質大變，獲得「百毒不侵」！`,
      health: -10,
      fortune: randInt(12, 18),
      addTags: ['百毒不侵'],
    }),
  },

  // ===== 19. 魔門中人 / 邪道妖女 (cultist) =====
  {
    // 大加悟性、減機緣：冷酷魔道教條
    id: 'ch_cultist_doctrine',
    backgrounds: ['cultist'],
    minAge: 6,
    weight: 13,
    resolve: (s, p) =>
      s.tags.includes('憨直愚鈍')
        ? {
            text: `${p.role}${p.name}板著臉教你魔門弱肉強食的規矩，你聽完呆呆點頭卻轉身給野貓分了肉乾，氣得親人哭笑不得。`,
            morality: 4,
            fortune: randInt(7, 12),
          }
        : {
            text: `${p.role}${p.name}教你摒棄天命仁慈、凡事以冷酷算計奪取先機，你心思銳利如刀，卻也與天地祥和漸行漸遠。`,
            comprehension: randInt(15, 21),
            fortune: -randInt(6, 9),
            morality: -12,
          },
  },
  {
    // 純武功（傷身減善）：魔門入門
    id: 'ch_cultist_secret_art',
    backgrounds: ['cultist'],
    minAge: 5,
    weight: 11,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}傳你詭譎霸道的魔門速成心法，進境極快卻帶著幾分傷身戾氣。`,
      skills: { neigong: randInt(6, 11), qinggong: randInt(4, 8) },
      unlockMartial: true,
      health: -5,
      morality: -8,
    }),
  },
  {
    // 極端印記：魔氣入體（雙加但大扣健康）
    id: 'ch_cultist_extreme_aura',
    backgrounds: ['cultist'],
    minAge: 6,
    weight: 3,
    once: true,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}深夜練功走岔，霸道真氣倒灌進你經脈！你劇痛昏迷三日，醒來竟身懷「魔氣入體」！`,
      health: -14,
      skills: { neigong: 12, qimen: 6 },
      unlockMartial: true,
      comprehension: 8,
      fortune: 8,
      addTags: ['魔氣入體'],
    }),
  },

  // ===== 20. 隱世高人 / 谷中隱士 (hermit) =====
  {
    // 純悟性爆發：對弈論道
    id: 'ch_hermit_nature',
    backgrounds: ['hermit'],
    minAge: 6,
    weight: 14,
    resolve: (_s, p) => ({
      text: `你隨${p.role}${p.name}在雲霧深谷觀瀑聽松、手談對弈，靈台澄明，悟性遠超塵世凡童。`,
      comprehension: randInt(14, 20),
    }),
  },
  {
    // 純武功：無名內功身法
    id: 'ch_hermit_breath',
    backgrounds: ['hermit'],
    minAge: 5,
    weight: 12,
    resolve: (_s, p) => ({
      text: `${p.role}${p.name}教你模仿松間白猿與山鷹吐納騰躍，看似嬉戲，實則暗藏無上內功與輕功。`,
      skills: { neigong: randInt(6, 11), qinggong: randInt(5, 8) },
      unlockMartial: true,
      health: 4,
    }),
  },
  {
    // 極端印記：山野靈覺（純高機緣）
    id: 'ch_hermit_extreme_sense',
    backgrounds: ['hermit'],
    minAge: 6,
    weight: 4,
    once: true,
    resolve: (_s, p) => ({
      text: `常年隨${p.role}${p.name}在絕谷聽風辨物，你竟養成能預感吉凶禍福的「山野靈覺」！`,
      fortune: randInt(15, 22),
      addTags: ['山野靈覺'],
    }),
  },
];
