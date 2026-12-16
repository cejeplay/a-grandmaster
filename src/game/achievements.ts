import type { EndingRecord } from './types';

export type AchievementGroup =
  | '武道破界'
  | '奇人異稟'
  | '缺陷逆轉'
  | '高壽破百'
  | '正邪權謀'
  | '市井醫商';

export interface AchievementCatalogEntry {
  id: string;
  title: string;
  group: AchievementGroup;
  clue: string; // 極簡江湖謎面線索，唔公開數值公式、唔劇透劇情細節
}

export interface SavedAchievementRecord {
  id: string;
  title: string;
  count: number;
  bestAge: number;
  lastEpitaph: string;
  firstUnlockedAt: number;
}

export interface AchievementSavePayload {
  version: 1;
  unlocked: Record<string, SavedAchievementRecord>;
}

const STORAGE_KEY = 'a_grandmaster_achievements_v1';

// 全 66 項江湖成就總錄（單一資料源，方便本地記憶與日後接駁帳號雲端同步）
export const ACHIEVEMENT_CATALOG: AchievementCatalogEntry[] = [
  // ===== 武道破界（10） =====
  { id: 'ending_neigong_100', title: '先天真仙', group: '武道破界', clue: '成年後歷經武道試煉，將內功修破百關' },
  { id: 'ending_palm_100', title: '破空拳聖', group: '武道破界', clue: '成年後歷經武道試煉，將拳掌修破百關' },
  { id: 'ending_sword_100', title: '無劍之聖', group: '武道破界', clue: '成年後歷經武道試煉，將劍法修破百關' },
  { id: 'ending_qinggong_100', title: '縮地神行', group: '武道破界', clue: '成年後歷經武道試煉，將輕功修破百關' },
  { id: 'ending_qimen_100', title: '天機算聖', group: '武道破界', clue: '成年後歷經奇巧試煉，將奇門修破百關' },
  { id: 'ending_neigong_200', title: '長生武神', group: '武道破界', clue: '內功破百後不肯止步，誓衝二百破界極境' },
  { id: 'ending_palm_200', title: '碎山拳祖', group: '武道破界', clue: '拳掌破百後不肯止步，誓衝二百破界極境' },
  { id: 'ending_sword_200', title: '萬劍朝宗', group: '武道破界', clue: '劍法破百後不肯止步，誓衝二百破界極境' },
  { id: 'ending_qinggong_200', title: '踏雲飛仙', group: '武道破界', clue: '輕功破百後不肯止步，誓衝二百破界極境' },
  { id: 'ending_qimen_200', title: '造化鬼神', group: '武道破界', clue: '奇門破百後不肯止步，誓衝二百破界極境' },

  // ===== 高壽破百（5） =====
  { id: 'ending_longevity_qimen', title: '百歲天機', group: '高壽破百', clue: '逆天熬過花甲高壽，兼有深厚奇門造詣' },
  { id: 'ending_longevity_fortune', title: '百歲福仙', group: '高壽破百', clue: '逆天熬過花甲高壽，且一生機緣深厚' },
  { id: 'ending_longevity_rejuvenate', title: '返老還童', group: '高壽破百', clue: '逆天熬過花甲高壽，以絕頂內功或雪蓮養元' },
  { id: 'ending_comp_over_100', title: '萬法通玄', group: '高壽破百', clue: '成年後將悟性修破百關，洞悉世間萬法' },
  { id: 'ending_fortune_over_100', title: '天命所歸', group: '高壽破百', clue: '成年後機緣破百，紫氣東來奇遇不斷' },

  // ===== 奇人異稟（11） =====
  { id: 'ending_one_punch_man', title: '一拳超人', group: '奇人異稟', clue: '天生獨臂之人，反其道而行將拳掌修破百關' },
  { id: 'ending_blind_sniper', title: '盲眼狙神', group: '奇人異稟', clue: '雙目失明卻苦修奇門暗器，聽風辨位百步穿楊' },
  { id: 'ending_wheelchair_god', title: '輪椅戰神', group: '奇人異稟', clue: '天生跛足無法疾行，將內功或奇門修破百關' },
  { id: 'ending_kungfu_panda', title: '功夫熊貓', group: '奇人異稟', clue: '巨碩之軀心懷善念，將拳掌修破百關' },
  { id: 'ending_physical_salvation', title: '物理超渡', group: '奇人異稟', clue: '身在佛門卻性情剛猛，以驚世拳腳渡化群匪' },
  { id: 'ending_silent_reaper', title: '無聲死神', group: '奇人異稟', clue: '天生瘖啞不語半字，將劍法或輕功練至絕頂' },
  { id: 'ending_money_superpower', title: '鈔能力俠', group: '奇人異稟', clue: '悟性不高卻腰纏萬貫，集齊三件以上重寶壓群雄' },
  { id: 'ending_drunken_immortal', title: '千杯不倒', group: '奇人異稟', clue: '手握白玉酒壺、機緣頗高，精修輕功或拳掌' },
  { id: 'ending_masked_sword', title: '鬼面劍魔', group: '奇人異稟', clue: '覆面赤斑孤高清冷，將劍法練近百關' },
  { id: 'ending_immortal_medicine_pot', title: '不死藥罐', group: '奇人異稟', clue: '體弱早產或藥罐之軀，煉就百毒不侵熬過花甲' },
  { id: 'ending_jinx_nemesis', title: '天煞剋星', group: '奇人異稟', clue: '天煞孤星且機緣低迷，憑逆運硬骨活過半百' },

  // ===== 缺陷逆轉（10） =====
  { id: 'ending_biochem_god', title: '生化武神', group: '缺陷逆轉', clue: '身懷奇異臭狐，以高深內功或奇門催發成奇招' },
  { id: 'ending_lost_immortal', title: '迷途仙蹤', group: '缺陷逆轉', clue: '絕世路癡配上絕頂輕功或機緣，誤闖千年秘谷' },
  { id: 'ending_sleep_arhat', title: '睡夢羅漢', group: '缺陷逆轉', clue: '倒頭大睡之輩將拳掌或內功修至九十以上' },
  { id: 'ending_jinx_advisor', title: '毒奶國師', group: '缺陷逆轉', clue: '烏鴉毒嘴配上高悟性或低機緣，歷經權謀風雲' },
  { id: 'ending_bloodless_master', title: '無血宗師', group: '缺陷逆轉', clue: '極度暈血不敢見紅，硬將奇門點穴修至極境' },
  { id: 'ending_flying_sword', title: '飛劍怪傑', group: '缺陷逆轉', clue: '手汗如泉握不住劍，卻將劍法或奇門修至九十上下' },
  { id: 'ending_sonic_terror', title: '魔音貫耳', group: '缺陷逆轉', clue: '五音不全之人將深厚內功修至九十五以上' },
  { id: 'ending_zero_damage', title: '零傷大俠', group: '缺陷逆轉', clue: '極度怕痛，將輕功與軟甲或內功疊至極致' },
  { id: 'ending_awkward_master', title: '高冷謎尊', group: '缺陷逆轉', clue: '極度社恐見人就跑，偏偏名震江湖或武功極高' },
  { id: 'ending_inverse_tycoon', title: '反指財神', group: '缺陷逆轉', clue: '天生倒反，成年後歷經商道並累積豐厚家財' },

  // ===== 正邪權謀（14） =====
  { id: 'ending_whitehair_victory', title: '白髮斬魔', group: '正邪權謀', clue: '年長正派高手仗劍出山，斷雲峰力克絕世魔頭' },
  { id: 'ending_whitehair_sacrifice', title: '血染孤峰', group: '正邪權謀', clue: '年長正派高手血戰魔頭，臨終捨身換天下太平' },
  { id: 'ending_supreme_demon', title: '千古魔尊', group: '正邪權謀', clue: '墮入魔道統領關外群魔，獨破六派合圍' },
  { id: 'ending_demon_fall', title: '萬劍穿心', group: '正邪權謀', clue: '魔道巨擘孤身力抗正道聯軍，至死不屈' },
  { id: 'ending_redeemed_wanderer', title: '棄兵天涯', group: '正邪權謀', clue: '統領魔道至決戰關頭，忽然頓悟放下屠刀' },
  { id: 'ending_quirk_god', title: '殘身封神', group: '正邪權謀', clue: '身帶異相殘缺遭宗師譜除名，自創奇功連敗泰斗' },
  { id: 'ending_quirk_legend', title: '怪傑絕響', group: '正邪權謀', clue: '身帶異相殘缺獨上總壇，雖惜敗仍驚豔武林' },
  { id: 'ending_revenge_done', title: '大仇得報', group: '正邪權謀', clue: '背負血仇或遭門派逐出，忍辱追兇終刃宿敵' },
  { id: 'ending_mutual_death', title: '血債同歸', group: '正邪權謀', clue: '古道決戰宿敵，以命換命同歸於盡' },
  { id: 'ending_forgive_wander', title: '一笑泯仇', group: '正邪權謀', clue: '大勝宿敵卻收手不殺，當眾揭穿其偽善面具' },
  { id: 'ending_chronicler_master', title: '百曉宗師', group: '正邪權謀', clue: '高悟性或茶樓出身，執筆編纂當世江湖實錄' },
  { id: 'ending_shadow_broker', title: '執棋國師', group: '正邪權謀', clue: '著錄秘聞後收銀封筆，退入幕後執掌九州暗閣' },
  { id: 'ending_conman_leader', title: '空手盟主', group: '正邪權謀', clue: '武功不高卻高悟性高名望，靠口才坐上盟主之位' },
  { id: 'ending_phantom_thief', title: '千面盜聖', group: '正邪權謀', clue: '輕功奇門雙絕或身懷千機暗器，月夜劫富戲權貴' },

  // ===== 市井醫商（16） =====
  { id: 'ending_ghost_physician', title: '毒手鬼醫', group: '市井醫商', clue: '通曉醫理或持有青囊醫典，懸壺江湖不論正邪' },
  { id: 'ending_valley_healer', title: '幽谷藥仙', group: '市井醫商', clue: '醫道大成後隱入雲霧藥谷，著就百草醫典' },
  { id: 'ending_grand_mentor', title: '一代大儒', group: '市井醫商', clue: '中晚年歸山著述心得，後下山開館講學傳燈' },
  { id: 'ending_cloud_hermit', title: '雲深隱士', group: '市井醫商', clue: '中晚年著書立說後不戀浮名，飄然歸隱雲山' },
  { id: 'ending_jiangnan_tycoon', title: '江南財神', group: '市井醫商', clue: '銀兩豐厚涉足鹽鐵商局，急流勇退建四海商盟' },
  { id: 'ending_imperial_tycoon', title: '一品皇商', group: '市井醫商', clue: '商戰過關後入朝與皇室分利，終登一品皇商' },
  { id: 'ending_tycoon_fall', title: '抄家流放', group: '市井醫商', clue: '伴君如伴虎，入朝博權失算而家財散盡' },
  { id: 'ending_living_saint', title: '布衣活佛', group: '市井醫商', clue: '心性大善且仁德印記深厚，平定江南大疫' },
  { id: 'ending_martyr_saint', title: '疫城殉道', group: '市井醫商', clue: '平定大疫時耗盡最後元氣，以身殉道藥棚' },
  { id: 'ending_fun_martial_gourmet', title: '絕學食神', group: '市井醫商', clue: '習得多門高深武學卻偏用來煮茶揉麵，開起奇館' },
  { id: 'ending_fun_martial_trickster', title: '江湖活寶', group: '市井醫商', clue: '身負多門趣味絕學，選擇浪跡九州遊戲人間' },
  { id: 'ending_low_fame_sweeper', title: '無名掃地翁', group: '市井醫商', clue: '長年低調名望極低且具市井印記，深藏茶寮掃地' },
  { id: 'ending_low_fame_fox', title: '市井老狐', group: '市井醫商', clue: '藉一場無名高人的誤會，順勢開涼茶鋪賺盡銀兩' },
  { id: 'ending_underdog_simple_blessing', title: '傻福通天', group: '市井醫商', clue: '悟性或機緣偏低並累積凡胎印記，以笨辦法鑿開靈泉' },
  { id: 'ending_underdog_defy_fate', title: '手掰天命', group: '市井醫商', clue: '命途坎坷卻毫無退縮，憑雙手硬生生逆轉絕境' },
  { id: 'ending_conman_escape', title: '江湖騙聖', group: '市井醫商', clue: '群雄誤拜為盟主之際，收齊賀禮連夜溜之大吉' },

  // ===== 江湖禁忌大人物傳承（5 位 × 各 2 項 ＝ 10 項） =====
  { id: 'ending_legend_su_reaper', title: '半錢閻王', group: '正邪權謀', clue: '與天降金針・蘇半錢共踏血針復仇之道，承繼半錢奪命傳說' },
  { id: 'ending_legend_su_healer', title: '百針活人', group: '市井醫商', clue: '隨天降金針・蘇半錢疫城鎖魂救世，悟透醫殺同源之理' },
  { id: 'ending_legend_jingsha_asura', title: '七影修羅', group: '武道破界', clue: '硬破七手神尼・靜殺七道快掌或承接其拆骨殺威' },
  { id: 'ending_legend_jingsha_mercy', title: '慈手渡厄', group: '市井醫商', clue: '助七手神尼・靜殺護住荒山殘寮或平息其心魔殺意' },
  { id: 'ending_legend_chen_sword', title: '九步劍尊', group: '武道破界', clue: '於九步血陣或開棺見劍之刻，承繼背棺書生・陳九步劍道衣缽' },
  { id: 'ending_legend_chen_keeper', title: '孤魂守墓', group: '正邪權謀', clue: '伴背棺書生・陳九步雨夜護義莊、雪邊關廿年冤案' },
  { id: 'ending_legend_hu_glutton', title: '萬毒饕神', group: '奇人異稟', clue: '隨封喉魔・胡不飽食毒煉脈，承繼玄竹雙箸威震武林' },
  { id: 'ending_legend_hu_hero', title: '大鍋魔俠', group: '市井醫商', clue: '助封喉魔・胡不飽荒年熬粥救民或解開其地牢蝕胃宿疾' },
  { id: 'ending_legend_zuo_shears', title: '玄剪奪命', group: '正邪權謀', clue: '看破紙換命・左半臉血紙詭局，盡得玄鐵剪刀奪氣絕學' },
  { id: 'ending_legend_zuo_curse', title: '移脈承咒', group: '奇人異稟', clue: '替紙換命・左半臉分擔屍蠟死咒或洗雪州府乾屍奇冤' },
];

