import { randInt } from '../eventRunner';
import type { MainEventDef } from '../types';

function clampChance(chance: number): number {
  return Math.max(0.42, Math.min(0.86, chance));
}

// 生死豪賭・險中求富貴（10 個高風險高回報／真實可能當場身亡嘅武俠豪賭事件）
export const LETHAL_GAMBLE_EVENTS: MainEventDef[] = [
  // 1. 古墓毒陣・奪譜豪賭（豪賭選項：0，含隱藏選項）
  {
    id: 'gamble_ancient_tomb_trap',
    title: '古墓毒陣・奪譜豪賭',
    weight: 6,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 20,
      maxAge: 58,
      once: true,
    },
    description:
      '深山古劍墓石門半開，內室隱現寒光劍影與殘譜，地上卻滿布發黑毒針與機簧骸骨。你站在幽暗墓道口，心跳如鼓。',
    options: [
      {
        id: 'dive_poison_vault',
        label: '屏息闖入內室毒陣，硬奪古劍與殘譜！',
        hint: '極險易喪命，成則奪名劍與海量劍奇',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.45 +
              s.skills.qinggong * 0.003 +
              s.skills.qimen * 0.0035 +
              s.fortune * 0.002 +
              (s.tags.includes('百毒不侵') ? 0.12 : 0) +
              (s.items.includes('千機暗器') ? 0.08 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '你在漫天毒針縫隙間踏壁翻飛，硬生生拔出玄鐵古劍並抄走劍譜！身後石門轟然封死，冷汗濕透脊背。',
              skills: { sword: 20, qimen: 14 },
              unlockMartial: true,
              fame: 10,
              addItems: s.items.includes('玄鐵名劍') ? undefined : ['玄鐵名劍'],
              addTags: ['千機巧手'],
              addTracks: { martial: 2, craft: 1 },
            };
          }
          if (s.items.includes('金絲軟甲')) {
            return {
              text: '機簧齊發，數十根烏金毒針狠狠釘在你背心！幸虧金絲軟甲硬擋去九成勁道，你吐血連滾帶爬逃出墓門。',
              health: -68,
              skills: { qinggong: 6 },
              unlockMartial: true,
            };
          }
          if (s.items.includes('千年雪蓮')) {
            return {
              text: '肩背連中數枚毒針，黑血驟湧！危急間懷中千年雪蓮清氣護心，你強撐著爬出墓道撿回半條命。',
              health: -68,
              skills: { qimen: 5 },
              unlockMartial: true,
            };
          }
          return {
            text: '你剛觸到劍柄，四壁機括驟鳴！數十道見血封喉的毒針封死退路，你尚未拔刀便毒發倒地，長眠古墓。',
            health: -120,
          };
        },
      },
      {
        id: 'loot_outer_chamber',
        label: '只撬外室陪葬石匣，見好就收',
        hint: '中險恐掛彩，穩撈銀兩與零碎招式',
        resolve: () => ({
          text: '你避開內室殺陣，撬開外室石匣摸走金玉與半頁殘訣；退走時仍被暗箭擦破肩頭，血流不止。',
          health: -14,
          silver: randInt(220, 360),
          skills: { qimen: 7, sword: 5 },
          unlockMartial: true,
        }),
      },
      {
        id: 'sell_tomb_map',
        label: '記下暗記退山，將墓圖賣給尋寶豪客',
        hint: '穩妥無險，小賺銀兩並長見識',
        isDefault: true,
        resolve: () => ({
          text: '你冷靜記下山勢機關後悄然離去，轉手將草圖高價售予豪客，不傷分毫便落袋為安。',
          silver: randInt(130, 210),
          comprehension: 5,
          fortune: 3,
          addTracks: { commerce: 1 },
        }),
      },
      {
        id: 'secret_disarm_tomb',
        label: '以奇門算盡生門，逆轉機括從容取劍',
        hint: '憑絕學拆解殺陣，無傷盡收奇珍',
        isSecret: true,
        available: (s) =>
          s.skills.qimen >= 45 ||
          (s.tags.includes('百毒不侵') && s.skills.qinggong >= 35),
        resolve: (s) => ({
          text: '你一眼看穿九宮暗樞，輕點三塊石磚便令毒陣盡歇，從容負劍取譜而去，衣角不染塵埃！',
          skills: { sword: 18, qimen: 16 },
          unlockMartial: true,
          comprehension: 8,
          addItems: s.items.includes('玄鐵名劍') ? undefined : ['玄鐵名劍'],
          addTags: ['千機巧手'],
          addTracks: { martial: 2, craft: 2 },
        }),
      },
    ],
  },

  // 2. 未成龍丹・強吞淬體（豪賭選項：1）
  {
    id: 'gamble_crimson_dragon_pill',
    title: '未成龍丹・強吞淬體',
    weight: 6,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 22,
      maxAge: 62,
      once: true,
    },
    description:
      '荒廢丹房地火失控，巨鼎裂紋赤光爆閃！鼎心一枚未成形的赤紅龍丹狂震欲炸，藥氣逼人卻足以撐爆凡人經脈。',
    options: [
      {
        id: 'salvage_pill_jars',
        label: '趁地火未漫，搶搬牆角完好藥罐撤離',
        hint: '安穩保命，收穫良藥銀兩與醫理',
        isDefault: true,
        resolve: () => ({
          text: '你果斷放棄險丹，抄起數罐完好靈散奪門而出。身後丹鼎轟然炸塌，你卻毫髮無傷。',
          health: 8,
          silver: randInt(140, 220),
          comprehension: 4,
          addTracks: { craft: 1 },
        }),
      },
      {
        id: 'swallow_crimson_pill',
        label: '頂著烈焰抄起赤丹，當場吞服硬煉！',
        hint: '極險恐爆體身亡，成則內功暴漲蛻凡',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.44 +
              s.skills.neigong * 0.0038 +
              s.health * 0.0018 +
              s.fortune * 0.0018 +
              (s.tags.includes('百毒不侵') ? 0.1 : 0) +
              (s.items.includes('千年雪蓮') ? 0.1 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '赤丹入腹如吞熔岩，你咬碎牙關瘋狂運氣鎮壓！三晝夜後烈火化作浩瀚真元，經脈重塑如獲新生！',
              skills: { neigong: 34 },
              unlockMartial: true,
              health: 25,
              comprehension: 8,
              addTags: ['先天真元'],
              addTracks: { martial: 2 },
            };
          }
          if (s.items.includes('千年雪蓮')) {
            return {
              text: '狂暴丹火險些撐爆丹田！危急間懷中千年雪蓮透出寒氣死死護住心脈，你焦黑昏厥三日撿回半條命。',
              health: -68,
              skills: { neigong: 10 },
              unlockMartial: true,
            };
          }
          return {
            text: '未成龍丹藥力猛烈失控，赤焰瞬間衝斷你周身奇經八脈！你在烈火丹房中噴血倒地，化為一具焦骸。',
            health: -120,
          };
        },
      },
      {
        id: 'collect_herb_ash',
        label: '屏氣刮取鼎外寒草藥渣，以冷水調服',
        hint: '中險灼傷氣血，穩進內功與體質',
        resolve: () => ({
          text: '你頂著灼浪刮下爐邊餘藥，雖被丹火燻傷肺腑咳血數日，藥力沉澱後內息仍精進一大截。',
          health: -15,
          skills: { neigong: 11 },
          unlockMartial: true,
          comprehension: 5,
        }),
      },
    ],
  },

  // 3. 大內密庫・子夜偷天（豪賭選項：2，含隱藏選項）
  {
    id: 'gamble_imperial_vault_heist',
    title: '大內密庫・子夜偷天',
    weight: 6,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 22,
      maxAge: 55,
      once: true,
    },
    description:
      '貪贓大太監的京郊別苑地庫今夜換防，據聞藏有抄家秘銀與前朝孤本，然廊下暗伏連環神機弩，十步一殺。',
    options: [
      {
        id: 'skim_outer_escort',
        label: '只潛伏外院劫走一箱押運私銀',
        hint: '中險交手掛彩，穩奪一筆橫財',
        resolve: () => ({
          text: '你避開地庫死陣，夜襲外院押銀車劫走沉箱；雖被護院刀風劃傷左臂，懷裡已沉甸甸滿載而歸。',
          health: -16,
          silver: randInt(320, 500),
          skills: { qinggong: 7 },
          unlockMartial: true,
          morality: -4,
        }),
      },
      {
        id: 'leak_vault_to_rivals',
        label: '將密庫圖紙匿名送予政敵，坐看狗咬狗',
        hint: '明哲保身，贏得暗中人脈與名聲',
        isDefault: true,
        resolve: () => ({
          text: '你悄然退走並洩露風聲，次月貪閹倒台抄家。暗中受惠的義士私下奉上謝禮，你全身而退。',
          fame: 10,
          morality: 8,
          comprehension: 6,
          silver: 120,
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'break_imperial_vault',
        label: '子夜直闖內庫弩陣，連銀帶書一鍋端！',
        hint: '極險恐萬箭穿心，成則獨吞千兩秘錄',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.43 +
              s.skills.qinggong * 0.004 +
              s.skills.qimen * 0.0025 +
              s.fortune * 0.0022 +
              (s.items.includes('金絲軟甲') ? 0.06 : 0) +
              (s.tags.includes('千機巧手') ? 0.1 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '你如鬼魅般貼梁滑過連弩火網，捲走成袋金條與前朝武庫孤本！天明時京城震動，你早已遠遁千里！',
              silver: randInt(1200, 1800),
              skills: { qinggong: 18, qimen: 10 },
              unlockMartial: true,
              fame: 14,
              morality: -8,
              addItems: s.items.includes('前朝武庫錄')
                ? undefined
                : ['前朝武庫錄'],
              addTags: ['視財如命'],
              addTracks: { intrigue: 2, commerce: 2 },
            };
          }
          if (s.items.includes('金絲軟甲')) {
            return {
              text: '一腳誤觸伏線，破甲弩箭如暴雨傾瀉！全仗金絲軟甲硬抗要害，你肋骨盡斷，抓把金錠撞窗逃命。',
              health: -68,
              silver: randInt(180, 300),
            };
          }
          return {
            text: '暗道鐵閘轟然落下，四面神機連弩同時齊發！你騰挪無路，轉瞬被亂箭穿心，屍身沉入護城暗河。',
            health: -120,
          };
        },
      },
      {
        id: 'secret_vault_infiltrate',
        label: '扮作內廷密使亮牌入庫，兵不血刃搬空',
        hint: '憑絕頂輕功或密令無傷劫庫',
        isSecret: true,
        available: (s) =>
          s.skills.qinggong >= 50 || s.items.includes('前朝密令'),
        resolve: (s) => ({
          text: '守衛見你身法如神又氣派驚人，竟誤認是宮中督察！你大搖大擺點收金庫與武庫孤本揚長而去。',
          silver: randInt(1000, 1450),
          skills: { qinggong: 14 },
          unlockMartial: true,
          addItems: s.items.includes('前朝武庫錄') ? undefined : ['前朝武庫錄'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 3 },
        }),
      },
    ],
  },

  // 4. 萬丈寒潭・赤身採蓮（豪賭選項：0）
  {
    id: 'gamble_cliff_ice_lotus',
    title: '萬丈寒潭・赤身採蓮',
    weight: 6,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 18,
      maxAge: 58,
      once: true,
    },
    description:
      '雪崖萬丈寒潭結著玄冰，潭心竟綻放一朵晶瑩雪蓮！冰面下隱約盤踞一條三丈寒毒巨蟒，冷霧觸膚成霜。',
    options: [
      {
        id: 'plunge_ice_lotus',
        label: '提氣縱身躍入極寒冰潭，蟒口奪蓮！',
        hint: '極險易凍斃潭底，成則奪雪蓮內功漲',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.44 +
              s.skills.neigong * 0.0036 +
              s.skills.qinggong * 0.0028 +
              s.fortune * 0.002 +
              (s.tags.includes('百毒不侵') ? 0.12 : 0) +
              (s.tags.includes('先天真元') ? 0.1 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '你破冰潛入刺骨寒水，借勢蹬開巨蟒毒吻，硬折下千年雪蓮躍出潭面！寒氣淬鍊下功力暴漲！',
              health: 30,
              skills: { neigong: 26, qinggong: 8 },
              unlockMartial: true,
              addItems: s.items.includes('千年雪蓮') ? undefined : ['千年雪蓮'],
              addTracks: { martial: 2 },
            };
          }
          if (s.items.includes('金絲軟甲')) {
            return {
              text: '巨蟒毒牙狠咬你腰腹，幸有金絲軟甲死死擋住毒齒！你凍得四肢僵硬，耗盡最後氣力爬崖保命。',
              health: -68,
              skills: { neigong: 8 },
              unlockMartial: true,
            };
          }
          return {
            text: '潭水極寒瞬間封僵你周身血脈，寒毒巨蟒自暗處猛撲纏緊！你力竭沉入萬丈冰淵，從此杳無音訊。',
            health: -120,
          };
        },
      },
      {
        id: 'meditate_by_cliff',
        label: '遠離冰蟒，只借潭畔散逸寒霧打坐養氣',
        hint: '穩妥無險，微增氣血與內功悟性',
        isDefault: true,
        resolve: () => ({
          text: '你不貪奇珍，盤坐崖石吞吐雪蓮散出的清冷靈霧。半日下來神清氣爽，內息也添了幾分純淨。',
          health: 10,
          comprehension: 5,
          skills: { neigong: 6 },
          unlockMartial: true,
        }),
      },
      {
        id: 'hook_lotus_petals',
        label: '以長繩飛爪遠鉤幾片外圍冰蓮花瓣',
        hint: '中險凍傷手腳，換取療傷奇效與內息',
        resolve: () => ({
          text: '你甩出飛爪掃落數片花瓣，驚醒冰蟒噴出寒毒擦傷小腿；吞服殘瓣後寒毒盡解，反添數年功力。',
          health: -12,
          skills: { neigong: 11, qinggong: 5 },
          unlockMartial: true,
          silver: 180,
        }),
      },
      {
        id: 'secret_beast_friend_lotus',
        label: '輕吹口哨安撫冰潭巨蟒，讓牠親自推蓮上岸',
        hint: '百獸親和免戰奪蓮，穩得千年雪蓮與內息',
        isSecret: true,
        available: (s) => s.tags.includes('百獸親和'),
        resolve: (s) => ({
          text: '寒毒巨蟒聽見你的清嘯竟收起毒牙，溫順地用頭頂起那株千年雪蓮送到潭畔，還蹭了蹭你的掌心！',
          health: 24,
          fortune: 10,
          skills: { neigong: 18 },
          unlockMartial: true,
          addItems: s.items.includes('千年雪蓮') ? undefined : ['千年雪蓮'],
        }),
      },
    ],
  },

  // 5. 雷峰引電・借天破境（豪賭選項：1，含隱藏選項）
  {
    id: 'gamble_thunder_peak_enlightenment',
    title: '雷峰引電・借天破境',
    weight: 5,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 24,
      maxAge: 64,
      martialUnlocked: true,
      once: true,
    },
    description:
      '暴雨傾盆，萬仞磁鐵孤峰紫電狂劈，電弧走勢竟暗合無上劍意！若敢登頂舉兵引雷淬神，生死全在一念之間。',
    options: [
      {
        id: 'watch_thunder_midway',
        label: '立於半山岩洞觀摩雷勢，臨摹迅疾招意',
        hint: '中險遭震氣血，穩增悟性與劍掌',
        resolve: () => ({
          text: '驚雷震得你雙耳滲血，可每一次紫電劈落都如名師點化，你提劍臨空比劃，招式頓添三分凌厲！',
          health: -14,
          comprehension: 10,
          skills: { sword: 10, neigong: 6 },
        }),
      },
      {
        id: 'summon_heaven_lightning',
        label: '獨登磁峰絕頂，舉劍引九天狂雷入體！',
        hint: '極險恐天雷劈死，成則破境悟劍心',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.42 +
              s.skills.neigong * 0.0028 +
              s.skills.sword * 0.0028 +
              s.comprehension * 0.0022 +
              s.fortune * 0.002 +
              (s.tags.includes('先天真元') ? 0.1 : 0) +
              (s.items.includes('玄鐵名劍') ? 0.08 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '紫雷順著劍鋒轟然灌入百會，你借雷霆之勢衝破玄關！雨歇雲散，周身電芒吞吐，劍心通明無礙！',
              comprehension: 24,
              skills: { sword: 20, neigong: 14 },
              fame: 15,
              addTags: ['天生劍心'],
              addTracks: { martial: 3 },
            };
          }
          if (s.items.includes('千年雪蓮')) {
            return {
              text: '天雷轟頂把你劈得焦黑吐血！幸得懷中千年雪蓮生機續命，你昏睡七日竟於生死邊緣悟得半式雷劍。',
              health: -68,
              comprehension: 10,
              skills: { sword: 8 },
            };
          }
          return {
            text: '一聲撕裂蒼穹的巨響，粗如水桶的紫電正中你天靈！長劍熔斷，你連慘叫都未發出便化作焦炭。',
            health: -120,
          };
        },
      },
      {
        id: 'shelter_from_storm',
        label: '下山避雨靜思，細品方才驚鴻一瞥',
        hint: '穩妥平安，小幅增長悟性與內息',
        isDefault: true,
        resolve: () => ({
          text: '你敬畏天威果斷下山，在茶棚烤火回想方才電光軌跡，心境沉澱不少，武理亦有所得。',
          comprehension: 6,
          skills: { neigong: 4 },
          health: 4,
        }),
      },
      {
        id: 'secret_ground_lightning',
        label: '插鐵柱引偏主雷，只截三成餘電淬劍',
        hint: '憑絕頂悟性巧借天威，零風險破境',
        isSecret: true,
        available: (s) =>
          s.comprehension >= 75 &&
          (s.skills.sword >= 40 || s.skills.neigong >= 40),
        resolve: () => ({
          text: '你巧設鐵矛分流主雷，只引溫和電弧遊走經脈！既免灰飛煙滅之禍，又借天威一舉煉成天生劍心！',
          comprehension: 20,
          skills: { sword: 18, neigong: 12 },
          addTags: ['天生劍心'],
          addTracks: { martial: 2, craft: 1 },
        }),
      },
    ],
  },

  // 6. 魔壇血賭・單刀奪令（豪賭選項：2）
  {
    id: 'gamble_demon_altar_challenge',
    title: '魔壇血賭・單刀奪令',
    weight: 5,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 22,
      maxAge: 58,
      martialUnlocked: true,
      once: true,
    },
    description:
      '血煞分壇夜開黑拍，壇主將失竊的「玄陰白骨令」與千兩血銀擺上高台，周圍百名魔眾持刀虎視眈眈。',
    options: [
      {
        id: 'report_demon_altar',
        label: '暗記魔壇佈防退走，報知正道群俠合圍',
        hint: '穩妥無險，大漲俠義心性與名望',
        isDefault: true,
        resolve: () => ({
          text: '你冷靜繪下暗哨圖交予正道名宿，數日後群俠踏平血壇，江湖眾口交讚你足智多謀。',
          morality: 12,
          fame: 12,
          silver: 120,
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'snatch_side_chest',
        label: '趁亂點燃火油製造混亂，順手牽走偏箱',
        hint: '中險衝圍掛彩，奪銀兼練實戰',
        resolve: () => ({
          text: '你放火燒塌帳篷趁煙霧搶走偏箱銀兩，殺出重圍時背上挨了一刀，好在未傷要害。',
          health: -16,
          silver: randInt(300, 460),
          skills: { palm: 8, qinggong: 6 },
          fame: 6,
        }),
      },
      {
        id: 'crash_demon_auction',
        label: '單人匹馬殺上高台，生奪血令與金庫！',
        hint: '極險恐亂刀分屍，成則奪令橫財名揚',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.42 +
              s.skills.palm * 0.0032 +
              s.skills.neigong * 0.0032 +
              s.skills.qinggong * 0.002 +
              s.fortune * 0.0015 +
              (s.items.includes('金絲軟甲') ? 0.08 : 0) +
              (s.tags.includes('俠義肝膽') ? 0.06 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '你震碎血壇香案，於百刀圍攻中劈殺壇主、席捲血銀與玄陰白骨令殺出魔窟！當夜威震黑白兩道！',
              skills: { palm: 18, neigong: 14 },
              silver: randInt(850, 1150),
              fame: 24,
              morality: -6,
              addItems: s.items.includes('玄陰白骨令')
                ? undefined
                : ['玄陰白骨令'],
              addTags: ['魔氣入體'],
              addTracks: { martial: 3, intrigue: 1 },
            };
          }
          if (s.items.includes('金絲軟甲')) {
            return {
              text: '百名魔眾結陣合圍，刀斧齊下！多虧貼身金絲軟甲擋去致命劈砍，你渾身浴血躍崖逃生撿回一命。',
              health: -68,
              fame: 10,
            };
          }
          return {
            text: '壇主冷笑一聲揮旗合圍，數十把鬼頭刀瞬間封死八方！你力戰至真氣枯竭，慘死亂刀之下。',
            health: -120,
          };
        },
      },
    ],
  },

  // 7. 黑市生死籠・連挑三煞（豪賭選項：1）
  {
    id: 'gamble_underground_death_pit',
    title: '黑市生死籠・連挑三煞',
    weight: 6,
    focusTags: ['wealth', 'martial'],
    conditions: {
      minAge: 18,
      maxAge: 50,
      once: true,
    },
    description:
      '鬼市地底鐵籠血跡未乾，莊家高喊：「連勝三名亡命死囚，一賠十！既分勝負，也決生死，敢下場否？」',
    options: [
      {
        id: 'bet_on_pit_fighter',
        label: '冷眼觀察拳路，只壓重注賭外場勝負',
        hint: '中險恐輸銀挨揍，贏則大賺一筆',
        resolve: (s) => {
          const winChance = clampChance(
            0.55 + s.comprehension * 0.002 + s.fortune * 0.0025
          );
          if (Math.random() < winChance) {
            return {
              text: '你一眼看穿瘦猴囚犯下盤更穩，果斷壓注！三回合後冷門爆出，你捧著滿袋彩銀笑著離場。',
              silver: randInt(280, 420),
              comprehension: 4,
              addTracks: { commerce: 1 },
            };
          }
          return {
            text: '豈料黑莊暗下迷藥令你押中的拳手倒地！你爭執幾句反遭打手推搡掛彩，只得認栽離去。',
            silver: -Math.min(s.silver, 160),
            health: -12,
            comprehension: 3,
          };
        },
      },
      {
        id: 'enter_death_cage',
        label: '簽下生死狀踏入鐵籠，連挑三名死煞！',
        hint: '極險恐血濺死籠，成則贏千兩鑄硬骨',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.43 +
              s.skills.palm * 0.0035 +
              s.skills.qinggong * 0.003 +
              s.health * 0.0015 +
              s.fortune * 0.0018 +
              (s.tags.includes('天生蠻力') ? 0.1 : 0) +
              (s.tags.includes('逆運硬骨') ? 0.08 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '鐵籠鎖死，你浴血連挫鐵頭、斷骨、血狼三煞！全場鴉雀無聲，莊家鐵青著臉奉上千兩彩金！',
              silver: randInt(1000, 1600),
              skills: { palm: 16, qinggong: 12 },
              unlockMartial: true,
              fame: 14,
              addTags: ['逆運硬骨'],
              addTracks: { martial: 2, commerce: 2 },
            };
          }
          if (s.items.includes('金絲軟甲')) {
            return {
              text: '第三煞一記悶錘狠砸你胸口，幸賴金絲軟甲護住心肺！你吐血認輸被拖出死籠，筋骨斷了數根。',
              health: -68,
              silver: randInt(120, 200),
              skills: { palm: 6 },
              unlockMartial: true,
            };
          }
          return {
            text: '連戰兩場後你氣力不繼，被壓軸死煞鎖喉折斷頸骨！喧囂喝彩聲中，你成了黑市鐵籠又一具無名屍。',
            health: -120,
          };
        },
      },
      {
        id: 'watch_cage_and_leave',
        label: '隔欄暗記狠辣實戰招式，不動聲色離去',
        hint: '安穩無傷，白學幾分實戰拳腳',
        isDefault: true,
        resolve: () => ({
          text: '你袖手旁觀死鬥全過程，把亡命徒搏命的陰狠步法盡數記在心裡，不花一文便悄然抽身。',
          skills: { palm: 6 },
          unlockMartial: true,
          comprehension: 4,
        }),
      },
      {
        id: 'secret_no_pain_cage',
        label: '憑痛覺遲鈍硬吃重拳面不改色，嚇崩三煞心態',
        hint: '鐵骨不知痛穩贏生死籠，奪千兩彩銀',
        isSecret: true,
        available: (s) => s.tags.includes('痛覺遲鈍') || s.tags.includes('天生笑面'),
        resolve: () => ({
          text: '你挨了兩記重拳卻連眉都未皺、反倒笑著一步步逼近！三名死煞當場嚇破膽投降，你輕鬆抱走千兩彩金！',
          health: -12,
          silver: randInt(900, 1300),
          fame: 16,
          skills: { palm: 14 },
          unlockMartial: true,
        }),
      },
    ],
  },

  // 8. 萬蠱藥鼎・以身試毒（豪賭選項：0，含隱藏選項）
  {
    id: 'gamble_thousand_poison_cauldron',
    title: '萬蠱藥鼎・以身試毒',
    weight: 5,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 20,
      maxAge: 56,
      once: true,
    },
    description:
      '苗疆老毒師臨終前支起一口翻滾黑綠毒漿的萬蠱鼎，怪笑道：「敢泡足三個時辰不化血水，老夫畢生毒術歸你！」',
    options: [
      {
        id: 'soak_venom_cauldron',
        label: '褪衣躍入沸騰萬蠱鼎，硬熬三個時辰！',
        hint: '極險恐化作血水，成則煉成百毒不侵',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.43 +
              s.skills.neigong * 0.0032 +
              s.skills.qimen * 0.0035 +
              s.health * 0.0015 +
              s.fortune * 0.0018 +
              (s.tags.includes('通曉醫理') ? 0.12 : 0) +
              (s.tags.includes('藥草親體') ? 0.14 : 0) +
              (s.tags.includes('靈敏嗅覺') ? 0.08 : 0) +
              (s.items.includes('青囊醫典') ? 0.1 : 0)
          );
          if (Math.random() < surviveChance) {
            const getsPouch = !s.items.includes('雙面藥囊');
            return {
              text: getsPouch
                ? '劇痛如萬蟻噬骨，你死守靈台熬過三時辰！出鼎時毒脈貫通，毒師大笑把雙面藥囊託付於你！'
                : '劇痛如萬蟻噬骨，你死守靈台熬過三時辰！出鼎時毒脈貫通，毒師大笑將畢生用毒秘譜託付於你！',
              skills: { qimen: 18, neigong: 14 },
              unlockMartial: true,
              health: 15,
              addTags: ['百毒不侵'],
              addItems: getsPouch ? ['雙面藥囊'] : undefined,
              addTracks: { craft: 2, martial: 2 },
            };
          }
          if (s.items.includes('千年雪蓮')) {
            return {
              text: '劇毒攻心令你皮肉潰爛！生死一線間懷中千年雪蓮清氣湧動壓住蠱毒，你慘叫躍出鼎外元氣大傷。',
              health: -68,
              skills: { qimen: 8 },
              unlockMartial: true,
            };
          }
          return {
            text: '才過半個時辰，萬蠱寒熱交攻徹底衝垮你的防線！你在滾沸黑漿中無力掙扎，終究化作一鼎森然白骨。',
            health: -120,
          };
        },
      },
      {
        id: 'taste_mild_venom_drop',
        label: '只沾一滴鼎沿藥露試毒，記下配伍法門',
        hint: '中險中毒虛弱，穩進奇門與醫理',
        resolve: () => ({
          text: '一滴毒露便令你上吐下瀉整整兩日，可病癒後你竟摸清苗疆百毒相剋之理，奇門造詣大增！',
          health: -15,
          skills: { qimen: 11 },
          unlockMartial: true,
          comprehension: 6,
          addTags: ['通曉醫理'],
        }),
      },
      {
        id: 'bury_old_poison_master',
        label: '謝絕試毒，替老毒師安葬並收幾冊藥方',
        hint: '安穩積德，獲贈藥方與少許銀兩',
        isDefault: true,
        resolve: () => ({
          text: '你搖頭不入死鼎，反倒替油盡燈枯的毒師端湯送終。老人臨別留下幾卷避毒雜記報答你的仁厚。',
          morality: 8,
          comprehension: 6,
          silver: 110,
          addTracks: { karma: 1, craft: 1 },
        }),
      },
      {
        id: 'secret_counter_venom',
        label: '先服清心解毒散再入鼎，反向煉化萬蠱',
        hint: '憑醫毒造詣化險為夷，盡收真傳',
        isSecret: true,
        available: (s) =>
          s.tags.includes('百毒不侵') ||
          (s.tags.includes('通曉醫理') && s.items.includes('青囊醫典')),
        resolve: (s) => ({
          text: '你胸有成竹配好君臣佐使解藥再入毒鼎，三個時辰竟如泡溫泉般愜意！老毒師驚為天人傾囊相授！',
          skills: { qimen: 22, neigong: 14 },
          unlockMartial: true,
          health: 10,
          addTags: ['百毒不侵'],
          addItems: s.items.includes('雙面藥囊') ? undefined : ['雙面藥囊'],
          addTracks: { craft: 3, martial: 1 },
        }),
      },
    ],
  },

  // 9. 鬼見愁暗礁・潛淵撈金（豪賭選項：2）
  {
    id: 'gamble_sunken_treasure_rapids',
    title: '鬼見愁暗礁・潛淵撈金',
    weight: 6,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 19,
      maxAge: 54,
      once: true,
    },
    description:
      '大江鬼見愁暗礁漩渦咆哮，昨夜一艘滿載貢金與神甲的官船觸礁沉沒，水底寶箱閃光隱現，卻連老水鬼都談之色變。',
    options: [
      {
        id: 'salvage_drifting_crates',
        label: '只沿下游淺灘打撈漂流散貨，絕不下漩渦',
        hint: '穩妥平安，小撈一筆浮財與機緣',
        isDefault: true,
        resolve: () => ({
          text: '你守在下游回水灣，不費吹灰之力便撈起幾箱漂來的絲綢與碎銀，看得岸上眾人眼紅不已。',
          silver: randInt(160, 250),
          fortune: 5,
          addTracks: { commerce: 1 },
        }),
      },
      {
        id: 'tie_rope_shallow_dive',
        label: '腰繫麻繩潛至暗礁邊緣，摸走外艙銀匣',
        hint: '中險撞礁掛彩，穩奪一筆貢銀',
        resolve: () => ({
          text: '急流把你狠狠摔在尖礁上劃開幾道血口，好在繩索牢靠，你硬抱著一隻沉重貢銀匣浮出水面！',
          health: -14,
          silver: randInt(320, 480),
          skills: { neigong: 6 },
          unlockMartial: true,
        }),
      },
      {
        id: 'dive_whirlpool_ship',
        label: '不綁繩索直潛漩渦船艙，獨吞貢金軟甲！',
        hint: '極險恐葬身漩渦，成則撈千兩金絲甲',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.43 +
              s.skills.neigong * 0.0032 +
              s.skills.qinggong * 0.003 +
              s.fortune * 0.0028 +
              s.health * 0.0012 +
              (s.tags.includes('逆運硬骨') ? 0.08 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '你憋住真氣鑽入傾覆船艙，在暗流撕扯前搶出金磚袋與金絲軟甲破水而出！一夜暴富震動江岸！',
              silver: randInt(1100, 1700),
              fortune: 16,
              skills: { neigong: 10, qinggong: 8 },
              unlockMartial: true,
              addItems: s.items.includes('金絲軟甲') ? undefined : ['金絲軟甲'],
              addTags: ['財緣亨通'],
              addTracks: { commerce: 3 },
            };
          }
          if (s.items.includes('金絲軟甲')) {
            return {
              text: '巨漩將你狠拍在利礁上，幸虧貼身金絲軟甲護住臟腑免遭刺穿！你嗆滿江水漂出三里撿回一命。',
              health: -68,
              silver: randInt(200, 320),
            };
          }
          if (s.items.includes('千年雪蓮')) {
            return {
              text: '你在急流暗礁間連嗆冰水險些斷氣！危急間懷中千年雪蓮靈氣續命，你被回流甩上淺灘昏死半日。',
              health: -68,
              silver: randInt(150, 260),
            };
          }
          return {
            text: '船體突然崩塌卡住你的雙腳，狂暴暗流如巨獸把你拖入漆黑江底！泡沫散盡，鬼見愁又添一縷冤魂。',
            health: -120,
          };
        },
      },
    ],
  },

  // 10. 殘燈傳功・硬接畢生真氣（豪賭選項：1）
  {
    id: 'gamble_dying_master_transfusion',
    title: '殘燈傳功・硬接畢生真氣',
    weight: 6,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 24,
      maxAge: 62,
      once: true,
    },
    description:
      '破廟風雪夜，一名走火入魔的垂死宗師雙目赤紅抓住你手腕，嘶吼著要把一甲子狂暴內力全數灌入你丹田！',
    options: [
      {
        id: 'absorb_small_stream',
        label: '只開一脈承接兩成真氣，其餘導入大地',
        hint: '中險經脈震傷，穩進內功與悟性',
        resolve: () => ({
          text: '你謹守心神將多餘狂氣導入青石地板，雖震傷腑臟咳血數口，丹田仍白白多出十餘年精純內力！',
          health: -16,
          skills: { neigong: 14 },
          unlockMartial: true,
          comprehension: 8,
        }),
      },
      {
        id: 'accept_full_transfusion',
        label: '敞開百脈硬接一甲子狂暴真氣，不死即神！',
        hint: '極險恐爆脈而亡，成則硬接一甲真氣',
        resolve: (s) => {
          const surviveChance = clampChance(
            0.42 +
              s.skills.neigong * 0.0035 +
              s.comprehension * 0.0028 +
              s.fortune * 0.002 +
              s.health * 0.0012 +
              (s.tags.includes('先天真元') ? 0.1 : 0) +
              (s.items.includes('家傳心經') ? 0.08 : 0)
          );
          if (Math.random() < surviveChance) {
            return {
              text: '洪流般的真氣幾欲撐裂筋骨，你於劇痛中頓悟歸元法門！天明時老宗師含笑坐化，你已脫胎換骨！',
              skills: { neigong: 35 },
              unlockMartial: true,
              comprehension: 18,
              health: 15,
              fame: 12,
              addTags: ['先天真元'],
              addTracks: { martial: 3 },
            };
          }
          if (s.items.includes('千年雪蓮')) {
            return {
              text: '一甲子狂氣幾乎把你丹田撐爆！危難際懷中千年雪蓮寒氣倒灌保住一線生機，你重傷昏迷半月。',
              health: -68,
              skills: { neigong: 12 },
              unlockMartial: true,
            };
          }
          return {
            text: '狂暴異種真氣如決堤洪水沖斷你全身經脈！你七竅流血仰天倒下，與瘋魔宗師同葬風雪破廟。',
            health: -120,
          };
        },
      },
      {
        id: 'decline_and_soothe_master',
        label: '奮力掙脫不貪功力，靜聽老人遺言解其執念',
        hint: '安穩積德，得指點武理並增仁心',
        isDefault: true,
        resolve: () => ({
          text: '你果斷甩手勸慰，老宗師神智漸清，嘆息著把平生最得意的運氣心法口述於你，而後安然瞑目。',
          morality: 10,
          comprehension: 9,
          skills: { neigong: 5 },
          unlockMartial: true,
          addTracks: { karma: 2 },
        }),
      },
    ],
  },
];
