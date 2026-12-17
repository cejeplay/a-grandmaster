import { clamp } from './eventRunner';
import type { GameState } from './types';

export interface PassiveMarkSpec {
  tag: string;
  summary: string; // 滑鼠移上印記標籤時顯示的長遠影響說明
  applyYearly: (state: GameState) => Partial<GameState>;
}

// 1–10 歲心性抉擇所獲得嘅「長遠心性印記」：每年自動持續影響屬性！
export const PASSIVE_MARK_SPECS: Record<string, PassiveMarkSpec> = {
  赤子仁心: {
    tag: '赤子仁心',
    summary: '每年 心性 +2、健康 +1',
    applyYearly: (s) => ({
      morality: clamp(s.morality + 2, -100, 100),
      health: clamp(s.health + 1, 0, 100),
    }),
  },
  睚眥必報: {
    tag: '睚眥必報',
    summary: '每年 心性 -2；已習武時 奇門 +1',
    applyYearly: (s) => ({
      morality: clamp(s.morality - 2, -100, 100),
      skills:
        s.martialUnlocked && s.skills.qimen < 70 && s.age % 2 === 0
          ? { ...s.skills, qimen: clamp(s.skills.qimen + 1, 0, 100) }
          : s.skills,
    }),
  },
  俠義肝膽: {
    tag: '俠義肝膽',
    summary: '每年 心性 +1、名望 +1；已習武時 拳掌 +1（但偶爾替人出頭微耗體力）',
    applyYearly: (s) => ({
      morality: clamp(s.morality + 1, -100, 100),
      fame: clamp(s.fame + 1, -100, 100),
      health: s.age >= 14 && s.age % 3 === 0 ? clamp(s.health - 2, 0, 100) : s.health,
      skills:
        s.martialUnlocked && s.skills.palm < 70 && s.age % 3 === 0
          ? { ...s.skills, palm: clamp(s.skills.palm + 1, 0, 100) }
          : s.skills,
    }),
  },
  孤僻執念: {
    tag: '孤僻執念',
    summary: '每年 心性 -1、名望 -1；已習武時 內功 +1',
    applyYearly: (s) => ({
      morality: clamp(s.morality - 1, -100, 100),
      fame: clamp(s.fame - 1, -100, 100),
      skills:
        s.martialUnlocked && s.skills.neigong < 70 && s.age % 2 === 0
          ? { ...s.skills, neigong: clamp(s.skills.neigong + 1, 0, 100) }
          : s.skills,
    }),
  },
  視財如命: {
    tag: '視財如命',
    summary: '每年 銀兩 +25 兩、心性 -1、悟性 -1',
    applyYearly: (s) => ({
      silver: s.silver + 25,
      morality: clamp(s.morality - 1, -100, 100),
      comprehension: clamp(s.comprehension - 1, 0, 200),
    }),
  },
  清心寡慾: {
    tag: '清心寡慾',
    summary: '每年 健康 +1、心性 +1；已習武時 內功 +1（不善理財 銀兩 -10）',
    applyYearly: (s) => ({
      health: clamp(s.health + 1, 0, 100),
      morality: clamp(s.morality + 1, -100, 100),
      silver: Math.max(0, s.silver - 10),
      skills:
        s.martialUnlocked && s.skills.neigong < 70 && s.age % 3 === 0
          ? { ...s.skills, neigong: clamp(s.skills.neigong + 1, 0, 100) }
          : s.skills,
    }),
  },
  好勇鬥狠: {
    tag: '好勇鬥狠',
    summary: '每年 心性 -2、健康 -1；已習武時 拳掌 +1',
    applyYearly: (s) => ({
      morality: clamp(s.morality - 2, -100, 100),
      health: clamp(s.health - 1, 0, 100),
      skills:
        s.martialUnlocked && s.skills.palm < 70 && s.age % 2 === 0
          ? { ...s.skills, palm: clamp(s.skills.palm + 1, 0, 100) }
          : s.skills,
    }),
  },
  深沉城府: {
    tag: '深沉城府',
    summary: '每年 心性 -1、悟性 +1（每兩年 機緣 -1）；已習武時 奇門 +1',
    applyYearly: (s) => ({
      morality: clamp(s.morality - 1, -100, 100),
      comprehension: clamp(s.comprehension + 1, 0, 200),
      fortune: s.age % 2 === 0 ? clamp(s.fortune - 1, 0, 200) : s.fortune,
      skills:
        s.martialUnlocked && s.skills.qimen < 70 && s.age % 3 === 0
          ? { ...s.skills, qimen: clamp(s.skills.qimen + 1, 0, 100) }
          : s.skills,
    }),
  },
  天生大胃: {
    tag: '天生大胃',
    summary: '胃口奇大：每年 健康 +1、銀兩 -8（吃飽喝足氣血格外旺盛）',
    applyYearly: (s) => ({
      health: s.age < 50 ? clamp(s.health + 1, 0, 100) : s.health,
      silver: s.age >= 12 ? Math.max(0, s.silver - 8) : s.silver,
    }),
  },
  招財小手: {
    tag: '招財小手',
    summary: '天生偏財：每年 銀兩 +18（行路總拾碎銀，卻不愛死讀經書）',
    applyYearly: (s) => ({
      silver: s.age >= 10 ? s.silver + 18 : s.silver,
    }),
  },
};