export const ACHIEVEMENT_GROUPS: AchievementGroup[] = [
  '武道破界',
  '奇人異稟',
  '缺陷逆轉',
  '高壽破百',
  '正邪權謀',
  '市井醫商',
];

export function loadSavedAchievements(): Record<string, SavedAchievementRecord> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<AchievementSavePayload>;
    if (parsed && parsed.unlocked && typeof parsed.unlocked === 'object') {
      return parsed.unlocked;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveUnlockedAchievements(
  endings: EndingRecord[]
): Record<string, SavedAchievementRecord> {
  const current = loadSavedAchievements();
  let changed = false;

  for (const end of endings) {
    const prev = current[end.id];
    const age = end.unlockedAge ?? 0;
    if (!prev) {
      current[end.id] = {
        id: end.id,
        title: end.title,
        count: 1,
        bestAge: age,
        lastEpitaph: end.epitaph,
        firstUnlockedAt: Date.now(),
      };
      changed = true;
    } else if (prev.lastEpitaph !== end.epitaph || (age > 0 && age !== prev.bestAge)) {
      current[end.id] = {
        ...prev,
        title: end.title,
        count: prev.count + 1,
        bestAge: age > 0 && (prev.bestAge === 0 || age < prev.bestAge) ? age : prev.bestAge,
        lastEpitaph: end.epitaph,
      };
      changed = true;
    }
  }

  if (changed) {
    try {
      const payload: AchievementSavePayload = { version: 1, unlocked: current };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota / privacy mode failures
    }
  }

  return current;
}
