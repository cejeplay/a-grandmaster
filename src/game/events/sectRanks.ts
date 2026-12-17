import { getTotalMartial } from '../attributes';
import { randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 各大門派職位階梯（由低至高）
export const SECT_RANK_LADDERS: Record<string, string[]> = {
  天山劍派: ['外門弟子', '內門弟子', '真傳弟子', '護法長老', '掌門'],
  竹杖幫: ['一袋弟子', '三袋弟子', '五袋舵主', '七袋長老', '幫主'],
  般若寺: ['掃地沙彌', '武僧', '羅漢堂首座', '藏經閣高僧', '方丈'],
  清淨庵: ['靜室沙彌尼', '護院比丘尼', '蓮台首座', '藏經閣禪師', '住持師太'],
  青雲武館: ['學徒', '記名弟子', '親傳弟子', '大師兄姐', '館主'],
  玄陰教: ['教眾', '香主', '堂主', '護法', '教主'],
};

const DEFAULT_LADDER = ['入門弟子', '骨幹弟子', '護法', '長老', '宗主'];

export function getSectLadder(sect: string): string[] {
  return SECT_RANK_LADDERS[sect] ?? DEFAULT_LADDER;
}

export function getInitialSectRank(sect: string): string {
  return getSectLadder(sect)[0];
}

export function getNextSectRank(sect: string, currentRank: string | null): string | null {
  const ladder = getSectLadder(sect);
  if (!currentRank) return ladder[0];
  const idx = ladder.indexOf(currentRank);
  if (idx === -1) return ladder[1] ?? null;
  return idx < ladder.length - 1 ? ladder[idx + 1] : null;
}

export function getPrevSectRank(sect: string, currentRank: string | null): string | null {
  const ladder = getSectLadder(sect);
  if (!currentRank) return null;
  const idx = ladder.indexOf(currentRank);
  if (idx <= 0) return null;
  return ladder[idx - 1];
}

function getRankIndex(sect: string, rank: string | null): number {
  if (!rank) return 0;
  const idx = getSectLadder(sect).indexOf(rank);
  return idx === -1 ? 0 : idx;
}

// 門派鎮派信物對照表（晉升至第二階以上時賜予）
const SECT_SIGNATURE_ITEMS: Record<string, string> = {
  天山劍派: '天山寒霜鞘',
  竹杖幫: '九節青竹杖',
  般若寺: '鎮寺沉香尺',
  清淨庵: '鎮寺沉香尺',
  玄陰教: '玄陰白骨令',
  青雲武館: '青雲鐵臂環',
};

// 正派門派集合（用於心性相悖衝突）
const ORTHODOX_SECTS = ['天山劍派', '竹杖幫', '般若寺', '清淨庵', '青雲武館'];

const TOP_RANK_TAG_MAP: Record<string, string> = {
  竹杖幫: '竹杖幫幫主',
  般若寺: '般若寺高僧',
  清淨庵: '清淨庵禪師',
};

function getPromotionRewards(
  sect: string | null,
  idx: number,
  isTopRank: boolean,
  ownedItems: string[]
): { grantSectItem: string[]; addTags: string[] } {
  const sectItem = idx >= 1 && sect ? SECT_SIGNATURE_ITEMS[sect] : undefined;
  const grantSectItem = sectItem && !ownedItems.includes(sectItem) ? [sectItem] : [];
  const addTags = isTopRank && sect && TOP_RANK_TAG_MAP[sect] ? [TOP_RANK_TAG_MAP[sect]] : [];
  return { grantSectItem, addTags };
}

// 門派職位升降主事件
export const SECT_RANK_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'sect_annual_promotion_trial',
    title: '門派大比・角逐高職',
    weight: 22,
    conditions: {
      minAge: 16,
      requiresSect: true,
      martialUnlocked: true,
      cooldown: 6,
      custom: (s) => {
        if (!s.sect) return false;
        const nextRank = getNextSectRank(s.sect, s.sectRank);
        if (!nextRank) return false;
        const idx = getRankIndex(s.sect, s.sectRank);
        // 越高級嘅職位需要越高總武功（例：升第 1 階需 55、第 2 階需 120、第 3 階需 200、掌門需 290）
        const requiredMartial = [55, 120, 200, 290][idx] ?? 290;
        return getTotalMartial(s.skills) >= requiredMartial;
      },
    },
    description: (s) => {
      const nextRank = getNextSectRank(s.sect!, s.sectRank)!;
      return `「${s.sect}」舉行門內大比，長老堂宣布勝出者將由「${s.sectRank ?? '弟子'}」破格晉升為「${nextRank}」，掌管更多門派資源。`;
    },
    options: (s) => {
      const nextRank = getNextSectRank(s.sect!, s.sectRank)!;
      const idx = getRankIndex(s.sect!, s.sectRank);
      const targetScore = [75, 145, 225, 320][idx] ?? 320;
      const isTopRank = getNextSectRank(s.sect!, nextRank) === null;

      return [
        {
          id: 'compete_rank',
          label: `登台參賽，爭奪「${nextRank}」之位`,
          hint: '按整體武功與名望決勝負，勝則升職加俸，敗則受傷',
          resolve: (st) => {
            const score = getTotalMartial(st.skills) + st.fame * 0.4 + randInt(0, 35);
            if (score >= targetScore) {
              const { grantSectItem, addTags } = getPromotionRewards(
                st.sect,
                idx,
                isTopRank,
                st.items ?? []
              );
              return {
                text:
                  grantSectItem.length > 0
                    ? `你在門派大比中力克眾同門，晉升為「${st.sect}・${nextRank}」，長老堂更鄭重賜下鎮派信物「${grantSectItem[0]}」！`
                    : `你在門派大比中力克眾同門，獲全派共推，正式晉升為「${st.sect}・${nextRank}」！`,
                health: -6,
                silver: 120 + idx * 120,
                fame: 12 + idx * 5,
                skills: { neigong: 5, sword: st.sect === '天山劍派' ? 6 : 0, palm: st.sect !== '天山劍派' ? 6 : 0 },
                setSectRank: nextRank,
                addItems: grantSectItem,
                addTags,
              };
            }
            return {
              text: `你在大比決賽中惜敗師兄姐半招，未能晉升「${nextRank}」，卻也看出自身破綻。`,
              health: -14,
              skills: { neigong: 3 },
            };
          },
        },
        {
          id: 'serve_as_referee_assistant',
          label: '主動請纓協助長老執裁判席，點評同門拆招得失',
          hint: '不爭職位免受拳腳傷，穩得賞銀、名望與悟性',
          resolve: () => ({
            text: '你在演武場旁協助長老司裁並細析各場勝負，眼光老辣令同門暗暗佩服，長老堂特賜賞銀。',
            silver: 60 + idx * 40,
            fame: 7,
            comprehension: 4,
            skills: { neigong: 3 },
          }),
        },
        {
          id: 'quiet_training',
          label: '趁眾人聚於演武場，獨入後山藏書靜室閉門潛修內息',
          hint: '避開門內紛爭，安穩增進內功與氣血',
          isDefault: true,
          resolve: () => ({
            text: '你不願爭逐門內權位，趁後山清淨專心調息打坐，內力與氣血俱見長進。',
            health: 4,
            skills: { neigong: 5 },
          }),
        },
        {
          id: 'secret_mechanism_edge',
          label: '以袖底「千機暗器」微勁暗中震偏勁敵兵刃，巧奪大比頭籌',
          hint: '借精巧機簧以奇致勝，十拿九穩直登高職',
          isSecret: true,
          triggerBadge: '寶物',
          available: (st) => (st.items ?? []).includes('千機暗器'),
          resolve: (st) => {
            const { grantSectItem, addTags } = getPromotionRewards(
              st.sect,
              idx,
              isTopRank,
              st.items ?? []
            );
            return {
              text:
                grantSectItem.length > 0
                  ? `決賽之際你衣袖輕拂，袖中千機微簧悄然震偏對方兵刃半寸！台下眾長老皆讚你勁力詭奇莫測，晉升你為「${st.sect}・${nextRank}」並賜下「${grantSectItem[0]}」！`
                  : `決賽之際你衣袖輕拂，袖中千機微簧悄然震偏對方兵刃半寸！台下眾長老皆讚你勁力詭奇莫測，當場宣佈晉升你為「${st.sect}・${nextRank}」！`,
              morality: -8,
              silver: 120 + idx * 120,
              fame: 10 + idx * 5,
              skills: { qimen: 6, neigong: 4 },
              setSectRank: nextRank,
              addItems: grantSectItem,
              addTags,
            };
          },
        },
        {
          id: 'prestige_unanimous_promotion',
          label: `憑江湖盛名昂然登台演練三式鎮派精義，號召眾同門以德服人、共推「${nextRank}」`,
          hint: '名望威震內外堂口，無須死磕硬拼即可堂堂正正晉升',
          triggerBadge: '名望',
          available: (st) => st.fame >= 50,
          resolve: (st) => {
            const { grantSectItem, addTags } = getPromotionRewards(
              st.sect,
              idx,
              isTopRank,
              st.items ?? []
            );
            return {
              text:
                grantSectItem.length > 0
                  ? `你登台緩緩演練三式鎮派精義，台下同門早已折服於你多年盛名紛紛抱拳拱讓，長老堂順應眾望晉升你為「${st.sect}・${nextRank}」並賜下「${grantSectItem[0]}」！`
                  : `你登台緩緩演練三式鎮派精義，台下同門早已折服於你多年盛名紛紛抱拳拱讓，長老堂順應眾望正式晉升你為「${st.sect}・${nextRank}」！`,
              silver: 120 + idx * 120,
              fame: 14 + idx * 5,
              morality: 5,
              skills: {
                neigong: 6,
                sword: st.sect === '天山劍派' ? 6 : 0,
                palm: st.sect !== '天山劍派' ? 6 : 0,
              },
              setSectRank: nextRank,
              addItems: grantSectItem,
              addTags,
            };
          },
        },
        {
          id: 'comprehend_opponent_flaw',
          label: `於台下看穿勁敵連環殺招的換氣破綻，登台後以巧破力、三招奪下「${nextRank}」`,
          hint: '高悟性精準制敵，毫髮無傷取勝並深得長老堂激賞',
          triggerBadge: '悟性',
          available: (st) => st.comprehension >= 60,
          resolve: (st) => {
            const { grantSectItem, addTags } = getPromotionRewards(
              st.sect,
              idx,
              isTopRank,
              st.items ?? []
            );
            return {
              text:
                grantSectItem.length > 0
                  ? `決賽甫交手，你便準確點破師兄姐換氣隙漏，三招之內乾淨利落封住對方去路！長老堂激賞你眼光如炬，當場晉升你為「${st.sect}・${nextRank}」並賜下「${grantSectItem[0]}」！`
                  : `決賽甫交手，你便準確點破師兄姐換氣隙漏，三招之內乾淨利落封住對方去路！長老堂激賞你眼光如炬，當場宣佈晉升你為「${st.sect}・${nextRank}」！`,
              silver: 120 + idx * 120,
              fame: 12 + idx * 5,
              comprehension: 5,
              skills: { neigong: 6, qimen: 5 },
              setSectRank: nextRank,
              addItems: grantSectItem,
              addTags,
            };
          },
        },
      ];
    },
  },
  {
    id: 'sect_moral_discipline',
    title: '門規戒律風波',
    weight: 22,
    conditions: {
      minAge: 16,
      requiresSect: true,
      cooldown: 10,
      custom: (s) => {
        if (!s.sect) return false;
        const isOrthodox = ORTHODOX_SECTS.includes(s.sect);
        const isDemon = s.sect === '玄陰教';
        return (isOrthodox && s.morality <= -35) || (isDemon && s.morality >= 35);
      },
    },
    description: (s) =>
      s.sect === '玄陰教'
        ? `玄陰教長老斥責你近來慈悲心太重、屢放正道活口，有違本教弱肉強食之旨，要當眾問罪！`
        : `「${s.sect}」戒律院查明你近來行事心狠手辣、有損門派清譽，長老震怒要對你施以門規處分！`,
    options: (s) => {
      const prevRank = getPrevSectRank(s.sect!, s.sectRank);
      return [
        {
          id: 'accept_punishment',
          label: prevRank ? `領受責罰，降職為「${prevRank}」留派` : '領受家法責打，保住門派身份',
          hint: '扣健康與職位，但留在師門',
          isDefault: true,
          resolve: () => ({
            text: prevRank
              ? `你低頭領罰，被戒律院降為「${prevRank}」，以儆效尤。`
              : '你咬牙挨了三十戒尺，總算保住門派弟子名分。',
            health: -16,
            fame: -8,
            setSectRank: prevRank ?? s.sectRank,
          }),
        },
        {
          id: 'donate_and_atone',
          label: '捐出三百兩公積並主動請命赴險地戴罪立功',
          hint: '破財勞身但可保住現有職位，並將心性扭回門風',
          resolve: (st) => ({
            text:
              st.sect === '玄陰教'
                ? '你奉上三百兩教費並主動領命掃平一處敵對山寨，長老堂見你行事果決，收回問罪成命並保留你原有職位。'
                : `你捐出三百兩善款賑濟山腳百姓，又替「${st.sect}」連辦三樁苦差戴罪立功，長老堂這才網開一面保住你的職位。`,
            silver: -Math.min(st.silver, 300),
            health: -10,
            morality: st.sect === '玄陰教' ? -18 : 18,
            fame: 4,
          }),
        },
        {
          id: 'leave_sect',
          label: '道不同不相為謀，當場叛出師門！',
          hint: '離開師門並獲得「門派棄徒」印記，但從此不受拘束',
          resolve: () => ({
            text: `你冷笑一聲扯下門派令牌擲地，自此脫離「${s.sect}」，以「門派棄徒」之身獨行江湖！`,
            fame: 8,
            setSect: null,
            setSectRank: null,
            addTags: ['門派棄徒'],
          }),
        },
        {
          id: 'master_vouch_mercy',
          label: '請出尚在人世的恩師入戒律堂擔保，願隨師父閉門悔過以抵門規處分',
          hint: '恩師出面保舉，免去降職與皮肉之苦，只須修心補過',
          triggerBadge: '師父',
          available: (st) => Boolean(st.master?.alive),
          resolve: (st) => ({
            text:
              st.sect === '玄陰教'
                ? `師父${st.master!.name}親自踏入問罪堂替你擔保，言明必親自調教你的手段；眾長老看在恩師顏面上，僅罰你靜思七日便作罷。`
                : `師父${st.master!.name}親赴「${st.sect}」戒律院以自身清譽替你作保，長老堂這才網開一面，免去降職與杖責，令你隨師父閉門自省。`,
            morality: st.sect === '玄陰教' ? -12 : 12,
            skills: { neigong: 3 },
            comprehension: 3,
          }),
        },
        {
          id: 'fame_leverage_reprimand',
          label: '陳明自己在外替門派掙下的赫赫聲威，請長老堂念在舊功改以訓誡留職',
          hint: '憑半生累積的江湖名望壓住堂議，保住職位與身家',
          triggerBadge: '名望',
          available: (st) => st.fame >= 50,
          resolve: (st) => ({
            text:
              st.sect === '玄陰教'
                ? '你當眾細數近年替玄陰教立下的威名與戰功，堂中執事互相顧忌，只口頭申飭幾句便不再追究，但你身上名聲微損。'
                : `你陳述自己多年來替「${st.sect}」在江湖上撐起的門面與交好同盟，戒律院雖有不滿仍忌憚三分，最終僅以口頭申飭了事，保住原有職位。`,
            fame: -6,
            morality: st.sect === '玄陰教' ? -8 : 8,
          }),
        },
        {
          id: 'secret_ledger_blackmail',
          label: '散會前暗中將「染血密帳」幾頁秘抄遞與主審長老，令戒律堂頓時噤聲',
          hint: '以見不得光的密帳要挾堂上權貴，反客為主化險為夷',
          isSecret: true,
          triggerBadge: '寶物',
          available: (st) => (st.items ?? []).includes('染血密帳'),
          resolve: (st) => ({
            text:
              st.sect === '玄陰教'
                ? '你袖中滑出「染血密帳」幾頁副本，上頭赫然記著幾位執法長老暗通官府的勾當！主審長老臉色鐵青，當場改口稱本案純屬誤會，還悄悄塞來兩百兩封口銀。'
                : `你不動聲色將「染血密帳」抄頁呈與戒律院主事過目，裡頭牽連幾家金主豪紳的穢事令長老頓時冷汗涔涔！戒律院隨即草草結案保你無恙，更奉上兩百兩壓驚銀。`,
            silver: 200,
            morality: -12,
            fame: 4,
          }),
        },
      ];
    },
  },
];

