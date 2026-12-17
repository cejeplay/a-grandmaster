import {
  createEmptySkills,
  getTotalMartial,
  MARTIAL_SKILL_LABELS,
  MARTIAL_SKILL_LIST,
} from './attributes';
import type { StartingCharacter } from './birth';
import {
  applyEventEffect,
  clamp,
  getFocusAdjustedWeight,
  matchesConditions,
  pickFreshText,
  pickWeightedItem,
  randInt,
} from './eventRunner';
import { MAIN_EVENTS, MINOR_EVENTS } from './events';
import { rollBirthEvent } from './events/birthTraits';
import { CHILDHOOD_MORALITY_EVENTS } from './events/childhood';
import { PARENT_GROWTH_CHOICE_EVENTS } from './events/parentGrowthChoices';
import { resolveMasterDeathEvent } from './events/masters';
import {
  PARENT_CHILDHOOD_EVENTS,
  type ChildhoodParentRef,
} from './events/parentChildhood';
import { pickDualParentAutoEvent } from './events/parentPairAuto';
import {
  resolveParentDeathEvent,
  type PassingParentRef,
} from './events/parentDeath';
import { applyAnnualPassiveMarks, applyAnnualSectPerk } from './passiveTraits';
import type {
  ActiveChoice,
  EventEffect,
  GameState,
  LifeFocus,
  MainEventDef,
  MartialSkillId,
  TimelineEntry,
} from './types';

function hasParentBg(state: GameState, ...ids: string[]): boolean {
  return (
    ids.includes(state.character.father.backgroundId) ||
    ids.includes(state.character.mother.backgroundId)
  );
}

export function createInitialGameState(character: StartingCharacter): GameState {
  // 預設生活重心為「隨緣」（全隨機・無偏向，玩家可隨時切換四大專精路線）
  const defaultFocus: LifeFocus = 'free';

  const initFatherAge =
    typeof character.father.age === 'number' && Number.isFinite(character.father.age)
      ? character.father.age
      : randInt(24, 42);
  const initMotherAge =
    typeof character.mother.age === 'number' && Number.isFinite(character.mother.age)
      ? character.mother.age
      : randInt(22, 38);

  const baseState: GameState = {
    character,
    age: 0,
    fatherAge: initFatherAge,
    motherAge: initMotherAge,
    fatherAlive: true,
    motherAlive: true,
    gender: character.gender,
    silver: character.startingSilver,
    health: 100,
    comprehension: 0,
    fortune: 0,
    martialUnlocked: false,
    skills: createEmptySkills(),
    primarySkill: null,
    morality: 0,
    fame: 0,
    sect: null,
    sectRank: null,
    master: null,
    tags: [],
    items: [],
    tracks: {
      martial: 0,
      commerce: 0,
      intrigue: 0,
      craft: 0,
      whimsy: 0,
      karma: 0,
    },
    flags: [],
    flagAges: {},
    focus: defaultFocus,
    triggeredEvents: [],
    eventTriggerCount: {},
    eventLastAge: {},
    usedTexts: [],
    logs: [],
    pendingChoice: null,
    isDead: false,
    deathReason: null,
    ending: null,
    unlockedEndings: [],
    activeEndingModal: null,
  };

  const birth = rollBirthEvent(character);
  const { nextState, deltas } = applyEventEffect(baseState, birth.id, birth.effect);

  const birthLog: TimelineEntry = {
    id: `age-0-${birth.id}`,
    age: 0,
    kind: 'main',
    text: birth.effect.text,
    deltas: [
      { label: '銀兩', value: `${character.startingSilver} 兩`, tone: 'neutral' },
      ...deltas,
    ],
    isMajor: birth.isSpecial,
  };

  return {
    ...nextState,
    logs: [birthLog],
  };
}

function finalizeDeathCheck(
  state: GameState,
  fallbackReason: string,
  forceFallbackReason = false
): GameState {
  if (state.isDead) return state;

  if (state.health <= 0) {
    // 先天印記「天煞孤星」：65 歲前遇絕境瀕死可命硬保命一次
    if (
      state.age < 65 &&
      state.tags.includes('天煞孤星') &&
      !state.triggeredEvents.includes('lone_star_survive')
    ) {
      const surviveLog: TimelineEntry = {
        id: `lone-star-${state.age}`,
        age: state.age,
        kind: 'system',
        text: '天煞孤星命硬護主！你已半隻腳踏入鬼門關，竟憑一股不屈怨氣硬生生撿回一條性命！',
        deltas: [{ label: '健康', value: '保命至 18', tone: 'pos' }],
        isMajor: true,
      };
      return {
        ...state,
        health: 18,
        triggeredEvents: [...state.triggeredEvents, 'lone_star_survive'],
        logs: [surviveLog, ...state.logs],
      };
    }

    const reason = forceFallbackReason
      ? fallbackReason
      : state.age >= 55
        ? '年老體衰，壽終正寢'
        : state.silver <= 10 && !state.tags.includes('出家僧人')
          ? '飢寒交迫，客死街頭'
          : fallbackReason;

    const deathLog: TimelineEntry = {
      id: `death-${state.age}`,
      age: state.age,
      kind: 'system',
      text: `你於 ${state.age} 歲這一年${reason}。`,
      deltas: [],
      isMajor: true,
    };
    return {
      ...state,
      health: 0,
      isDead: true,
      deathReason: reason,
      pendingChoice: null,
      logs: [deathLog, ...state.logs],
    };
  }

  return state;
}

