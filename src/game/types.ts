import type { StartingCharacter } from './birth';

export type LifeFocus = 'free' | 'martial' | 'wealth' | 'jianghu' | 'cultivate';

export type ExperienceTrack =
  | 'martial'
  | 'commerce'
  | 'intrigue'
  | 'craft'
  | 'whimsy'
  | 'karma';

export type GameSpeed = 1 | 2 | 5;

// 5 大細分武功（每門 0–100，總和為武功總值 0–500）
export type MartialSkillId = 'neigong' | 'palm' | 'sword' | 'qinggong' | 'qimen';

export type MartialSkills = Record<MartialSkillId, number>;

export interface EndingRecord {
  id: string;
  title: string;
  epitaph: string;
  category: 'legend' | 'wealth' | 'virtue' | 'dark' | 'tragic' | 'ordinary';
  unlockedAge?: number;
}

export interface TagPoolRequirement {
  pool: readonly string[];
  count: number;
}
export interface StatDelta {
  label: string;
  value: string;
  tone: 'pos' | 'neg' | 'neutral';
}

export interface MinorLogItem {
  id: string;
  title?: string;
  triggerLabel: string; // 清楚標示由咩屬性／印記／性別觸發
  text: string;
  deltas: StatDelta[];
}

export interface TimelineEntry {
  id: string;
  age: number;
  kind: 'main' | 'system';
  title?: string;
  text: string;
  deltas: StatDelta[];
  isMajor?: boolean;
  minor?: MinorLogItem; // 同歲插曲合併喺同一個 box 下半部
}

export interface EventConditions {
  minAge?: number;
  maxAge?: number;
  minSilver?: number;
  maxSilver?: number;
  minHealth?: number;
  maxHealth?: number;
  // 武功總值（0–500）條件
  minMartial?: number;
  maxMartial?: number;
  martialUnlocked?: boolean;
  // 單一細分武功（0–100）條件
  minSkills?: Partial<Record<MartialSkillId, number>>;
  maxSkills?: Partial<Record<MartialSkillId, number>>;
  minMorality?: number;
  maxMorality?: number;
  minFame?: number;
  maxFame?: number;
  minComprehension?: number;
  maxComprehension?: number;
  minFortune?: number;
  maxFortune?: number;
  genders?: string[];
  excludeGenders?: string[];
  requiresTags?: string[];
  requiresAnyTags?: string[];
  forbidsTags?: string[];
  // 持有物品（行囊寶物）條件
  requiresItems?: string[];
  requiresAnyItems?: string[];
  forbidsItems?: string[];
  // 網狀江湖歷練門檻（跨事件自然累積，條條大路通羅馬）
  minTracks?: Partial<Record<ExperienceTrack, number>>;
  // N-of-M 印記組合條件：從群組中集齊至少 count 個即符合
  minTagsFrom?: TagPoolRequirement | TagPoolRequirement[];
  requiresFlags?: string[];
  forbidsFlags?: string[];
  // 確保多階段事件之間自然沉澱數年，唔會連年急播
  minFlagAgeGap?: { flag: string; years: number };
  requiresSect?: boolean;
  sects?: string[];
  requiresMaster?: boolean;
  masterBackgrounds?: MasterBackgroundId[];
  requiresParentBg?: string[];
  focuses?: LifeFocus[];
  once?: boolean;
  cooldown?: number;
  maxTriggersPerLife?: number; // 可重複事件嘅單世次數上限，杜絕跳針
  custom?: (state: GameState) => boolean;
}

export interface EventEffect {
  text: string;
  health?: number;
  silver?: number;
  comprehension?: number;
  fortune?: number;
  // 細分武功增減（自動計入 0–500 總武功）
  skills?: Partial<Record<MartialSkillId, number>>;
  unlockMartial?: boolean;
  morality?: number;
  fame?: number;
  setGender?: string;
  setSect?: string | null;
  setSectRank?: string | null;
  setMaster?: MasterInfo | null;
  killParent?: 'father' | 'mother'; // 災難或劫難抉擇中，可真實導致父親或母親離世
  setFocus?: LifeFocus;
  addTags?: string[];
  removeTags?: string[];
  addItems?: string[];
  removeItems?: string[];
  addTracks?: Partial<Record<ExperienceTrack, number>>;
  addFlags?: string[];
  setEnding?: EndingRecord; // 終極事件鏈終章直接進入專屬結局
}

