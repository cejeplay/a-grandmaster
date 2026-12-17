import type { MainEventDef, MinorEventDef } from '../types';
import { BIRTH_TRAIT_MINOR_EVENTS } from './birthTraits';
import { BREAKTHROUGH_ENDING_EVENTS } from './breakthroughEndings';
import { BUILD_SPECIAL_ENDINGS } from './buildEndings';
import {
  COMEDY_FLAW_ENDINGS,
  COMEDY_FLAW_MINOR_EVENTS,
} from './comedyFlaws';
import {
  CALLBACK_AND_ARC_MAIN_EVENTS,
  COMBO_MINOR_EVENTS,
} from './callbacks';
import { CHARITY_MAIN_EVENTS, CHARITY_MINOR_EVENTS } from './charity';
import { CHILDHOOD_MORALITY_EVENTS } from './childhood';
import { ENDING_CHAIN_EVENTS } from './endingsChain';
import { GENDER_MAIN_EVENTS, GENDER_MINOR_EVENTS } from './gender';
import { ITEM_MAIN_EVENTS, ITEM_MINOR_EVENTS } from './itemEvents';
import {
  JIANGHU_LIFE_MAIN_EVENTS,
  JIANGHU_LIFE_MINOR_EVENTS,
} from './jianghuLife';
import { MARTIAL_MAIN_EVENTS } from './martial';
import {
  MARTIAL_MID_MAIN_EVENTS,
  MARTIAL_MID_MINOR_EVENTS,
} from './martialMidEvents';
import { MASTER_MAIN_EVENTS, MASTER_MINOR_EVENTS } from './masters';
import { GENERAL_MINOR_EVENTS } from './minorPool';
import { PARENT_ARC_COMMON } from './parentArcCommon';
import { PARENT_ARC_COURT_SCHOLAR } from './parentArcCourtScholar';
import { PARENT_ARC_JIANGHU_DARK } from './parentArcJianghuDark';
import { PARENT_ARC_MARTIAL } from './parentArcMartial';
import { PARENT_DARK_SECRETS_A } from './parentDarkSecretsA';
import {
  DARK_AND_SECT_ITEM_MINOR_EVENTS,
  PARENT_DARK_SECRETS_B,
} from './parentDarkSecretsB';
import { PARENT_GROWTH_CHOICE_EVENTS } from './parentGrowthChoices';
import { PARENT_PAIR_EVENTS } from './parentPairEvents';
import { POVERTY_MAIN_EVENTS, POVERTY_MINOR_EVENTS } from './poverty';
import { SECT_RANK_MAIN_EVENTS, SECT_RANK_MINOR_EVENTS } from './sectRanks';
import {
  SECT_RECRUIT_EVENTS,
  SECT_STORY_MAIN_EVENTS,
} from './sectStories';
import { SILVER_TIER_MAIN_EVENTS, SILVER_TIER_MINOR_EVENTS } from './silverEvents';
import {
  SKILL_MILESTONE_MAIN_EVENTS,
  SKILL_MILESTONE_MINOR_EVENTS,
} from './skillMilestones';
import { LOW_STAT_MAIN_EVENTS, LOW_STAT_MINOR_EVENTS } from './lowStatEvents';
import { SKILL_MAIN_EVENTS, SKILL_MINOR_EVENTS } from './skills';
import { LEGEND_CHEN_EVENTS } from './legendChen';
import { LEGEND_HU_EVENTS } from './legendHu';
import { LEGEND_JINGSHA_EVENTS } from './legendJingsha';
import { LEGEND_SU_EVENTS } from './legendSu';
import { LEGEND_ZUO_EVENTS } from './legendZuo';
import { LEGENDARY_ITEM_MINOR_EVENTS } from './legendaryShared';
import { LETHAL_GAMBLE_EVENTS } from './lethalGambleEvents';
import {
  ULTRA_RARE_MAIN_EVENTS,
  ULTRA_RARE_MINOR_EVENTS,
} from './ultraRareEvents';

// 統一事件註冊表：所有事件皆走同一套條件引擎，零特例！
export const MAIN_EVENTS: MainEventDef[] = [
  ...BUILD_SPECIAL_ENDINGS,
  ...COMEDY_FLAW_ENDINGS,
  ...ENDING_CHAIN_EVENTS,
  ...BREAKTHROUGH_ENDING_EVENTS,
  ...JIANGHU_LIFE_MAIN_EVENTS,
  ...CALLBACK_AND_ARC_MAIN_EVENTS,
  ...CHILDHOOD_MORALITY_EVENTS,
  ...PARENT_GROWTH_CHOICE_EVENTS,
  ...PARENT_PAIR_EVENTS,
  ...PARENT_ARC_COMMON,
  ...PARENT_ARC_COURT_SCHOLAR,
  ...PARENT_ARC_MARTIAL,
  ...PARENT_ARC_JIANGHU_DARK,
  ...PARENT_DARK_SECRETS_A,
  ...PARENT_DARK_SECRETS_B,
  ...POVERTY_MAIN_EVENTS,
  ...CHARITY_MAIN_EVENTS,
  ...SILVER_TIER_MAIN_EVENTS,
  ...ITEM_MAIN_EVENTS,
  ...MARTIAL_MAIN_EVENTS,
  ...MARTIAL_MID_MAIN_EVENTS,
  ...MASTER_MAIN_EVENTS,
  ...SECT_RANK_MAIN_EVENTS,
  ...SECT_RECRUIT_EVENTS,
  ...SECT_STORY_MAIN_EVENTS,
  ...GENDER_MAIN_EVENTS,
  ...SKILL_MAIN_EVENTS,
  ...SKILL_MILESTONE_MAIN_EVENTS,
  ...LOW_STAT_MAIN_EVENTS,
  ...LETHAL_GAMBLE_EVENTS,
  ...ULTRA_RARE_MAIN_EVENTS,
  ...LEGEND_SU_EVENTS,
  ...LEGEND_JINGSHA_EVENTS,
  ...LEGEND_CHEN_EVENTS,
  ...LEGEND_HU_EVENTS,
  ...LEGEND_ZUO_EVENTS,
];

export const MINOR_EVENTS: MinorEventDef[] = [
  ...JIANGHU_LIFE_MINOR_EVENTS,
  ...COMBO_MINOR_EVENTS,
  ...BIRTH_TRAIT_MINOR_EVENTS,
  ...MASTER_MINOR_EVENTS,
  ...SECT_RANK_MINOR_EVENTS,
  ...MARTIAL_MID_MINOR_EVENTS,
  ...POVERTY_MINOR_EVENTS,
  ...CHARITY_MINOR_EVENTS,
  ...SILVER_TIER_MINOR_EVENTS,
  ...ITEM_MINOR_EVENTS,
  ...DARK_AND_SECT_ITEM_MINOR_EVENTS,
  ...GENDER_MINOR_EVENTS,
  ...SKILL_MINOR_EVENTS,
  ...SKILL_MILESTONE_MINOR_EVENTS,
  ...COMEDY_FLAW_MINOR_EVENTS,
  ...LOW_STAT_MINOR_EVENTS,
  ...ULTRA_RARE_MINOR_EVENTS,
  ...LEGENDARY_ITEM_MINOR_EVENTS,
  ...GENERAL_MINOR_EVENTS,
];
