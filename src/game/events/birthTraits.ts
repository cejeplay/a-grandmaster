import type { StartingCharacter } from '../birth';
import { randInt } from '../eventRunner';
import type { EventEffect, MinorEventDef } from '../types';

export interface BirthTraitDef {
  id: string;
  tag: string;
  weight: number;
  buildEffect: (c: StartingCharacter) => EventEffect;
}

// 11 種先天印記（缺陷換著數 / 先天異稟 / 降生異象）
export const BIRTH_TRAITS: BirthTraitDef[] = [
  {
    id: 'birth_blind',
    tag: '雙目失明',
    weight: 5,
    buildEffect: (c) => ({
      text: `你降生時雙目始終未曾睜開（${c.gender}），醫者嘆息你天生無光；然你耳廓靈動，風吹草動與人聲呼吸皆逃不過你的心眼。`,
      health: -5,
      comprehension: 18,
      addTags: ['雙目失明'],
    }),
  },
  {
    id: 'birth_lame',
    tag: '天生跛足',
    weight: 5,
    buildEffect: (c) => ({
      text: `你出世時雙足蜷曲無力（${c.gender}），註定難如常人奔走輕躍；但因自幼靜坐榻上、雜念全無，心神與內息遠勝常童。`,
      comprehension: 20,
      skills: { neigong: 8 },
      unlockMartial: true,
      addTags: ['天生跛足'],
    }),
  },
  {
    id: 'birth_one_arm',
    tag: '天生獨臂',
    weight: 5,
    buildEffect: (c) => ({
      text: `你落地時便缺了左臂（${c.gender}），接生婆大驚失色；唯獨你右掌五指修長有力，天生似為執劍而生。`,
      skills: { sword: 10 },
      unlockMartial: true,
      addTags: ['天生獨臂'],
    }),
  },
  {
    id: 'birth_mute',
    tag: '天生瘖啞',
    weight: 5,
    buildEffect: (c) => ({
      text: `你降生時竟無半點啼哭之聲（${c.gender}），此生無法言語；然口舌是非不沾身，眼眸澄澈得令人心靜。`,
      comprehension: 16,
      morality: 10,
      addTags: ['天生瘖啞'],
    }),
  },
  {
    id: 'birth_frail',
    tag: '早產弱質',
    weight: 5,
    buildEffect: (c) => ({
      text: `你七月早產（${c.gender}），落地時氣息微弱幾近夭折，幸得父母徹夜守護勉強留住性命——大難不死，隱有奇福護體。`,
      health: -30,
      fortune: 26,
      addTags: ['早產弱質'],
    }),
  },
  {
    id: 'birth_scarred_face',
    tag: '覆面赤斑',
    weight: 5,
    buildEffect: (c) => ({
      text: `你降生時左臉生有大片紫紅胎記（${c.gender}），鄰里見之避忌，父母卻格外憐惜；紅塵俗念既少，偏偏常引奇人另眼相看。`,
      fortune: 18,
      addTags: ['覆面赤斑'],
    }),
  },
  {
    id: 'birth_bulky',
    tag: '巨碩之軀',
    weight: 5,
    buildEffect: (c) => ({
      text: `你出世時足有十斤重（${c.gender}），哭聲震瓦、食量驚人；身形雖笨重難練輕功，丹田與氣血卻天生寬厚如鐘。`,
      skills: { neigong: 10, palm: 10 },
      unlockMartial: true,
      addTags: ['巨碩之軀'],
    }),
  },
  {
    id: 'birth_simpleton',
    tag: '憨直愚鈍',
    weight: 4,
    buildEffect: (c) => ({
      text: `你降生時眼神憨厚木訥（${c.gender}），反應比常嬰慢上半拍；但俗語說傻人有傻福，冥冥中竟得上天格外眷顧。`,
      fortune: 28,
      morality: 16,
      addTags: ['憨直愚鈍'],
    }),
  },
  {
    id: 'birth_cold_meridian',
    tag: '玄陰寒脈',
    weight: 4,
    buildEffect: (c) => ({
      text: `你生於大雪寒夜（${c.gender}），落地一刻屋內水缸竟凝結薄冰！你天生身具玄陰寒脈，雖易遭寒氣反噬，內功與奇門潛力驚人。`,
      health: -8,
      skills: { neigong: 10, qimen: 8 },
      unlockMartial: true,
      addTags: ['玄陰寒脈'],
    }),
  },
  {
    id: 'birth_thunder',
    tag: '晴空驚雷',
    weight: 3,
    buildEffect: (c) => ({
      text: `你出世一刻原本晴空萬里（${c.gender}），屋頂忽炸一聲響雷驚動四鄰，人人皆言此子此生必多風波、難安平淡！`,
      fame: 16,
      addTags: ['晴空驚雷'],
    }),
  },
  {
    id: 'birth_lone_star',
    tag: '天煞孤星',
    weight: 2,
    buildEffect: (c) => ({
      text: `你生於血月之夜（${c.gender}），過路相士瞥了一眼便搖頭疾走，低語「天煞孤星，命硬剋親，絕境不死」。`,
      fortune: 24,
      addTags: ['天煞孤星'],
    }),
  },
];

