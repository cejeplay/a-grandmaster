import {
  getTotalMartial,
  MARTIAL_SKILL_LABELS,
  MARTIAL_SKILL_LIST,
} from './attributes';
import { getInitialSectRank } from './events/sectRanks';
import { TAG_POOLS } from './tagPools';
import type {
  EventConditions,
  EventEffect,
  ExperienceTrack,
  GameState,
  LifeFocus,
  MainEventDef,
  MartialSkillId,
  StatDelta,
} from './types';

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 從候選句池中優先挑選未出現過嘅句子，大幅消除文字重複跳針
export function pickFreshText(state: GameState, variants: string[]): string {
  const unseen = variants.filter((v) => !state.usedTexts.includes(v));
  const pool = unseen.length > 0 ? unseen : variants;
  return pool[randInt(0, pool.length - 1)];
}

export function getParentByBg(state: GameState, ids: string[]) {
  const fatherMatch =
    state.fatherAlive && ids.includes(state.character.father.backgroundId);
  const motherMatch =
    state.motherAlive && ids.includes(state.character.mother.backgroundId);
  if (fatherMatch && motherMatch) {
    return Math.random() < 0.5
      ? { role: '父親', info: state.character.father }
      : { role: '母親', info: state.character.mother };
  }
  if (fatherMatch) {
    return { role: '父親', info: state.character.father };
  }
  if (motherMatch) {
    return { role: '母親', info: state.character.mother };
  }
  return null;
}

// 以結構化事件 ID 判斷是否屬於「直接解鎖成就／終局」事件（不含多幕前置 act1/act2）
export function isAchievementEventId(id: string): boolean {
  if (id.endsWith('_act1') || id.endsWith('_act2')) return false;
  if (id.startsWith('end_') || id.startsWith('build_') || id.startsWith('comedy_end_')) {
    return true;
  }
  if (id.startsWith('ms_') && (id.endsWith('_100') || id.endsWith('_200'))) {
    return true;
  }
  return false;
}

