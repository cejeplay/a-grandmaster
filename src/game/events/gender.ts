import { getTotalMartial } from '../attributes';
import { clamp, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 性別多元化與禁忌奇功事件線
export const GENDER_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'forbidden_wuxiang_manual',
    title: '無相殘卷',
    focusTags: ['martial', 'jianghu'],
    weight: (s) => (s.focus === 'jianghu' ? 5 : 3.5),
    conditions: {
      minAge: 18,
      maxAge: 48,
      once: true,
      custom: (s) =>
        s.fortune >= 45 ||
        s.focus === 'jianghu' ||
        s.focus === 'martial' ||
        s.tags.includes('孤僻執念') ||
        s.tags.includes('背負血仇') ||
        s.tags.includes('門派棄徒'),
    },
    description: (s) =>
      s.gender === '男'
        ? '你在古剎暗格中拾得一本禁忌殘卷，開篇赫然寫著「欲練神功，先斷凡根」，據聞練成後身法如鬼魅、天下難逢敵手。'
        : '你在古剎暗格中拾得一本禁忌殘卷，載有逆轉陰陽、重塑經脈之奇法，修之可獲絕世功力，然自身陰陽之象將從此大變。',
    options: (s) => {
      const isMale = s.gender === '男';
      const nextGender = isMale ? '淨身' : s.gender === '女' ? '陰陽同體' : '無相';
      return [
        {
          id: 'practice',
          label: isMale ? '狠心揮劍，強練禁忌神功' : '逆運陰陽，強練無相奇功',
          hint: `武功暴漲，但損耗健康並改變性別（→ ${nextGender}）`,
          resolve: () => ({
            text: isMale
              ? '你狠下決心照卷修練，劇痛過後真氣貫通全身，身法疾如鬼魅，功力暴漲！'
              : '你逆運經脈強練無相奇功，脫胎換骨，舉手投足間已超脫尋常男女之相，功力暴漲！',
            health: -18,
            skills: {
              sword: clamp(randInt(14, 20), 12, 22),
              qinggong: clamp(randInt(14, 20), 12, 22),
              neigong: 10,
            },
            unlockMartial: true,
            fame: 14,
            setGender: nextGender,
            addTags: ['無相之體'],
          }),
        },
        {
          id: 'sell',
          label: '不涉禁忌，暗中轉售殘卷',
          hint: '換取豐厚銀兩，不改己身',
          resolve: () => {
            const earned = randInt(400, 900);
            return {
              text: `你深知此功代價太大，將殘卷暗中轉售予神秘買家，得銀 ${earned} 兩。`,
              silver: earned,
            };
          },
        },
        {
          id: 'extract_safe_and_burn',
          label: '只摘錄無涉禁忌的輕身步法殘句，隨後將原卷投入火盆徹底焚毀',
          hint: '杜絕奇功禍害，穩得心性、悟性與輕功',
          isDefault: true,
          resolve: () => ({
            text: '你記下幾頁尋常身法騰挪之術，旋即將禁忌殘卷投入火盆燒成灰燼，既不失機緣亦心無掛礙。',
            morality: 8,
            comprehension: 4,
            skills: { qinggong: 5 },
            unlockMartial: true,
          }),
        },
        {
          id: 'secret_medical_harmonize_wuxiang',
          label: '以深厚醫道拆解經脈逆行之弊，改寫出不改凡相亦不傷元氣的調和心法',
          hint: '通曉醫理或持有青囊醫典方可改寫',
          isSecret: true,
          available: (st) =>
            st.tags.includes('通曉醫理') || (st.items ?? []).includes('青囊醫典'),
          resolve: () => ({
            text: '你憑藉精深醫道看破原卷剛猛偏激之處，以針灸與導氣之術重新接續十二正經，竟在不損健康、不改原本凡相之下盡得七成神功真髓！',
            health: 10,
            comprehension: 6,
            fame: 14,
            skills: { neigong: 12, qinggong: 12, sword: 10 },
            unlockMartial: true,
          }),
        },
      ];
    },
  },
  {
    id: 'yinyang_elixir_shift',
    title: '太陰易形丹',
    focusTags: ['cultivate', 'jianghu'],
    weight: 3.5,
    conditions: {
      minAge: 20,
      maxAge: 56,
      once: true,
      custom: (s) => s.fortune >= 45 || s.health <= 62,
    },
    description:
      '你在秘谷遇見一名鶴髮醫仙，他贈你一顆「太陰易形丹」，言明服之可洗髓易骨、大幅續命，卻會徹底轉化陰陽之身。',
    options: (s) => {
      const targetGender =
        s.gender === '男' ? '女' : s.gender === '女' ? '男' : '無相';
      return [
        {
          id: 'take_elixir',
          label: `服下易形丹（性別 → ${targetGender}）`,
          hint: '洗髓續命，健康與武功雙雙受益',
          resolve: () => ({
            text: `丹藥入腹如冰火交融，醒來時你已脫胎換骨，氣血充盈如新生，身形徹底化為「${targetGender}」之相！`,
            health: 26,
            skills: { neigong: 12, qinggong: 8 },
            unlockMartial: true,
            setGender: targetGender,
            removeTags: ['暗傷纏身'],
          }),
        },
        {
          id: 'ask_pulse_recipe',
          label: '婉拒易形奇丹，改請醫仙替自己把脈疏通經脈並抄錄半篇固本藥方',
          hint: '不改己身，穩步調養氣血並增進悟性與內息',
          isDefault: true,
          resolve: (st) => ({
            text: '你謝絕易形奇丹，醫仙讚你守心不惑，順手替你施針疏通幾處淤滯經脈，並口授半篇固本湯方。',
            health: 10,
            comprehension: 5,
            morality: 4,
            skills: st.martialUnlocked ? { neigong: 4 } : undefined,
          }),
        },
        {
          id: 'trade_for_tonic',
          label: '向醫仙討換三丸尋常培元丹與一匣珍稀山藥，留作日後行走江湖之用',
          hint: '不改凡相，補血之餘順帶小賺藥材錢與機緣',
          resolve: () => ({
            text: '醫仙哈哈大笑，收回易形丹改贈你三丸益氣培元丹與數味名貴山藥，出谷轉售餘藥亦換得一筆盤纏。',
            health: 16,
            silver: 100,
            fortune: 4,
          }),
        },
      ];
    },
  },
  {
    id: 'cold_poison_yin_shift',
    title: '寒毒逆脈・冰火易相',
    focusTags: ['martial', 'cultivate'],
    weight: 3.5,
    conditions: {
      minAge: 20,
      maxAge: 52,
      martialUnlocked: true,
      once: true,
      custom: (s) =>
        s.health <= 75 ||
        s.skills.neigong >= 25 ||
        s.tags.includes('暗傷纏身'),
    },
    description:
      '你練功走岔氣血，陳年寒毒反噬丹田。隱谷怪醫診脈後直言：要麼散盡原脈以陰陽逆轉法重鑄根骨，要麼硬扛劇痛鎮壓寒毒。',
    options: (s) => {
      const targetGender =
        s.gender === '男' ? '女' : s.gender === '女' ? '男' : '無相';
      return [
        {
          id: 'reverse_meridian_shift',
          label: `依怪醫之法逆轉陰陽重鑄根骨（性別 → ${targetGender}）`,
          hint: '徹底清毒續命、內功輕功暴進，但陰陽身相從此大變',
          resolve: () => ({
            text: `七日冰火淬骨過後，寒毒盡數化為精純真氣，你醒來時身形已徹底轉化為「${targetGender}」之相，經脈寬闊倍增！`,
            health: 22,
            skills: { neigong: 15, qinggong: 9 },
            unlockMartial: true,
            setGender: targetGender,
            removeTags: ['暗傷纏身'],
            addTags: ['無相之體'],
          }),
        },
        {
          id: 'suppress_cold_poison',
          label: '咬牙以自身純粹真氣硬壓寒毒，守住原本凡相',
          hint: '氣血大損，但鍛出極硬骨氣與內力底子',
          isDefault: true,
          resolve: () => ({
            text: '你熬過三晝夜刺骨寒潮，雖咳出幾口淤血傷了元氣，終究靠硬骨頭把寒毒強行鎖回氣海。',
            health: -14,
            skills: { neigong: 8 },
            unlockMartial: true,
            morality: 6,
            addTags: ['逆運硬骨'],
          }),
        },
        {
          id: 'hire_doctors_slow_cure',
          label: '散銀二百六十兩延請名醫以溫藥針灸緩慢化毒',
          hint: '花錢保穩，不改身相兼略通藥理',
          resolve: (st) => ({
            text: '三名老郎中日夜輪番施針煎藥，花去一大筆盤纏後總算替你穩住寒毒，你也順勢記下幾手行針法門。',
            silver: -Math.min(st.silver, 260),
            health: 10,
            comprehension: 6,
            addTags: ['通曉醫理'],
          }),
        },
      ];
    },
  },
  {
    id: 'miao_soul_vessel_shift',
    title: '苗疆借壽・陰陽換相',
    focusTags: ['jianghu', 'cultivate'],
    weight: 3,
    conditions: {
      minAge: 24,
      maxAge: 58,
      once: true,
      custom: (s) =>
        s.health <= 70 || s.skills.qimen >= 20 || s.fortune >= 45,
    },
    description:
      '行腳苗疆深寨時，一名白髮巫老盯著你的氣脈低笑：他有失傳的「雙蛇借壽儀」，能借陰陽換相替你大增生機與奇門靈覺。',
    options: (s) => {
      const targetGender =
        s.gender === '男' || s.gender === '女'
          ? '陰陽同體'
          : s.gender === '淨身'
            ? '無相'
            : '女';
      return [
        {
          id: 'accept_twin_serpent',
          label: `踏入祭壇行雙蛇借壽儀（性別 → ${targetGender}）`,
          hint: '大幅續命並精進奇門內功，身化異相且略染邪名',
          resolve: () => ({
            text: `香霧散盡之際，你只覺渾身氣血如春潮重生，身形已悄然化為「${targetGender}」奇相，百毒難侵！`,
            health: 28,
            fortune: 8,
            morality: -6,
            skills: { qimen: 12, neigong: 10 },
            unlockMartial: true,
            setGender: targetGender,
            addTags: ['百毒不侵'],
          }),
        },
        {
          id: 'buy_awakening_elixir',
          label: '婉拒換相古儀，改出百兩銀子向巫老買一瓶醒神避毒露',
          hint: '花小錢補氣血與奇門見識，不改己身',
          isDefault: true,
          resolve: (st) => ({
            text: '巫老嘿嘿一笑收下百兩，遞來一隻青瓷小瓶；服下後精神大振，還添了幾分辨毒眼力。',
            silver: -Math.min(st.silver, 100),
            health: 12,
            skills: { qimen: 5 },
            unlockMartial: true,
          }),
        },
        {
          id: 'refuse_and_record_notes',
          label: '斥責異術有違常理，只在旁暗記壇上針穴佈局便轉身離寨',
          hint: '守住正道名聲，悟性與心性雙雙長進',
          resolve: () => ({
            text: '你不願涉足詭秘儀式，拱手告辭之際卻已將祭壇方位與氣脈轉折記於心間，回頭整理成冊大有所悟。',
            comprehension: 8,
            morality: 8,
            fame: 6,
            skills: { qimen: 5 },
            unlockMartial: true,
          }),
        },
      ];
    },
  },
];