// 無特殊先天印記時，按父母背景產生多樣化 0 歲出生場景（告別千篇一律「呱呱墜地」）
function buildOrdinaryBirthText(c: StartingCharacter): string {
  const f = c.father;
  const m = c.mother;
  const bgs = [f.backgroundId, m.backgroundId];

  if (bgs.includes('beggar')) {
    return `你生於漏風破廟的乾草堆上（${c.gender}），啼哭聲卻意外響亮。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`;
  }
  if (bgs.includes('merchant') || bgs.includes('noble_sect') || bgs.includes('official')) {
    return `你降生於雕花暖閣之中（${c.gender}），滿月宴席燈火通明。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`;
  }
  if (bgs.includes('hermit')) {
    return `你生於雲霧繚繞的幽靜深谷（${c.gender}），窗外百鳥齊鳴。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`;
  }
  if (bgs.includes('hero') || bgs.includes('wanderer') || bgs.includes('cultist') || bgs.includes('bandit')) {
    return `你生於風雨交加的江湖夜色之中（${c.gender}），屋簷外似有黑影一閃而過。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`;
  }
  if (bgs.includes('general')) {
    return `你降生於邊關號角聲中（${c.gender}），窗外黃沙漫天。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`;
  }
  if (bgs.includes('innkeeper')) {
    return `你生於熱鬧客棧的後院偏房（${c.gender}），前堂正傳來江湖客碰杯笑聲。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`;
  }
  if (bgs.includes('scholar') || bgs.includes('physician')) {
    return `你降生於墨香與藥香交織的靜室（${c.gender}），一切安穩祥和。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`;
  }

  const generic = [
    `清晨薄霧散去時你平安降生（${c.gender}）。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`,
    `春雨淅瀝的午後你來到人世（${c.gender}），屋內添了一盞暖燈。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`,
    `秋月如銀的夜裡你發出第一聲啼哭（${c.gender}）。父${f.name}（${f.age}歲・${f.backgroundLabel}），母${m.name}（${m.age}歲・${m.backgroundLabel}）。`,
  ];
  return generic[randInt(0, generic.length - 1)];
}

// 約 48% 機率獲得先天印記，約 52% 機率為多樣化普通降生
export function rollBirthEvent(character: StartingCharacter): {
  id: string;
  isSpecial: boolean;
  effect: EventEffect;
} {
  if (Math.random() < 0.48) {
    const totalW = BIRTH_TRAITS.reduce((sum, t) => sum + t.weight, 0);
    let cursor = Math.random() * totalW;
    let picked = BIRTH_TRAITS[0];
    for (const trait of BIRTH_TRAITS) {
      cursor -= trait.weight;
      if (cursor <= 0) {
        picked = trait;
        break;
      }
    }
    return {
      id: picked.id,
      isSpecial: true,
      effect: picked.buildEffect(character),
    };
  }

  return {
    id: 'birth_ordinary',
    isSpecial: false,
    effect: {
      text: buildOrdinaryBirthText(character),
    },
  };
}

