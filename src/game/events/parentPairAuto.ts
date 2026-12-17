import type { EventEffect, GameState } from '../types';
import { PARENT_PAIR_AUTO_EARLY } from './parentPairAutoEarly';
import { PARENT_PAIR_AUTO_MID } from './parentPairAutoMid';
import { PARENT_PAIR_AUTO_RARE } from './parentPairAutoRare';
import { PARENT_PAIR_AUTO_TEEN } from './parentPairAutoTeen';
import {
  matchDualParentAutoEvent,
  type DualParentAutoEventDef,
} from './parentPairAutoTypes';

export const DUAL_PARENT_AUTO_REGULAR: DualParentAutoEventDef[] = [
  ...PARENT_PAIR_AUTO_EARLY,
  ...PARENT_PAIR_AUTO_MID,
  ...PARENT_PAIR_AUTO_TEEN,
];

export const DUAL_PARENT_AUTO_RARE: DualParentAutoEventDef[] = [
  ...PARENT_PAIR_AUTO_RARE,
];

// 根據雙親背景組合抽取「1–15 歲平淡日常取代事件」與「低機率（<30%）雙親極端罕見奇遇」
export function pickDualParentAutoEvent(state: GameState): {
  id: string;
  effect: EventEffect;
  isRare: boolean;
} | null {
  if (!state.fatherAlive || !state.motherAlive) return null;

  // 1. 先檢定「雙親組合極端罕見奇遇」：必須中指定組合，且逐年按折算門檻過檢定（令單世總機率低於 30%）
  for (const ev of DUAL_PARENT_AUTO_RARE) {
    if (state.age < ev.minAge || state.age > ev.maxAge) continue;
    if (state.triggeredEvents.includes(ev.id)) continue;
    const matched = matchDualParentAutoEvent(state, ev);
    if (!matched) continue;
    // 單年折算約 0.45×，於 5–15 歲數個非抉擇年累積後，中組合嘅整世總觸發率約 18–25%（嚴格低於 30%）
    const perYearChance = (ev.chance ?? 0.22) * 0.45;
    if (Math.random() < perYearChance) {
      return {
        id: ev.id,
        effect: ev.resolve(state, matched.a, matched.b),
        isRare: true,
      };
    }
  }

  // 2. 抽取尚未發生過嘅「雙親背景組合平淡日常」直接取代通用平淡年
  const eligible: {
    ev: DualParentAutoEventDef;
    matched: NonNullable<ReturnType<typeof matchDualParentAutoEvent>>;
    weight: number;
  }[] = [];

  for (const ev of DUAL_PARENT_AUTO_REGULAR) {
    if (state.age < ev.minAge || state.age > ev.maxAge) continue;
    if (state.triggeredEvents.includes(ev.id)) continue;
    const matched = matchDualParentAutoEvent(state, ev);
    if (!matched) continue;
    eligible.push({ ev, matched, weight: ev.weight ?? 12 });
  }

  if (eligible.length === 0) return null;

  const totalW = eligible.reduce((sum, x) => sum + x.weight, 0);
  let cursor = Math.random() * totalW;
  let chosen = eligible[eligible.length - 1];
  for (const item of eligible) {
    cursor -= item.weight;
    if (cursor <= 0) {
      chosen = item;
      break;
    }
  }

  return {
    id: chosen.ev.id,
    effect: chosen.ev.resolve(state, chosen.matched.a, chosen.matched.b),
    isRare: false,
  };
}