// 特殊性別專屬「次要事件（插曲）」——完全自動觸發並影響屬性！
export const GENDER_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_special_gender_rumor',
    title: '江湖異聞',
    triggerLabel: (s) => `性別：${s.gender}`,
    weight: 20,
    conditions: {
      excludeGenders: ['男', '女'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: `茶樓酒肆間流傳你「${s.gender}」奇相與鬼魅身法，尋常豪客聞風色變，竟不敢輕易招惹。`,
      fame: randInt(4, 9),
      skills: s.martialUnlocked ? { qinggong: 3 } : undefined,
    }),
  },
  {
    id: 'minor_special_gender_meridian',
    title: '無相悟境',
    triggerLabel: (s) => `性別：${s.gender} · 已習武`,
    weight: 18,
    conditions: {
      excludeGenders: ['男', '女'],
      martialUnlocked: true,
      cooldown: 5,
    },
    resolve: () => ({
      text: '因身具超脫常俗之陰陽奇脈，你夜半靜坐時竟無師自通一絲輕靈內息。',
      skills: { neigong: randInt(3, 5), qinggong: randInt(2, 4) },
      health: -2,
    }),
  },
  {
    id: 'minor_special_gender_duel',
    title: '怪客試招',
    triggerLabel: (s) => `性別：${s.gender}`,
    weight: 14,
    conditions: {
      genders: ['淨身', '陰陽同體', '無相'],
      cooldown: 6,
    },
    resolve: (s) => {
      const strong = getTotalMartial(s.skills) >= 140;
      return strong
        ? {
            text: '一名狂傲劍客出言譏諷你的奇異身相，被你反手點中穴道，對方留下五十兩賠罪銀狼狽而逃。',
            silver: 50,
            fame: 6,
          }
        : {
            text: '行經市集時因身相異於常人遭地痞滋擾，一番拉扯後心緒鬱結。',
            health: -6,
            morality: -4,
          };
    },
  },
];