// 先天印記專屬「次要事件（插曲）」——讓每種先天缺陷或異稟在整個人生中持續產生獨特回響！
export const BIRTH_TRAIT_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_birth_blind_echo',
    title: '聽風辨位',
    triggerLabel: '先天印記：雙目失明',
    weight: 18,
    conditions: {
      minAge: 8,
      requiresTags: ['雙目失明'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: '你於竹林靜聽風聲與落葉軌跡，以耳代目，對劍路與暗器破空之音愈發洞若觀火。',
      skills: s.martialUnlocked ? { sword: 4, qimen: 4 } : { qimen: 4 },
      unlockMartial: true,
    }),
  },
  {
    id: 'minor_birth_lame_stillness',
    title: '靜坐澄明',
    triggerLabel: '先天印記：天生跛足',
    weight: 18,
    conditions: {
      minAge: 8,
      requiresTags: ['天生跛足'],
      cooldown: 4,
    },
    resolve: () => ({
      text: '雙足既不能遠行，你索性終日盤膝靜坐吐納，心如止水，內息反倒比同輩精純數倍。',
      skills: { neigong: randInt(4, 7), qimen: 2 },
      unlockMartial: true,
      health: 2,
    }),
  },
  {
    id: 'minor_birth_one_arm_sword',
    title: '單臂悟劍',
    triggerLabel: '先天印記：天生獨臂',
    weight: 18,
    conditions: {
      minAge: 10,
      requiresTags: ['天生獨臂'],
      cooldown: 4,
    },
    resolve: () => ({
      text: '你以單手迎風揮劍千次，捨棄所有繁複虛招，反倒悟出一式返璞歸真的霸道劍意。',
      skills: { sword: randInt(5, 8) },
      unlockMartial: true,
      fame: 3,
    }),
  },
  {
    id: 'minor_birth_mute_hermit',
    title: '無言遇知音',
    triggerLabel: '先天印記：天生瘖啞',
    weight: 16,
    conditions: {
      minAge: 10,
      requiresTags: ['天生瘖啞'],
      cooldown: 5,
    },
    resolve: () => ({
      text: '茶亭裡一名厭倦江湖喧囂的隱世高人見你沉默寡言、眼神澄淨，興起之下以茶水在石桌畫下三行內功口訣贈你。',
      skills: { neigong: randInt(5, 9) },
      unlockMartial: true,
      health: 3,
    }),
  },
  {
    id: 'minor_birth_frail_medicine',
    title: '病體逢醫',
    triggerLabel: '先天印記：早產弱質',
    weight: 18,
    conditions: {
      minAge: 6,
      requiresTags: ['早產弱質'],
      cooldown: 4,
    },
    resolve: (s) =>
      s.health < 60
        ? {
            text: '你舊疾復發咳血不止，卻偏偏撞見雲遊神醫路過，免費贈你一劑溫補靈湯救回元氣！',
            health: randInt(12, 18),
            fortune: 4,
          }
        : {
            text: '換季寒流來襲，你因早產底子薄弱大病一場，幸好撐過後反添幾分福緣。',
            health: -randInt(6, 10),
            fortune: 6,
          },
  },
  {
    id: 'minor_birth_scarred_odd_master',
    title: '異人垂青',
    triggerLabel: '先天印記：覆面赤斑',
    weight: 17,
    conditions: {
      minAge: 10,
      requiresTags: ['覆面赤斑'],
      cooldown: 5,
    },
    resolve: () =>
      Math.random() < 0.68
        ? {
            text: '一名性情古怪的江湖異人見你半面赤斑毫無自卑之態，哈哈大笑直誇順眼，順手點撥你兩招奇門絕技！',
            skills: { qimen: randInt(5, 9), qinggong: 3 },
            unlockMartial: true,
          }
        : {
            text: '酒樓裡幾個以貌取人的紈絝對你的胎記冷嘲熱諷，你懶得計較拂袖離去，名聲略受無妄之議。',
            fame: -4,
            morality: 3,
          },
  },
  {
    id: 'minor_birth_bulky_belly',
    title: '丹田如鼓',
    triggerLabel: '先天印記：巨碩之軀',
    weight: 17,
    conditions: {
      minAge: 10,
      requiresTags: ['巨碩之軀'],
      cooldown: 4,
    },
    resolve: () => ({
      text: '你大口吃肉大碗喝酒後運功消化，寬厚丹田鼓盪如雷，拳掌與內力渾厚大進！',
      skills: { neigong: randInt(4, 7), palm: randInt(4, 7) },
      unlockMartial: true,
      health: 3,
    }),
  },
  {
    id: 'minor_birth_simpleton_luck',
    title: '傻人有傻福',
    triggerLabel: '先天印記：憨直愚鈍',
    weight: 18,
    conditions: {
      minAge: 8,
      requiresTags: ['憨直愚鈍'],
      cooldown: 4,
    },
    resolve: () => ({
      text: '你傻呼呼幫迷路老漢扛了十里柴火，對方竟是退隱名宿，臨別塞給你一錠銀子外加幾句至簡至真的運氣口訣！',
      silver: randInt(40, 120),
      skills: { neigong: randInt(5, 9), palm: 4 },
      unlockMartial: true,
      morality: 5,
    }),
  },
  {
    id: 'minor_birth_cold_meridian',
    title: '玄陰寒氣',
    triggerLabel: '先天印記：玄陰寒脈',
    weight: 18,
    conditions: {
      minAge: 8,
      requiresTags: ['玄陰寒脈'],
      cooldown: 4,
    },
    resolve: (s) =>
      s.skills.neigong >= 45
        ? {
            text: '寒脈發作之際你以深厚內功反客為主，將徹骨寒氣化作凌厲玄陰指勁，功力大進！',
            skills: { neigong: 5, qimen: 6 },
          }
        : {
            text: '嚴冬子夜體內玄陰寒脈發作，四肢冰冷刺骨，卻也在苦熬中滲出一絲陰寒真氣。',
            health: -randInt(6, 11),
            skills: { neigong: 4, qimen: 3 },
            unlockMartial: true,
          },
  },
  {
    id: 'minor_birth_thunder_fame',
    title: '天象傳聞',
    triggerLabel: '先天印記：晴空驚雷',
    weight: 15,
    conditions: {
      minAge: 12,
      requiresTags: ['晴空驚雷'],
      cooldown: 5,
    },
    resolve: () => ({
      text: '江湖說書人又添油加醋講起你出生那日晴空炸雷的異象，惹得四方豪客對你議論紛紛。',
      fame: randInt(5, 10),
    }),
  },
  {
    id: 'minor_birth_lone_star_omen',
    title: '孤星避劫',
    triggerLabel: '先天印記：天煞孤星',
    weight: 15,
    conditions: {
      minAge: 10,
      requiresTags: ['天煞孤星'],
      cooldown: 5,
    },
    resolve: () => ({
      text: '茶樓橫樑忽斷砸落，你恰巧起身離座毫髮無損，反在瓦礫堆下瞥見一本無人認領的殘舊步法。',
      skills: { qinggong: randInt(4, 8) },
      unlockMartial: true,
      fortune: 5,
    }),
  },
];
