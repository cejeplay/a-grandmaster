import { randInt } from '../eventRunner';
import type { GameState, MinorEventDef } from '../types';

export type LegendaryNpcKey = 'su' | 'jingsha' | 'chen' | 'hu' | 'zuo';

export const LEGENDARY_NPC_KEYS: LegendaryNpcKey[] = [
  'su',
  'jingsha',
  'chen',
  'hu',
  'zuo',
];

// 5 位江湖禁忌大人物固定稱號與真名（跨世不變，全文本自動高亮）
export const LEGENDARY_HIGHLIGHT_NAMES: string[] = [
  '天降金針・蘇半錢',
  '七手神尼・靜殺',
  '背棺書生・陳九步',
  '封喉魔・胡不飽',
  '紙換命・左半臉',
  '天降金針',
  '蘇半錢',
  '七手神尼',
  '靜殺',
  '背棺書生',
  '陳九步',
  '封喉魔',
  '胡不飽',
  '紙換命',
  '左半臉',
];

// 每世最多結識 2 位傳奇大人物，且同一位大人物單世只進入 1 條線，保留跨世拼圖樂趣！
export function canMeetNewLegend(
  state: GameState,
  key: LegendaryNpcKey
): boolean {
  if (state.flags.includes(`legend_met_${key}`)) return false;
  const metCount = LEGENDARY_NPC_KEYS.filter((k) =>
    state.flags.includes(`legend_met_${k}`)
  ).length;
  return metCount < 2;
}

// 5 件傳奇大人物專屬極稀有寶物的反應插曲
export const LEGENDARY_ITEM_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_item_halfcoin_needles',
    title: '半錢飛針',
    triggerLabel: '寶物：半錢金針匣',
    weight: 14,
    conditions: {
      minAge: 20,
      requiresItems: ['半錢金針匣'],
      cooldown: 6,
      maxTriggersPerLife: 3,
    },
    resolve: () => ({
      text: '深夜荒道有宵小伏擊，你指縫彈出「半錢金針匣」裡三根細如牛毛的赤金針，凌空封住對方麻穴後留下半文銅板揚長而去！',
      skills: { qimen: 5, neigong: 2 },
      fame: 4,
    }),
  },
  {
    id: 'minor_item_seven_scar_beads',
    title: '七影鎮煞',
    triggerLabel: '寶物：七疤烏木珠',
    weight: 14,
    conditions: {
      minAge: 20,
      requiresItems: ['七疤烏木珠'],
      cooldown: 6,
      maxTriggersPerLife: 3,
    },
    resolve: () => ({
      text: '你撥動腕上「七疤烏木珠」靜氣凝神，體內浮躁殺氣盡化如風快勁，指掌之間竟隱隱拖出數道殘影！',
      health: 7,
      skills: { palm: 5, neigong: 3 },
    }),
  },
  {
    id: 'minor_item_nine_step_ruler',
    title: '九步定鋒',
    triggerLabel: '寶物：九步鐵棺尺',
    weight: 14,
    conditions: {
      minAge: 20,
      requiresItems: ['九步鐵棺尺'],
      cooldown: 6,
      maxTriggersPerLife: 3,
    },
    resolve: () => ({
      text: '你於林間劃地九步反覆揮動沉重「九步鐵棺尺」，舉重若輕間竟悟透步法與重劍合二為一的殺伐精義！',
      skills: { sword: 5, qinggong: 3 },
      fame: 3,
    }),
  },
  {
    id: 'minor_item_bamboo_chopsticks',
    title: '雙箸吞毒',
    triggerLabel: '寶物：玄竹雙箸',
    weight: 14,
    conditions: {
      minAge: 20,
      requiresItems: ['玄竹雙箸'],
      cooldown: 6,
      maxTriggersPerLife: 3,
    },
    resolve: () => ({
      text: '酒樓裡有人暗下奇毒，你手中的「玄竹雙箸」剛觸酒面便滋滋冒出青煙！你反手雙箸夾斷歹人腕骨，順手笑納其身上盤纏！',
      health: 6,
      silver: randInt(70, 150),
      skills: { palm: 4, qimen: 3 },
    }),
  },
  {
    id: 'minor_item_paper_shears',
    title: '玄剪移氣',
    triggerLabel: '寶物：玄鐵剪紙刀',
    weight: 14,
    conditions: {
      minAge: 20,
      requiresItems: ['玄鐵剪紙刀'],
      cooldown: 6,
      maxTriggersPerLife: 3,
    },
    resolve: () => ({
      text: '燈下你握著「玄鐵剪紙刀」細裁一張玄門符紙，心神空靈之際竟自行撥順了幾處險些岔氣的經脈暗結！',
      health: 8,
      fortune: 5,
      skills: { qimen: 4 },
    }),
  },
];