// 父母隨年齡增長的自然／意外死亡機率（配合古代花甲極限，多於 55–72 歲前後自然辭世）
function getParentDeathChance(
  parentAge: number,
  category: StartingCharacter['father']['category'],
  hasLoneStar: boolean
): number {
  if (!Number.isFinite(parentAge)) return 0;
  const highRisk =
    category === 'martial' || category === 'unorthodox' || category === 'court';
  const loneStarPenalty = hasLoneStar && parentAge >= 40 ? 0.018 : 0;
  if (parentAge < 48) return (highRisk ? 0.004 : 0.002) + loneStarPenalty;
  if (parentAge < 58) return (highRisk ? 0.025 : 0.018) + loneStarPenalty;
  if (parentAge < 65) return 0.07 + loneStarPenalty;
  if (parentAge < 72) return 0.16 + loneStarPenalty;
  return 0.3 + loneStarPenalty;
}

// 1–10 歲：優先以「雙親背景組合日常／極端罕見奇遇」取代通用平淡童年，再補單方父母事件（只從在世父母抽選）
function pickParentChildhoodEvent(state: GameState): {
  id: string;
  effect: EventEffect;
  isRare?: boolean;
} {
  const dualPairAuto = pickDualParentAutoEvent(state);
  if (dualPairAuto) {
    return dualPairAuto;
  }

  const livingParents: ChildhoodParentRef[] = [];
  if (state.fatherAlive) {
    livingParents.push({
      role: '父親',
      name: state.character.father.name,
      backgroundId: state.character.father.backgroundId,
      backgroundLabel: state.character.father.backgroundLabel,
    });
  }
  if (state.motherAlive) {
    livingParents.push({
      role: '母親',
      name: state.character.mother.name,
      backgroundId: state.character.mother.backgroundId,
      backgroundLabel: state.character.mother.backgroundLabel,
    });
  }

  if (livingParents.length === 0) {
    return {
      id: `orphan-childhood-${state.age}`,
      effect:
        Math.random() < 0.5
          ? {
              text: '雙親已逝，你年幼孤苦流落街頭，全靠自己摸爬滾打，心智比常人更早淬鍊得極為敏銳。',
              health: -5,
              comprehension: randInt(10, 16),
            }
          : {
              text: '你孤身寄居破廟度日，偶獲好心路人與行腳僧接濟，隱隱積下一絲江湖奇緣。',
              health: -3,
              fortune: randInt(10, 16),
            },
    };
  }

  const order =
    livingParents.length === 2 && Math.random() < 0.5
      ? [livingParents[1], livingParents[0]]
      : livingParents;

  for (const parentRef of order) {
    // 優先從未出現過嘅父母童年事件抽取，徹底杜絕童年連續兩三年重演同一場災難或奇遇！
    const freshEligible = PARENT_CHILDHOOD_EVENTS.filter((ev) => {
      if (!ev.backgrounds.includes(parentRef.backgroundId)) return false;
      if (ev.minAge !== undefined && state.age < ev.minAge) return false;
      if (ev.maxAge !== undefined && state.age > ev.maxAge) return false;
      if (state.triggeredEvents.includes(ev.id)) return false;
      return true;
    });

    const eligible =
      freshEligible.length > 0
        ? freshEligible
        : PARENT_CHILDHOOD_EVENTS.filter((ev) => {
            if (!ev.backgrounds.includes(parentRef.backgroundId)) return false;
            if (ev.minAge !== undefined && state.age < ev.minAge) return false;
            if (ev.maxAge !== undefined && state.age > ev.maxAge) return false;
            if (ev.once && state.triggeredEvents.includes(ev.id)) return false;
            const lastAge = state.eventLastAge[ev.id];
            if (lastAge !== undefined && state.age - lastAge < 5) return false;
            return true;
          });

    const pool =
      eligible.length > 0
        ? eligible
        : PARENT_CHILDHOOD_EVENTS.filter((ev) => {
            if (!ev.backgrounds.includes(parentRef.backgroundId)) return false;
            if (ev.minAge !== undefined && state.age < ev.minAge) return false;
            if (ev.maxAge !== undefined && state.age > ev.maxAge) return false;
            if (ev.once && state.triggeredEvents.includes(ev.id)) return false;
            return true;
          });

    const picked = pickWeightedItem(pool, state);
    if (picked) {
      return {
        id: picked.id,
        effect: picked.resolve(state, parentRef),
      };
    }
  }

  return {
    id: `childhood-fallback-${state.age}`,
    effect: {
      text: `你在${livingParents[0].role}${livingParents[0].name}照料下平安長大一歲。`,
      comprehension: randInt(6, 11),
    },
  };
}