// 門派職位相關「次要插曲」——插曲本身亦可以直接令門派職位升降！
export const SECT_RANK_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_sect_merit_promote',
    title: '立功破格提拔',
    triggerLabel: (s) => `師門：${s.sect} · 武功與名望出眾`,
    weight: 14,
    conditions: {
      minAge: 18,
      requiresSect: true,
      minFame: 25,
      cooldown: 7,
      custom: (s) => {
        if (!s.sect) return false;
        const idx = getRankIndex(s.sect, s.sectRank);
        // 插曲最多幫你破格提拔到第 3 階（掌門／幫主仍需靠大事爭取）
        if (idx >= 3) return false;
        const need = [45, 105, 185][idx] ?? 999;
        return getTotalMartial(s.skills) >= need;
      },
    },
    resolve: (s) => {
      const nextRank = getNextSectRank(s.sect!, s.sectRank)!;
      return {
        text: `你奉命外出替「${s.sect}」妥善解決一樁棘手江湖紛爭，長老堂大喜，直接破格提拔你為「${nextRank}」！`,
        silver: 80,
        fame: 8,
        setSectRank: nextRank,
      };
    },
  },
  {
    id: 'minor_sect_mistake_demote',
    title: '門內排擠降職',
    triggerLabel: (s) => `師門：${s.sect} · 心性與門風不合`,
    weight: 12,
    conditions: {
      minAge: 18,
      requiresSect: true,
      cooldown: 8,
      custom: (s) => {
        if (!s.sect || !getPrevSectRank(s.sect, s.sectRank)) return false;
        const isOrthodox = ORTHODOX_SECTS.includes(s.sect);
        return (isOrthodox && s.morality <= -18) || (s.sect === '玄陰教' && s.morality >= 18);
      },
    },
    resolve: (s) => {
      const prevRank = getPrevSectRank(s.sect!, s.sectRank)!;
      return {
        text: `因你行事與「${s.sect}」風氣漸行漸遠，遭同門長老藉故排擠，職位被調降為「${prevRank}」。`,
        fame: -5,
        setSectRank: prevRank,
      };
    },
  },
  {
    id: 'minor_sect_stipend',
    title: '門派俸祿',
    triggerLabel: (s) => `門派職位：${s.sect}・${s.sectRank}`,
    weight: 13,
    conditions: {
      requiresSect: true,
      cooldown: 4,
      custom: (s) => Boolean(s.sect && getRankIndex(s.sect, s.sectRank) >= 1),
    },
    resolve: (s) => {
      const rankIdx = getRankIndex(s.sect!, s.sectRank);
      const stipend = 35 + rankIdx * 45;
      return {
        text: `身為「${s.sect}・${s.sectRank}」，今年領得門派月例銀兩與秘製練功丹藥。`,
        silver: stipend,
        health: 3,
        skills: { neigong: 2 },
      };
    },
  },
];
