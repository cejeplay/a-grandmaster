import { clamp, pickFreshText, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 中階五門武學（28–36 門檻）專屬江湖主事件：每門各 2 則，每則含 3 項常規抉擇 + 2 項屬性/經歷觸發 + 1 項寶物秘徑
export const MARTIAL_MID_MAIN_EVENTS: MainEventDef[] = [
  // ==================== 內功（2 則） ====================
  {
    id: 'martial_mid_neigong_cold_pool',
    title: '寒潭調息・真氣衝關',
    weight: 10,
    focusTags: ['martial'],
    conditions: {
      minAge: 18,
      maxAge: 62,
      martialUnlocked: true,
      minSkills: { neigong: 28 },
      once: true,
    },
    description:
      '你尋幽至深山冰瀑之下，見一泓碧藍寒潭終年不凍，潭心石臺隱約透出靈脈寒氣。此時丹田真氣正值半盈未滿之際，若能借極寒之氣淬鍊經脈，或可一舉打通阻塞已久的氣海關竅；但寒毒刺骨，稍有差池便會寒氣侵體。',
    options: [
      {
        id: 'plunge_core_pool',
        label: '寬衣涉入潭心石臺，引極寒水氣入脈強行淬鍊周天',
        hint: '內功與體魄足者收穫極豐，失敗則損耗氣血甚至留下暗傷',
        resolve: (s) => {
          const score = s.skills.neigong + s.health * 0.25 + randInt(0, 18);
          if (score >= 54) {
            return {
              text: '你咬牙承受刺骨寒意，引導丹田真氣與潭水寒流交匯周天。三柱香後百脈豁然一清，體內濁氣隨汗珠蒸騰而出！',
              health: -5,
              skills: { neigong: clamp(randInt(10, 14), 10, 14), qinggong: 3 },
              comprehension: 2,
              removeTags: ['暗傷纏身'],
              addTracks: { martial: 6 },
            };
          }
          return {
            text: '潭心寒氣遠比預料兇猛，你才運功半周便覺四肢僵冷、胸口隱隱作痛，只得狼狽攀岸吐納驅寒。',
            health: -16,
            skills: { neigong: 4 },
            addTags: ['暗傷纏身'],
            addTracks: { martial: 2 },
          };
        },
      },
      {
        id: 'shallow_water_cycle',
        label: '僅於淺灘盤膝浸足，借微涼水意配合吐納穩步提純真氣',
        hint: '進境溫和而不傷經脈，微幅補養氣血並增長內功',
        resolve: () => ({
          text: '你踏入及膝淺水靜坐半日，借清冽水氣收斂浮躁內息，待雙足回暖時丹田真氣已凝實了幾分。',
          health: 3,
          skills: { neigong: 7 },
          addTracks: { martial: 4 },
        }),
      },
      {
        id: 'boil_ginger_meditate',
        label: '在潭畔生起枯枝炭火，一邊飲薑湯護脈一邊對瀑觀氣',
        hint: '以暖護寒穩健調息，兼增氣血、內功與心神',
        isDefault: true,
        resolve: () => ({
          text: '你燃起篝火煮沸山泉薑湯，聽著冰瀑轟鳴默數息律，內息在冷暖交錯間愈發圓融勻稱。',
          health: 6,
          skills: { neigong: 5 },
          comprehension: 2,
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'neigong_reverse_warmth',
        label: '運轉渾厚內勁在胸腹結成暖氣護罩，直入潭底閉氣衝關',
        hint: '內功 >= 36 專屬：內力足以抗衡寒毒，穩妥淬脈大進',
        triggerBadge: '內功',
        available: (s) => s.skills.neigong >= 36,
        resolve: () => ({
          text: '你早已蓄足綿長內息，沉入潭底後周身真氣自成氣罩隔絕寒毒，借水壓逼出十二正經餘滯，收功時神采煥然！',
          health: 4,
          skills: { neigong: 12, palm: 3 },
          fame: 4,
          removeTags: ['暗傷纏身'],
          addTracks: { martial: 7 },
        }),
      },
      {
        id: 'comprehension_water_flow',
        label: '靜觀冰瀑落潭的迴旋水紋，悟出「剛柔並蓄、借寒化柔」行氣法門',
        hint: '悟性 >= 48 專屬：不冒寒毒之險，從水勢領悟高明吐納法門',
        triggerBadge: '悟性',
        available: (s) => s.comprehension >= 48,
        resolve: () => ({
          text: '你凝望潭面漩渦半晌，忽然省悟真氣流轉亦當如水遇石而分、過隙而聚。依法試運一遍，行氣速度竟快了三成！',
          skills: { neigong: 9, qinggong: 4 },
          comprehension: 4,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'secret_snow_lotus_cold_pool',
        label: '取出「千年雪蓮」置於潭面共鳴寒氣，吞服半片靈瓣重塑氣海',
        hint: '千年靈珍與寒潭靈脈共振，大幅精進內功並強健體魄',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('千年雪蓮'),
        resolve: () => ({
          text: '「千年雪蓮」一觸潭水竟綻出淡淡清輝，潭底寒氣頓時化作溫潤靈流湧入四肢百骸！你趁勢打通數處隱脈，氣息悠長倍於往昔。',
          health: 18,
          skills: { neigong: 15, qinggong: 4 },
          fortune: 3,
          removeTags: ['暗傷纏身'],
          addTracks: { martial: 8 },
        }),
      },
    ],
  },
  {
    id: 'martial_mid_neigong_poison_inn',
    title: '客棧暗傷・以氣逼毒',
    weight: 9,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 20,
      maxAge: 64,
      martialUnlocked: true,
      minSkills: { neigong: 35 },
      once: true,
    },
    description:
      '你在官道老客棧歇腳時，鄰桌一名受傷鏢師突然唇色發紫倒地，胸口插著半截淬了碧燐蛇毒的暗鏢。同行小夥計慌了手腳，而鎮上郎中遠在十里之外，眼看劇毒正順心脈蔓延。',
    options: [
      {
        id: 'force_poison_with_neigong',
        label: '封住傷者膻中三穴，貼掌以自身內功強行將碧毒逼出指尖',
        hint: '極考內功火候，救人功德與名望俱高，但反噬風險不小',
        resolve: (s) => {
          const ok = s.skills.neigong + s.comprehension * 0.25 + randInt(0, 15) >= 52;
          if (ok) {
            return {
              text: '你全神貫注將純陽內息渡入對方經脈，硬生生將碧毒沿臂脈逼出三道黑血！鏢師甦醒後叩謝不迭，送上五十兩酬銀並揚名四方。',
              health: -8,
              silver: 50,
              morality: 10,
              fame: 10,
              skills: { neigong: 9 },
              addTracks: { martial: 5, karma: 5 },
            };
          }
          return {
            text: '毒氣極為陰毒狡詐，雖保住鏢師半條性命，你自己卻也吸入少許餘毒，掌心發麻昏沉了一宿。',
            health: -16,
            morality: 6,
            skills: { neigong: 5 },
            addTracks: { martial: 3, karma: 3 },
          };
        },
      },
      {
        id: 'tie_meridian_buy_herbs',
        label: '急點脈門阻緩毒血上衝，再出銀兩托夥計快馬延醫取藥',
        hint: '花費少許銀兩穩妥救人，不損自身元氣並得善名',
        resolve: (s) => {
          const cost = Math.min(s.silver, 40);
          return {
            text: '你果斷點住對方周身大穴延緩毒勢，掏出銀兩請店夥快馬去鎮上抓藥煎服，終在亥時前將人從鬼門關拉回。',
            silver: -cost,
            morality: 7,
            fame: 6,
            skills: { neigong: 4, qimen: 3 },
            addTracks: { karma: 4, martial: 2 },
          };
        },
      },
      {
        id: 'extract_dart_study_venom',
        label: '冷眼先替其拔鏢止血，順手刮取鏢頭毒粉細察藥性與來源',
        hint: '無須冒險耗氣，從毒鏢與手法中窺見江湖門道',
        isDefault: true,
        resolve: () => ({
          text: '你乾脆利落拔出斷鏢替其敷上金瘡藥，餘下生死全看他自身造化；倒是那抹泛藍毒粉的配伍手法讓你暗記在心。',
          skills: { qimen: 5, neigong: 3 },
          morality: -3,
          addTracks: { intrigue: 4, martial: 3 },
        }),
      },
      {
        id: 'tag_medical_precise_detox',
        label: '依平日醫毒心得先刺放淤血再運氣導毒，雙管齊下藥到毒除',
        hint: '印記（通曉醫理／百毒不侵／藥草親體）專屬：零反噬救人兼精進內息',
        triggerBadge: '印記',
        available: (s) =>
          s.tags.includes('通曉醫理') ||
          s.tags.includes('百毒不侵') ||
          s.tags.includes('藥草親體'),
        resolve: () => ({
          text: '你對毒理瞭若指掌，先以銀匕在傷者指尖放血泄壓，再以溫和內勁順脈推導，不出半刻黑血盡消，全堂客商無不拍案稱奇！',
          silver: 70,
          morality: 10,
          fame: 11,
          skills: { neigong: 10 },
          addTracks: { martial: 5, karma: 5 },
        }),
      },
      {
        id: 'morality_selfless_transfer',
        label: '不計較個人損耗，以誠摯護生之念勻息渡氣、寧緩勿急',
        hint: '心性 >= 25 專屬：心靜氣穩救人成功，贏得鏢局敬重與長遠交情',
        triggerBadge: '心性',
        available: (s) => s.morality >= 25,
        resolve: () => ({
          text: '你只念著救人一命勝造七級浮屠，心境澄明反倒令真氣絲毫不紊，穩妥護住傷者心脈直至甦醒。總鏢頭翌日親赴客棧厚禮致謝。',
          health: -4,
          silver: 90,
          morality: 12,
          fame: 10,
          skills: { neigong: 8 },
          addTags: ['俠義肝膽'],
          addTracks: { karma: 6, martial: 4 },
        }),
      },
      {
        id: 'secret_dual_pouch_antidote',
        label: '摸出「雙面藥囊」，先取解毒散壓制碧毒再以毒攻毒逼淨餘孽',
        hint: '醫毒並用奇招，救人同時深刻體悟藥力與真氣相輔之理',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('雙面藥囊'),
        resolve: () => ({
          text: '你打開「雙面藥囊」，將半撮雪蟾粉化水灌入傷者口中，又以一絲反制毒氣引出體內碧燐蛇毒。頃刻間毒消脈平，鏢師驚為天人！',
          silver: 80,
          fame: 12,
          skills: { neigong: 11, qimen: 5 },
          comprehension: 3,
          addTracks: { martial: 6, craft: 4 },
        }),
      },
    ],
  },

  // ==================== 拳掌（2 則） ====================
  {
    id: 'martial_mid_palm_dock_brawl',
    title: '碼頭擂台・鐵掌鎮場',
    weight: 10,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 60,
      martialUnlocked: true,
      minSkills: { palm: 28 },
      once: true,
    },
    description:
      '運河碼頭新立了三家幫會合辦的「八仙桌短打擂」，凡能立於方寸木桌之上擊退守擂莽漢者，可贏彩頭銀兩並為東家護船。臺下苦力與江湖漢子圍得水泄不通，守擂教頭正拍著鐵砂掌叫陣。',
    options: [
      {
        id: 'clash_palms_on_table',
        label: '飛身躍上八仙桌，寸步不挪與那守擂教頭正面對轟掌力',
        hint: '拳掌硬碰硬，勝則揚名獲賞，敗則震傷臟腑',
        resolve: (s) => {
          const ok = s.skills.palm + s.skills.neigong * 0.25 + randInt(0, 18) >= 52;
          if (ok) {
            return {
              text: '方桌在兩人沉猛掌風下吱呀作響！你於第七記對掌時沉肩塌腰、勁透桌腳，硬是將壯漢震退三步落臺，滿場轟然叫好！',
              health: -5,
              silver: 120,
              fame: 12,
              skills: { palm: clamp(randInt(9, 13), 9, 13) },
              addTracks: { martial: 6 },
            };
          }
          return {
            text: '對方常年浸練鐵砂，掌骨硬若生鐵，你連對五掌後虎口裂血，只得翻身躍下八仙桌認輸。',
            health: -14,
            skills: { palm: 5 },
            addTracks: { martial: 3 },
          };
        },
      },
      {
        id: 'clever_footwork_unbalance',
        label: '不拼蠻力，繞著桌角施展靈活粘打卸力把對方引出桌緣',
        hint: '風險較低，磨礪拳掌巧勁與身法配合',
        resolve: () => ({
          text: '你身隨掌走、粘連不斷，趁壯漢一記猛劈落空時順勢一記切掌貼腕送出，教頭踩空滑落桌沿，雖勝得不夠霸氣卻甚見火候。',
          silver: 70,
          fame: 7,
          skills: { palm: 7, qinggong: 4 },
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'watch_and_spar_after',
        label: '在臺下細看數十場短打交鋒，散場後邀苦力好手私下切磋',
        hint: '零風險且省體力，穩健進境拳掌實戰經驗',
        isDefault: true,
        resolve: () => ({
          text: '你在人群外緣揣摩碼頭漢子們貼身發力的門道，散場後又與兩名腳夫切磋數十招，拆解出幾式實戰狠招。',
          skills: { palm: 6 },
          addTracks: { martial: 3, commerce: 2 },
        }),
      },
      {
        id: 'palm_shatter_bravado',
        label: '登臺連出「連環疊浪掌」，以綿密掌影逼得對手喘不過氣',
        hint: '拳掌 >= 36 專屬：招式老辣壓制全場，穩取彩銀與威名',
        triggerBadge: '拳掌',
        available: (s) => s.skills.palm >= 36,
        resolve: () => ({
          text: '你掌影層層疊進，前掌未老後掌已至，一招之間將對手的鐵砂硬功逼得處處受制，十招未滿便拱手讓出擂臺！',
          silver: 160,
          fame: 14,
          skills: { palm: 11, neigong: 3 },
          addTracks: { martial: 7 },
        }),
      },
      {
        id: 'fame_settle_dock_dispute',
        label: '報出江湖名號登臺露一手震懾群雄，順勢調停各幫碼頭分帳紛爭',
        hint: '名望 >= 25 專屬：以武服人、以名壓場，得人脈與謝禮',
        triggerBadge: '名望',
        available: (s) => s.fame >= 25,
        resolve: () => ({
          text: '臺下早已有人認出你的字號，你隨手一掌震熄兩丈外燈籠而不滅燭芯，群雄頓時肅然起敬，邀你居中作保分潤碼頭花紅。',
          silver: 140,
          fame: 10,
          morality: 5,
          skills: { palm: 7 },
          addTags: ['四海人脈'],
          addTracks: { martial: 4, commerce: 5 },
        }),
      },
      {
        id: 'secret_iron_bracer_strike',
        label: '亮出護腕上的「青雲鐵臂環」，借精鋼勁道硬接硬打鎮壓全場',
        hint: '護臂助拳勁倍增，震懾碼頭群雄並精進剛猛掌力',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('青雲鐵臂環'),
        resolve: () => ({
          text: '「青雲鐵臂環」與對手重拳相撞竟發出金石交鳴之聲！精鋼護臂替你化去大半反震並將掌勁聚於一點，三招便將守擂教頭震翻臺下！',
          silver: 180,
          fame: 15,
          skills: { palm: 13, neigong: 4 },
          addTracks: { martial: 7 },
        }),
      },
    ],
  },
  {
    id: 'martial_mid_palm_temple_stele',
    title: '荒廟石碑・掌印印心',
    weight: 9,
    focusTags: ['martial'],
    conditions: {
      minAge: 20,
      maxAge: 64,
      martialUnlocked: true,
      minSkills: { palm: 36 },
      once: true,
    },
    description:
      '你在荒嶺古廟避雨時，拂去正殿神龕後的蛛網，赫然發現一塊青石殘碑上留著七道深淺不一的掌印。印紋邊緣全無崩裂，顯見當年前輩掌勁已達收放自如、陰柔透石之境。',
    options: [
      {
        id: 'test_palm_on_stele',
        label: '以掌覆於最深那道掌印之上，全力吐勁試探石碑內的氣勁殘紋',
        hint: '若能契合殘勁則掌力突飛猛進，否則震傷臂脈',
        resolve: (s) => {
          const ok = s.skills.palm + s.comprehension * 0.3 + randInt(0, 16) >= 60;
          if (ok) {
            return {
              text: '掌心貼合石紋的一瞬，你忽然感應到石碑深處迴盪的暗勁脈絡，借勢反覆吞吐掌力，整條右臂勁道頓覺渾厚通透！',
              health: -4,
              skills: { palm: 12, neigong: 4 },
              comprehension: 3,
              addTracks: { martial: 6 },
            };
          }
          return {
            text: '石碑堅硬如鐵而你求成太急，反震之力順腕骨直撞胸口，令你悶哼退後兩步。',
            health: -14,
            skills: { palm: 5 },
            addTracks: { martial: 3 },
          };
        },
      },
      {
        id: 'rub_stele_with_paper',
        label: '研墨拓下七道掌印的指距與發力角度，逐式比劃拆解奧妙',
        hint: '無傷穩健參悟，兼增拳掌與奇門洞察',
        resolve: () => ({
          text: '你找來廟中殘紙與鍋灰將七枚掌印細細拓下，依掌緣深淺推演出「蓄勁於肘、發勁於掌根」的變換節奏。',
          skills: { palm: 8, qimen: 3 },
          comprehension: 3,
          addTracks: { martial: 5, craft: 2 },
        }),
      },
      {
        id: 'sweep_altar_practice_basics',
        label: '先掃除神龕積塵致敬前賢，再就地踏步演練自身拳架至天明',
        hint: '心境寧定無損耗，養氣血並夯實拳掌根基',
        isDefault: true,
        resolve: () => ({
          text: '你替殘破石碑清去苔蘚雜草，在雨聲中反覆演練基本掌架百遍，出掌之際更見沉穩。',
          health: 4,
          morality: 3,
          skills: { palm: 6, neigong: 2 },
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'sect_lineage_recognition',
        label: '以師門心法比對石碑掌印的換氣脈絡，補全自家掌路破綻',
        hint: '已拜入師門或有師父專屬：觸類旁通，收穫極為紮實',
        triggerBadge: '師門',
        available: (s) => Boolean(s.sect || s.master),
        resolve: () => ({
          text: '你細辨印紋走勢，竟與師門平日所授運勁之法有異曲同工之妙！兩相印證之下，原本滯澀的幾處變招頃刻貫通。',
          skills: { palm: 11, neigong: 5 },
          fame: 5,
          addTracks: { martial: 6 },
        }),
      },
      {
        id: 'comprehension_seven_layers',
        label: '從七道掌印由淺入深的紋理中，領悟「七重暗勁疊發」的發力節拍',
        hint: '悟性 >= 50 專屬：一眼識破透石暗勁奧秘，拳掌與悟性雙升',
        triggerBadge: '悟性',
        available: (s) => s.comprehension >= 50,
        resolve: () => ({
          text: '你看穿這並非一掌所留，而是於同一瞬連疊七道微震暗勁透入石心！連夜試演數十回後，你的掌勁已帶三分穿透透骨之威。',
          skills: { palm: 12, qimen: 4 },
          comprehension: 5,
          addTracks: { martial: 6 },
        }),
      },
      {
        id: 'secret_agarwood_ruler_chant',
        label: '取出「鎮寺沉香尺」輕敲石碑三下，藉沉穩木韻定心凝神參透掌意',
        hint: '古剎法器鎮心除躁，令掌心靈覺大開、內外兼修',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('鎮寺沉香尺'),
        resolve: () => ({
          text: '「鎮寺沉香尺」淡淡幽香在雨夜廟堂散開，將雜念一掃而空。你以尺擬掌、以掌化氣，竟在碑前連悟三招剛柔並濟的絕妙變化！',
          health: 6,
          skills: { palm: 14, neigong: 6 },
          morality: 5,
          comprehension: 4,
          addTracks: { martial: 7 },
        }),
      },
    ],
  },

  // ==================== 劍法（2 則） ====================
  {
    id: 'martial_mid_sword_broken_bridge',
    title: '斷橋論劍・三尺青鋒',
    weight: 10,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 62,
      martialUnlocked: true,
      minSkills: { sword: 28 },
      once: true,
    },
    description:
      '秋風捲葉之際，你在江南殘雪斷橋上遇見一位背負布裹長劍的青衫浪客。他見你腰懸佩劍、步履沉穩，攔在窄橋中央笑邀：「橋寬不過三尺，不如以木枝代劍拆上三十招，看誰先退一步？」',
    options: [
      {
        id: 'accept_bridge_duel',
        label: '折取橋邊枯柳為劍，在窄橋上與青衫客放手搶攻三十招',
        hint: '險橋爭鋒極考劍法火候，勝則大進劍法與名氣',
        resolve: (s) => {
          const ok = s.skills.sword + s.skills.qinggong * 0.2 + randInt(0, 18) >= 52;
          if (ok) {
            return {
              text: '斷橋木欄嘎吱作響，你柳枝挽出三朵劍花點向對方腕門，青衫客橫枝格擋半步退落橋石，哈哈大笑拱手道：「好俊的劍路！」',
              health: -4,
              skills: { sword: clamp(randInt(10, 14), 10, 14), qinggong: 3 },
              fame: 11,
              addTracks: { martial: 6 },
            };
          }
          return {
            text: '橋面濕滑難借力，你一劍遞老被對方順勢帶偏，險些跌入江中，幸好及時收勢躍回岸邊。',
            health: -12,
            skills: { sword: 5 },
            addTracks: { martial: 3 },
          };
        },
      },
      {
        id: 'spar_on_riverbank',
        label: '邀他退至橋頭平地慢拆慢講，逐式拆解彼此劍招破綻',
        hint: '免去墜江風險，與劍客平心切磋、穩長劍法與悟性',
        resolve: () => ({
          text: '青衫客欣然應允。兩人在平沙地上互餵劍招、互相指點半個時辰，彼此都省悟了數處平日未察的轉折之妙。',
          skills: { sword: 8 },
          comprehension: 3,
          fame: 5,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'share_tea_talk_sword',
        label: '謝過切磋雅意，請他往橋畔茶寮溫一壺濁酒談論天下劍派掌故',
        hint: '花少許茶資廣結善緣，兼增人脈、心境與劍道見聞',
        isDefault: true,
        resolve: (s) => {
          const cost = Math.min(s.silver, 20);
          return {
            text: '青衫客收劍隨你入座茶寮，兩人對飲論遍各大劍派源流與名劍軼事，臨別前他還贈你一頁隨手繪下的劍訣心圖。',
            silver: -cost,
            skills: { sword: 6 },
            comprehension: 2,
            fame: 4,
            addTracks: { martial: 3, whimsy: 3 },
          };
        },
      },
      {
        id: 'sword_three_inch_control',
        label: '腳步絲毫不亂，專以近身三寸短劍圈將對方攻勢盡數絞散',
        hint: '劍法 >= 36 專屬：在窄橋地形反而發揮最大劍理優勢',
        triggerBadge: '劍法',
        available: (s) => s.skills.sword >= 36,
        resolve: () => ({
          text: '三尺窄橋反倒成了你的主場！你腕力微沉，每每在間不容髮之際截斷對方劍勢，二十招不到便逼得青衫客收枝嘆服。',
          skills: { sword: 12, neigong: 3 },
          fame: 13,
          silver: 40,
          addTracks: { martial: 7 },
        }),
      },
      {
        id: 'fame_exchange_sword_token',
        label: '自報聲名後以禮相邀切磋，約定日後武林再會共抗外敵',
        hint: '名望 >= 30 專屬：青衫客聞名傾心相交，名利人脈雙收',
        triggerBadge: '名望',
        available: (s) => s.fame >= 30,
        resolve: () => ({
          text: '青衫客聽聞你的字號連忙收起玩心，改以平輩隆重劍禮請教十招，事後不僅奉上三十兩路費相贈，更成了你的江湖助力。',
          silver: 60,
          fame: 10,
          skills: { sword: 9 },
          addTags: ['四海人脈'],
          addTracks: { martial: 5, karma: 3 },
        }),
      },
      {
        id: 'secret_black_iron_sword_resonance',
        label: '解下背後「玄鐵名劍」連鞘輕叩橋欄，重劍低鳴震散漫天秋葉',
        hint: '神兵氣韻攝服劍客，激發對手全力相搏而獲益無窮',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('玄鐵名劍'),
        resolve: () => ({
          text: '「玄鐵名劍」沉雄劍氣一露，青衫客雙目頓時放光，當即拆解出平生最得意的七式殺招請教！你在酣戰之中將神兵沉重與靈巧融為一體，劍法大進！',
          skills: { sword: 15, neigong: 5 },
          fame: 15,
          addTracks: { martial: 8 },
        }),
      },
    ],
  },
  {
    id: 'martial_mid_sword_foundry',
    title: '鑄劍山莊・試鋒辨鐵',
    weight: 9,
    focusTags: ['martial', 'wealth'],
    conditions: {
      minAge: 20,
      maxAge: 64,
      martialUnlocked: true,
      minSkills: { sword: 36 },
      once: true,
    },
    description:
      '名動江南的鑄劍山莊開爐試鋒，廣邀懂劍之士上臺試劈新出爐的三口精鋼長劍與一柄雜鐵怪胚，若能一眼辨出神鋒優劣並試出劍身暗病，莊主願重酬鍛兵心得或贈銀百兩。',
    options: [
      {
        id: 'test_all_blades_forcefully',
        label: '接連提氣試劈青竹與銅柱，藉震腕手感分辨四口兵刃鋼火',
        hint: '高強度試劍考驗劍法與臂力，成功賞銀並精進劍道',
        resolve: (s) => {
          const ok = s.skills.sword + s.comprehension * 0.25 + randInt(0, 16) >= 58;
          if (ok) {
            return {
              text: '你連揮四劍，聽聲辨顫後準確點出第二口長劍脊背微夾砂眼！老莊主撫鬚驚嘆，當場奉上百兩酬金並請你入爐房觀火。',
              health: -3,
              silver: 110,
              fame: 9,
              skills: { sword: 10, qimen: 3 },
              addTracks: { martial: 5, craft: 4 },
            };
          }
          return {
            text: '那柄雜鐵怪胚暗藏反震暗力，你全力一劈反倒震麻了右手虎口，未能看穿全數玄機。',
            health: -10,
            skills: { sword: 5 },
            addTracks: { martial: 3 },
          };
        },
      },
      {
        id: 'tap_blades_observe_grain',
        label: '不急著揮劈，輕彈劍脊聽嗡鳴之音並細看淬火雲紋',
        hint: '穩健辨鐵兼長悟性與奇門鍛造知識',
        resolve: () => ({
          text: '你以指節輕叩劍身聽音辨質，點破其中兩口劍的淬火火候差異，山莊大匠對你的眼力讚不絕口。',
          silver: 60,
          skills: { sword: 7, qimen: 4 },
          comprehension: 3,
          addTracks: { craft: 4, martial: 4 },
        }),
      },
      {
        id: 'ask_smith_maintenance',
        label: '謙遜向老鑄匠請教養劍、磨鋒與辨認斷口鋼質的門道',
        hint: '零風險增廣鍛兵識見，並得山莊小禮',
        isDefault: true,
        resolve: () => ({
          text: '老鑄匠見你態度誠懇，傾囊相授辨鋼磨鋒與卸力護刃之法，臨行還贈了一包上等磨劍青石粉。',
          silver: 30,
          skills: { sword: 6 },
          comprehension: 2,
          addTracks: { craft: 3, martial: 3 },
        }),
      },
      {
        id: 'silver_commission_custom_edge',
        label: '豪擲 180 兩請山莊大匠照你平日出劍慣勢重開劍槽與配重',
        hint: '銀兩 >= 180 專屬：量身打造趁手利鋒，劍法與名望兼增',
        triggerBadge: '銀兩',
        available: (s) => s.silver >= 180,
        resolve: () => ({
          text: '重賞之下大匠親自操錘替你重校劍身重心與開鋒角度！長劍入手如臂使指，出劍速度平白快了兩分！',
          silver: -180,
          skills: { sword: 13, qimen: 3 },
          fame: 8,
          addTracks: { martial: 6, commerce: 4 },
        }),
      },
      {
        id: 'tag_innate_sword_sense',
        label: '閉目持劍一揮，憑天生靈覺指出那柄不起眼雜鐵怪胚實為寒鐵靈胎',
        hint: '印記（天生劍心／心靈手巧／財緣亨通）專屬：獨具慧眼獲山莊厚贈',
        triggerBadge: '印記',
        available: (s) =>
          s.tags.includes('天生劍心') ||
          s.tags.includes('心靈手巧') ||
          s.tags.includes('財緣亨通'),
        resolve: () => ({
          text: '眾人皆嗤笑那口黑漆怪胚粗陋不堪，唯獨你聽出劍胎內隱隱龍吟！莊主大喜認你作知音，奉上重謝並任你在山莊練劍三日。',
          silver: 150,
          fame: 12,
          skills: { sword: 12 },
          comprehension: 3,
          addTracks: { martial: 6, craft: 5 },
        }),
      },
      {
        id: 'secret_broken_sword_reforge_insight',
        label: '亮出隨身「無主斷劍」請老莊主鑑定斷口，揭開昔日名匠鑄劍秘法',
        hint: '斷劍暗藏古法鍛紋，得見失傳劍路並大幅提升劍法',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('無主斷劍'),
        resolve: () => ({
          text: '老莊主捧著「無主斷劍」燈下端詳半夜，竟從斷口折疊鍛紋辨出失傳百年的「九疊連環鋼」古法！莊主以重金拓圖留念，並為你親手校直手邊劍勢破綻。',
          silver: 130,
          fame: 11,
          skills: { sword: 14, qimen: 5 },
          comprehension: 4,
          addTracks: { martial: 7, craft: 5 },
        }),
      },
    ],
  },

  // ==================== 輕功（2 則） ====================
  {
    id: 'martial_mid_qinggong_night_chase',
    title: '飛簷追賊・月下逐影',
    weight: 10,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 17,
      maxAge: 58,
      martialUnlocked: true,
      minSkills: { qinggong: 28 },
      once: true,
    },
    description:
      '三更鼓響，城南當鋪忽傳銅鑼急鳴！一道黑影夾著錦盒自高牆翻出，腳尖點過青瓦如狸貓竄向城外荒林。你恰好路經巷口，見那飛賊身法詭譎，正待施展輕功追截。',
    options: [
      {
        id: 'rooftop_sprint_intercept',
        label: '提氣拔身躍上屋脊，踏瓦緊咬黑影不放直到荒林截住去路',
        hint: '考驗輕功底蘊，追上可奪回贓物獲賞與俠名，失足則摔傷',
        resolve: (s) => {
          const ok = s.skills.qinggong + s.skills.neigong * 0.2 + randInt(0, 18) >= 50;
          if (ok) {
            return {
              text: '你在高低錯落的飛簷間連換七次氣，終在城門外老槐樹頂凌空截下黑影！錦盒物歸原主，當鋪掌櫃雙手奉上百兩謝銀！',
              health: -4,
              silver: 100,
              morality: 8,
              fame: 10,
              skills: { qinggong: clamp(randInt(10, 14), 10, 14) },
              addTracks: { martial: 6, karma: 3 },
            };
          }
          return {
            text: '黑影對屋巷熟門熟路，轉過兩條暗弄便甩開了你，你不慎踩滑一塊鬆瓦扭傷腳踝，只得先行包紮。',
            health: -13,
            skills: { qinggong: 5 },
            addTracks: { martial: 3 },
          };
        },
      },
      {
        id: 'track_footprints_cut_corner',
        label: '不盲目跟飛屋頂，辨清風向沿直巷抄近道在城壕口堵截',
        hint: '風險極低，兼具輕功追擊與奇門路徑推算',
        resolve: () => ({
          text: '你穿巷抄近路提前堵在城壕獨木橋頭，雖讓賊人棄盒跳水逃脫，卻也穩穩保住了錦盒並鍛鍊了奔襲氣息。',
          silver: 60,
          morality: 6,
          fame: 6,
          skills: { qinggong: 7, qimen: 3 },
          addTracks: { martial: 4, intrigue: 2 },
        }),
      },
      {
        id: 'study_roof_marks_report',
        label: '勘察牆頭瓦片踩痕與落點步距，再通知巡夜更夫依跡追查',
        hint: '零損傷穩健收穫，拆解夜行飛簷的發力訣竅',
        isDefault: true,
        resolve: () => ({
          text: '你順手扶住受驚的更夫並指明賊人遁逃方向，事後細察瓦面淺淺足印，對「借瓦卸重」之法頗有體悟。',
          morality: 4,
          skills: { qinggong: 6 },
          comprehension: 2,
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'qinggong_catch_midair',
        label: '一氣連踏三面高牆借力凌空，反超賊人於半空一掌擒下',
        hint: '輕功 >= 36 專屬：身法快逾疾風，穩捉賊人並大長名聲',
        triggerBadge: '輕功',
        available: (s) => s.skills.qinggong >= 36,
        resolve: () => ({
          text: '你深吸一口清氣，足點垂楊直上三丈反撲賊人前方！黑影驚駭失色尚未落地便被你順勢扣住肩井穴，全街百姓皆讚神行！',
          silver: 130,
          morality: 9,
          fame: 13,
          skills: { qinggong: 12, palm: 3 },
          addTracks: { martial: 7 },
        }),
      },
      {
        id: 'sect_night_watch_signal',
        label: '吹響師門或江湖暗哨號角通知同道封鎖街口，合圍捉拿宵小',
        hint: '已拜入師門或有師父專屬：裡應外合零風險建功',
        triggerBadge: '師門',
        available: (s) => Boolean(s.sect || s.master),
        resolve: () => ({
          text: '你一面輕功尾隨，一面吹出暗哨呼應附近同道堵截前街，飛賊前無去路束手就擒，失主重禮酬謝並盛讚你行事老練。',
          silver: 95,
          fame: 10,
          morality: 7,
          skills: { qinggong: 8 },
          addTracks: { martial: 4, karma: 4 },
        }),
      },
      {
        id: 'secret_constable_badge_intercept',
        label: '掏出「血鏽捕快牌」震聲喝止巡夜兵丁讓路，借官道驛馬與暗哨聯手追兇',
        hint: '昔日舊牌威懾街坊與夜巡，順手破獲連環積案獲厚賞',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('血鏽捕快牌'),
        resolve: () => ({
          text: '巡夜班頭一見「血鏽捕快牌」立刻率眾封死四門！你飛簷將賊人逼入死巷，更從錦盒夾層搜出積案贓銀清單，官府與失主雙雙重賞！',
          silver: 170,
          fame: 12,
          skills: { qinggong: 12, qimen: 4 },
          addTracks: { intrigue: 5, martial: 6 },
        }),
      },
    ],
  },
  {
    id: 'martial_mid_qinggong_cliff_herb',
    title: '危崖採藥・踏雲借力',
    weight: 9,
    focusTags: ['martial'],
    conditions: {
      minAge: 19,
      maxAge: 62,
      martialUnlocked: true,
      minSkills: { qinggong: 35 },
      once: true,
    },
    description:
      '晨霧未散的千仞峭壁半腰處，一株色澤金紫的野生靈芝正長在無處落腳的凸岩隙縫中。山風獵獵吹得衣袂作響，山腰底下便是白茫茫深澗。',
    options: [
      {
        id: 'leap_across_cliff_face',
        label: '不繫麻繩，憑純熟輕功壁虎遊牆般連點數塊岩凸飛身採芝',
        hint: '極大提升輕功與體魄，失足則受重創',
        resolve: (s) => {
          const ok = s.skills.qinggong + s.fortune * 0.2 + randInt(0, 18) >= 56;
          if (ok) {
            return {
              text: '你在雲霧間連換七個微不可察的落足點，摘得金芝後借一株斜生老松蕩回崖頂，自覺身輕如羽！',
              health: 10,
              silver: 90,
              skills: { qinggong: 12, neigong: 3 },
              addTracks: { martial: 6 },
            };
          }
          return {
            text: '山風驟變吹落碎石，你雖勉強攀住老藤保命，手臂與膝蓋卻被崖石刮得血跡斑斑。',
            health: -18,
            skills: { qinggong: 5 },
            addTracks: { martial: 3 },
          };
        },
      },
      {
        id: 'rope_assisted_vault',
        label: '以麻繩繫腰穩住下盤，藉岩壁反彈練習懸空轉身與輕盈點踏',
        hint: '兼顧安全與修煉，採得少許藥草賣錢並精進身法',
        resolve: () => ({
          text: '有麻繩托底後你膽大心細，在半空反覆練習凌空折轉之法，雖只採得幾株尋常石斛，身法卻靈巧了許多。',
          health: 3,
          silver: 45,
          skills: { qinggong: 8 },
          addTracks: { martial: 4 },
        }),
      },
      {
        id: 'observe_mountain_eagles',
        label: '放棄涉險採藥，靜坐崖頂觀察蒼鷹乘風盤旋的借氣之勢',
        hint: '零風險兼顧養生、悟性與身法領悟',
        isDefault: true,
        resolve: () => ({
          text: '你看著山鷹順上升氣流無須拍翅便直上雲霄，心中忽然明瞭「迎風借勢」的輕功妙諦。',
          health: 5,
          skills: { qinggong: 6 },
          comprehension: 3,
          addTracks: { martial: 3, whimsy: 2 },
        }),
      },
      {
        id: 'fortune_hidden_ledge_herbs',
        label: '順著岩縫山羊踏過的極窄暗徑側身滑行，意外尋得一窩整株靈芝',
        hint: '機緣 >= 48 專屬：化險為夷採得珍藥，體魄財運雙收',
        triggerBadge: '機緣',
        available: (s) => s.fortune >= 48,
        resolve: () => ({
          text: '山風吹開蔓藤，竟露出前人採藥鑿下的半尺暗階！你踏階輕躍而至，採得整株百年金芝外加數味罕見奇草。',
          health: 12,
          silver: 140,
          fortune: 3,
          skills: { qinggong: 10 },
          addTracks: { martial: 5, commerce: 3 },
        }),
      },
      {
        id: 'morality_rescue_trapped_medic',
        label: '忽聞下方傳來求救聲，飛身垂降先將失足受困的老採藥人背上崖頂',
        hint: '心性 >= 20 專屬：捨藥救人反獲藥農相贈珍藏藥方與謝禮',
        triggerBadge: '心性',
        available: (s) => s.morality >= 20,
        resolve: () => ({
          text: '你顧不得金芝便沿壁躍下，於深澗半腰背起摔傷腳踝的老藥農穩穩登頂。老人感動之餘不僅分你半籃山藥，更傳授辨識毒瘴山草的口訣。',
          health: 4,
          morality: 10,
          fame: 8,
          skills: { qinggong: 9, neigong: 3 },
          addTags: ['通曉醫理'],
          addTracks: { karma: 6, martial: 4 },
        }),
      },
      {
        id: 'secret_bamboo_staff_vault',
        label: '手執「九節青竹杖」點石撐崖，借翠竹回彈之力騰空掠至岩隙採藥',
        hint: '短杖如臂延伸，輕鬆借力往返絕壁如履平地',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('九節青竹杖'),
        resolve: () => ({
          text: '「九節青竹杖」韌性驚人！你於無處著足的絕壁連點三杖，竹身彎如滿月將你彈向凸岩，從容摘下金芝並順帶練成一式淩空折躍！',
          health: 14,
          silver: 120,
          skills: { qinggong: 14, qimen: 4 },
          addTracks: { martial: 7 },
        }),
      },
    ],
  },

  // ==================== 奇門（2 則） ====================
  {
    id: 'martial_mid_qimen_tomb_array',
    title: '古墓機關・八門解陣',
    weight: 10,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 62,
      martialUnlocked: true,
      minSkills: { qimen: 28 },
      once: true,
    },
    description:
      '山洪沖塌荒山一角，露出一座覆滿青苔的漢代石室古墓。墓門石盤刻著八門八卦銅齒，縫隙裡還隱約見得淬油連環弩箭的機括反光。幾名盜墓漢子在外圍焦躁打轉，束手無策。',
    options: [
      {
        id: 'crack_eight_gate_lock',
        label: '斥退閒雜人等，獨自以竹籤探入齒輪縫隙強解八門連環鎖',
        hint: '高回報奇門試煉，解開可得古墓秘銀與奇門大進，失手則觸發流矢',
        resolve: (s) => {
          const ok = s.skills.qimen + s.comprehension * 0.3 + randInt(0, 18) >= 54;
          if (ok) {
            return {
              text: '你耳貼石門細辨機簧咬合聲，連撥「休、生、開」三枚暗齒，石門轟然開啟！裡頭留下一箱前人遺留的銅錢與機關殘卷。',
              silver: 150,
              skills: { qimen: clamp(randInt(10, 14), 10, 14) },
              comprehension: 3,
              addTracks: { martial: 5, craft: 5 },
            };
          }
          return {
            text: '銅盤最後一齒咬死彈回，兩支短弩貼著肩頭擦過！你雖及時滾身避開要害，肩膀仍掛了彩。',
            health: -15,
            skills: { qimen: 5 },
            addTracks: { martial: 3, craft: 2 },
          };
        },
      },
      {
        id: 'jam_mechanism_inspect_outer',
        label: '先用木楔卡死弩箭發射口，只在外廳拆解銅鎖構造而不深涉險境',
        hint: '穩妥拆機安全無虞，收穫奇門經驗與少許陪葬碎銀',
        resolve: () => ({
          text: '你謹慎塞死暗箭孔道後再緩緩撥動銅盤，雖未能打開內室主門，卻把整套反扣機括的巧妙結構摸得清清楚楚。',
          silver: 65,
          skills: { qimen: 8 },
          comprehension: 2,
          addTracks: { craft: 4, martial: 3 },
        }),
      },
      {
        id: 'seal_tomb_warn_villagers',
        label: '將石盤圖樣默記於心後搬石掩住墓口，免得無知山民誤觸毒箭喪命',
        hint: '護生積善無傷收穫，兼修奇門推演與心性',
        isDefault: true,
        resolve: () => ({
          text: '你趕走貪財的盜墓客並用巨石封回外道，歸途中腦海反覆推演那座八門銅盤的走位，竟也悟透幾分奇門變化。',
          morality: 7,
          fame: 5,
          skills: { qimen: 6 },
          addTracks: { karma: 4, martial: 3 },
        }),
      },
      {
        id: 'qimen_disable_eight_traps',
        label: '一眼看穿「死門借生」的雙重反鎖，反手卸下連弩機簧並取走秘藏',
        hint: '奇門 >= 36 專屬：熟諳古機關佈局，從容取寶兼得奇門妙訣',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 36,
        resolve: () => ({
          text: '你輕笑一聲，反著八卦方位先鬆開「死門」暗栓再推「開門」，整座連環弩機應聲散架！你從容帶走石案上的銀錠與機關手稿。',
          silver: 180,
          skills: { qimen: 12, qinggong: 3 },
          fame: 7,
          addTracks: { craft: 6, martial: 5 },
        }),
      },
      {
        id: 'fortune_hidden_vent_shaft',
        label: '循著山壁吹出的微弱穿堂風，發現直通耳室的天然通風石隙',
        hint: '機緣 >= 50 專屬：完全繞開正面機關，輕鬆收穫古室遺珍',
        triggerBadge: '機緣',
        available: (s) => s.fortune >= 50,
        resolve: () => ({
          text: '山風在枯草間吹出哨音，竟讓你找到一條直通墓室側廳的舊盜洞！你不費吹灰之力避開全部機括，拾得散落古錢與銅製指南魚。',
          silver: 160,
          fortune: 3,
          skills: { qimen: 9 },
          addTracks: { martial: 4, commerce: 4 },
        }),
      },
      {
        id: 'secret_ancient_jade_key',
        label: '取出「無名古玉」嵌入石盤正中的八角凹槽，竟與前朝機括嚴絲合縫',
        hint: '古玉本就是開啟同源密室之鑰，直得塵封密藏與奇門傳承',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('無名古玉'),
        resolve: () => ({
          text: '「無名古玉」剛嵌進石槽，八門銅齒竟無聲自轉，將整扇暗室機關徹底鎖死！石案內除了二百兩古銀錠，更刻有一幅精妙絕倫的「九宮移步圖」！',
          silver: 200,
          fame: 9,
          skills: { qimen: 14, qinggong: 5 },
          comprehension: 4,
          addTracks: { martial: 6, craft: 6 },
        }),
      },
    ],
  },
  {
    id: 'martial_mid_qimen_hidden_darts',
    title: '暗巷飛蝗・巧手拆招',
    weight: 9,
    focusTags: ['martial'],
    conditions: {
      minAge: 19,
      maxAge: 62,
      martialUnlocked: true,
      minSkills: { qimen: 35 },
      once: true,
    },
    description:
      '夜幕低垂的長巷兩側高牆忽傳機括彈響，一名黑道暗器好手疑你壞他好事，在屋瓦陰影裡連發「飛蝗奪命針」與無聲透骨釘封鎖退路，暗器破風聲細如蚊鳴！',
    options: [
      {
        id: 'catch_and_return_darts',
        label: '聽風辨位伸手抄截飛來鐵針，借來勢反手原路打回牆頭',
        hint: '極險極快之舉，成則重創伏兵並精進暗器奇門，失手則中針受傷',
        resolve: (s) => {
          const ok = s.skills.qimen + s.skills.qinggong * 0.25 + randInt(0, 18) >= 58;
          if (ok) {
            return {
              text: '「叮叮」數聲脆響！你兩指夾住三枚透骨釘順勢抖腕甩出，牆頭傳來一聲悶哼與瓦片碎響，伏兵倉皇棄匣遁逃！',
              health: -3,
              silver: 80,
              fame: 10,
              skills: { qimen: 12, neigong: 3 },
              addTracks: { martial: 6, intrigue: 3 },
            };
          }
          return {
            text: '黑夜暗器角度極刁，你雖拍落大半飛針，左臂仍被一枚冷釘擦出血口，只得邊戰邊退衝出長巷。',
            health: -15,
            skills: { qimen: 6 },
            addTracks: { martial: 3 },
          };
        },
      },
      {
        id: 'deflect_with_coat_evade',
        label: '解下外袍抖圓護住周身要害，貼牆角疾退同時記下暗器來向',
        hint: '以柔卸剛最為穩妥，微增奇門與輕功身法',
        resolve: () => ({
          text: '你將青布外袍舞得滴水不漏，借布帛韌性捲落七八枚毒針後貼牆閃出巷口，將對方連發節奏摸得一清二楚。',
          skills: { qimen: 8, qinggong: 4 },
          addTracks: { martial: 4, intrigue: 2 },
        }),
      },
      {
        id: 'dive_cellar_collect_specimens',
        label: '閃身滾入街邊茶鋪門廊避開急雨般的飛蝗，天亮後撿回殘針細細研究',
        hint: '避實擊虛毫髮無傷，從繳獲暗器中增長奇門見識',
        isDefault: true,
        resolve: () => ({
          text: '你果斷避入厚實木門之後躲過首輪驟射，伏兵一擊不中早已遠遁。你從門板上拔下數枚奇形鐵釘，琢磨出其開槽破風之理。',
          skills: { qimen: 6 },
          comprehension: 2,
          addTracks: { martial: 3, craft: 2 },
        }),
      },
      {
        id: 'qimen_shatter_hidden_spring',
        label: '一聽彈簧異響便知對方機匣死穴，摸黑擲出銅錢震卡其暗器彈道',
        hint: '奇門 >= 42 專屬：以精準奇門手法反制暗算，無傷奪取遺留銀袋',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 42,
        resolve: () => ({
          text: '你耳力過人，辨清屋脊伏兵換匣的半息空檔，連續三枚銅錢如連珠射出正中機括簧口！伏兵機匣卡死驚慌跌下屋瓦，留下盤纏狼狽逃命。',
          silver: 110,
          fame: 11,
          skills: { qimen: 12 },
          addTags: ['心靈手巧'],
          addTracks: { martial: 6, intrigue: 4 },
        }),
      },
      {
        id: 'silver_hire_night_shadows',
        label: '大喝一聲拋出 150 兩銀票喊話暗樁，反手重金收買街尾放風黑道反咬伏兵',
        hint: '銀兩 >= 150 專屬：破財消災兼以銀禦敵，扭轉暗巷殺局',
        triggerBadge: '銀兩',
        available: (s) => s.silver >= 150,
        resolve: () => ({
          text: '銀票漫天飄散之際，原本替刺客把風的兩名地頭蛇立刻倒戈喝破伏兵藏身處！刺客見勢不妙急遁，地頭蛇還乖乖獻上刺客行蹤情報。',
          silver: -150,
          fame: 8,
          skills: { qimen: 8 },
          addTags: ['市井油滑'],
          addTracks: { intrigue: 6, commerce: 4 },
        }),
      },
      {
        id: 'secret_thousand_craft_counter',
        label: '亮出袖中「千機暗器」連發反壓，在漆黑長巷展開一場針鋒相對的機簧對決',
        hint: '以彼之道還施彼身，壓制暗器名家並奪得精巧手法心得',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('千機暗器'),
        resolve: () => ({
          text: '「千機暗器」機簧清響破空！數道更細、更快、變向更詭的精鋼針雨後發先至，反將牆頭伏兵逼得手忙腳亂墜巷求饒！你收下其獨門發針手冊，奇門火候大進！',
          silver: 130,
          fame: 13,
          skills: { qimen: 15, qinggong: 4 },
          addTracks: { martial: 7, craft: 5 },
        }),
      },
    ],
  },
];

// 5 大細分武功中階專屬「次要插曲」（門檻 >= 25、冷卻 8 年、單世最多觸發 2 次）
export const MARTIAL_MID_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_mid_neigong_pulse',
    title: '內功靈犀',
    triggerLabel: '內功 ≥ 25',
    weight: 14,
    conditions: {
      minAge: 16,
      martialUnlocked: true,
      minSkills: { neigong: 25 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '入冬夜宿破廟時風雪刺骨，你默運丹田暖流周天行走，竟覺寒意全消、四肢溫煦如春。',
        '晨起面對朝陽吐納半個時辰，只聽腹內微微鳴響，平日滯澀的一段經脈悄然豁達幾分。',
      ]),
      skills: { neigong: randInt(2, 4) },
      health: 3,
      addTracks: { martial: 2 },
    }),
  },
  {
    id: 'minor_mid_palm_sparring',
    title: '市井護短',
    triggerLabel: '拳掌 ≥ 25',
    weight: 14,
    conditions: {
      minAge: 16,
      martialUnlocked: true,
      minSkills: { palm: 25 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '集市上有地痞強搶賣菜老婦籮筐，你上前半步以一記貼身推掌將潑皮卸力震退丈外，博得街坊滿堂彩。',
        '酒館醉漢借酒發瘋砸桌鬧事，你反手兩記拍肩拿腕將人輕描淡寫制在長凳上，掌櫃連忙奉上一壺好茶致謝。',
      ]),
      skills: { palm: randInt(2, 4) },
      morality: 3,
      fame: 3,
      addTracks: { martial: 2 },
    }),
  },
  {
    id: 'minor_mid_sword_sharpen',
    title: '雨夜試劍',
    triggerLabel: '劍法 ≥ 25',
    weight: 14,
    conditions: {
      minAge: 16,
      martialUnlocked: true,
      minSkills: { sword: 25 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '暮雨霏霏之際你在廊下持劍演練截雨之法，一劍揮出竟將簷角滴落的水珠斷成兩半，劍勢更見凝練。',
        '燈下以青布細細擦拭佩劍血槽時，你忽然領會收劍回鞘的半寸蓄力訣竅，翌日晨練果然快了一線。',
      ]),
      skills: { sword: randInt(2, 4) },
      comprehension: 1,
      addTracks: { martial: 2 },
    }),
  },
  {
    id: 'minor_mid_qinggong_crossing',
    title: '踏水過渡',
    triggerLabel: '輕功 ≥ 25',
    weight: 14,
    conditions: {
      minAge: 16,
      martialUnlocked: true,
      minSkills: { qinggong: 25 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '渡口渡船恰好離岸兩丈，你提氣連點水面浮樁兩記便穩穩落在船尾，引得滿船乘客驚呼連連。',
        '林間趕路遇到山洪斷橋，你借著岸邊垂柳柔韌枝條一蕩越過急流，衣鞋竟連半點泥漬也無。',
      ]),
      skills: { qinggong: randInt(2, 4) },
      fame: 2,
      addTracks: { martial: 2 },
    }),
  },
  {
    id: 'minor_mid_qimen_lockpick',
    title: '拆鎖聽簧',
    triggerLabel: '奇門 ≥ 25',
    weight: 14,
    conditions: {
      minAge: 16,
      martialUnlocked: true,
      minSkills: { qimen: 25 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '客棧掌櫃不慎遺失賬櫃黃銅鑰匙，你隨手取兩根竹籤聽簧挑開暗扣，掌櫃驚奇之餘免了你兩日房錢。',
        '古玩攤主擺出一只無人解開的九連環魯班木匣，你端詳半晌連撥暗銷應聲而開，攤主佩服得送上十兩彩頭。',
      ]),
      skills: { qimen: randInt(2, 4) },
      silver: 12,
      addTracks: { martial: 2, craft: 1 },
    }),
  },
];