// 決定「練武」重心今年主要修練哪一門（尊重玩家主修設定，已解除 100 封頂上限）
function pickTrainingSkill(state: GameState): MartialSkillId {
  if (state.primarySkill && state.skills[state.primarySkill] < 250) {
    return state.primarySkill;
  }
  // 若正衝擊某一門 200 破界極境，自動專注該門
  const pursuing = MARTIAL_SKILL_LIST.find((m) =>
    state.flags.includes(`pursue_200_${m.id}`)
  );
  if (pursuing && state.skills[pursuing.id] < 250) {
    return pursuing.id;
  }
  const notMaxed = MARTIAL_SKILL_LIST.map((m) => m.id).filter(
    (id) => state.skills[id] < 250
  );
  if (notMaxed.length === 0) return 'neigong';

  const unlocked = notMaxed.filter((id) => state.skills[id] > 0);
  if (unlocked.length > 0) {
    if (Math.random() < 0.78 || unlocked.length === notMaxed.length) {
      return unlocked[randInt(0, unlocked.length - 1)];
    }
  }
  return notMaxed[randInt(0, notMaxed.length - 1)];
}

// 第二槽：次要事件（每年 0–1 件，合併喺同歲主事件 box 下半部，並標明觸發來源）
// 統一規則：每種插曲單世預設最多觸發 2 次、冷卻至少 6 年，徹底杜絕跳針！
function rollMinorEvent(state: GameState): GameState {
  if (state.isDead || state.age < 4) return state;

  const eligible = MINOR_EVENTS.filter((ev) => {
    const cap = ev.conditions.maxTriggersPerLife ?? 2;
    if ((state.eventTriggerCount[ev.id] ?? 0) >= cap) return false;
    const minCd = Math.max(ev.conditions.cooldown ?? 6, 6);
    const last = state.eventLastAge[ev.id];
    if (last !== undefined && state.age - last < minCd) return false;
    return matchesConditions(state, ev.id, ev.conditions);
  });
  if (eligible.length === 0) return state;

  const triggerChance = Math.min(0.5, 0.22 + eligible.length * 0.06);
  if (Math.random() > triggerChance) return state;

  const picked = pickWeightedItem(eligible, state);
  if (!picked) return state;

  const triggerLabel =
    typeof picked.triggerLabel === 'function'
      ? picked.triggerLabel(state)
      : picked.triggerLabel;

  const effect = picked.resolve(state);
  const { nextState, deltas } = applyEventEffect(state, picked.id, effect);

  const minorItem = {
    id: `minor-${nextState.age}-${picked.id}`,
    title: picked.title,
    triggerLabel,
    text: effect.text,
    deltas,
  };

  // 合併入同歲嘅最新一條主事件紀錄（同一個 box 分上下兩部分）
  const updatedLogs = [...nextState.logs];
  const targetIdx = updatedLogs.findIndex(
    (entry) => entry.age === nextState.age && entry.kind === 'main' && !entry.minor
  );
  if (targetIdx !== -1) {
    updatedLogs[targetIdx] = {
      ...updatedLogs[targetIdx],
      minor: minorItem,
    };
  }

  return finalizeDeathCheck(
    {
      ...nextState,
      logs: updatedLogs,
    },
    '遭逢橫禍，傷重不治'
  );
}