const EXTRA_MARK_TOOLTIPS: Record<string, string> = {
  奇異臭狐: '身上常飄散濃烈異味，靠近人群易令人退避三舍',
  絕世路癡: '方向感奇差無比，出門辦事十次有九次行錯路',
  倒頭大睡: '隨時隨地皆能秒睡打鼾，氣血反倒養得極旺',
  烏鴉毒嘴: '說話常帶古怪反效，越真心祝福往往越出意外',
  極度暈血: '見一滴鮮血便腳軟頭暈，逼得行事偏向不見血之道',
  手汗如泉: '掌心常年濕滑，握持兵刃極易脫手飛出',
  五音不全: '歌喉殺傷力驚人，一開口常驚走方圓百步飛鳥走獸',
  極度怕痛: '哪怕擦破半點油皮也心驚膽顫，對閃避與護具格外執著',
  極度社恐: '面對眾人目光便結巴臉紅，恨不得立刻翻牆遁走',
  天生倒反: '買啥賠啥、看好啥就出岔，宛如天生的反向指標',
  針魄入微: '得天降金針・蘇半錢真傳，金針認穴與暗器洞察遠勝凡流',
  七影佛心: '得七手神尼・靜殺點撥，於狂猛殺心與慈悲快掌間覓得平衡',
  九步劍意: '見識背棺書生・陳九步九步殺伐之秘，重劍與身法融而為一',
  毒饕奇脈: '得封喉魔・胡不飽奇食練氣法門，百毒難侵且筋骨奇橫',
  剪紙移脈: '得紙換命・左半臉移脈玄機，能借奇門氣數撥轉凶吉',
  天生白髮: '自幼滿頭銀絲，常被江湖高人視作不凡異稟，卻易遭俗人側目',
  痛覺遲鈍: '極能扛傷不懼刀斧，臨敵氣勢迫人，卻偶爾忽略暗傷',
  不眠夜貓: '白晝倦怠、子夜耳目極靈，夜行暗道常逢奇遇與身法靈感',
  靈敏嗅覺: '百步可辨奇毒、蒙汗藥與藏銀銅氣，唯入穢巷易頭暈',
  逆手怪才: '天生左手執兵出招反常，比武屢破正統套路',
  百獸親和: '飛鳥走獸皆願親近，行山常獲靈獸引路避險或尋得山珍',
  天生笑面: '無論怒極或遇險皆似笑非笑，商場討喜、江湖令敵心寒',
  藥草親體: '體質偏弱卻與百草相契，草藥丹丸效用遠勝常人',
};

export function getMarkTooltip(tag: string): string | undefined {
  return PASSIVE_MARK_SPECS[tag]?.summary ?? EXTRA_MARK_TOOLTIPS[tag];
}

export function applyAnnualPassiveMarks(state: GameState): GameState {
  if (state.tags.length === 0) return state;

  let next = state;
  for (const tag of state.tags) {
    const spec = PASSIVE_MARK_SPECS[tag];
    if (spec) {
      next = { ...next, ...spec.applyYearly(next) };
    }
  }
  return next;
}

// 各門派專屬「每年自動被動加成」（於左欄師門下方清晰顯示，令每個門派各有鮮明特色！）
export interface SectPerkSpec {
  summary: string;
  applyYearly: (s: GameState) => Partial<GameState>;
}

export const SECT_ANNUAL_PERKS: Record<string, SectPerkSpec> = {
  般若寺: {
    summary: '每年 內功+1・拳掌+1・悟性+1',
    applyYearly: (s) => ({
      comprehension: clamp(s.comprehension + 1, 0, 200),
      skills: {
        ...s.skills,
        neigong: clamp(s.skills.neigong + 1, 0, 300),
        palm: clamp(s.skills.palm + 1, 0, 300),
      },
    }),
  },
  清淨庵: {
    summary: '每年 內功+1・劍法+1・健康+2',
    applyYearly: (s) => ({
      health: clamp(s.health + 2, 0, 100),
      skills: {
        ...s.skills,
        neigong: clamp(s.skills.neigong + 1, 0, 300),
        sword: clamp(s.skills.sword + 1, 0, 300),
      },
    }),
  },
  天山劍派: {
    summary: '每年 劍法+2・輕功+1・銀兩-15',
    applyYearly: (s) => ({
      silver: Math.max(0, s.silver - 15),
      skills: {
        ...s.skills,
        sword: clamp(s.skills.sword + 2, 0, 300),
        qinggong: clamp(
          s.skills.qinggong + 1,
          0,
          s.tags.includes('天生跛足') ? 25 : 300
        ),
      },
    }),
  },
  竹杖幫: {
    summary: '每年 拳掌+1・機緣+2・名望+1',
    applyYearly: (s) => ({
      fortune: clamp(s.fortune + 2, 0, 200),
      fame: clamp(s.fame + 1, -100, 100),
      skills: {
        ...s.skills,
        palm: clamp(s.skills.palm + 1, 0, 300),
      },
    }),
  },
  青雲武館: {
    summary: '每年 拳掌+1・內功+1・銀兩+30',
    applyYearly: (s) => ({
      silver: s.silver + 30,
      skills: {
        ...s.skills,
        palm: clamp(s.skills.palm + 1, 0, 300),
        neigong: clamp(s.skills.neigong + 1, 0, 300),
      },
    }),
  },
  玄陰教: {
    summary: '每年 內功+2・奇門+1・心性-2・健康-1',
    applyYearly: (s) => ({
      morality: clamp(s.morality - 2, -100, 100),
      health: clamp(s.health - 1, 1, 100),
      skills: {
        ...s.skills,
        neigong: clamp(s.skills.neigong + 2, 0, 300),
        qimen: clamp(s.skills.qimen + 1, 0, 300),
      },
    }),
  },
};

export function getSectPerkSummary(sect: string | null): string | null {
  if (!sect) return null;
  return SECT_ANNUAL_PERKS[sect]?.summary ?? null;
}

export function applyAnnualSectPerk(state: GameState): GameState {
  if (!state.sect) return state;
  const spec = SECT_ANNUAL_PERKS[state.sect];
  if (!spec) return state;
  return { ...state, ...spec.applyYearly(state) };
}