export function matchesConditions(
  state: GameState,
  eventId: string,
  c: EventConditions
): boolean {
  if (c.once && state.triggeredEvents.includes(eventId)) return false;

  // 天命難雙：每達成 1 項成就後，7 年內不連環觸發其他成就事件
  if (isAchievementEventId(eventId) && (state.unlockedEndings ?? []).length > 0) {
    const lastAchAge = Math.max(
      ...state.unlockedEndings.map((e) => e.unlockedAge ?? 0)
    );
    if (state.age - lastAchAge < 7) return false;
  }

  // 身居武林盟主高位時，不再觸發無名隱世／社恐遁走類事件
  if (
    state.tags.includes('武林盟主') &&
    (eventId === 'comedy_end_awkward_master' ||
      eventId === 'low_fame_invisible_man' ||
      eventId.startsWith('end_low_fame'))
  ) {
    return false;
  }

  if (c.maxTriggersPerLife !== undefined) {
    const times = state.eventTriggerCount[eventId] ?? 0;
    if (times >= c.maxTriggersPerLife) return false;
  }

  if (c.cooldown !== undefined) {
    const last = state.eventLastAge[eventId];
    if (last !== undefined && state.age - last < c.cooldown) return false;
  }

  if (c.minAge !== undefined && state.age < c.minAge) return false;
  if (c.maxAge !== undefined && state.age > c.maxAge) return false;

  if (c.minSilver !== undefined && state.silver < c.minSilver) return false;
  if (c.maxSilver !== undefined && state.silver > c.maxSilver) return false;

  if (c.minHealth !== undefined && state.health < c.minHealth) return false;
  if (c.maxHealth !== undefined && state.health > c.maxHealth) return false;

  if (c.martialUnlocked !== undefined && state.martialUnlocked !== c.martialUnlocked) {
    return false;
  }

  const totalMartial = getTotalMartial(state.skills);
  if (c.minMartial !== undefined && totalMartial < c.minMartial) return false;
  if (c.maxMartial !== undefined && totalMartial > c.maxMartial) return false;

  if (c.minSkills) {
    for (const [k, minVal] of Object.entries(c.minSkills) as [MartialSkillId, number][]) {
      if (state.skills[k] < minVal) return false;
    }
  }
  if (c.maxSkills) {
    for (const [k, maxVal] of Object.entries(c.maxSkills) as [MartialSkillId, number][]) {
      if (state.skills[k] > maxVal) return false;
    }
  }

  if (c.minMorality !== undefined && state.morality < c.minMorality) return false;
  if (c.maxMorality !== undefined && state.morality > c.maxMorality) return false;

  if (c.minFame !== undefined && state.fame < c.minFame) return false;
  if (c.maxFame !== undefined && state.fame > c.maxFame) return false;

  if (c.minComprehension !== undefined && state.comprehension < c.minComprehension) {
    return false;
  }
  if (c.maxComprehension !== undefined && state.comprehension > c.maxComprehension) {
    return false;
  }

  if (c.minFortune !== undefined && state.fortune < c.minFortune) return false;
  if (c.maxFortune !== undefined && state.fortune > c.maxFortune) return false;

  if (c.genders && !c.genders.includes(state.gender)) return false;
  if (c.excludeGenders && c.excludeGenders.includes(state.gender)) return false;

  if (c.requiresTags && !c.requiresTags.every((t) => state.tags.includes(t))) {
    return false;
  }
  if (c.requiresAnyTags && !c.requiresAnyTags.some((t) => state.tags.includes(t))) {
    return false;
  }
  if (c.forbidsTags && c.forbidsTags.some((t) => state.tags.includes(t))) {
    return false;
  }

  const stateItems = state.items ?? [];
  if (c.requiresItems && !c.requiresItems.every((it) => stateItems.includes(it))) {
    return false;
  }
  if (c.requiresAnyItems && !c.requiresAnyItems.some((it) => stateItems.includes(it))) {
    return false;
  }
  if (c.forbidsItems && c.forbidsItems.some((it) => stateItems.includes(it))) {
    return false;
  }

  if (c.minTracks) {
    const curTracks = state.tracks ?? {
      martial: 0,
      commerce: 0,
      intrigue: 0,
      craft: 0,
      whimsy: 0,
      karma: 0,
    };
    for (const [k, minVal] of Object.entries(c.minTracks) as [ExperienceTrack, number][]) {
      if ((curTracks[k] ?? 0) < minVal) return false;
    }
  }

  if (c.minTagsFrom) {
    const reqs = Array.isArray(c.minTagsFrom) ? c.minTagsFrom : [c.minTagsFrom];
    for (const req of reqs) {
      const matched = req.pool.filter((t) => state.tags.includes(t)).length;
      if (matched < req.count) return false;
    }
  }

  if (c.requiresFlags && !c.requiresFlags.every((f) => state.flags.includes(f))) {
    return false;
  }
  if (c.forbidsFlags && c.forbidsFlags.some((f) => state.flags.includes(f))) {
    return false;
  }

  if (c.minFlagAgeGap) {
    const setAge = state.flagAges[c.minFlagAgeGap.flag];
    if (setAge === undefined || state.age - setAge < c.minFlagAgeGap.years) {
      return false;
    }
  }

  if (c.requiresSect === true && !state.sect) return false;
  if (c.requiresSect === false && state.sect) return false;
  if (c.sects && (!state.sect || !c.sects.includes(state.sect))) return false;

  if (c.requiresMaster === true && (!state.master || !state.master.alive)) return false;
  if (c.requiresMaster === false && state.master) return false;
  if (
    c.masterBackgrounds &&
    (!state.master || !state.master.alive || !c.masterBackgrounds.includes(state.master.backgroundId))
  ) {
    return false;
  }

  if (c.requiresParentBg) {
    const hasMatch =
      (state.fatherAlive && c.requiresParentBg.includes(state.character.father.backgroundId)) ||
      (state.motherAlive && c.requiresParentBg.includes(state.character.mother.backgroundId));
    if (!hasMatch) return false;
  }

  if (c.focuses && !c.focuses.includes(state.focus)) return false;

  if (c.custom && !c.custom(state)) return false;

  return true;
}