// 11 歲以上按「生活重心」自動生成當歲空檔事件（隨緣 / 問道習武 / 市井財祿 / 江湖風雲 / 修身濟世）
function generateFocusFallbackEffect(state: GameState, agingDecay: number): EventEffect {
  const { age, focus, martialUnlocked } = state;
  const comp = state.comprehension;
  const fort = state.fortune;
  const isMonk = state.tags.includes('出家僧人');
  const isMute = state.tags.includes('天生瘖啞');

  // 1. 修身濟世（養生、醫道、清修、悟道；晚年回血收斂，絕唔會變成不死身）
  if (focus === 'cultivate') {
    const heal =
      age >= 95
        ? randInt(1, 2)
        : age >= 75
          ? randInt(2, 4)
          : age >= 58
            ? randInt(4, 6)
            : randInt(6, 9);
    const cost = isMonk ? 0 : Math.min(state.silver, randInt(8, 24));
    const text =
      age > 55
        ? pickFreshText(state, [
            '你搬了張竹椅在院裡曬太陽聽雨，靜心調息吐納，心境平和安然。',
            '你深居簡出，早起煎一壺清茶慢飲，細品歲月流轉。',
            isMute
              ? '這一年你翻閱舊日江湖札記，提筆在紙上寫下幾段養生心得贈予鄰家少年。'
              : '這一年你翻閱舊日江湖札記，偶爾指點鄰家孩童幾句做人道理。',
            '你閉門謝客，只伴青燈古書度過春夏秋冬。',
            '你沿著村後溪畔慢步養神，看雲捲雲舒，不問江湖紛爭。',
            isMonk
              ? '寒冬時節你守著炭爐圍火煎茶誦經，歲月在指縫間靜靜流過。'
              : '寒冬時節你守著炭爐溫茶驅寒，歲月在指縫間靜靜流過。',
            '你在藥圃裡種了半畝安神草藥，閒時炮製香囊分贈四鄰。',
          ])
        : pickFreshText(state, [
            '這一年你放慢腳步休養生息，早睡早起調順氣血，精神飽滿了許多。',
            '你在城郊租了間靜雅小院烹茶讀史，遠離是非塵囂。',
            '你每日清晨迎著朝露吐納舒展，將過往奔波積下的疲憊一一散去。',
            '這一年風平浪靜，你以清淡藥膳調理脾胃，身子日漸硬朗。',
            '你寄情山水垂釣聽松，雖無驚天大事，卻難得自在安穩。',
            '你在山間抄錄古醫養生雜記，順手替鄰里配了幾副清熱茶方。',
          ]);
    return {
      text,
      health: heal - agingDecay,
      silver: -cost,
      comprehension: Math.random() < 0.25 ? 1 : 0,
      morality: Math.random() < 0.35 ? 2 : 0,
    };
  }

  // 2. 市井財祿（賺銀兩、低調謀生，有利壓低名望走市井／隱士路線）
  if (focus === 'wealth') {
    const baseEarn = hasParentBg(state, 'merchant', 'innkeeper', 'official')
      ? randInt(75, 195)
      : hasParentBg(state, 'artisan', 'physician', 'escort', 'constable')
        ? randInt(40, 115)
        : state.tags.includes('乞兒')
          ? randInt(10, 28)
          : randInt(24, 72);
    const fatigue = age >= 50 ? -randInt(2, 5) : Math.random() < 0.22 ? -randInt(1, 3) : 0;
    const text = state.silver >= 1500
      ? pickFreshText(state, [
          '你南北調度茶葉絲綢行情，年底對帳時銀庫頗有盈餘。',
          '你巡視名下各地商號貨棧、穩住幾條大宗商路，年底分紅可觀。',
          '你細細盤點各州鋪面收支、壓低進價，替家業添了一筆厚實進帳。',
          '逢年節市集興旺，你看準時機出手轉賣奇貨，大賺一筆。',
          '你四出打點商道人脈，帳房收支穩步看漲。',
        ])
      : state.tags.includes('乞兒')
        ? pickFreshText(state, [
            '你在碼頭與市集間幫客商搬貨跑腿，積攢下些許碎銀與市井消息。',
            '你替茶樓跑腿打雜換來幾吊銅錢，在底層煙火中低調謀生。',
            '寒風裡你在城西集市擺起舊貨小攤，倒也換得幾筆意外散銀。',
          ])
        : hasParentBg(state, 'merchant', 'innkeeper')
          ? pickFreshText(state, [
              '你南北調度茶葉絲綢行情，年底對帳時銀庫頗有盈餘。',
              '這一年商號客似雲來，你周旋於各路掌櫃之間，生計蒸蒸日上。',
              '你細細盤點鋪面貨物、壓低進價，替家業添了一筆厚實進帳。',
              '逢年節市集興旺，你看準時機出手轉賣奇貨，大賺一筆。',
              '你四出打點商道人脈，帳房收支穩步看漲。',
            ])
          : pickFreshText(state, [
              '你起早貪黑在城鎮做買賣營生，一分一毫積攢下厚實家底。',
              '這一年市道尚算平穩，你低調經營鋪面，換得溫飽之餘略有所餘。',
              '你跟著行商幫手押貨記帳，不露姓名卻賺回不少工錢。',
              '你在街口盤下一間茶水小攤踏實經營，荷包漸漸鼓了起來。',
              '春夏收貨、秋冬轉售，你在平凡市井煙火裡悶聲發財。',
            ]);
    return {
      text,
      health: fatigue - agingDecay,
      silver: baseEarn,
      fame: state.fame > 18 && Math.random() < 0.35 ? -2 : 0,
    };
  }

  // 3. 問道習武（專攻武學；即使未開武道亦會自行摸索開竅）
  if (focus === 'martial') {
    const mainSkill = pickTrainingSkill(state);
    const pursuing200 = state.flags.includes(`pursue_200_${mainSkill}`);
    const rawGain =
      (pursuing200 ? 4.8 : 1.5) +
      (comp / 100) * (pursuing200 ? 4.8 : 2.8) +
      (Math.random() * 1.2 - 0.1);
    const gain = Math.max(1, Math.round(rawGain));
    const skillUpdates: Partial<Record<MartialSkillId, number>> = {
      [mainSkill]: gain,
    };
    if (mainSkill !== 'neigong' && state.skills.neigong < 90 && Math.random() < 0.28) {
      skillUpdates.neigong = 1;
    }
    const strain = Math.random() < 0.28 ? -randInt(2, 5) : 0;
    const cost = isMonk ? 0 : Math.min(state.silver, randInt(0, 15));
    const skillName = MARTIAL_SKILL_LABELS[mainSkill];
    const text = !martialUnlocked
      ? `你照著茶館聽來的粗淺口訣日夜揣摩${skillName}，竟無師自通摸到一點武道門徑！`
      : pickFreshText(state, [
          `你於清晨薄霧中反覆拆解${skillName}變化，舉手投足間漸見章法。`,
          `這一年你謝絕應酬，閉門打磨${skillName}根基，心神愈發凝鍊。`,
          `你在山林瀑布邊演練${skillName}至夜深，汗透重衫卻自得其樂。`,
          `你翻看過往武學心得印證${skillName}招意，隱約摸到更深一層門道。`,
          `寒暑易節，你日日對著庭前老樹拆招習練${skillName}，功底愈見沉穩。`,
          `你於燈下推演${skillName}破綻與變招，隔日空地試演竟頗有心得。`,
          `你在荒野迎風揮灑${skillName}，將繁雜動作化繁為簡，修為暗長。`,
        ]);
    return {
      text,
      health: strain - agingDecay,
      silver: -cost,
      skills: skillUpdates,
      unlockMartial: true,
    };
  }

  // 4. 江湖風雲（闖蕩打響名望、探聽正邪大勢，風險與回報並存）
  if (focus === 'jianghu') {
    const travelCost = Math.min(state.silver, randInt(10, 35));
    if (Math.random() < 0.25) {
      const evade = Math.round(state.skills.qinggong * 0.14 + getTotalMartial(state.skills) * 0.025);
      const dmg = Math.max(2, randInt(9, 18) - evade);
      return {
        text:
          state.skills.qinggong >= 50
            ? '官道遇上黑道挑釁，你憑靈動身法擊退歹徒，雖擦傷衣袖卻贏得滿堂喝采。'
            : '行至荒郊與剪徑悍匪起衝突，一番苦戰後負了些輕傷，名聲倒傳了開去。',
        health: -dmg - agingDecay,
        silver: -travelCost + randInt(10, 40),
        fame: randInt(3, 6),
        skills: martialUnlocked ? { qinggong: 2 } : undefined,
      };
    }
    const text = pickFreshText(state, [
      '你出入各地英雄會與武林茶樓，結交四方豪傑，名號漸漸傳開。',
      '你在州府碼頭調停了一樁幫派口角，往來江湖客紛紛記下你的名字。',
      isMonk
        ? '你雲遊四方拜會各大名山古剎，與同道以武論禪，聲譽日隆。'
        : '你仗劍行腳江南水鄉，在酒肆茶樓聽遍武林秘辛與正邪動向。',
      '這一年你渡黃河、穿秦嶺，見識塞外風沙與中原煙火，胸襟更闊。',
    ]);
    return {
      text,
      health: randInt(-2, 1) - agingDecay,
      silver: -travelCost + randInt(0, 25),
      fame: randInt(2, 5),
      skills: martialUnlocked ? { qinggong: randInt(1, 2) } : undefined,
    };
  }

  // 5. 隨緣（預設：全隨機江湖百態，什麼都可能遇到）
  const roll = Math.random();
  if (roll < 0.16 + (fort / 100) * 0.12) {
    const randomSkill = MARTIAL_SKILL_LIST[randInt(0, MARTIAL_SKILL_LIST.length - 1)].id;
    const gain = clamp(randInt(2, 5) + Math.round(fort * 0.025), 2, 7);
    return {
      text: `你隨性漫步山野時偶遇過路奇人點撥${MARTIAL_SKILL_LABELS[randomSkill]}幾招，頗覺豁然開朗！`,
      health: randInt(-1, 3) - agingDecay,
      silver: -Math.min(state.silver, randInt(5, 20)),
      skills: { [randomSkill]: gain },
      unlockMartial: true,
      fame: 1,
    };
  }
  if (roll < 0.45) {
    const earn = randInt(15, 65);
    return {
      text: pickFreshText(state, [
        '你今年隨緣接了幾樁順手活計，既有進帳又不耽誤賞花聽雨。',
        '你在城鎮茶寮替人抄寫書信、指點瑣事，換得些許散銀度日。',
        '歲月靜好，你在市井煙火裡安然度過平常卻舒心的一年。',
      ]),
      health: randInt(-1, 3) - agingDecay,
      silver: earn,
    };
  }
  return {
    text: pickFreshText(state, [
      isMonk
        ? '你沿古道訪名山古剎，與過路高僧品茗論道後揮手道別。'
        : '你沿古道訪名山古剎，與過路豪客對飲清茶便揮手道別。',
      '你在市集茶寮旁觀各路武人切磋，不爭不搶卻也暗記不少門道。',
      '春看杏花秋聽雨，你順著心意走過數座州縣，無牽無掛。',
      '你在渡口看江帆來往，覺得這江湖百態細品起來倒也妙趣橫生。',
    ]),
    health: randInt(-1, 3) - agingDecay,
    silver: -Math.min(state.silver, randInt(5, 18)) + randInt(0, 25),
    skills: martialUnlocked ? { [pickTrainingSkill(state)]: 1 } : undefined,
  };
}

