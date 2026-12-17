import { clamp, pickFreshText, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 5 大細分武功各自獨立觸發嘅專屬主事件＋次要插曲，加上整體武功總值（0–500）觸發嘅江湖大事！
export const SKILL_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'skill_sword_tomb',
    title: '劍塚尋幽',
    weight: 20,
    conditions: {
      minAge: 18,
      minSkills: { sword: 50 },
      once: true,
    },
    description:
      '你劍法已臻化境，聽聞荒山深處藏有前代孤劍客留下的「劍塚」，埋藏古樸玄鐵重劍與無劍心法，但谷中劍氣凌厲且險象環生。',
    options: [
      {
        id: 'enter_tomb',
        label: '獨闖劍塚，參悟無劍之境',
        hint: '大幅精進劍法與內功，並有機會得「玄鐵名劍」',
        resolve: (s) => {
          const ok = s.skills.sword + s.comprehension * 0.4 + randInt(0, 20) >= 85;
          if (ok) {
            return {
              text: '你在劍塚靜立三日，終悟「以拙勝巧、萬法歸簡」之理，拔出玄鐵古劍，劍道修為大成！',
              health: -8,
              skills: { sword: 24, neigong: 12 },
              fame: 22,
              addTags: ['玄鐵名劍'],
              addItems: !(s.items ?? []).includes('玄鐵名劍') ? ['玄鐵名劍'] : undefined,
            };
          }
          return {
            text: '劍塚石陣險峻異常，你力竭受創退回谷口，卻也從殘劍刻痕中領悟數式精妙劍招。',
            health: -20,
            skills: { sword: 10 },
          };
        },
      },
      {
        id: 'trace_outer_sword_marks',
        label: '不入險地，在谷外斷崖逐道臨摹前人試劍石痕',
        hint: '避開重傷風險，略耗體力穩增劍法與悟性',
        resolve: () => ({
          text: '你在谷口懸崖下凝望百道深淺不一的劍痕演練三日，雖未得古劍，自家劍路卻少了許多浮華破綻。',
          health: -5,
          skills: { sword: 11 },
          comprehension: 5,
          fame: 6,
        }),
      },
      {
        id: 'meditate_at_entrance',
        label: '於谷口焚香致敬並靜坐吐納，借山谷劍氣磨礪心境',
        hint: '零損傷穩健進境，兼養氣血、劍意與內功',
        isDefault: true,
        resolve: () => ({
          text: '你於谷口靜觀山勢良久、以氣御心，待心神與山谷劍氣相合後從容拜別離去。',
          health: 3,
          skills: { sword: 5, neigong: 4 },
        }),
      },
      {
        id: 'comprehend_swordless_steles',
        label: '憑過人悟性參破谷中殘碑筆意，不靠蠻力直入無劍石室',
        hint: '悟性 >= 55 專屬：順應劍陣紋理而行，零重傷得劍道大進',
        triggerBadge: '悟性',
        available: (s) => s.comprehension >= 55,
        resolve: (s) => ({
          text: '你凝神半刻便看穿石陣按八卦排布的生門所在，步履從容穿過劍氣風暴，將石室牆上「無劍勝有劍」心訣盡數領悟！',
          skills: { sword: 18, neigong: 10 },
          comprehension: 6,
          fame: 18,
          addTags: ['玄鐵名劍'],
          addItems: !(s.items ?? []).includes('玄鐵名劍') ? ['玄鐵名劍'] : undefined,
        }),
      },
      {
        id: 'sword_suppress_tomb_qi',
        label: '以純熟劍招隔空卸開谷中凌厲劍氣，堂堂正正取劍破陣',
        hint: '劍法 >= 68 專屬：正面拆解前人遺陣，穩得大成修為',
        triggerBadge: '劍法',
        available: (s) => s.skills.sword >= 68,
        resolve: (s) => ({
          text: '谷中殘留劍氣雖猛，卻難越你手中綿密劍網半步！你連破七道劍氣關隘直入塚心，以劍會前賢而無愧。',
          health: -4,
          skills: { sword: 20, neigong: 8 },
          fame: 20,
          addTags: ['玄鐵名劍'],
          addItems: !(s.items ?? []).includes('玄鐵名劍') ? ['玄鐵名劍'] : undefined,
        }),
      },
      {
        id: 'secret_broken_sword_resonance',
        label: '拔出隨身「無主斷劍」插於塚前石壇，以寒刃共鳴引動埋劍真意',
        hint: '無主斷劍與劍塚殘兵氣機相感，另闢奇險傳承',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('無主斷劍'),
        resolve: (s) => ({
          text: '「無主斷劍」甫一插入石壇，滿谷千百柄鏽劍竟同時發出龍吟般的低鳴！森寒劍氣順著斷劍湧入你腕脈，替你洗去招式浮塵，劍法與奇門皆精進神速！',
          health: -4,
          skills: { sword: 22, qimen: 8, neigong: 10 },
          fame: 24,
          comprehension: 5,
          addTags: ['玄鐵名劍'],
          addItems: !(s.items ?? []).includes('玄鐵名劍') ? ['玄鐵名劍'] : undefined,
        }),
      },
    ],
  },
  {
    id: 'skill_neigong_breakthrough',
    title: '閉關沖脈',
    weight: 18,
    conditions: {
      minAge: 20,
      minSkills: { neigong: 50 },
      once: true,
    },
    description:
      '你感覺丹田真氣鼓盪如潮，似已觸及任督二脈的最後一層障壁。若此刻閉關強衝，成則內力生生不息、壽元綿長，敗則恐損經脈。',
    options: [
      {
        id: 'breakthrough',
        label: '閉關七日，全力衝擊大周天',
        hint: '內功與悟性高則大成，並可祛除暗傷',
        resolve: (s) => {
          const ok = s.skills.neigong + s.comprehension * 0.35 + randInt(0, 20) >= 82;
          if (ok) {
            return {
              text: '七日閉關，真氣如大江決堤貫通全身奇經八脈！你神完氣足，煉就「真氣小成」！',
              health: 18,
              skills: { neigong: 16, qinggong: 6 },
              fame: 10,
              removeTags: ['暗傷纏身'],
              addTags: ['真氣小成'],
            };
          }
          return {
            text: '真氣衝關受阻反噬肺腑，你吐出一口瘀血，只能暫時收功調養。',
            health: -22,
            skills: { neigong: 6 },
            addTags: ['暗傷纏身'],
          };
        },
      },
      {
        id: 'use_herbs_assist',
        label: '花 120 兩購置溫脈靈草護心，借藥力穩妥破關',
        hint: '破些許銀兩大幅提升破關把握，即使未成也不致留下暗傷',
        resolve: (s) => {
          const cost = Math.min(s.silver, 120);
          const ok = s.skills.neigong + s.comprehension * 0.4 + 12 + randInt(0, 18) >= 82;
          if (ok) {
            return {
              text: '你以溫脈藥湯護住心脈徐徐破障，七日後真氣如春溪融冰貫通周天，穩穩煉就「真氣小成」！',
              silver: -cost,
              health: 12,
              skills: { neigong: 12, qinggong: 4 },
              fame: 8,
              removeTags: ['暗傷纏身'],
              addTags: ['真氣小成'],
            };
          }
          return {
            text: '真氣臨門一腳仍欠半分火候，幸得護心靈草化去反噬之力，僅略損元氣而未留暗傷。',
            silver: -cost,
            health: -10,
            skills: { neigong: 7 },
          };
        },
      },
      {
        id: 'steady_breath',
        label: '暫緩強衝，改以三日慢火導氣歸元夯實丹田根基',
        hint: '零走火風險，穩步補氣並增長內功',
        isDefault: true,
        resolve: () => ({
          text: '你選擇徐徐導氣歸元，雖未破境，丹田根基反倒更加渾厚綿長。',
          health: 6,
          skills: { neigong: 7 },
        }),
      },
      {
        id: 'neigong_natural_cascade',
        label: '趁丹田真氣已臻圓滿，水到渠成引氣直貫任督二脈',
        hint: '內功 >= 65 專屬：毫無反噬風險，穩成「真氣小成」並祛暗傷',
        triggerBadge: '內功',
        available: (s) => s.skills.neigong >= 65,
        resolve: () => ({
          text: '你內功積累早已深厚無比，無須強攻便如百川歸海般貫通奇經八脈，真氣醇和綿長，穩穩步入「真氣小成」！',
          health: 20,
          skills: { neigong: 16, qinggong: 6 },
          fame: 10,
          removeTags: ['暗傷纏身'],
          addTags: ['真氣小成'],
        }),
      },
      {
        id: 'morality_calm_mind_pass',
        label: '屏除急功近利之念，以仁厚澄明心境引導真氣徐徐過關',
        hint: '心性 >= 25 專屬：心靜則氣順，平穩沖開關隘兼養氣血',
        triggerBadge: '心性',
        available: (s) => s.morality >= 25,
        resolve: () => ({
          text: '你平日襟懷坦蕩、毫無戾氣，此刻靜坐澄心竟全無半點心魔阻滯，真氣不知不覺已貫穿大周天，煉成「真氣小成」！',
          health: 15,
          skills: { neigong: 14, qinggong: 5 },
          morality: 6,
          comprehension: 4,
          removeTags: ['暗傷纏身'],
          addTags: ['真氣小成'],
        }),
      },
      {
        id: 'secret_snow_lotus_breakthrough',
        label: '取一瓣隨身「千年雪蓮」含於舌下護住心脈，借至純寒玉靈氣強破重關',
        hint: '千年靈珍護脈化瘀，破關之餘大幅延壽固本',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('千年雪蓮'),
        resolve: () => ({
          text: '「千年雪蓮」清冽藥力順喉而下，瞬間化作一股柔韌寒流護住五臟六腑，奔騰真氣勢如破竹衝開任督二脈！你不僅煉成「真氣小成」，整個人更覺神清骨輕！',
          health: 26,
          skills: { neigong: 20, qinggong: 8 },
          fortune: 4,
          fame: 12,
          removeTags: ['暗傷纏身'],
          addTags: ['真氣小成'],
        }),
      },
    ],
  },
  {
    id: 'skill_palm_arena',
    title: '江邊鐵掌擂',
    weight: 18,
    conditions: {
      minAge: 18,
      minSkills: { palm: 50 },
      once: true,
    },
    description:
      '江畔碼頭有北派鐵掌門擺下三日英雄擂，凡能接下掌門三記開碑裂石掌者，贈銀五百兩並奉為上賓。',
    options: [
      {
        id: 'take_palms',
        label: '登台以拳掌硬接三掌',
        hint: '拳掌與內功夠厚即可揚名奪銀',
        resolve: (s) => {
          const score = s.skills.palm + s.skills.neigong * 0.4 + randInt(0, 20);
          if (score >= 86) {
            return {
              text: '你沉肩墜肘以渾厚掌勁硬撼三記鐵掌，紋絲不動！對方佩服得五體投地，奉上五百兩謝禮，江湖人稱「鐵掌開碑」！',
              health: -8,
              silver: 500,
              skills: { palm: 14, neigong: 6 },
              fame: 20,
              addTags: ['鐵掌開碑'],
            };
          }
          return {
            text: '對方掌力剛猛異常，你硬接兩掌後氣血翻湧退下擂台，卻也摸清了剛猛掌法的發勁訣竅。',
            health: -20,
            skills: { palm: 8 },
            fame: 5,
          };
        },
      },
      {
        id: 'spar_for_technique',
        label: '不賭五百兩彩頭，請對方掌門下場點到為止切磋十招',
        hint: '避開硬撼重傷，穩增拳掌、名望與俠義口碑',
        resolve: () => ({
          text: '你抱拳明言只求印證拳理、不圖彩銀，鐵掌掌門朗聲稱善，與你拆了十記精妙掌法，賓主盡歡！',
          health: -6,
          skills: { palm: 9, neigong: 3 },
          fame: 10,
          morality: 5,
        }),
      },
      {
        id: 'study_footwork_below',
        label: '立於台下細拆鐵掌步法，順手替落敗武人敷藥結緣',
        hint: '零損傷學藝兼行善，穩增拳掌、悟性與心性',
        isDefault: true,
        resolve: () => ({
          text: '你立於人群中看破數式開碑掌的收勁門道，散場後又幫幾名震傷手腕的武人推拿敷藥，贏得一片讚聲。',
          skills: { palm: 5 },
          morality: 5,
          comprehension: 3,
        }),
      },
      {
        id: 'palm_counter_seal',
        label: '登台不退反進，以化勁連消對方三掌並反震裂其背後石柱',
        hint: '拳掌 >= 65 專屬：技壓鐵掌掌門，穩奪五百兩與美名',
        triggerBadge: '拳掌',
        available: (s) => s.skills.palm >= 65,
        resolve: () => ({
          text: '你單足畫弧卸去開碑鐵掌七成勁道，餘勢反震裂了擂台後方的栓馬石柱！鐵掌掌門肅然離座拱手認輸，雙手奉上五百兩彩銀，江湖共讚「鐵掌開碑」！',
          health: -3,
          silver: 500,
          skills: { palm: 16, neigong: 6 },
          fame: 24,
          addTags: ['鐵掌開碑'],
        }),
      },
      {
        id: 'neigong_cushion_palms',
        label: '催動深厚護體內勁硬吃三記重掌，以氣化勁穩如泰山',
        hint: '內功 >= 50 專屬：以深厚內力化解開碑重勁，奪銀揚名',
        triggerBadge: '內功',
        available: (s) => s.skills.neigong >= 50,
        resolve: () => ({
          text: '三記排山倒海的掌風拍在你胸前卻如泥牛入海！全場鴉雀無聲，鐵掌掌門自愧內力遠遜，爽快贈銀五百兩結交你這位高人！',
          health: -4,
          silver: 500,
          skills: { palm: 12, neigong: 10 },
          fame: 20,
          addTags: ['鐵掌開碑'],
        }),
      },
      {
        id: 'secret_iron_bracer_bout',
        label: '亮出腕間「青雲鐵臂環」穩立擂心，與鐵掌掌門雙臂硬撼三記實拳實掌',
        hint: '精鋼護臂助陣硬功交鋒，震服北派強手並獲厚贈',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('青雲鐵臂環'),
        resolve: () => ({
          text: '雙臂相交如金鐵鳴響！「青雲鐵臂環」將霸道掌勁震散大半，反把鐵掌掌門震得連退三步。他大笑稱痛快，不但雙手奉上五百兩，還另贈三百兩重禮相交！',
          health: -2,
          silver: 800,
          skills: { palm: 18, neigong: 8 },
          fame: 26,
          addTags: ['鐵掌開碑'],
        }),
      },
    ],
  },
  {
    id: 'skill_qinggong_cliff',
    title: '飛渡絕壁',
    weight: 18,
    conditions: {
      minAge: 16,
      minSkills: { qinggong: 50 },
      once: true,
    },
    description:
      '千仞斷崖對岸生有一株罕見雪蓮，旁側石壁更刻有前人留下的輕身步法圖，常人無路可渡，唯有極佳輕功方可借松枝飛躍過去。',
    options: [
      {
        id: 'leap_cliff',
        label: '施展輕功踏松飛渡斷崖',
        hint: '輕功高則大獲奇珍與絕世身法',
        resolve: (s) => {
          const ok = s.skills.qinggong + s.fortune * 0.3 + randInt(0, 18) >= 78;
          if (ok) {
            return {
              text: '你足尖輕點松梢如大鵬展翅躍過萬丈深淵，摘得雪蓮並記全石壁身法，練就「踏雪無痕」！',
              health: 14,
              silver: 300,
              skills: { qinggong: 16, neigong: 5 },
              fame: 14,
              addTags: ['踏雪無痕'],
            };
          }
          return {
            text: '山風驟起令你踩空半步，幸好緊抓崖藤盪回岸邊，僅擦傷手腳。',
            health: -18,
            skills: { qinggong: 7 },
          };
        },
      },
      {
        id: 'rope_and_hook',
        label: '備好飛抓長索借力攀渡斷崖，先穩妥取下雪蓮',
        hint: '巧借器物避開墜崖之險，穩得雪蓮補身與銀兩',
        resolve: () => ({
          text: '你以飛抓鉤住對岸古松盪身過崖，雖未領悟極致踏雪輕身之境，卻安然採回雪蓮補氣變現，亦精進了繩索巧勁。',
          health: 6,
          silver: 220,
          skills: { qinggong: 6, qimen: 4 },
        }),
      },
      {
        id: 'sketch_cliff_steps',
        label: '立於此岸遠眺石壁，憑眼力默記可辨的半幅步法圖',
        hint: '不冒絲毫險阻，穩增輕功與悟性',
        isDefault: true,
        resolve: () => ({
          text: '你望著深不見底的雲海未敢冒進，只在對岸凝神記下石壁上半數步法轉折，平安下山。',
          health: 2,
          skills: { qinggong: 5 },
          comprehension: 4,
        }),
      },
    ],
  },
  {
    id: 'skill_qimen_vault',
    title: '奇門機關閣',
    weight: 18,
    conditions: {
      minAge: 16,
      minSkills: { qimen: 50 },
      once: true,
    },
    description:
      '荒廢百年的「千機樓」重現江湖，樓內佈滿毒霧、暗箭與九宮鎖陣，唯有精通暗器、點穴與機關奇門者方能破解。',
    options: [
      {
        id: 'solve_vault',
        label: '單身闖樓，破解九宮毒陣',
        hint: '奇門與悟性夠高可得絕世奇門秘譜與黃金',
        resolve: (s) => {
          const ok = s.skills.qimen + s.comprehension * 0.4 + randInt(0, 20) >= 80;
          if (ok) {
            return {
              text: '你聽聲辨簧、以指風打落毒針，連破九重奇門鎖陣，得千機秘譜、六百兩秘銀與「千機巧手」美名！',
              silver: 600,
              skills: { qimen: 16, qinggong: 6 },
              fame: 16,
              addTags: ['千機巧手'],
            };
          }
          return {
            text: '你不慎誤觸暗格機關中了些許毒霧，急忙點穴封脈撤出，雖負傷仍摸透數種機巧。',
            health: s.tags.includes('百毒不侵') ? -6 : -22,
            skills: { qimen: 9 },
          };
        },
      },
      {
        id: 'dismantle_outer_traps',
        label: '不強闖核心毒室，專心拆解外廊連環機簧帶走精鋼零件',
        hint: '風險大降，穩增奇門技藝並變賣奇巧機件換銀',
        resolve: () => ({
          text: '你避開深處劇毒迷霧，花了一整日拆下外廊十餘具失傳機簧細細研究，賣出半數精鋼零件亦賺回一筆銀兩。',
          health: -5,
          silver: 180,
          skills: { qimen: 9 },
          comprehension: 3,
        }),
      },
      {
        id: 'map_outer_formation',
        label: '於樓外逐一推演九宮方位繪成陣圖，留待日後參研',
        hint: '零損傷穩健收穫，增長奇門與悟性',
        isDefault: true,
        resolve: () => ({
          text: '你繞行千機樓外圍以步丈量九宮生門，繪成一卷詳盡陣圖後不貪財物從容離去。',
          skills: { qimen: 5 },
          comprehension: 5,
        }),
      },
      {
        id: 'blind_listen_vault',
        label: '無視樓內銅鏡幻光與迷眼毒煙，憑雙耳聽簧辨風直入中樞',
        hint: '雙目雖盲反破幻陣迷障，步步踏生門直取密庫',
        isSecret: true,
        triggerBadge: '印記',
        available: (s) => s.tags.includes('雙目失明'),
        resolve: () => ({
          text: '千機樓九宮陣原以銅鏡幻光與毒煙擾亂視線，對雙目失明的你卻形同虛設！你凝神靜聽機簧微響與氣流去向，步步踩在生門之上，毫髮無傷直取千機秘譜與八百兩秘銀，名揚天下！',
          silver: 800,
          skills: { qimen: 20, qinggong: 8 },
          comprehension: 6,
          fame: 20,
          addTags: ['千機巧手'],
        }),
      },
    ],
  },
  {
    id: 'total_martial_alliance_leader',
    title: '武林盟主推舉',
    weight: 26,
    conditions: {
      minAge: 30,
      minMartial: 330, // 整體武功總值（0–500）條件！
      minFame: 55,
      minMorality: 10, // 兇殘大魔頭不會被正派共推為「德高望重」的盟主
      forbidsTags: ['武林盟主'],
      once: true,
    },
    description:
      '中原正邪動盪，各大門派齊聚嵩陽英雄會，推舉德高望重、武功蓋世之人為「武林盟主」，以統率群雄平息江湖浩劫。',
    options: [
      {
        id: 'accept_alliance',
        label: '力壓群雄，接過武林盟主令旗',
        hint: '成為武林盟主，名震天下、五藝共進',
        resolve: () => ({
          text: '你於英雄會上露了三手驚世駭俗的絕學，群雄無不折服，共奉你為「武林盟主」！',
          health: -6,
          silver: 800,
          fame: 35,
          morality: 15,
          skills: {
            neigong: clamp(randInt(6, 12), 6, 12),
            palm: 6,
            sword: 6,
          },
          addTags: ['武林盟主'],
        }),
      },
      {
        id: 'propose_council',
        label: '提議廢除獨尊盟主之制，改立五派共議會並自任首席巡察',
        hint: '免去一家獨大之忌，兼得極高威望、心性與各派交流心得',
        resolve: () => ({
          text: '你一番公允建言令各大門派掌門拍案叫絕！眾人共立「中原共議會」並奉你為首席巡察，名望與俠義威信一時無兩！',
          fame: 24,
          morality: 20,
          silver: 350,
          comprehension: 5,
          skills: { neigong: 8, sword: 5, palm: 5 },
        }),
      },
      {
        id: 'decline_alliance',
        label: '拱手辭謝盟主大位，願以散人身份居間調停正邪紛爭',
        hint: '淡泊名利不受權位束縛，反贏得天下豪傑敬重',
        isDefault: true,
        resolve: () => ({
          text: '你拱手婉拒盟主大位，只願做個閒雲野鶴為武林排難解紛，反令天下豪傑更加欽佩你的胸襟。',
          morality: 14,
          fame: 15,
          skills: { neigong: 6 },
        }),
      },
    ],
  },
];