// 將事件歸類至四大生活重心（事件可同時屬 1–2 類；隨緣模式則維持原權重 ×1.0）
export function getEventFocusCategories(
  ev: MainEventDef
): Exclude<LifeFocus, 'free'>[] {
  if (ev.focusTags && ev.focusTags.length > 0) return ev.focusTags;
  const id = ev.id;
  const tags: Exclude<LifeFocus, 'free'>[] = [];

  if (
    /^(ms_|skill_|master_|sect_|build_|parent_martial_|youth_wandering_master|grand_sword_|sword_|iron_palm|cliff_|flaw_biochem|flaw_sleep|flaw_flying_sword|flaw_sonic|flaw_zero_damage|flaw_bloodless|end_fun_martial)/.test(
      id
    ) ||
    ev.conditions.minSkills ||
    ev.conditions.minMartial
  ) {
    tags.push('martial');
  }

  if (
    /^(silver_|item_|poverty_|end_tycoon|end_low_fame|low_fame_|end_conman|flaw_inverse_tycoon|life_old_noodle|life_fake_manual|life_escort|life_teahouse|build_money_superpower)/.test(
      id
    ) ||
    ev.conditions.minSilver ||
    ev.conditions.maxSilver !== undefined ||
    ev.conditions.maxFame !== undefined
  ) {
    tags.push('wealth');
  }

  if (
    /^(end_whitehair|end_demon|end_revenge|end_chronicler|end_phantom|end_quirk|flaw_jinx_advisor|flaw_awkward|parent_vendetta|life_imposter|life_pavilion|midlife_war|elder_old_friends|elder_take_apprentice|hero_assembly|forbidden_wuxiang|gender_|build_jinx_nemesis|build_masked_sword|build_silent_reaper|build_physical_salvation)/.test(
      id
    ) ||
    ev.conditions.minFame
  ) {
    tags.push('jianghu');
  }

  if (
    /^(charity_|end_longevity|end_comp_over_100|end_fortune_over_100|end_physician|end_scholar|end_saint|low_health_|low_comp_|low_fortune_|end_underdog|flaw_lost_immortal|life_auto_|life_plague|life_monastery|build_immortal_medicine|build_drunken_immortal|build_kungfu_panda|critical_doctor)/.test(
      id
    ) ||
    ev.conditions.minMorality !== undefined ||
    ev.conditions.maxHealth !== undefined
  ) {
    tags.push('cultivate');
  }

  return tags;
}

export function getFocusAdjustedWeight(ev: MainEventDef, state: GameState): number {
  let base = Math.max(
    0,
    typeof ev.weight === 'function' ? ev.weight(state) : ev.weight
  );
  if (base <= 0) return 0;

  // 天命難雙：本世每多解鎖 1 項成就，其餘成就事件權重逐次降至 1/3
  const unlockedCount = (state.unlockedEndings ?? []).length;
  if (unlockedCount > 0 && isAchievementEventId(ev.id)) {
    base = base / Math.pow(3, unlockedCount);
  }

  if (state.focus === 'free') return base;
  const cats = getEventFocusCategories(ev);
  if (cats.includes(state.focus)) {
    return base * 2.8;
  }
  return base;
}

export function pickWeightedItem<T extends { weight: number | ((s: GameState) => number) }>(
  items: T[],
  state: GameState
): T | null {
  if (items.length === 0) return null;
  const weighted = items.map((item) => ({
    item,
    w: Math.max(0, typeof item.weight === 'function' ? item.weight(state) : item.weight),
  }));
  const total = weighted.reduce((sum, x) => sum + x.w, 0);
  if (total <= 0) return null;

  let cursor = Math.random() * total;
  for (const entry of weighted) {
    cursor -= entry.w;
    if (cursor <= 0) return entry.item;
  }
  return weighted[0].item;
}