function buildActiveChoice(ev: MainEventDef, state: GameState): ActiveChoice | null {
  if (!ev.options) return null;
  const rawOptions = typeof ev.options === 'function' ? ev.options(state) : ev.options;
  const availableOptions = rawOptions.filter((o) => (o.available ? o.available(state) : true));
  if (availableOptions.length === 0) return null;

  return {
    eventId: ev.id,
    title: ev.title,
    description: typeof ev.description === 'function' ? ev.description(state) : ev.description,
    options: availableOptions,
  };
}

export function applyChoiceOption(state: GameState, optionId: string): GameState {
  if (!state.pendingChoice || state.isDead) return state;

  const choice = state.pendingChoice;
  const option =
    choice.options.find((o) => o.id === optionId) ??
    choice.options.find((o) => o.isDefault) ??
    choice.options[0];

  const effect = option.resolve(state);
  const { nextState, deltas } = applyEventEffect(state, choice.eventId, effect);

  const mainLog: TimelineEntry = {
    id: `main-${nextState.age}-${choice.eventId}`,
    age: nextState.age,
    kind: 'main',
    title: choice.title,
    text: effect.text,
    deltas,
    isMajor: true,
  };

  const afterMain = finalizeDeathCheck(
    {
      ...nextState,
      pendingChoice: null,
      logs: [mainLog, ...nextState.logs],
    },
    '傷重不治，客死江湖',
    true
  );

  return rollMinorEvent(afterMain);
}

