import type { BackgroundCategory } from '../birth';
import type { EventEffect, GameState } from '../types';

export interface DualParentAutoSide {
  role: '父親' | '母親';
  name: string;
  backgroundId: string;
  backgroundLabel: string;
  category: BackgroundCategory;
}

export interface DualParentAutoEventDef {
  id: string;
  catA: BackgroundCategory;
  catB: BackgroundCategory;
  minAge: number;
  maxAge: number;
  weight?: number;
  /** 條件吻合後仍需額外通過之獨立低機率門檻（例：0.22 = 22%，用於罕見極端事件） */
  chance?: number;
  /** 極端／罕見奇遇標記（日誌顯示金色大事邊框） */
  isRare?: boolean;
  resolve: (
    state: GameState,
    a: DualParentAutoSide,
    b: DualParentAutoSide
  ) => EventEffect;
}

export function matchDualParentAutoEvent(
  state: GameState,
  ev: DualParentAutoEventDef
): { a: DualParentAutoSide; b: DualParentAutoSide } | null {
  if (!state.fatherAlive || !state.motherAlive) return null;
  const f = state.character.father;
  const m = state.character.mother;

  const fatherSide: DualParentAutoSide = {
    role: '父親',
    name: f.name,
    backgroundId: f.backgroundId,
    backgroundLabel: f.backgroundLabel,
    category: f.category,
  };
  const motherSide: DualParentAutoSide = {
    role: '母親',
    name: m.name,
    backgroundId: m.backgroundId,
    backgroundLabel: m.backgroundLabel,
    category: m.category,
  };

  if (f.category === ev.catA && m.category === ev.catB) {
    return { a: fatherSide, b: motherSide };
  }
  if (m.category === ev.catA && f.category === ev.catB) {
    return { a: motherSide, b: fatherSide };
  }
  return null;
}