export function applyEventEffect(
  state: GameState,
  eventId: string,
  effect: EventEffect
): { nextState: GameState; deltas: StatDelta[] } {
  const deltas: StatDelta[] = [];

  const nextHealth =
    effect.health !== undefined ? clamp(state.health + effect.health, 0, 100) : state.health;
  const actualHealthDiff = nextHealth - state.health;
  if (actualHealthDiff !== 0) {
    deltas.push({
      label: '健康',
      value: actualHealthDiff > 0 ? `+${actualHealthDiff}` : `${actualHealthDiff}`,
      tone: actualHealthDiff > 0 ? 'pos' : 'neg',
    });
  }

  const nextSilver =
    effect.silver !== undefined
      ? Math.max(0, Math.round(state.silver + effect.silver))
      : state.silver;
  const actualSilverDiff = nextSilver - state.silver;
  if (actualSilverDiff !== 0) {
    deltas.push({
      label: '銀兩',
      value: actualSilverDiff > 0 ? `+${actualSilverDiff} 兩` : `${actualSilverDiff} 兩`,
      tone: actualSilverDiff > 0 ? 'pos' : 'neg',
    });
  }

  // 先天印記與高段阻尼對悟性／機緣成長的實質影響（破百需真正專注或奇遇）
  let compDelta = effect.comprehension;
  if (compDelta !== undefined && compDelta > 0) {
    if (state.tags.includes('憨直愚鈍')) {
      compDelta = Math.max(1, Math.round(compDelta * 0.5));
    }
    if (state.age > 10 && !eventId.startsWith('ultra_')) {
      const cRate =
        state.comprehension >= 100
          ? 0.22
          : state.comprehension >= 85
            ? 0.35
            : state.comprehension >= 65
              ? 0.55
              : 1;
      if (cRate < 1) {
        const scaled = compDelta * cRate;
        const whole = Math.floor(scaled);
        compDelta = whole + (Math.random() < scaled - whole ? 1 : 0);
      }
    }
  }
  const nextComprehension =
    compDelta !== undefined
      ? clamp(state.comprehension + compDelta, 0, 200)
      : state.comprehension;
  const actualCompDiff = nextComprehension - state.comprehension;
  if (actualCompDiff !== 0) {
    deltas.push({
      label: '悟性',
      value: actualCompDiff > 0 ? `+${actualCompDiff}` : `${actualCompDiff}`,
      tone: actualCompDiff > 0 ? 'pos' : 'neg',
    });
  }

  let fortDelta = effect.fortune;
  if (fortDelta !== undefined && fortDelta > 0 && state.age > 10 && !eventId.startsWith('ultra_')) {
    const fRate =
      state.fortune >= 100
        ? 0.22
        : state.fortune >= 85
          ? 0.35
          : state.fortune >= 65
            ? 0.55
            : 1;
    if (fRate < 1) {
      const scaled = fortDelta * fRate;
      const whole = Math.floor(scaled);
      fortDelta = whole + (Math.random() < scaled - whole ? 1 : 0);
    }
  }
  const nextFortune =
    fortDelta !== undefined
      ? clamp(state.fortune + fortDelta, 0, 200)
      : state.fortune;
  const actualFortDiff = nextFortune - state.fortune;
  if (actualFortDiff !== 0) {
    deltas.push({
      label: '機緣',
      value: actualFortDiff > 0 ? `+${actualFortDiff}` : `${actualFortDiff}`,
      tone: actualFortDiff > 0 ? 'pos' : 'neg',
    });
  }

  // 5 門細分武功增減（專精導向：非主修／最高兩門之副修大幅衰減，避免人人五門全破百）
  const nextSkills = { ...state.skills };
  const totalMartialBefore = getTotalMartial(state.skills);
  const maxSkillBefore = Math.max(...MARTIAL_SKILL_LIST.map((m) => state.skills[m.id]));
  const sortedSkillIds = [...MARTIAL_SKILL_LIST]
    .map((m) => m.id)
    .sort((a, b) => state.skills[b] - state.skills[a]);
  const coreSkills = new Set<MartialSkillId>(sortedSkillIds.slice(0, 2));
  if (state.primarySkill) coreSkills.add(state.primarySkill);
  const applySpecDrag = totalMartialBefore >= 120 || maxSkillBefore >= 60;

  let gainedAnySkill = false;
  if (effect.skills) {
    for (const { id } of MARTIAL_SKILL_LIST) {
      let diff = effect.skills[id];
      if (diff !== undefined && diff !== 0) {
        if (diff > 0) {
          if (id === 'qinggong' && (state.tags.includes('天生跛足') || state.tags.includes('巨碩之軀'))) {
            diff = Math.max(1, Math.round(diff * 0.45));
          }
          if (id === 'palm' && state.tags.includes('天生獨臂')) {
            // 獨臂初期練拳較吃力，一旦熬過 50 悟透單拳發勁反而爆發成長，助衝「一拳超人」！
            diff =
              nextSkills.palm >= 50
                ? Math.round(diff * 1.25)
                : Math.max(1, Math.round(diff * 0.8));
          }
          if (id === 'palm' && state.tags.includes('巨碩之軀')) {
            diff = Math.round(diff * 1.25);
          }
          if (id === 'sword' && state.tags.includes('天生獨臂')) {
            diff = Math.round(diff * 1.35);
          }
          if ((id === 'sword' || id === 'qimen') && state.tags.includes('雙目失明')) {
            diff = Math.round(diff * 1.25);
          }
          if (id === 'neigong' && state.tags.includes('天生瘖啞')) {
            diff = Math.round(diff * 1.25);
          }
          // 武學進階瓶頸曲線（收緊高段成長，破百需專精衝擊，副修雜學大幅放緩）
          const cur = nextSkills[id];
          const pursuing200 = state.flags.includes(`pursue_200_${id}`);
          let rate = 1;
          if (cur >= 150) rate = pursuing200 ? 0.55 : 0.12;
          else if (cur >= 100) rate = pursuing200 ? 0.65 : 0.15;
          else if (cur >= 70) rate = 0.35;
          else if (cur >= 40) rate = 0.62;

          if (applySpecDrag && !coreSkills.has(id) && !pursuing200) {
            rate *= 0.35;
          }

          const scaled = diff * rate;
          const whole = Math.floor(scaled);
          const frac = scaled - whole;
          const rolled = whole + (Math.random() < frac ? 1 : 0);
          diff = (cur < 60 && coreSkills.has(id)) || pursuing200 ? Math.max(1, rolled) : rolled;
        }
        const skillCap = id === 'qinggong' && state.tags.includes('天生跛足') ? 25 : 300;
        const updated = clamp(nextSkills[id] + diff, 0, skillCap);
        const actualDiff = updated - nextSkills[id];
        nextSkills[id] = updated;
        if (actualDiff > 0) gainedAnySkill = true;
        if (actualDiff !== 0) {
          deltas.push({
            label: MARTIAL_SKILL_LABELS[id],
            value: actualDiff > 0 ? `+${actualDiff}` : `${actualDiff}`,
            tone: actualDiff > 0 ? 'pos' : 'neg',
          });
        }
      }
    }
  }
  const nextMartialUnlocked =
    state.martialUnlocked || Boolean(effect.unlockMartial) || gainedAnySkill;

  // 心性慣性阻尼：一般事件避免三兩年內劇烈翻轉或單邊衝爆 +100（極罕獻祭事件例外）
  let moralityDelta = effect.morality;
  if (moralityDelta !== undefined && moralityDelta !== 0 && !eventId.startsWith('ultra_')) {
    const absM = Math.abs(state.morality);
    const sameSign =
      (state.morality > 0 && moralityDelta > 0) ||
      (state.morality < 0 && moralityDelta < 0);
    let mRate = 0.72;
    if (sameSign && absM >= 70) mRate = 0.42;
    else if (sameSign && absM >= 45) mRate = 0.58;
    const scaledM = Math.round(moralityDelta * mRate);
    moralityDelta = scaledM === 0 ? (moralityDelta > 0 ? 1 : -1) : scaledM;
  }
  const nextMorality =
    moralityDelta !== undefined
      ? clamp(state.morality + moralityDelta, -100, 100)
      : state.morality;
  const actualMoralityDiff = nextMorality - state.morality;
  if (actualMoralityDiff !== 0) {
    deltas.push({
      label: '心性',
      value: actualMoralityDiff > 0 ? `+${actualMoralityDiff}` : `${actualMoralityDiff}`,
      tone: actualMoralityDiff > 0 ? 'pos' : 'neg',
    });
  }

  // 名望慣性阻尼：避免 30 歲就人人自動滿 100 名望（極罕事件例外）
  let fameDelta = effect.fame;
  if (fameDelta !== undefined && fameDelta > 0 && state.tags.includes('天生瘖啞')) {
    fameDelta = Math.max(1, Math.round(fameDelta * 0.7));
  }
  if (fameDelta !== undefined && fameDelta !== 0 && !eventId.startsWith('ultra_')) {
    if (fameDelta > 0) {
      const fRate = state.fame >= 75 ? 0.45 : state.fame >= 45 ? 0.65 : 0.78;
      fameDelta = Math.max(1, Math.round(fameDelta * fRate));
    }
  }
  const nextFame =
    fameDelta !== undefined ? clamp(state.fame + fameDelta, -100, 100) : state.fame;
  const actualFameDiff = nextFame - state.fame;
  if (actualFameDiff !== 0) {
    deltas.push({
      label: '名望',
      value: actualFameDiff > 0 ? `+${actualFameDiff}` : `${actualFameDiff}`,
      tone: actualFameDiff > 0 ? 'pos' : 'neg',
    });
  }

  const nextGender = effect.setGender ?? state.gender;
  if (effect.setGender && effect.setGender !== state.gender) {
    deltas.push({
      label: '性別',
      value: `→ ${effect.setGender}`,
      tone: 'neutral',
    });
  }

  const nextSect = effect.setSect !== undefined ? effect.setSect : state.sect;
  if (effect.setSect && effect.setSect !== state.sect) {
    deltas.push({
      label: '師門',
      value: effect.setSect,
      tone: 'neutral',
    });
  }

  let nextSectRank = state.sectRank;
  if (effect.setSectRank !== undefined) {
    nextSectRank = effect.setSectRank;
  } else if (effect.setSect === null) {
    nextSectRank = null;
  } else if (effect.setSect && effect.setSect !== state.sect) {
    nextSectRank = getInitialSectRank(effect.setSect);
  }
  if (nextSectRank && nextSectRank !== state.sectRank) {
    deltas.push({
      label: '職位',
      value: nextSectRank,
      tone: 'neutral',
    });
  }

  const nextMaster = effect.setMaster !== undefined ? effect.setMaster : state.master;
  if (effect.setMaster && (!state.master || effect.setMaster.name !== state.master.name)) {
    deltas.push({
      label: '師父',
      value: `${effect.setMaster.name}（${effect.setMaster.backgroundLabel}）`,
      tone: 'neutral',
    });
  }

  let nextFatherAlive = state.fatherAlive;
  let nextMotherAlive = state.motherAlive;
  if (effect.killParent === 'father' && state.fatherAlive) {
    nextFatherAlive = false;
    deltas.push({
      label: '父親離世',
      value: state.character.father.name,
      tone: 'neg',
    });
  } else if (effect.killParent === 'mother' && state.motherAlive) {
    nextMotherAlive = false;
    deltas.push({
      label: '母親離世',
      value: state.character.mother.name,
      tone: 'neg',
    });
  }

  // 集中處理「對立印記自動覆蓋」與「出家破戒還俗」，寫新事件零額外負擔！
  const TAG_CONFLICTS: Record<string, string[]> = {
    散盡家財: ['視財如命'],
    視財如命: ['清心寡慾', '出家僧人'],
    清心寡慾: ['好勇鬥狠', '視財如命', '睚眥必報'],
    赤子仁心: ['深沉城府', '睚眥必報'],
    深沉城府: ['赤子仁心'],
    好勇鬥狠: ['清心寡慾'],
    門派棄徒: ['出家僧人', '般若寺弟子', '般若寺高僧', '清淨庵弟子', '清淨庵禪師', '武林盟主'],
    過目不忘: ['大智若愚', '憨直愚鈍'],
    大智若愚: ['過目不忘'],
    極度社恐: ['四海人脈'],
    四海人脈: ['極度社恐', '孤僻執念'],
    武林盟主: ['無名閒人', '極度社恐', '門派棄徒'],
    無名閒人: ['武林盟主'],
    天生倒反: ['財緣亨通'],
    財緣亨通: ['天生倒反'],
    俠義肝膽: ['天煞孤星'],
  };

  let nextTags = [...state.tags];
  let resolvedSect = nextSect;
  let resolvedSectRank = nextSectRank;

  if (effect.removeTags) {
    for (const tag of effect.removeTags) {
      if (nextTags.includes(tag)) {
        nextTags = nextTags.filter((t) => t !== tag);
        deltas.push({ label: '失去', value: tag, tone: 'neutral' });
      }
    }
  }
  if (effect.addTags) {
    for (const tag of effect.addTags) {
      const conflicts = TAG_CONFLICTS[tag];
      if (conflicts) {
        for (const oldTag of conflicts) {
          if (nextTags.includes(oldTag)) {
            nextTags = nextTags.filter((t) => t !== oldTag);
            deltas.push({ label: '失去', value: oldTag, tone: 'neutral' });
          }
        }
      }
      if (!nextTags.includes(tag)) {
        nextTags.push(tag);
        deltas.push({ label: '獲得', value: tag, tone: 'neutral' });
      }
    }
  }

  // 出家人若染指貪財／酒樓豪宴／心性墮入邪道，自動觸發「六根未淨・還俗」移除出家印記與佛門師門
  const brokeMonasticVow =
    state.tags.includes('出家僧人') &&
    (!nextTags.includes('出家僧人') ||
      nextMorality <= -20 ||
      Boolean(effect.addTags?.includes('四海人脈')) ||
      Boolean(effect.addTags?.includes('視財如命')));
  if (brokeMonasticVow) {
    for (const mTag of ['出家僧人', '般若寺弟子', '般若寺高僧', '清淨庵弟子', '清淨庵禪師']) {
      if (nextTags.includes(mTag)) {
        nextTags = nextTags.filter((t) => t !== mTag);
        deltas.push({ label: '還俗', value: mTag, tone: 'neutral' });
      }
    }
    if (resolvedSect === '般若寺' || resolvedSect === '清淨庵') {
      resolvedSect = null;
      resolvedSectRank = null;
    }
  }

  let nextItems = [...(state.items ?? [])];
  if (effect.removeItems) {
    for (const item of effect.removeItems) {
      if (nextItems.includes(item)) {
        nextItems = nextItems.filter((it) => it !== item);
        deltas.push({ label: '失去寶物', value: item, tone: 'neutral' });
      }
    }
  }
  if (effect.addItems) {
    for (const item of effect.addItems) {
      if (!nextItems.includes(item)) {
        nextItems.push(item);
        deltas.push({ label: '獲得寶物', value: item, tone: 'pos' });
      }
    }
  }

  // 網狀歷練自動交織累積（僅於成年／11 歲後江湖歷練中計入，令不同事件自然匯聚向各大成就！）
  const nextTracks: Record<ExperienceTrack, number> = {
    martial: state.tracks?.martial ?? 0,
    commerce: state.tracks?.commerce ?? 0,
    intrigue: state.tracks?.intrigue ?? 0,
    craft: state.tracks?.craft ?? 0,
    whimsy: state.tracks?.whimsy ?? 0,
    karma: state.tracks?.karma ?? 0,
  };
  if (effect.addTracks) {
    for (const [k, delta] of Object.entries(effect.addTracks) as [ExperienceTrack, number][]) {
      nextTracks[k] = (nextTracks[k] ?? 0) + delta;
    }
  }
  const isNonFocusAdultEvent = state.age >= 11 && !eventId.startsWith('focus-');
  if (isNonFocusAdultEvent) {
    const addedSkillSum = effect.skills
      ? Object.values(effect.skills).reduce((sum, v) => sum + Math.max(0, v ?? 0), 0)
      : 0;
    if (
      addedSkillSum >= 5 ||
      effect.addTags?.some((t) => (TAG_POOLS.MARTIAL_PEAK as readonly string[]).includes(t))
    ) {
      nextTracks.martial += 1;
    }
    if (
      Math.abs(actualSilverDiff) >= 80 ||
      effect.addTags?.some((t) => (TAG_POOLS.WEALTH as readonly string[]).includes(t)) ||
      effect.addTags?.includes('天生倒反')
    ) {
      nextTracks.commerce += 1;
    }
    if (
      actualCompDiff >= 4 ||
      actualFameDiff >= 10 ||
      effect.addItems?.includes('前朝密令') ||
      effect.addTags?.some((t) =>
        ['深沉城府', '市井油滑', '烏鴉毒嘴', '四海人脈'].includes(t)
      )
    ) {
      nextTracks.intrigue += 1;
    }
    if (
      (effect.skills?.qimen ?? 0) >= 4 ||
      effect.addItems?.some((it) => ['青囊醫典', '千機暗器'].includes(it)) ||
      effect.addTags?.some((t) =>
        ['通曉醫理', '百毒不侵', '藥罐奇人', '心靈手巧', '極度暈血', '千機巧手'].includes(t)
      )
    ) {
      nextTracks.craft += 1;
    }
    if (
      effect.addItems?.includes('白玉酒壺') ||
      effect.addTags?.some(
        (t) =>
          (TAG_POOLS.COMEDY_FLAW as readonly string[]).includes(t) ||
          (TAG_POOLS.MARTIAL_FUN as readonly string[]).includes(t) ||
          (TAG_POOLS.UNDERDOG as readonly string[]).includes(t)
      )
    ) {
      nextTracks.whimsy += 1;
    }
    if (
      Math.abs(actualMoralityDiff) >= 10 ||
      effect.addTags?.some((t) =>
        ['俠義肝膽', '赤子仁心', '背負血仇', '門派棄徒', '散盡家財'].includes(t)
      )
    ) {
      nextTracks.karma += 1;
    }
  }

  // 每世最多只能開闢 1 門武學破界衝 200（避免五門齊破界成全能神明）
  const alreadyPursuing200 = state.flags.some((f) => f.startsWith('pursue_200_'));
  const filteredAddFlags = effect.addFlags
    ? effect.addFlags.filter(
        (f) => !(f.startsWith('pursue_200_') && alreadyPursuing200 && !state.flags.includes(f))
      )
    : undefined;
  const nextFlags = filteredAddFlags
    ? Array.from(new Set([...state.flags, ...filteredAddFlags]))
    : state.flags;

  const nextFlagAges = { ...state.flagAges };
  if (effect.addFlags) {
    for (const f of effect.addFlags) {
      if (nextFlagAges[f] === undefined) {
        nextFlagAges[f] = state.age;
      }
    }
  }

  const nextTriggered = state.triggeredEvents.includes(eventId)
    ? state.triggeredEvents
    : [...state.triggeredEvents, eventId];

  const nextTriggerCount = {
    ...state.eventTriggerCount,
    [eventId]: (state.eventTriggerCount[eventId] ?? 0) + 1,
  };

  const nextUsedTexts = state.usedTexts.includes(effect.text)
    ? state.usedTexts
    : [...state.usedTexts.slice(-60), effect.text];

  const existingUnlocked = state.unlockedEndings ?? [];
  const endingRecord = effect.setEnding
    ? { ...effect.setEnding, unlockedAge: state.age }
    : null;
  const nextUnlockedEndings =
    endingRecord && !existingUnlocked.some((e) => e.id === endingRecord.id)
      ? [...existingUnlocked, endingRecord]
      : existingUnlocked;

  // 若為致命結局（血量歸零如戰死／殉道）則直接落幕；若角色仍健在則彈出慶祝卡讓玩家揀「繼續玩」或「就此落幕」！
  const isFatalEnding = Boolean(endingRecord && nextHealth <= 0);
  const nextActiveEndingModal =
    endingRecord && nextHealth > 0 ? endingRecord : state.activeEndingModal;

  const nextState: GameState = {
    ...state,
    fatherAlive: nextFatherAlive,
    motherAlive: nextMotherAlive,
    health: nextHealth,
    silver: nextSilver,
    comprehension: nextComprehension,
    fortune: nextFortune,
    martialUnlocked: nextMartialUnlocked,
    skills: nextSkills,
    morality: nextMorality,
    fame: nextFame,
    gender: nextGender,
    sect: resolvedSect,
    sectRank: resolvedSectRank,
    master: nextMaster,
    focus: effect.setFocus ?? state.focus,
    tags: nextTags,
    items: nextItems,
    tracks: nextTracks,
    flags: nextFlags,
    flagAges: nextFlagAges,
    triggeredEvents: nextTriggered,
    eventTriggerCount: nextTriggerCount,
    eventLastAge: {
      ...state.eventLastAge,
      [eventId]: state.age,
    },
    usedTexts: nextUsedTexts,
    isDead: isFatalEnding ? true : state.isDead,
    deathReason: isFatalEnding ? endingRecord!.title : state.deathReason,
    ending: endingRecord ?? state.ending,
    unlockedEndings: nextUnlockedEndings,
    activeEndingModal: nextActiveEndingModal,
  };

  return { nextState, deltas };
}