export function continueAfterEnding(state: GameState): GameState {
  if (!state.activeEndingModal || state.isDead) return state;
  const note: TimelineEntry = {
    id: `continue-${state.age}-${state.activeEndingModal.id}`,
    age: state.age,
    kind: 'system',
    text: `已達成江湖成就「${state.activeEndingModal.title}」——你未停下腳步，決意繼續在紅塵中前行！`,
    deltas: [],
  };
  return {
    ...state,
    activeEndingModal: null,
    logs: [note, ...state.logs],
  };
}

export function retireWithEnding(state: GameState): GameState {
  if (!state.activeEndingModal || state.isDead) return state;
  return {
    ...state,
    isDead: true,
    deathReason: `達成「${state.activeEndingModal.title}」後功成身退`,
    ending: state.activeEndingModal,
    activeEndingModal: null,
    pendingChoice: null,
  };
}

export function endCurrentLife(state: GameState): GameState {
  if (state.isDead) return state;
  const retireLog: TimelineEntry = {
    id: `manual-end-${state.age}`,
    age: state.age,
    kind: 'system',
    text: `你於 ${state.age} 歲決意封劍歸塵，主動結束了這一世江湖行旅。`,
    deltas: [],
    isMajor: true,
  };
  return {
    ...state,
    isDead: true,
    deathReason: '封劍歸塵，主動了結此生',
    activeEndingModal: null,
    pendingChoice: null,
    logs: [retireLog, ...state.logs],
  };
}

