import { getTotalMartial } from '../attributes';
import { clamp, getParentByBg, randInt } from '../eventRunner';
import type { MainEventDef } from '../types';
import { createMaster } from './masters';

const MARTIAL_PARENT_IDS = [
  'hero',
  'noble_sect',
  'instructor',
  'escort',
  'wanderer',
  'cultist',
  'hermit',
  'general',
  'bandit',
  'poisoner',
];

const VENDETTA_PARENT_IDS = ['hero', 'cultist', 'bandit', 'poisoner'];

export const MARTIAL_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'parent_martial_teach',
    title: '家學啟蒙',
    weight: 45,
    conditions: {
      minAge: 7,
      maxAge: 9,
      martialUnlocked: false,
      requiresParentBg: MARTIAL_PARENT_IDS,
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, MARTIAL_PARENT_IDS)!;
      return `${p.role}${p.info.name}見你年歲漸長，問你可願跟隨習練家傳基本功。`;
    },
    options: (s) => {
      const p = getParentByBg(s, MARTIAL_PARENT_IDS)!;
      const compFactor = 0.6 + (s.comprehension / 100) * 1.1;
      const gain = clamp(randInt(10, 16) * compFactor, 6, 26);
      const sectName =
        p.info.backgroundId === 'cultist'
          ? '玄陰教'
          : p.info.backgroundId === 'noble_sect'
            ? `${s.character.father.name[0]}家莊`
            : p.info.backgroundId === 'hermit'
              ? '無名山谷'
              : null;
      const extraTag = p.info.backgroundId === 'poisoner' ? ['百毒不侵'] : [];
      const skillGrant =
        p.info.backgroundId === 'hero' || p.info.backgroundId === 'wanderer' || p.info.backgroundId === 'noble_sect'
          ? { sword: gain, neigong: Math.round(gain * 0.6) }
          : p.info.backgroundId === 'poisoner'
            ? { qimen: gain, neigong: Math.round(gain * 0.5) }
            : p.info.backgroundId === 'hermit' || p.info.backgroundId === 'cultist'
              ? { neigong: gain, qinggong: Math.round(gain * 0.6) }
              : { palm: gain, neigong: Math.round(gain * 0.5) };

      return [
        {
          id: 'accept',
          label: '拜親為師，苦練根基',
          hint: '開啟武功修練，略耗體力',
          resolve: () => ({
            text: `你跟隨${p.role}${p.info.name}晨昏苦練，正式踏入武途。`,
            health: -5,
            skills: skillGrant,
            unlockMartial: true,
            setSect: sectName ?? undefined,
            setFocus: undefined,
            addTags: extraTag,
          }),
        },
        {
          id: 'study_vitality_wisdom',
          label: '改請親長傳授家傳吐納養生與世故心法',
          hint: '不急入武途，專注涵養氣血與悟性',
          resolve: () => ({
            text: `你向${p.role}${p.info.name}請教調息養身與江湖處世之道，雖未練拳腳，卻耳清目明、心性沉穩。`,
            health: 5,
            comprehension: 5,
            morality: 4,
          }),
        },
        {
          id: 'assist_and_observe',
          label: '幫襯家中庶務，閒暇時在旁看招拆解',
          hint: '兼顧身子與家計，耳濡目染積攢見識',
          isDefault: true,
          resolve: () => ({
            text: `你白日幫著打理家務，傍晚在旁觀看${p.role}${p.info.name}演武拆招，身骨安康亦長了幾分眼力。`,
            health: 2,
            silver: 20,
            comprehension: 3,
          }),
        },
        {
          id: 'brute_force_spar',
          label: '單手扛起院中百斤石鎖，請親長直授壓箱剛猛硬功',
          hint: '憑驚人臂力另闢蹊徑，直修剛猛根基',
          isSecret: true,
          triggerBadge: '印記',
          available: (st) => st.tags.includes('天生蠻力'),
          resolve: () => ({
            text: `${p.role}${p.info.name}見你年紀輕輕竟單手舉起百斤石鎖，驚喜大笑，當即改授壓箱底的剛猛樁功與發勁絕藝！`,
            health: 4,
            skills: {
              ...skillGrant,
              palm: (skillGrant.palm ?? 0) + Math.round(gain * 0.65) + 6,
              neigong: (skillGrant.neigong ?? 0) + 4,
            },
            fame: 5,
            unlockMartial: true,
            setSect: sectName ?? undefined,
            setFocus: undefined,
            addTags: extraTag,
          }),
        },
        {
          id: 'comprehend_breathing_rhythm',
          label: '細辨親長演武時的呼吸節律與換勁轉折，請授進階心法',
          hint: '悟性 >= 25 專屬：一點即通，事半功倍並另長悟性',
          triggerBadge: '悟性',
          available: (st) => st.comprehension >= 25,
          resolve: () => ({
            text: `你竟一眼看破${p.role}${p.info.name}收招換氣的隱微法門，${p.role}大為驚喜，破例將心法總訣與運勁法一併傳下！`,
            health: -2,
            skills: {
              ...skillGrant,
              neigong: (skillGrant.neigong ?? 0) + 5,
            },
            comprehension: 4,
            unlockMartial: true,
            setSect: sectName ?? undefined,
            setFocus: undefined,
            addTags: extraTag,
          }),
        },
        {
          id: 'fortune_old_notes',
          label: '自練武場青石縫隙拾得親長早年手批秘箋，順藤請益',
          hint: '機緣 >= 25 專屬：意外得傳秘訣，兼長機緣與身法',
          triggerBadge: '機緣',
          available: (st) => st.fortune >= 25,
          resolve: () => ({
            text: `你從院角青石下翻出${p.role}${p.info.name}早年遺忘的批註殘卷，${p.role}撫卷慨嘆天意使然，索性將整套絕活傾囊相授！`,
            skills: {
              ...skillGrant,
              qinggong: (skillGrant.qinggong ?? 0) + 5,
            },
            fortune: 4,
            comprehension: 3,
            unlockMartial: true,
            setSect: sectName ?? undefined,
            setFocus: undefined,
            addTags: extraTag,
          }),
        },
        {
          id: 'secret_family_sutra',
          label: '取出貼身珍藏的「家傳心經」，請親長為你逐字點撥經義',
          hint: '以家傳古卷印證啟蒙基本功，築就深厚內息根基',
          isSecret: true,
          triggerBadge: '寶物',
          available: (st) => (st.items ?? []).includes('家傳心經'),
          resolve: () => ({
            text: `${p.role}${p.info.name}見你早已將「家傳心經」背得滾瓜爛熟，欣慰之下以內力替你疏通經脈，你舉一反三，根基遠勝同齡武童！`,
            health: 6,
            skills: {
              ...skillGrant,
              neigong: (skillGrant.neigong ?? 0) + 8,
            },
            comprehension: 6,
            morality: 4,
            unlockMartial: true,
            setSect: sectName ?? undefined,
            setFocus: undefined,
            addTags: extraTag,
          }),
        },
      ];
    },
  },
  {
    id: 'youth_wandering_master',
    title: '行腳武師收徒',
    weight: (s) =>
      getParentByBg(s, ['innkeeper', 'merchant', 'constable', 'beggar'])
        ? 26
        : 14 + Math.round(s.fortune * 0.16),
    conditions: {
      minAge: 10,
      maxAge: 13,
      martialUnlocked: false,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description:
      '一名遊方武師路經此地，見你眉宇尚可，言明若肯奉上 180 兩束脩，或跟隨做雜役三年，便可收你入門。',
    options: (s) => {
      const compFactor = 0.6 + (s.comprehension / 100) * 1.1;
      const gain = clamp(randInt(8, 14) * compFactor, 5, 22);
      return [
        {
          id: 'pay',
          label: '奉上 180 兩正式拜師',
          hint: '直接習得基本武學，不傷身子',
          triggerBadge: '銀兩',
          available: (st) => st.silver >= 180,
          resolve: (st) => {
            const master = !st.master ? createMaster('martial_coach') : undefined;
            return {
              text: `你奉上 180 兩束脩拜入「青雲武館」${master ? `，拜${master.name}為師` : ''}，開始正式習武。`,
              silver: -180,
              skills: {
                palm: Math.min(14, gain),
                neigong: Math.round(Math.min(14, gain) * 0.55),
                qinggong: Math.round(Math.min(14, gain) * 0.35),
              },
              unlockMartial: true,
              setSect: '青雲武館',
              setSectRank: '學徒',
              setMaster: master,
              setFocus: undefined,
            };
          },
        },
        {
          id: 'servant',
          label: '無銀兩，願做雜役換拳腳',
          hint: '大幅消耗健康，但可踏入武林',
          resolve: () => ({
            text: '你白日挑水劈柴、夜裡偷師學藝，雖累壞身子，總算入了武學門檻。',
            health: -16,
            skills: { palm: Math.max(5, Math.round(gain * 0.75)), qinggong: 4 },
            unlockMartial: true,
            setFocus: undefined,
          }),
        },
        {
          id: 'trade_errands',
          label: '不拜入門下，改以三日帶路跑腿換他指點一式防身步法',
          hint: '不受門館拘束，略耗體力習得輕身根底',
          resolve: () => ({
            text: '你替遊方武師熟悉四方山道並跑腿辦事，臨別時他爽快傳你一套實用的閃避步法與見聞。',
            health: -4,
            skills: { qinggong: 5 },
            comprehension: 3,
            unlockMartial: true,
          }),
        },
        {
          id: 'stay_and_help_family',
          label: '婉謝收徒，留在家中幫襯營生並向他換些跌打藥草',
          hint: '保重身子且貼補家用，行常人安穩之道',
          isDefault: true,
          resolve: () => ({
            text: '你謝絕遠行拜師，留在父母身旁勤勉營生，順道從武師行囊裡換來幾包活血藥草調養身子。',
            health: 3,
            silver: 25,
            morality: 4,
          }),
        },
        {
          id: 'fortune_recognize_style',
          label: '一眼認出武師腰間舊牌與罕見起手式，拱手行禮贏得破格傳藝',
          hint: '機緣 >= 25 專屬：不費分文拜師入門，兼獲指點與機緣',
          triggerBadge: '機緣',
          available: (st) => st.fortune >= 25,
          resolve: (st) => {
            const master = !st.master ? createMaster('martial_coach') : undefined;
            return {
              text: `武師見你竟識得這門快失傳的起手架勢，大喜之下分文不取，收你入「青雲武館」${master ? `，拜${master.name}為師` : ''}，更額外傳了一手實戰身法！`,
              skills: {
                palm: Math.min(16, gain + 2),
                neigong: Math.round(Math.min(14, gain) * 0.6) + 2,
                qinggong: 6,
              },
              fortune: 4,
              fame: 4,
              unlockMartial: true,
              setSect: '青雲武館',
              setSectRank: '學徒',
              setMaster: master,
              setFocus: undefined,
            };
          },
        },
        {
          id: 'secret_heirloom_dagger',
          label: '解下「祖傳短刃」請武師鑑賞刃口淬火手藝，以武藝知己換他傾心授徒',
          hint: '藉祖傳利刃結識武師，免束脩入門並兼修短兵巧勁',
          isSecret: true,
          triggerBadge: '寶物',
          available: (st) => (st.items ?? []).includes('祖傳短刃'),
          resolve: (st) => {
            const master = !st.master ? createMaster('martial_coach') : undefined;
            return {
              text: `遊方武師接過「祖傳短刃」細看半晌，嘆道此乃前輩名匠手筆，當即免去束脩收你入「青雲武館」${master ? `，拜${master.name}為師` : ''}，還另授一套近身短打奇招！`,
              skills: {
                palm: Math.min(15, gain + 1),
                sword: 8,
                qimen: 6,
                neigong: Math.round(Math.min(14, gain) * 0.55),
              },
              comprehension: 3,
              fame: 5,
              unlockMartial: true,
              setSect: '青雲武館',
              setSectRank: '學徒',
              setMaster: master,
              setFocus: undefined,
            };
          },
        },
      ];
    },
  },
  {
    id: 'parent_vendetta',
    title: '昔日仇家登門',
    weight: 22,
    conditions: {
      minAge: 14,
      maxAge: 24,
      requiresParentBg: VENDETTA_PARENT_IDS,
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, VENDETTA_PARENT_IDS)!;
      return `${p.role}${p.info.name}昔年在江湖結下的強敵帶人尋上門來，揚言要清算舊帳。`;
    },
    options: (s) => {
      const p = getParentByBg(s, VENDETTA_PARENT_IDS)!;
      const compFactor = 0.6 + (s.comprehension / 100) * 1.0;
      return [
        {
          id: 'fight',
          label: '挺身迎戰，護住家人',
          hint: '按現有武功硬拚，勝則揚名，敗則重傷',
          resolve: (st) => {
            const win = getTotalMartial(st.skills) + randInt(0, 70) >= 145;
            if (win) {
              return {
                text: '你臨陣爆發，擊退來敵！一番生死搏殺反令你武學大進、聲名鵲起。',
                health: -10,
                skills: {
                  sword: clamp(randInt(6, 12) * compFactor, 5, 18),
                  neigong: 6,
                },
                unlockMartial: true,
                fame: 16,
              };
            }
            return {
              text: `你拼死相抗仍不敵強敵，身受重傷，幸得${p.role}${p.info.name}拼力將你送走。`,
              health: -30,
              silver: -Math.min(st.silver, 120),
              skills: { qinggong: 5 },
              unlockMartial: true,
              addTags: ['背負血仇'],
            };
          },
        },
        {
          id: 'parley_and_stall',
          label: '隻身迎出門外周旋講數，替家人爭取後巷撤離之機',
          hint: '考驗悟性與機緣，成功則化險為夷，否則難免挨上一掌',
          resolve: (st) => {
            const ok = st.comprehension + st.fortune * 0.5 + randInt(0, 35) >= 105;
            if (ok) {
              return {
                text: '你臨危不亂搬出江湖規矩與仇家周旋半個時辰，待家人平安遠走後才從容脫身，連敵首也暗讚你膽識過人。',
                comprehension: 5,
                fame: 10,
                morality: 4,
              };
            }
            return {
              text: '你強撐門面拖住來敵，雖成功護得家人從後門脫險，自己卻硬挨了敵人一記掌風才奪路逃出。',
              health: -16,
              skills: { qinggong: 4 },
              morality: 6,
            };
          },
        },
        {
          id: 'qinggong_escape',
          label: '施展高超輕功帶家人突圍',
          hint: '輕功 >= 50 專屬選項：毫髮無損脫身',
          triggerBadge: '輕功',
          available: (st) => st.skills.qinggong >= 50,
          resolve: () => ({
            text: '你輕功已達登峰造極之境，一聲清嘯帶著家人踏簷飛遁，仇家只能望塵莫及！',
            skills: { qinggong: 6 },
            fame: 8,
          }),
        },
        {
          id: 'neigong_shock_foes',
          label: '暗運雄渾內勁震碎門前青石碑，以深厚修為懾退來敵',
          hint: '內功 >= 28 專屬：先聲奪人逼退仇家，保住家門並揚威',
          triggerBadge: '內功',
          available: (st) => st.skills.neigong >= 28,
          resolve: () => ({
            text: '你聚氣於掌輕按石碑，伴隨低沉轟鳴，半截青石竟應聲龜裂！仇家首領見你年紀輕輕內力已如此驚人，心中忌憚頓生，放下一句場面話便帶人退走。',
            health: -3,
            skills: { neigong: 6, palm: 4 },
            fame: 14,
            unlockMartial: true,
          }),
        },
        {
          id: 'night_evacuation',
          label: '點燃柴堆作疑兵，護著家人連夜棄宅遠遁',
          hint: '損失部分銀兩，換取全家性命無虞',
          isDefault: true,
          resolve: (st) => ({
            text: '你果斷放煙惑敵並攜家連夜棄屋遠遁，雖破了些財，總算保全一家老小。',
            health: -4,
            silver: -Math.min(st.silver, randInt(40, 180)),
            skills: st.martialUnlocked ? { qinggong: 3 } : undefined,
          }),
        },
        {
          id: 'flash_imperial_token',
          label: '冷臉亮出懷中「前朝密令」，喝問對方可擔待得起大內追責',
          hint: '假借朝廷密使威勢，不戰而懾群敵',
          isSecret: true,
          triggerBadge: '寶物',
          available: (st) => (st.items ?? []).includes('前朝密令'),
          resolve: () => ({
            text: '仇家瞥見你掌中金紋密令頓時臉色煞白，誤以為你家暗中投靠了大內秘閣，連忙拱手賠罪並留下壓驚銀兩倉皇撤走！',
            silver: 180,
            fame: 16,
            comprehension: 4,
            fortune: 4,
          }),
        },
      ];
    },
  },
  {
    id: 'sect_open_trial',
    title: '名門開山收徒',
    weight: 10,
    conditions: {
      minAge: 16,
      maxAge: 24,
      requiresSect: false,
      minMorality: -20,
      forbidsTags: ['出家僧人', '門派棄徒'],
      once: true,
    },
    description:
      '名震武林的「天山劍派」十年一度開山收徒，引來四方英豪。是否前去闖關試煉？',
    options: [
      {
        id: 'join',
        label: '前往參加天山劍派試煉',
        hint: '需靠武功、悟性或機緣過關',
        resolve: (st) => {
          const score =
            getTotalMartial(st.skills) * 0.4 +
            st.comprehension * 0.45 +
            st.fortune * 0.35 +
            randInt(0, 25);
          if (score >= 65) {
            const compFactor = 0.65 + (st.comprehension / 100) * 0.85;
            const gain = clamp(randInt(9, 14) * compFactor, 7, 18);
            const master = !st.master ? createMaster('orthodox_elder') : undefined;
            return {
              text: `你在試煉中脫穎而出，正式拜入「天山劍派」${master ? `，拜${master.name}長老為師` : ''}，得傳上乘劍訣與心法！`,
              health: -6,
              skills: { sword: gain, neigong: Math.round(gain * 0.65), qinggong: Math.round(gain * 0.35) },
              unlockMartial: true,
              fame: 14,
              setSect: '天山劍派',
              setSectRank: '外門弟子',
              setMaster: master,
              setFocus: undefined,
            };
          }
          return {
            text: '你在試煉中落敗受創，未能入門，只能黯然下山。',
            health: -14,
            silver: -Math.min(st.silver, 30),
            skills: { sword: 4 },
            unlockMartial: true,
          };
        },
      },
      {
        id: 'duel_outer_disciple',
        label: '不求拜師，僅以散修身份向守關外門弟子討教三招',
        hint: '不受門規束縛，略耗體力切磋劍路與名聲',
        resolve: () => ({
          text: '你報上散修名號與守關弟子拆了三記劍招，雖未入門，卻把天山劍勢的起手訣竅看得真切。',
          health: -6,
          skills: { sword: 6, qinggong: 3 },
          unlockMartial: true,
          fame: 6,
        }),
      },
      {
        id: 'trade_at_mountain_foot',
        label: '趁群雄雲集於山腳茶寮兜售金創藥並探聽各派風聲',
        hint: '不冒受傷風險，穩賺銀兩與江湖見聞',
        isDefault: true,
        resolve: () => ({
          text: '你在山腳擺了三天茶藥攤，既賺得一筆盤纏，也從往來劍客口中聽得不少武林秘聞。',
          silver: 90,
          comprehension: 4,
          fortune: 3,
        }),
      },
      {
        id: 'one_arm_sword_demo',
        label: '單手提劍踏上石階，以獨臂殺伐劍意直面守山長老',
        hint: '身殘志彌堅，以純粹劍意震懾全場',
        isSecret: true,
        available: (st) => st.tags.includes('天生獨臂'),
        resolve: (st) => {
          const master = !st.master ? createMaster('orthodox_elder') : undefined;
          return {
            text: `守山長老見你身負獨臂卻一劍破風、毫無半分破綻，當場拍案驚嘆，免去餘下關卡破格直收為「天山劍派」內門弟子${master ? `，更由${master.name}長老親傳劍訣` : ''}！`,
            skills: { sword: 18, neigong: 10, qinggong: 6 },
            unlockMartial: true,
            fame: 22,
            setSect: '天山劍派',
            setSectRank: '內門弟子',
            setMaster: master,
            setFocus: undefined,
          };
        },
      },
    ],
  },
  {
    id: 'cliff_miracle_cave',
    title: '絕境奇遇',
    weight: (s) =>
      (s.focus === 'martial' || s.focus === 'jianghu' ? 6 : 2) +
      Math.round(Math.pow(s.fortune / 100, 2) * 14),
    conditions: {
      minAge: 16,
      maxAge: 48,
      minFortune: 45,
      once: true,
    },
    description:
      '你在深山迷途失足跌落幽谷，竟發現一處前代奇人遺留的石室，石壁刻滿奧妙內功圖譜，但強練恐有走火入魔之險。',
    options: [
      {
        id: 'study',
        label: '冒險參悟壁上神功',
        hint: '機緣高即可一飛沖天（即使悟性低），否則恐傷經脈',
        resolve: (st) => {
          const success =
            st.fortune >= 65 ||
            st.comprehension >= 65 ||
            Math.random() < (st.fortune + st.comprehension) / 160;
          if (success) {
            const gain = clamp(
              randInt(12, 18) + Math.round(st.fortune * 0.08),
              12,
              24
            );
            return {
              text: '天降鴻福！你竟意外打通任督二脈，悟得石室絕世神功，內功與諸般武學一日千里！',
              health: 10,
              skills: {
                neigong: gain,
                palm: Math.round(gain * 0.45),
                qinggong: Math.round(gain * 0.45),
              },
              unlockMartial: true,
              fame: 12,
              setFocus: undefined,
            };
          }
          return {
            text: '石壁神功過於深奧，你強行運氣導致真氣逆行，吐血重傷，只記下三成皮毛。',
            health: -28,
            skills: { neigong: 10 },
            unlockMartial: true,
            addTags: ['暗傷纏身'],
          };
        },
      },
      {
        id: 'transcribe_and_study_slowly',
        label: '扯下衣襟拓印石壁圖譜，帶出幽谷後再徐徐推演',
        hint: '避開走火入魔之險，穩步增進悟性與內功奇門',
        resolve: () => ({
          text: '你強忍急切，耗費一夜將壁上行氣圖完整拓於衣襟帶出谷外，日後細細拆解，受益匪淺。',
          health: -5,
          comprehension: 7,
          skills: { neigong: 7, qimen: 4 },
          unlockMartial: true,
        }),
      },
      {
        id: 'forage_and_exit',
        label: '戒備石室暗藏機括，專心採集谷底珍稀藥草尋路出谷',
        hint: '安穩補身並變現藥草，全身而退',
        isDefault: true,
        resolve: () => ({
          text: '你不貪圖來歷不明的壁刻秘笈，在幽谷深處採得數株年份極佳的靈草後尋路平安出谷。',
          health: 8,
          silver: 160,
        }),
      },
    ],
  },
  {
    id: 'grand_sword_tournament',
    title: '雲台論劍',
    weight: 22,
    conditions: {
      minAge: 28,
      maxAge: 62,
      martialUnlocked: true,
      minMartial: 180,
      once: true,
    },
    description:
      '武林群雄於雲台峰召開論劍大會，勝者可爭「一代宗師」之名，然高手過招，生死難料。',
    options: [
      {
        id: 'compete',
        label: '登峰論劍，問鼎宗師',
        hint: '整體武功與劍法愈高勝算愈大，極高回報與風險',
        resolve: (st) => {
          const total =
            getTotalMartial(st.skills) +
            st.skills.sword * 0.6 +
            st.comprehension * 0.5 +
            randInt(0, 45);
          if (total >= 320) {
            return {
              text: '你連敗數名成名絕頂高手，技壓群雄！自此江湖共尊你為「一代宗師」！',
              health: -8,
              silver: 500,
              skills: { neigong: 10, sword: 10, palm: 8, qinggong: 8 },
              fame: 40,
            };
          }
          if (total >= 240) {
            return {
              text: '你與絕頂高手激戰百招，雖惜敗半式，卻從中悟出破境契機，名動武林。',
              health: -18,
              skills: { sword: 10, neigong: 8 },
              fame: 22,
            };
          }
          return {
            text: '天下英豪深不可測，你剛上台便遭重創，留下暗傷敗退下山。',
            health: -34,
            skills: { neigong: 4 },
            addTags: ['暗傷纏身'],
          };
        },
      },
      {
        id: 'offstage_spar',
        label: '不逐宗師虛銜，私下邀兩位落敗高手於松林以劍會友',
        hint: '風險遠低於登台死鬥，穩增劍法、名望與見識',
        resolve: () => ({
          text: '你與兩名剛下台的劍客在松林點到為止切磋五十合，互相印證破綻，痛快淋漓。',
          health: -10,
          skills: { sword: 8, neigong: 5 },
          fame: 14,
          comprehension: 4,
        }),
      },
      {
        id: 'analyze_from_crowd',
        label: '隱身觀戰席細拆群雄劍路破綻，默記各派絕學要旨',
        hint: '安然無恙，依悟性吸收高手對決心得',
        isDefault: true,
        resolve: (st) => ({
          text: '你立於人群之中靜觀絕頂高手拆招，將數十家劍意變化一一印記於心。',
          skills: { sword: clamp(Math.round(4 + st.comprehension * 0.06), 4, 9) },
          comprehension: 5,
        }),
      },
      {
        id: 'sword_intent_duel',
        label: '以精純劍意折竹為劍連破三陣，震懾群雄直奪高名',
        hint: '劍法 >= 70 專屬：以劍壓場，穩獲極高名望與雙藝進境',
        triggerBadge: '劍法',
        available: (st) => st.skills.sword >= 70,
        resolve: () => ({
          text: '你隨手折下一枝翠竹登台，劍意一起如秋霜滿峰，連挑三名宿老而竹葉未凋！群雄無不駭然，公認你已窺劍道絕境！',
          health: -6,
          silver: 420,
          skills: { sword: 12, neigong: 7 },
          fame: 32,
          comprehension: 4,
        }),
      },
      {
        id: 'qinggong_aerial_bout',
        label: '踏雲松巔身法飄忽掠陣，以無影快招奪盡全場風采',
        hint: '輕功 >= 55 專屬：險中求巧全身而退，兼進輕功與劍法',
        triggerBadge: '輕功',
        available: (st) => st.skills.qinggong >= 55,
        resolve: () => ({
          text: '你於雲台危崖松梢間縱躍如燕，劍隨身走、只見劍光不見人影，數名勁敵連衣角也摸不到便已認輸！',
          health: -4,
          silver: 300,
          skills: { qinggong: 10, sword: 8 },
          fame: 24,
        }),
      },
      {
        id: 'secret_frost_scabbard',
        label: '拔出「天山寒霜鞘」中長劍一聲清吟，以極寒劍氣壓服全場兵器',
        hint: '寒鐵名鞘溫養劍氣多年，出鞘即令群雄劍鳴折服',
        isSecret: true,
        triggerBadge: '寶物',
        available: (st) => (st.items ?? []).includes('天山寒霜鞘'),
        resolve: () => ({
          text: '長劍離「天山寒霜鞘」三寸，霜氣便已凝結雲台青石！在場十餘名劍客手中佩劍竟同時輕顫低鳴，眾人拱手稱服，奉你為論劍首席！',
          silver: 600,
          skills: { sword: 14, neigong: 8, qinggong: 5 },
          fame: 38,
          comprehension: 5,
        }),
      },
    ],
  },
  {
    id: 'critical_doctor',
    title: '延醫續命',
    weight: 30,
    conditions: {
      minHealth: 1,
      maxHealth: 26,
      minSilver: 150,
      maxAge: 76, // 76 歲後回歸自然衰老，避免無限續命活到 120 歲
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    description:
      '你近來氣血大虧、沉痾纏身。城中名醫願以珍稀參藥替你調理，診金 180 兩（或依囊中所餘盡力施治）。',
    options: [
      {
        id: 'treat',
        label: '破費延醫服藥',
        hint: '大幅回復健康，並有機會祛除暗傷',
        resolve: (st) => {
          const cost = Math.min(st.silver, 180);
          return {
            text: `服下名醫所配大補湯藥後，你元氣漸復，避過一劫。`,
            health: randInt(24, 36),
            silver: -cost,
            removeTags: ['暗傷纏身'],
          };
        },
      },
      {
        id: 'bargain_simple_herbs',
        label: '求郎中只開幾帖平價固本湯藥，省銀配合靜養',
        hint: '花費 60 兩適度回氣，但難以根除舊暗傷',
        resolve: (st) => {
          const cost = Math.min(st.silver, 60);
          return {
            text: '你只抓了幾帖尋常補氣藥材按時煎服，氣色雖緩過不少，體內沉痾仍未徹底拔除。',
            health: randInt(12, 18),
            silver: -cost,
          };
        },
      },
      {
        id: 'self_convalesce',
        label: '婉謝昂貴參藥，閉門運氣靜臥硬熬寒冬',
        hint: '省下銀兩，內功深厚者尚可護脈，否則元氣再損',
        isDefault: true,
        resolve: (st) =>
          st.skills.neigong >= 40
            ? {
                text: '你捨不得破費，閉門以深厚內息護住心脈硬撐過寒冬，雖瘦了一圈，內力反倒凝練幾分。',
                health: -2,
                skills: { neigong: 3 },
              }
            : {
                text: '你捨不得破費，只能強撐病體熬過寒冬，病根愈發沉重。',
                health: -8,
              },
      },
    ],
  },
];