export interface ChoiceOptionDef {
  id: string;
  label: string;
  hint?: string;
  isDefault?: boolean;
  isSecret?: boolean; // 隱藏選項：僅當玩家滿足額外條件（available）時浮現，並帶微光標示
  triggerBadge?: string; // 標示觸發來源，如「悟性」「劍法」「師門」「印記」「寶物」
  available?: (state: GameState) => boolean;
  resolve: (state: GameState) => EventEffect;
}

export interface MainEventDef {
  id: string;
  title: string;
  weight: number | ((state: GameState) => number);
  focusTags?: Exclude<LifeFocus, 'free'>[];
  conditions: EventConditions;
  description: string | ((state: GameState) => string);
  options?: ChoiceOptionDef[] | ((state: GameState) => ChoiceOptionDef[]);
  resolveAuto?: (state: GameState) => EventEffect;
}

export interface MinorEventDef {
  id: string;
  title?: string;
  triggerLabel: string | ((state: GameState) => string);
  weight: number | ((state: GameState) => number);
  conditions: EventConditions;
  resolve: (state: GameState) => EventEffect;
}

export type MasterBackgroundId =
  | 'orthodox_elder'
  | 'wandering_drunk'
  | 'sword_maniac'
  | 'beggar_elder'
  | 'zen_abbot'
  | 'poison_hermit'
  | 'demon_lord'
  | 'martial_coach';

export interface MasterInfo {
  name: string;
  age: number;
  alive: boolean;
  backgroundId: MasterBackgroundId;
  backgroundLabel: string;
}
export interface ActiveChoice {
  eventId: string;
  title: string;
  description: string;
  options: ChoiceOptionDef[];
}

export interface GameState {
  character: StartingCharacter;
  age: number;
  fatherAge: number;
  motherAge: number;
  fatherAlive: boolean;
  motherAlive: boolean;
  gender: string;
  silver: number;

  // 第一層：核心數值維度
  health: number; // 0-100
  comprehension: number; // 0-100（1-10 歲養成）
  fortune: number; // 0-100（1-10 歲養成）
  martialUnlocked: boolean;
  skills: MartialSkills; // 5 門武功（各 0-100，總和 0-500）
  primarySkill: MartialSkillId | null; // 玩家可點選主修，null 則自動分配
  morality: number; // -100 ~ +100
  fame: number; // 0-100
  sect: string | null;
  sectRank: string | null; // 門派職位（會隨事件與插曲升降）
  master: MasterInfo | null; // 師父人物（含姓名、年齡、背景、在世狀態）

  // 第二層：無分類獨特印記（Tags）與持有物品（Items）
  tags: string[];
  items: string[];
  // 隱藏江湖歷練網（不同事件選擇自動交織累積，不佔左欄版位）
  tracks: Record<ExperienceTrack, number>;
  // 伏筆與多階段事件鏈標記（不佔左欄空間）
  flags: string[];
  flagAges: Record<string, number>;

  focus: LifeFocus;
  triggeredEvents: string[];
  eventTriggerCount: Record<string, number>;
  eventLastAge: Record<string, number>;
  usedTexts: string[]; // 避免平淡句與插曲重複跳針
  logs: TimelineEntry[];
  pendingChoice: ActiveChoice | null;
  isDead: boolean;
  deathReason: string | null;
  ending: EndingRecord | null;
  unlockedEndings: EndingRecord[]; // 本世已解鎖的所有結局（未死可繼續闖蕩解鎖多個！）
  activeEndingModal: EndingRecord | null; // 非死亡結局彈出慶祝卡，供玩家選擇「繼續玩」或「就此落幕」
}