export function advanceOneYear(state: GameState, autoMode: boolean): GameState {
  if (state.isDead || state.pendingChoice || state.activeEndingModal) return state;

  const nextAge = state.age + 1;
  let working: GameState = {
    ...state,
    age: nextAge,
    fatherAge: state.fatherAlive ? state.fatherAge + 1 : state.fatherAge,
    motherAge: state.motherAlive ? state.motherAge + 1 : state.motherAge,
    master: state.master
      ? {
          ...state.master,
          age: state.master.alive ? state.master.age + 1 : state.master.age,
        }
      : null,
  };

  // 套用長遠心性印記與門派專屬嘅每年持續加成
  working = applyAnnualPassiveMarks(working);
  working = applyAnnualSectPerk(working);

  // 40 歲後每年加速衰老扣健康（普通人約 60 歲前後壽終；100 歲後倍數式暴增，絕無不死身！）
  let agingDecay = 0;
  if (nextAge > 40 && nextAge <= 49) agingDecay = randInt(3, 5);
  else if (nextAge >= 50 && nextAge <= 57) agingDecay = randInt(7, 11);
  else if (nextAge >= 58 && nextAge <= 65) agingDecay = randInt(13, 18);
  else if (nextAge >= 66 && nextAge <= 76) agingDecay = randInt(20, 28);
  else if (nextAge >= 77 && nextAge <= 89) agingDecay = randInt(29, 40);
  else if (nextAge >= 90 && nextAge <= 99) agingDecay = randInt(42, 56);
  else if (nextAge >= 100) {
    // 百歲天劫：每年按 1.65 倍數急劇暴增，任何法寶與內功皆追不上自然極限
    agingDecay = Math.round(62 * Math.pow(1.65, nextAge - 100));
  }

  if (agingDecay > 0 && nextAge < 100) {
    const isCultivating = working.focus === 'cultivate';
    const hasElixir = (working.items ?? []).includes('千年雪蓮');
    let mult = 1.0;
    if (working.skills.neigong >= 140 || working.tags.includes('不老氣海') || hasElixir) {
      mult = isCultivating ? 0.26 : 0.38;
    } else if (working.skills.neigong >= 95) {
      mult = isCultivating ? 0.42 : 0.56;
    } else if (working.skills.neigong >= 55) {
      mult = isCultivating ? 0.6 : 0.76;
    } else if (isCultivating) {
      mult = 0.78;
    }
    agingDecay = Math.max(2, Math.round(agingDecay * mult));
  }

  // 檢查在世父母是否因年邁或變故離世（最多每年觸發一位，並觸發背景專屬離世事件）
  const hasLoneStar = working.tags.includes('天煞孤星');
  let passingParent: PassingParentRef | null = null;
  if (
    working.fatherAlive &&
    Math.random() <
      getParentDeathChance(
        working.fatherAge,
        working.character.father.category,
        hasLoneStar
      )
  ) {
    working = { ...working, fatherAlive: false };
    passingParent = {
      role: '父親',
      name: working.character.father.name,
      age: working.fatherAge,
      backgroundId: working.character.father.backgroundId,
      backgroundLabel: working.character.father.backgroundLabel,
    };
  } else if (
    working.motherAlive &&
    Math.random() <
      getParentDeathChance(
        working.motherAge,
        working.character.mother.category,
        hasLoneStar
      )
  ) {
    working = { ...working, motherAlive: false };
    passingParent = {
      role: '母親',
      name: working.character.mother.name,
      age: working.motherAge,
      backgroundId: working.character.mother.backgroundId,
      backgroundLabel: working.character.mother.backgroundLabel,
    };
  }

  if (passingParent) {
    if (agingDecay > 0) {
      working = { ...working, health: clamp(working.health - agingDecay, 0, 100) };
    }
    const deathEventId = `parent-death-${passingParent.role === '父親' ? 'father' : 'mother'}`;
    const effect = resolveParentDeathEvent(working, passingParent);
    const { nextState, deltas } = applyEventEffect(working, deathEventId, effect);
    const deathMainLog: TimelineEntry = {
      id: `main-${nextAge}-${deathEventId}`,
      age: nextAge,
      kind: 'main',
      title: `${passingParent.role}辭世`,
      text: effect.text,
      deltas,
      isMajor: true,
    };
    const afterPassing = finalizeDeathCheck(
      {
        ...nextState,
        logs: [deathMainLog, ...nextState.logs],
      },
      '悲慟傷身，與世長辭'
    );
    return rollMinorEvent(afterPassing);
  }

  // 檢查在世師父是否年邁辭世（觸發師父遺澤傳功）
  if (
    working.master &&
    working.master.alive &&
    Math.random() < getParentDeathChance(working.master.age, 'martial', false)
  ) {
    const deceasedMaster = { ...working.master, alive: false };
    working = { ...working, master: deceasedMaster };
    if (agingDecay > 0) {
      working = { ...working, health: clamp(working.health - agingDecay, 0, 100) };
    }
    const effect = resolveMasterDeathEvent(working, deceasedMaster);
    const { nextState, deltas } = applyEventEffect(working, 'master-death', effect);
    const masterDeathLog: TimelineEntry = {
      id: `main-${nextAge}-master-death`,
      age: nextAge,
      kind: 'main',
      title: '師父辭世',
      text: effect.text,
      deltas,
      isMajor: true,
    };
    const afterMasterPass = finalizeDeathCheck(
      { ...nextState, logs: [masterDeathLog, ...nextState.logs] },
      '悲慟傷身，與世長辭'
    );
    return rollMinorEvent(afterMasterPass);
  }

  // 1–10 歲：結合「父母背景事件庫」＋「4–10 歲童年與父母背景交錯抉擇（保底 3 次＋≥ 3 印記）」
  if (nextAge <= 10) {
    const childChoicePool = [
      ...CHILDHOOD_MORALITY_EVENTS,
      ...PARENT_GROWTH_CHOICE_EVENTS,
    ];
    const childChoiceIds = childChoicePool.map((e) => e.id);
    const triggeredMoralCount = childChoiceIds.filter((id) =>
      working.triggeredEvents.includes(id)
    ).length;

    const eligibleMoral =
      nextAge >= 4
        ? childChoicePool.filter((ev) => matchesConditions(working, ev.id, ev.conditions))
        : [];

    // 4–10 歲保底觸發 3 次童年／家學抉擇（6/8/10 歲保底，徹底拉開年齡避免 3 歲次次出白狐！）
    const needMoreMarks = working.tags.length < 3;
    const forceMoral =
      eligibleMoral.length > 0 &&
      ((triggeredMoralCount === 0 && nextAge >= 6) ||
        (triggeredMoralCount <= 1 && nextAge >= 8) ||
        ((triggeredMoralCount <= 2 || needMoreMarks) && nextAge >= 10));
    const moralChance =
      triggeredMoralCount >= 4
        ? 0
        : triggeredMoralCount >= 3 && !needMoreMarks
          ? 0
          : triggeredMoralCount === 0
            ? 0.48
            : 0.42;

    if (eligibleMoral.length > 0 && (forceMoral || Math.random() < moralChance)) {
      const picked = pickWeightedItem(eligibleMoral, working);
      if (picked) {
        const activeChoice = buildActiveChoice(picked, working);
        if (activeChoice) {
          if (autoMode) {
            const def =
              activeChoice.options.find((o) => o.isDefault) ??
              activeChoice.options[activeChoice.options.length - 1];
            return applyChoiceOption({ ...working, pendingChoice: activeChoice }, def.id);
          }
          return {
            ...working,
            pendingChoice: activeChoice,
          };
        }
      }
    }

    // 其餘童年專屬抉擇（僅限明確標註童年期之事件，1–10 歲絕不會誤觸任何江湖成就！）
    const allowedChildhoodExtraIds = new Set([
      'parent_martial_teach',
      'youth_wandering_master',
      'poverty_starvation_beggar',
      'critical_doctor',
    ]);
    const eligibleOtherChildChoice = MAIN_EVENTS.filter(
      (ev) =>
        allowedChildhoodExtraIds.has(ev.id) &&
        !childChoiceIds.includes(ev.id) &&
        matchesConditions(working, ev.id, ev.conditions)
    );
    if (eligibleOtherChildChoice.length > 0 && Math.random() < 0.25) {
      const picked = pickWeightedItem(eligibleOtherChildChoice, working);
      if (picked) {
        const activeChoice = buildActiveChoice(picked, working);
        if (activeChoice) {
          if (autoMode) {
            const def =
              activeChoice.options.find((o) => o.isDefault) ??
              activeChoice.options[activeChoice.options.length - 1];
            return applyChoiceOption({ ...working, pendingChoice: activeChoice }, def.id);
          }
          return {
            ...working,
            pendingChoice: activeChoice,
          };
        }
      }
    }

    const childhood = pickParentChildhoodEvent(working);
    const { nextState, deltas } = applyEventEffect(working, childhood.id, childhood.effect);
    const hasTagAdded = Boolean(childhood.effect.addTags && childhood.effect.addTags.length > 0);
    const mainLog: TimelineEntry = {
      id: `main-${nextAge}-${childhood.id}`,
      age: nextAge,
      kind: 'main',
      text: childhood.effect.text,
      deltas,
      isMajor: hasTagAdded || Boolean(childhood.isRare),
    };

    const afterChildhood = finalizeDeathCheck(
      {
        ...nextState,
        logs: [mainLog, ...nextState.logs],
      },
      '幼年染疾夭折'
    );
    return rollMinorEvent(afterChildhood);
  }

  // 11 歲以上第一槽：從資料驅動事件庫抽「主要事件」（依生活重心做權重傾斜，隨緣則全隨機 ×1.0）
  const eligibleMain = MAIN_EVENTS.filter((ev) =>
    matchesConditions(working, ev.id, ev.conditions)
  );

  if (eligibleMain.length > 0) {
    const weightedMain = eligibleMain.map((ev) => ({
      ev,
      weight: getFocusAdjustedWeight(ev, working),
    }));
    const totalW = weightedMain.reduce((sum, x) => sum + x.weight, 0);
    const maxMainChance = working.tags.includes('晴空驚雷') ? 0.7 : 0.62;
    const mainEventChance = Math.min(maxMainChance, totalW / (totalW + 90));

    if (Math.random() < mainEventChance) {
      const pickedEntry = pickWeightedItem(weightedMain, working);
      const picked = pickedEntry?.ev ?? null;
      if (picked) {
        if (agingDecay > 0) {
          working = { ...working, health: clamp(working.health - agingDecay, 0, 100) };
          if (working.health <= 0) {
            return finalizeDeathCheck(working, '年老體衰，壽終正寢');
          }
        }
        const activeChoice = buildActiveChoice(picked, working);
        if (activeChoice) {
          if (autoMode) {
            const def =
              activeChoice.options.find((o) => o.isDefault) ??
              activeChoice.options[activeChoice.options.length - 1];
            return applyChoiceOption({ ...working, pendingChoice: activeChoice }, def.id);
          }
          return {
            ...working,
            pendingChoice: activeChoice,
          };
        }

        if (picked.resolveAuto) {
          const effect = picked.resolveAuto(working);
          const { nextState, deltas } = applyEventEffect(working, picked.id, effect);
          const mainLog: TimelineEntry = {
            id: `main-${nextAge}-${picked.id}`,
            age: nextAge,
            kind: 'main',
            title: picked.title,
            text: effect.text,
            deltas,
            isMajor: true,
          };
          const afterMain = finalizeDeathCheck(
            { ...nextState, logs: [mainLog, ...nextState.logs] },
            '遭逢劫難，與世長辭'
          );
          return rollMinorEvent(afterMain);
        }
      }
    }
  }

  // 沒觸發特殊主事件：15 歲前優先以「雙親背景組合平淡日常／罕見奇遇」取代通用平淡年
  if (nextAge <= 15) {
    const dualTeenAuto = pickDualParentAutoEvent(working);
    if (dualTeenAuto) {
      const { nextState, deltas } = applyEventEffect(working, dualTeenAuto.id, dualTeenAuto.effect);
      const mainLog: TimelineEntry = {
        id: `main-${nextAge}-${dualTeenAuto.id}`,
        age: nextAge,
        kind: 'main',
        text: dualTeenAuto.effect.text,
        deltas,
        isMajor: dualTeenAuto.isRare,
      };
      const afterMain = finalizeDeathCheck(
        {
          ...nextState,
          logs: [mainLog, ...nextState.logs],
        },
        '幼年遭逢意外，不幸離世'
      );
      return rollMinorEvent(afterMain);
    }
  }

  // 其餘未觸發特殊主事件之年份：執行當歲生活重心日常
  const fallbackEffect = generateFocusFallbackEffect(working, agingDecay);
  const { nextState, deltas } = applyEventEffect(working, `focus-${nextAge}`, fallbackEffect);

  const mainLog: TimelineEntry = {
    id: `main-${nextAge}-focus`,
    age: nextAge,
    kind: 'main',
    text: fallbackEffect.text,
    deltas,
  };

  const afterMain = finalizeDeathCheck(
    {
      ...nextState,
      logs: [mainLog, ...nextState.logs],
    },
    nextAge < 16 ? '染病夭折' : '積勞成疾，與世長辭'
  );

  // 第二槽：擲本歲次要事件（插曲）
  return rollMinorEvent(afterMain);
}