// 5 大細分武功專屬「次要事件（插曲）」——完全自動發生並影響屬性！
export const SKILL_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_neigong_self_heal',
    title: '真氣逼毒療傷',
    triggerLabel: '內功 ≥ 60 · 印記：暗傷纏身',
    weight: 24,
    conditions: {
      minSkills: { neigong: 60 },
      requiresTags: ['暗傷纏身'],
      cooldown: 4,
    },
    resolve: () => ({
      text: '你運轉深厚內功周天搬運，竟將盤踞經脈多年的舊日暗傷徹底逼出體外！',
      health: 14,
      removeTags: ['暗傷纏身'],
    }),
  },
  {
    id: 'minor_sword_duel_visit',
    title: '劍鳴求戰',
    triggerLabel: '劍法 ≥ 48',
    weight: 15,
    conditions: {
      minSkills: { sword: 48 },
      cooldown: 5,
    },
    resolve: (s) => ({
      text: s.tags.includes('玄鐵名劍')
        ? '有劍道狂客慕玄鐵名劍之威前來試劍，三招內長劍脫手，心服口服離去。'
        : '一名負劍浪客聞名登門切磋劍法，拆招數十合後各自大有收穫。',
      skills: { sword: randInt(2, 5) },
      fame: 4,
    }),
  },
  {
    id: 'minor_palm_break_stone',
    title: '掌風試勁',
    triggerLabel: '拳掌 ≥ 48',
    weight: 14,
    conditions: {
      minSkills: { palm: 48 },
      cooldown: 5,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '路見惡霸欺壓茶農，你隔空一掌震裂青石桌嚇退歹人，茶農感激不盡。',
        '山道巨石滾落阻路，你沉氣一記開山掌將其震成碎塊，過路商隊拍手叫好。',
      ]),
      skills: { palm: randInt(2, 4) },
      morality: 5,
      fame: 4,
    }),
  },
  {
    id: 'minor_qinggong_roof',
    title: '踏瓦無聲',
    triggerLabel: '輕功 ≥ 48',
    weight: 14,
    conditions: {
      minSkills: { qinggong: 48 },
      cooldown: 5,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '夜雨趕路時你施展輕功踏瓦飛馳十里，衣角不沾半點泥水，身法更見靈動。',
        '你在松林間借枝縱躍練氣，身形如白鶴掠影，愈發飄逸難測。',
      ]),
      skills: { qinggong: randInt(2, 5) },
      health: 2,
    }),
  },
  {
    id: 'minor_qimen_acupoint',
    title: '彈指點穴',
    triggerLabel: '奇門 ≥ 42',
    weight: 15,
    conditions: {
      minSkills: { qimen: 42 },
      cooldown: 5,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '市集忽有驚馬狂奔，你屈指彈出一粒石子準確點中馬匹昏睡穴化解災禍，旁人拍手稱奇。',
        '茶樓有人失手揮刀行兇，你彈出一枚銅錢隔空震麻對方腕穴，輕描淡寫制住亂局。',
      ]),
      skills: { qimen: randInt(2, 5) },
      fame: 5,
      morality: 4,
    }),
  },
];
