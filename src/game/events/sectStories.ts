import { createMaster } from './masters';
import { getInitialSectRank, getNextSectRank } from './sectRanks';
import type { GameState, MainEventDef, MasterBackgroundId } from '../types';

function grantItemIfMissing(state: GameState, item: string): string[] {
  return (state.items ?? []).includes(item) ? [] : [item];
}

function getSectForMasterBg(bg: MasterBackgroundId, gender: string): string {
  switch (bg) {
    case 'sword_maniac':
    case 'orthodox_elder':
      return '天山劍派';
    case 'beggar_elder':
      return '竹杖幫';
    case 'martial_coach':
    case 'wandering_drunk':
      return '青雲武館';
    case 'demon_lord':
    case 'poison_hermit':
      return '玄陰教';
    case 'zen_abbot':
      return gender === '女' ? '清淨庵' : '般若寺';
  }
}

function getMonasticJoinTags(sect: string): string[] {
  if (sect === '般若寺') return ['出家僧人', '般若寺弟子'];
  if (sect === '清淨庵') return ['出家僧人', '清淨庵弟子'];
  if (sect === '竹杖幫') return ['竹杖幫弟子'];
  return [];
}

// ============================================================
// Part 1: 六大門派專屬故事（每派 2 篇，共 12 篇）
// ============================================================
export const SECT_STORY_MAIN_EVENTS: MainEventDef[] = [
  // 1. 天山劍派 (1/2)
  {
    id: 'sect_story_tianshan_ice_trial',
    title: '雪嶺試劍・寒峰問道',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['天山劍派'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '朔風捲雪，你奉命巡視天山北壁千丈懸崖，卻見一名性情孤傲的同門師兄正於冰脊獨練險招。他見你走近，忽然長劍出鞘三寸，邀你在寒風裂谷間拆招問劍，以定彼此誰才有資格領走今年寒潭玉髓的配額。',
    options: [
      {
        id: 'duel_on_ice_ridge',
        label: '拔劍應戰，在結霜崖脊與師兄堂堂正正拆招三十回合',
        hint: '略耗氣血，大幅錘鍊劍法與輕功並得玉髓滋養',
        resolve: () => ({
          text: '冰風割面如刀，你踩穩霜脊連出七記天山斜挑，逼得師兄收劍抱拳認輸！你如約分出一半寒潭玉髓與他同修，師兄弟反倒結下深厚劍誼。',
          health: -6,
          skills: { sword: 10, qinggong: 6, neigong: 4 },
          fame: 6,
          addTracks: { martial: 4 },
        }),
      },
      {
        id: 'compare_sword_forms_calmly',
        label: '以木枝代劍點到為止，邀師兄至避風石洞共論劍路破綻',
        hint: '免於雪崖涉險，穩健精進劍理與悟性',
        isDefault: true,
        resolve: () => ({
          text: '你收起兵刃，拾起一段枯松枝細細拆解寒峰劍訣的換氣轉折。師兄沉吟良久收劍入鞘，坦言受教良多，各自安心歸山。',
          health: 2,
          skills: { sword: 6, neigong: 4 },
          comprehension: 5,
          morality: 4,
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'yield_quota_patrol_cliff',
        label: '讓出玉髓配額，獨自沿更險峻的外嶺冰縫多巡一輪山門',
        hint: '不爭門內資源，苦練身法與耐寒內息',
        resolve: () => ({
          text: '你笑著推辭比試，轉身沿百丈冰縫巡哨至暮色四合。寒氣逼體反而催動真氣周天運轉，輕功與耐力大有進益。',
          health: -3,
          skills: { qinggong: 8, neigong: 6 },
          morality: 6,
          fame: 3,
          addTracks: { martial: 3, karma: 2 },
        }),
      },
      {
        id: 'tianshan_sword_resonance',
        label: '長劍未拔先震出一縷清越劍鳴，借崖壁回聲壓住師兄起手劍勢',
        hint: '憑深厚劍法修為先聲奪人，不傷分毫而勝',
        triggerBadge: '劍法',
        available: (s) => s.skills.sword >= 26,
        resolve: () => ({
          text: '你手指輕彈劍脊，劍氣激盪雪壁發出龍吟清響，硬生生截斷師兄三成劍意！他當即收劍服輸，還將手抄的《寒峰劍評》雙手奉上。',
          skills: { sword: 12, neigong: 6 },
          comprehension: 4,
          fame: 8,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'tianshan_cliff_step',
        label: '踏雪無痕般掠上丈外倒掛冰錐，凌空折回點中師兄劍格',
        hint: '絕佳輕功在絕壁間佔盡地利，令同門心服口服',
        triggerBadge: '輕功',
        available: (s) => s.skills.qinggong >= 24,
        resolve: () => ({
          text: '你在狂風中足尖連點三處凸冰，身法飄逸如鶴，反手一指輕點師兄劍脊！師兄收劍嘆服，玉髓與巡山首功盡歸於你。',
          skills: { qinggong: 11, sword: 7 },
          fame: 7,
          fortune: 3,
          addTracks: { martial: 4 },
        }),
      },
      {
        id: 'secret_black_iron_sword_clash',
        label: '解下背上「玄鐵名劍」隨手劈落尺厚冰柱，以重劍寒氣印證雪嶺劍意',
        hint: '以神兵沉雄劍勢震懾雪谷，悟出剛柔並濟新境',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('玄鐵名劍'),
        resolve: () => ({
          text: '「玄鐵名劍」出鞘瞬間寒氣暴漲，一劍劈開丈外冰柱卻斷面如鏡！師兄望著劍痕久久失語，當場將全部玉髓相讓，你亦從神兵與雪風相激間悟透數重劍訣。',
          skills: { sword: 14, neigong: 8 },
          comprehension: 5,
          fame: 9,
          addTracks: { martial: 6 },
        }),
      },
    ],
  },

  // 2. 天山劍派 (2/2)
  {
    id: 'sect_story_tianshan_stolen_sheath',
    title: '冰窖失劍・門內查奸',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['天山劍派'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '天山藏劍冰窖昨夜鎖環斷裂，一柄先代長老留下的冷鐵重劍不翼而飛，只餘一具空蕩的寒霜劍鞘與半枚沾著松煙墨的鞋印。掌門震怒封山，命你協助追查究竟是內鬼作祟還是外敵潛入。',
    options: [
      {
        id: 'track_snow_trail',
        label: '趁雪未融連夜追蹤崖後暗道足跡，在半山松林截住叛逃弟子',
        hint: '果斷追凶擒賊，可獲長老嘉獎並有緣領得鎮派寒霜鞘',
        resolve: (s) => {
          const sheath = grantItemIfMissing(s, '天山寒霜鞘');
          return {
            text:
              sheath.length > 0
                ? '你在風雪松林截住企圖盜劍投敵的叛徒，三招將其制伏並取回先代遺劍！掌門見你忠勇果決，特將冰窖留下的「天山寒霜鞘」賜予你佩用。'
                : '你在風雪松林截住企圖盜劍投敵的叛徒，三招將其制伏並完壁取回遺劍，掌門大喜之下重賞紋銀與劍譜。',
            health: -5,
            silver: 140,
            fame: 10,
            skills: { sword: 8, qinggong: 5 },
            addItems: sheath,
            addTracks: { martial: 4, intrigue: 3 },
          };
        },
      },
      {
        id: 'guard_vault_quietly',
        label: '主動留守藏劍冰窖徹夜清點餘劍，防備敵人調虎離山',
        hint: '穩妥守正不貪功，獲賞銀與內功進益',
        isDefault: true,
        resolve: () => ({
          text: '你寸步不離守在冰窖前，果然驚退一名企圖二次潛入的黑衣探子。掌門稱讚你沉穩識大體，賜下補氣丹藥與巡庫賞銀。',
          silver: 90,
          fame: 5,
          morality: 4,
          skills: { neigong: 6, sword: 4 },
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'mediate_false_accusation',
        label: '察覺庶務師弟遭人栽贓，先替他洗清嫌疑再順藤追回線索',
        hint: '多費心力護住同門清白，增進心性與門內人望',
        resolve: () => ({
          text: '你比對鞋印尺寸與松煙來源，當堂拆穿真兇嫁禍給笨拙師弟的詭計。雖讓賊人逃出半里後才被巡山長老攔下，全派卻對你的公道之心讚不絕口。',
          morality: 9,
          fame: 8,
          comprehension: 4,
          skills: { neigong: 4 },
          addTracks: { karma: 4, intrigue: 2 },
        }),
      },
      {
        id: 'deduce_ink_footprint',
        label: '細辨鞋印上混著抄經房獨有的西域松煙與雪鹽結晶，當堂鎖定藏書閣執事',
        hint: '高悟性一語破案，無須折損一兵一卒即完壁歸趙',
        triggerBadge: '悟性',
        available: (s) => s.comprehension >= 50,
        resolve: (s) => {
          const sheath = grantItemIfMissing(s, '天山寒霜鞘');
          return {
            text:
              sheath.length > 0
                ? '你憑半枚雪印中的松煙與雪鹽比例，一柱香內便從藏書閣暗格起出冷鐵重劍！長老堂驚服你的斷案如神，破例將「天山寒霜鞘」賜予你。'
                : '你憑半枚雪印中的松煙與雪鹽比例，一柱香內便從藏書閣暗格起出冷鐵重劍，長老堂重賞你的敏銳機鋒！',
            comprehension: 6,
            fame: 11,
            silver: 120,
            skills: { sword: 7, qimen: 5 },
            addItems: sheath,
            addTracks: { intrigue: 5 },
          };
        },
      },
      {
        id: 'master_seal_verification',
        label: '請出師父一同驗看冰窖鎖環上的暗勁裂紋，辨明賊人武功路數',
        hint: '借恩師半生見識追根究柢，順勢領悟上乘劍氣',
        triggerBadge: '師父',
        available: (s) => Boolean(s.master?.alive),
        resolve: (s) => {
          const sheath = grantItemIfMissing(s, '天山寒霜鞘');
          return {
            text:
              sheath.length > 0
                ? `師父${s.master!.name}只摸了一把鎖環斷口便認出西域陰煞掌痕，隨即領你直搗山腳暗樁奪回重劍，並順水推舟替你討得「天山寒霜鞘」。`
                : `師父${s.master!.name}只摸了一把鎖環斷口便點破賊人門路，領你一舉起回重劍並細細剖析其中暗勁變化。`,
            skills: { sword: 9, neigong: 7 },
            fame: 9,
            addItems: sheath,
            addTracks: { martial: 4, intrigue: 3 },
          };
        },
      },
      {
        id: 'secret_jade_resonance_ice',
        label: '以懷中「無名古玉」試探冰窖寒氣流向，循壁縫密道直抄賊人退路',
        hint: '古玉靈韻感應冰壁氣脈，奇兵直取真兇藏身處',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('無名古玉'),
        resolve: (s) => {
          const sheath = grantItemIfMissing(s, '天山寒霜鞘');
          return {
            text:
              sheath.length > 0
                ? '「無名古玉」在冰窖東壁微微發涼，竟引你尋出前人鑿就的夾壁密道！你搶在賊人出山前堵死去路奪回寶劍，掌門更把「天山寒霜鞘」鄭重交予你保管。'
                : '「無名古玉」引你尋出夾壁密道搶先截獲賊人，不僅完美保住先代重劍，還在密道石刻上撿得幾句前人劍訣。',
            fortune: 6,
            comprehension: 5,
            skills: { sword: 10, qinggong: 6 },
            fame: 10,
            addItems: sheath,
            addTracks: { intrigue: 4, whimsy: 3 },
          };
        },
      },
    ],
  },

  // 3. 竹杖幫 (1/2)
  {
    id: 'sect_story_beggar_dock_intel',
    title: '十里丐網・渡口暗訊',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['竹杖幫'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '秋汛將至，碼頭沿線的乞丐兄弟卻接連傳回暗號：有黑心糧商勾結水匪，在官倉上游悄悄屯積陳米並扣押賑災船隻。分舵人手有限，這趟摸夜底細的差事落到你肩上。',
    options: [
      {
        id: 'raid_bandit_barge',
        label: '調集沿江十幾名機靈乞兒佯作討飯引開守衛，夜襲賊船放糧',
        hint: '仗義劫富濟貧，揚名市井但需與水匪硬碰硬',
        resolve: () => ({
          text: '群丐哨聲四起，你一馬當先躍上糧船震退水匪頭目，連夜將囤積穀米分發給堤岸災民！百姓感念竹杖幫大義，你亦歷戰精進掌勁。',
          health: -6,
          morality: 10,
          fame: 10,
          skills: { palm: 8, qinggong: 5 },
          addTracks: { karma: 4, martial: 3 },
        }),
      },
      {
        id: 'pass_intel_to_magistrate',
        label: '先透過丐網把水匪船號與囤糧倉址暗遞清廉府衙，助官兵圍剿',
        hint: '借力打力免去硬拼風險，穩健收穫名望與酬謝',
        isDefault: true,
        resolve: () => ({
          text: '你將寫滿船號暗記的竹片塞進知府轎簾，三日後官兵水陸並進一舉破倉！府衙事後暗贈竹杖幫一筆修繕碼頭草棚的銀兩。',
          silver: 110,
          fame: 7,
          morality: 5,
          comprehension: 3,
          addTracks: { intrigue: 4 },
        }),
      },
      {
        id: 'extort_merchant_quietly',
        label: '孤身潛入糧商後院亮出幫中暗記，逼他吐出三成銀兩買個平安',
        hint: '偏門斂財來得快，但心性略失正道',
        resolve: () => ({
          text: '黑心糧商嚇得冷汗直流，當場捧出二百兩紋銀求你封口並答應開倉半價糶米。銀子入了幫庫與你腰包，心頭卻難免染上一絲市儈。',
          silver: 200,
          morality: -8,
          skills: { qimen: 5, qinggong: 4 },
          addTracks: { commerce: 4, intrigue: 3 },
        }),
      },
      {
        id: 'dock_leap_recon',
        label: '借夜色踩水過樁、飛簷越過三道連環哨船，摸清全數帳簿暗樁後全身而退',
        hint: '輕功高絕來去無蹤，不驚動一草一木掌握全局',
        triggerBadge: '輕功',
        available: (s) => s.skills.qinggong >= 22,
        resolve: () => ({
          text: '你在江風浪湧間踩著纜繩連躍七艘貨船，神不知鬼不覺摸走糧商密帳！翌晨黑心商號倒台，賑災糧船暢通無阻。',
          skills: { qinggong: 11, palm: 5 },
          fame: 9,
          morality: 6,
          silver: 80,
          addTracks: { intrigue: 4, martial: 3 },
        }),
      },
      {
        id: 'beggar_fame_rally',
        label: '憑江湖盛名親赴碼頭擺茶調停，迫使糧商與漕幫當眾開倉放糧',
        hint: '以威望壓服宵小，不血刃而解數千災民之急',
        triggerBadge: '名望',
        available: (s) => s.fame >= 28,
        resolve: () => ({
          text: '碼頭群雄一聽是你親至，連漕幫大頭目都乖乖讓出三分碼頭！糧商見大勢已去只得當眾開倉平糶，竹杖幫聲勢再上一層樓。',
          fame: 12,
          morality: 8,
          silver: 100,
          addTags: ['四海人脈'],
          addTracks: { karma: 4, commerce: 2 },
        }),
      },
      {
        id: 'secret_black_escort_flag',
        label: '亮出「暗記黑鏢旗」冒充綠林總瓢把子查帳，順手將整船贓糧轉運義倉',
        hint: '憑黑道舊物反串行騙，不費一刀一劍劫下水匪全批物資',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('暗記黑鏢旗'),
        resolve: () => ({
          text: '水匪一見你手裡那面正宗「暗記黑鏢旗」，竟納頭便拜乖乖帶路搬糧！你借花獻佛把整船糧食全轉去義倉，還順手摸走匪首暗藏的一匣銀錠。',
          silver: 180,
          fame: 8,
          fortune: 5,
          skills: { qimen: 6, qinggong: 5 },
          addTracks: { intrigue: 5, whimsy: 3 },
        }),
      },
    ],
  },

  // 4. 竹杖幫 (2/2)
  {
    id: 'sect_story_beggar_branch_rivalry',
    title: '分舵爭杖・群丐論義',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['竹杖幫'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '城南分舵與城北分舵因幫規起了爭執：城北老舵主堅持嚴守乞丐清苦舊規、不得向富商募銀；城南少壯弟子則主張廣收商捐興辦義莊。雙方在總舵破廟吵得劍拔弩張，執法長老望向了你。',
    options: [
      {
        id: 'uphold_strict_code',
        label: '力挺清苦舊規，直言丐幫脊樑全靠不沾銅臭才挺得直',
        hint: '守住傳統幫風，精進掌力並贏得執法堂器重',
        resolve: (s) => {
          const staff = grantItemIfMissing(s, '九節青竹杖');
          return {
            text:
              staff.length > 0
                ? '你一番話擲地有聲，更當場拆下三招頑劣弟子的挑釁！執法長老撫掌稱善，特將隨身「九節青竹杖」傳予你代行執法之責。'
                : '你一番話擲地有聲並壓住躁動弟子，執法長老撫掌稱善，讚你深得幫中風骨。',
            morality: 7,
            fame: 8,
            skills: { palm: 9, neigong: 4 },
            addItems: staff,
            addTracks: { martial: 4, karma: 3 },
          };
        },
      },
      {
        id: 'propose_dual_charter',
        label: '折衷立下「私募歸義莊、幫眾不私藏」的折衷規矩平息爭端',
        hint: '兩全其美不傷和氣，增進悟性與門內人脈',
        isDefault: true,
        resolve: () => ({
          text: '你建議由德高長老設公帳管義莊銀兩、凡弟子不得私受半文，兩派聽罷皆覺有理，破廟裡重新端起粗碗共飲。',
          comprehension: 5,
          fame: 6,
          morality: 5,
          skills: { palm: 4 },
          addTracks: { commerce: 3, karma: 2 },
        }),
      },
      {
        id: 'back_relief_fundraising',
        label: '力主廣籌商捐救助流民，寧可背負變通罵名也要多活幾百條人命',
        hint: '重實效而不拘泥古法，獲得商路酬謝與實際資源',
        resolve: () => ({
          text: '你帶頭向城中米行酒樓募得一批冬衣與糧款，雖遭幾名死板老丐白眼，流民巷裡卻少凍死了數十孤寡。',
          morality: 8,
          silver: 90,
          fame: 5,
          skills: { qinggong: 4 },
          addTracks: { karma: 4, commerce: 3 },
        }),
      },
      {
        id: 'beggar_palm_settle',
        label: '以一記劈空掌震裂破廟石階半寸，喝令雙方先較掌上真章再談規矩',
        hint: '拳掌剛猛服眾，憑硬實力壓住分舵喧囂',
        triggerBadge: '拳掌',
        available: (s) => s.skills.palm >= 26,
        resolve: (s) => {
          const staff = grantItemIfMissing(s, '九節青竹杖');
          return {
            text:
              staff.length > 0
                ? '石階裂紋如蛛網散開，全場剎那鴉雀無聲！你一語定下幫中紀律，執法長老拍腿大笑，當場將「九節青竹杖」授你執掌。'
                : '石階裂紋如蛛網散開，全場剎那鴉雀無聲！兩舵弟子皆服你剛猛功力，紛爭立時平息。',
            skills: { palm: 11, neigong: 5 },
            fame: 10,
            addItems: staff,
            addTracks: { martial: 5 },
          };
        },
      },
      {
        id: 'beggar_virtue_persuade',
        label: '不談權位只念出過冬凍斃名單，以赤誠仁義感化兩派舵主握手言和',
        hint: '心性光明磊落，感召群丐共行俠義之道',
        triggerBadge: '心性',
        available: (s) => s.morality >= 25,
        resolve: (s) => {
          const staff = grantItemIfMissing(s, '九節青竹杖');
          return {
            text:
              staff.length > 0
                ? '你念出城外破窯裡十幾名老弱姓氏，滿堂硬漢無不垂首。兩位舵主自愧爭名奪利，共推你受領「九節青竹杖」總攝義莊督查。'
                : '你念出城外破窯裡十幾名老弱姓氏，兩位舵主當場抱拳謝罪，群丐齊聲叫好。',
            morality: 10,
            fame: 10,
            skills: { palm: 6, neigong: 5 },
            addItems: staff,
            addTracks: { karma: 5 },
          };
        },
      },
      {
        id: 'secret_white_jade_toast',
        label: '抽出「白玉酒壺」替兩位舵主各滿上一杯陳釀，笑著把爭執喝成一場結義酒',
        hint: '以俠氣美酒化干戈為玉帛，盡顯幫中豪邁宗風',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('白玉酒壺'),
        resolve: (s) => {
          const staff = grantItemIfMissing(s, '九節青竹杖');
          return {
            text:
              staff.length > 0
                ? '「白玉酒壺」一啟便酒香滿廟，兩位舵主喝完你敬的一碗豪酒頓時哈哈大笑！執法長老見你既有俠腸又有手腕，便把「九節青竹杖」也交予你佩帶。'
                : '酒香滿廟，兩位舵主喝完你敬的豪酒頓時冰釋前嫌，還拉著你對拆十幾路酔拳步法。',
            fortune: 6,
            fame: 9,
            skills: { palm: 8, qinggong: 7 },
            addItems: staff,
            addTracks: { whimsy: 3, karma: 3 },
          };
        },
      },
    ],
  },

  // 5. 般若寺 (1/2)
  {
    id: 'sect_story_shaolin_bell_intruder',
    title: '羅漢護寺・夜盜經樓',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['般若寺'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '三更鐘響剛落，藏經閣北簷瓦片微震——三名蒙面黑衣高手乘霧潛入般若寺，企圖盜走羅漢堂秘本。值夜武僧多數在西院誦經，眼下只有你正巧巡至鐘樓石階。',
    options: [
      {
        id: 'ring_bell_and_engage',
        label: '先撞響警鐘再飛身攔住三人去路，力戰拖延至師兄弟合圍',
        hint: '正面迎敵易受輕傷，但功勞最大且大幅磨練實戰拳腳',
        resolve: () => ({
          text: '洪亮鐘聲震散夜霧，你憑羅漢護身勁硬接三人十餘記毒手，終待十八銅棍僧合圍擒下兩賊！方丈連讚你有護寺大勇。',
          health: -7,
          skills: { palm: 10, neigong: 6 },
          fame: 10,
          morality: 6,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'seal_pavilion_doors',
        label: '先落鐵栓鎖死經樓重門並燃起硫磺煙火示警，守住秘本不被盜走',
        hint: '穩妥護經為上，不貿然孤身死戰',
        isDefault: true,
        resolve: () => ({
          text: '你果斷放下經樓千斤閘門並引燃警火，盜匪見大勢已去只得空手翻牆逃遁。經卷片紙無失，寺中師兄皆稱讚你臨危不亂。',
          skills: { neigong: 6, qinggong: 4 },
          fame: 6,
          morality: 5,
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'heal_and_question_captive',
        label: '趁混戰制住一名掉隊小賊後留其性命，細心包紮並感化問出幕後主使',
        hint: '慈悲為懷兼查清線索，大幅提升心性與悟性',
        resolve: () => ({
          text: '你點住小賊穴道後並未下重手，反替他敷好跌打藥。小賊愧悔交加，供出城外黑幫指使內情，方丈讚你既有降魔手亦有菩薩心。',
          morality: 10,
          comprehension: 5,
          fame: 7,
          skills: { palm: 5 },
          addTracks: { karma: 4, intrigue: 2 },
        }),
      },
      {
        id: 'shaolin_diamond_palm',
        label: '運足金剛伏魔掌勁迎面硬撼為首黑衣人，三掌震飛其手中兵刃',
        hint: '拳掌剛猛破敵，一戰震懾宵小',
        triggerBadge: '拳掌',
        available: (s) => s.skills.palm >= 26,
        resolve: () => ({
          text: '你雙掌金光隱隱、勁風如鐘，硬生生將領頭黑衣人連刀帶人震落簷下！餘下兩賊嚇得棄械而逃，寺中僧眾無不合十敬服。',
          skills: { palm: 12, neigong: 6 },
          fame: 11,
          morality: 5,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'shaolin_lion_roar_neigong',
        label: '沉氣丹田發出一聲佛門獅子吼，震得三名夜盜耳鳴氣散跌落瓦簷',
        hint: '深厚內功化作音波震懾，不沾半點血腥而全勝',
        triggerBadge: '內功',
        available: (s) => s.skills.neigong >= 28,
        resolve: () => ({
          text: '你一聲清嘯如古鐘震殿，三名夜盜胸口氣血翻湧齊齊跌落台階！你從容合十誦佛，羅漢堂首座驚為少見奇才。',
          skills: { neigong: 12, palm: 5 },
          fame: 10,
          comprehension: 4,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'secret_golden_armor_block',
        label: '暗催貼身「金絲軟甲」硬扛賊首淬毒袖箭，近身一舉將整夥夜盜全數擒獲',
        hint: '以神甲護體誘敵近身，毫髮無傷立下護寺全功',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('金絲軟甲'),
        resolve: () => ({
          text: '淬毒袖箭叮噹彈落「金絲軟甲」之外！賊首駭然失神剎那，你已欺身連點三人麻穴，經樓前一場驚險竟未損你半根毫毛。',
          skills: { palm: 10, neigong: 8 },
          fame: 12,
          fortune: 5,
          addTracks: { martial: 5 },
        }),
      },
    ],
  },

  // 6. 般若寺 (2/2)
  {
    id: 'sect_story_shaolin_zen_debate',
    title: '禪武雙修・戒律辨心',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['般若寺'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '寺外流寇連劫三村後逃入山門求庇，聲稱願意放下屠刀出家悔過。戒律堂主主張按佛門慈悲暫收山門勞役感化；受害村民卻舉火把哭跪山門外要求交人償命，老方丈令你定奪此局。',
    options: [
      {
        id: 'deliver_bandits_to_justice',
        label: '明言因果須先了俗債再談佛緣，親自押解流寇赴官伏法並賑濟村民',
        hint: '不包庇惡徒，守住江湖公道與山門清譽',
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '你合十誦號後將流寇綁赴公堂，又自領寺庫銀米安撫三村百姓。方丈嘆你深明世法與佛法不二，將「鎮寺沉香尺」授你鎮心修持。'
                : '你將流寇交官法辦並賑濟三村百姓，方丈讚你行事磊落，百姓無不叩謝。',
            morality: 9,
            fame: 9,
            skills: { neigong: 6, palm: 4 },
            addItems: ruler,
            addTracks: { karma: 5 },
          };
        },
      },
      {
        id: 'mediate_penance_restitution',
        label: '令流寇當眾立契服苦役賠清三村損失，由寺僧日夜監押直至村民原宥',
        hint: '折衷兼顧戒律與公理，心境平和增長內息',
        isDefault: true,
        resolve: () => ({
          text: '你定下三年築堤補路之約，以寺糧先墊補償並督促流寇日夜勞作抵罪。村民見惡人受制、生計有著，漸漸收淚下山。',
          morality: 7,
          comprehension: 5,
          fame: 6,
          skills: { neigong: 5 },
          addTracks: { karma: 4 },
        }),
      },
      {
        id: 'strict_monastery_seclusion',
        label: '先將流寇鎖入後山思過洞靜閉三年，自己下山化緣替村民重修屋舍',
        hint: '獨擔因果苦行贖業，略耗體力卻深得禪心',
        resolve: () => ({
          text: '你背著破鉢走遍十里八鄉募得建屋資材，雙腳磨出血泡亦不言苦。半年後村民重安其居，你亦在苦行中氣脈通透。',
          health: -4,
          morality: 11,
          skills: { neigong: 8, qinggong: 4 },
          addTracks: { karma: 5 },
        }),
      },
      {
        id: 'shaolin_zen_epiphany',
        label: '當場提出「伏魔即是渡魔，償債方得解脫」三轉禪機，說服僧俗兩方同心',
        hint: '高悟性一語破執，深契禪武本旨並獲授鎮寺法器',
        triggerBadge: '悟性',
        available: (s) => s.comprehension >= 52,
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '你三言兩語道破善惡因果與公私之辨，連戒律堂主亦低頭合十！方丈當眾將「鎮寺沉香尺」交付與你，許你自由參詳藏經秘典。'
                : '你三言兩語化解僧俗執念，戒律堂主深表折服，引你入閣細談禪武合一之理。',
            comprehension: 7,
            morality: 8,
            fame: 10,
            skills: { neigong: 9 },
            addItems: ruler,
            addTracks: { karma: 4, martial: 3 },
          };
        },
      },
      {
        id: 'shaolin_buddha_affinity',
        label: '靜坐山門石階領眾念誦慈悲懺文，以純淨佛心平息雙方戾氣',
        hint: '天生佛緣或仁心感召眾人，不爭而化大劫',
        triggerBadge: '印記',
        available: (s) => s.tags.includes('佛緣深厚') || s.tags.includes('赤子仁心'),
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '梵音如清泉流淌，流寇竟主動跪地自首甘願受刑，村民亦放下刀杖！老方丈見你法相莊嚴，雙手奉上「鎮寺沉香尺」。'
                : '梵音平息滿場怒火，流寇甘願受刑賠償，老方丈欣慰點頭並以佛門內息為你灌頂溫養。',
            health: 6,
            morality: 11,
            fame: 9,
            skills: { neigong: 9 },
            addItems: ruler,
            addTracks: { karma: 5 },
          };
        },
      },
      {
        id: 'secret_family_sutra_debate',
        label: '取出「家傳心經」對照寺藏佛典，與老方丈深談「入世救苦」真諦並定下處置章程',
        hint: '古卷經義印證佛門大道，令方丈驚見知音',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('家傳心經'),
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '「家傳心經」中幾句古註竟與般若寺開山祖師手札遙相呼應！方丈大喜之下照章妥善發落流寇，更把「鎮寺沉香尺」贈你作伴修之寶。'
                : '「家傳心經」與寺藏古卷互為印證，方丈欣然採納你的善後之策並留你在禪室共參內功三日。',
            comprehension: 7,
            skills: { neigong: 11 },
            morality: 8,
            fame: 8,
            addItems: ruler,
            addTracks: { karma: 4, whimsy: 2 },
          };
        },
      },
    ],
  },

  // 7. 清淨庵 (1/2)
  {
    id: 'sect_story_nunnery_refuge_crisis',
    title: '雲庵庇孤・豪強逼門',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['清淨庵'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '幾名逃避惡霸強徵田產的孤寡婦孺夜逃上山求宿清淨庵。翌晨山門外馬蹄雜沓，當地豪強竟帶二十名持棍打手堵在青石階前，揚言半柱香內不交出人便砸毀觀音殿碑。',
    options: [
      {
        id: 'repel_bullies_at_gate',
        label: '手持木劍獨守山門石階，將領頭惡奴連人帶棍掃下九級台階',
        hint: '武力立威護住孤寡，稍耗體力但大漲清譽與劍法',
        resolve: () => ({
          text: '你身法清冷如雪，三記拂柳劍式震斷打手木棍，喝得豪強抱頭鼠竄！山腳百姓交口稱讚清淨庵巾幗風骨。',
          health: -5,
          morality: 10,
          fame: 10,
          skills: { sword: 8, neigong: 5 },
          addTracks: { martial: 4, karma: 4 },
        }),
      },
      {
        id: 'escort_refugees_backpath',
        label: '派兩名師妹與豪強周旋拖延，親自領婦孺從後山密徑轉送別縣親族處',
        hint: '以退為進保全人命，穩健安全且增輕功心性',
        isDefault: true,
        resolve: () => ({
          text: '你趁山霧未散領著婦孺走小道繞過關卡安頓妥當，豪強搜庵無獲只得悻悻收兵。全庵上下皆鬆了一口氣。',
          morality: 8,
          fame: 5,
          skills: { qinggong: 7, neigong: 3 },
          addTracks: { karma: 4 },
        }),
      },
      {
        id: 'buy_out_land_deed',
        label: '拆出庵中備急積蓄並貼補私銀，當面替孤寡贖回被侵佔的半畝田契',
        hint: '破財消災徹底解套，但需付出不少銀兩',
        resolve: (s) => ({
          text: '你冷臉擲出八十兩現銀迫使豪強當場畫押退契，雖令行囊清減不少，孤寡總算能光明正大下山耕作度日。',
          silver: -Math.min(s.silver, 80),
          morality: 11,
          fame: 7,
          fortune: 4,
          addTracks: { karma: 5, commerce: 2 },
        }),
      },
      {
        id: 'nunnery_inner_qi_barrier',
        label: '以精純清心內勁震響山門銅鈴，無形氣牆令打手寸步難登石階',
        hint: '深厚內功不戰屈人，盡顯佛門清修底蘊',
        triggerBadge: '內功',
        available: (s) => s.skills.neigong >= 25,
        resolve: () => ({
          text: '銅鈴無風自鳴，清越鐘氣直透打手胸口！豪強駭然失色連滾帶爬逃下山去，師太對你的內息造詣讚嘆不已。',
          skills: { neigong: 11, sword: 5 },
          fame: 10,
          morality: 7,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'nunnery_fame_deterrence',
        label: '報出法號並請豪強掂量與整個江南正道為敵的後果，不戰而退群惡',
        hint: '憑積累威名震懾地方惡霸，省力兼揚名',
        triggerBadge: '名望',
        available: (s) => s.fame >= 28,
        resolve: () => ({
          text: '領頭惡奴一聽你的名號頓時雙腿發軟，連忙賠笑撤走打手並送上幾石香油米糧賠罪。',
          fame: 11,
          morality: 7,
          silver: 60,
          addTracks: { karma: 3, intrigue: 2 },
        }),
      },
      {
        id: 'secret_blood_constable_badge',
        label: '冷冷亮出懷中「血鏽捕快牌」，反問豪強可願讓州府翻出他三年前的陳年舊案',
        hint: '以官場黑道皆忌的鐵牌借勢壓人，瞬間扭轉局勢',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('血鏽捕快牌'),
        resolve: () => ({
          text: '那豪強瞥見發黑鐵牌上的官印暗記，頓時面無人色跪地求饒，不僅退兵還主動交還全部霸佔田契與一百二十兩賠罪銀！',
          silver: 120,
          fame: 9,
          morality: 4,
          skills: { qimen: 5 },
          addTracks: { intrigue: 5 },
        }),
      },
    ],
  },

  // 8. 清淨庵 (2/2)
  {
    id: 'sect_story_nunnery_jade_sword_pond',
    title: '蓮池試劍・師妹問心',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['清淨庵'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '梅雨微涼，一位新入門的年輕師妹因苦練「清蓮拂水劍」始終滯澀難通，深夜獨坐白蓮池畔偷偷落淚，甚至動了還俗離庵之念。住持師太命你前去提點她的劍路與心境。',
    options: [
      {
        id: 'spar_in_rain_pond',
        label: '踏上蓮池青石陪師妹對拆三十式，手把手替她校正腕底發力時機',
        hint: '教學相長，兩人劍法與內息皆有顯著進益',
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '雨絲落入池面激起層層漣漪，師妹忽然從你的引劍節奏中悟出柔勁變化！住持師太在廊下欣慰頷首，將「鎮寺沉香尺」賜你勉勵修持。'
                : '雨中對劍三十合後，師妹破涕為笑掌握劍訣要領，你亦在示範間順暢了數處滯脈。',
            health: -3,
            skills: { sword: 9, neigong: 6 },
            morality: 7,
            fame: 6,
            addItems: ruler,
            addTracks: { martial: 4, karma: 3 },
          };
        },
      },
      {
        id: 'quiet_tea_and_listening',
        label: '煮一壺明前清茶陪師妹靜坐聽雨，勸她先把心氣放緩再論招式',
        hint: '不急於求成，安穩調養身心與悟性',
        isDefault: true,
        resolve: () => ({
          text: '一盞熱茶下肚，師妹傾吐了連月思鄉之苦後心結漸開。你陪她默誦半卷心經，彼此內息皆覺清潤平順。',
          health: 5,
          comprehension: 5,
          morality: 6,
          skills: { neigong: 5 },
          addTracks: { karma: 3 },
        }),
      },
      {
        id: 'demonstrate_footwork_on_lotus',
        label: '於池石間演練一趟輕靈步法，教她借身法帶動劍勢而非死用臂力',
        hint: '以身法破除招式僵局，增進輕功與劍法',
        resolve: () => ({
          text: '你衣袂飄拂掠過池畔石階，劍尖輕點水面竟只起微瀾。師妹看得目眩神迷，自此改以步催劍，功力日進。',
          skills: { qinggong: 8, sword: 6 },
          comprehension: 4,
          fame: 5,
          addTracks: { martial: 4 },
        }),
      },
      {
        id: 'nunnery_sword_harmony',
        label: '劍尖挑起三滴蓮葉露珠凌空畫圓而不碎，示範「柔勁化剛」的清淨劍境',
        hint: '劍法精微入化，一招令師妹豁然頓悟並驚動師太賞賜',
        triggerBadge: '劍法',
        available: (s) => s.skills.sword >= 24,
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '三滴露珠隨你劍鋒旋轉竟絲毫不散，師妹驚呼頓悟！住持師太見你劍心通透，親手將「鎮寺沉香尺」交付予你。'
                : '三滴露珠隨劍鋒旋轉不散，師妹豁然開朗，師太亦點撥你數句高階內功口訣。',
            skills: { sword: 11, neigong: 6 },
            comprehension: 5,
            fame: 8,
            addItems: ruler,
            addTracks: { martial: 5 },
          };
        },
      },
      {
        id: 'nunnery_compassion_counsel',
        label: '坦言自己當年亦曾困惑紅塵與清修之別，以過來人仁心為她點亮明燈',
        hint: '心性溫厚真誠，既穩住師妹道心又獲傳鎮庵沉香尺',
        triggerBadge: '心性',
        available: (s) => s.morality >= 30,
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '你一番肺腑之言說進師妹心坎，她拭淚拜謝重拾長劍。師太嘆你德行堪為諸尼表率，鄭重賜下「鎮寺沉香尺」。'
                : '師妹聞言重拾信心，此後事師極敬；你亦因慈悲定慧雙修，心境愈加澄明。',
            morality: 10,
            fame: 8,
            skills: { neigong: 7 },
            addItems: ruler,
            addTracks: { karma: 5 },
          };
        },
      },
      {
        id: 'secret_mother_jade_calm',
        label: '借出「慈親玉墜」讓師妹暫握掌心定神，溫言告之念親亦不礙精進武道',
        hint: '以至情至性之信物安撫思鄉孤心，共悟慈悲劍意',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('慈親玉墜'),
        resolve: (s) => {
          const ruler = grantItemIfMissing(s, '鎮寺沉香尺');
          return {
            text:
              ruler.length > 0
                ? '師妹握著溫潤的「慈親玉墜」痛快哭了一場，心氣竟從此徹底通順！住持師太讚你懂得順情入道，特贈「鎮寺沉香尺」為勉。'
                : '師妹握著「慈親玉墜」釋懷思親之苦，隨即隨你練成連環清蓮劍式，彼此情同手足。',
            health: 4,
            morality: 9,
            fortune: 5,
            skills: { sword: 8, neigong: 7 },
            addItems: ruler,
            addTracks: { karma: 4, whimsy: 2 },
          };
        },
      },
    ],
  },

  // 9. 青雲武館 (1/2)
  {
    id: 'sect_story_qingyun_dojo_challenge',
    title: '踢館風波・護匾立威',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['青雲武館'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '城西新開的「烈虎門」領著十幾名悍將敲鑼打鼓直闖青雲武館前院，揚言三招之內要摘下「青雲正宗」金字招牌，還要搶走城裡大半商鋪的護院生計。館主恰巧外出未歸，全館弟子齊刷刷望向了你。',
    options: [
      {
        id: 'step_up_three_bouts',
        label: '踩上梅花木樁連應三場車輪戰，用硬橋硬馬打退烈虎門教頭',
        hint: '正面迎敵護住招牌，略耗氣血但威名與拳掌大進',
        resolve: () => ({
          text: '你馬步如山，連破對方三路虎爪猛攻，一記青雲長拳將烈虎教頭震退五步！圍觀街坊喝采震天，武館匾額紋絲不動。',
          health: -7,
          skills: { palm: 10, neigong: 5 },
          fame: 11,
          morality: 4,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'set_fair_rules_match',
        label: '依江湖舊例擺茶設擂，約定點到為止、只較樁功與拆招不許傷人',
        hint: '有理有節穩住場面，兼長名望與悟性',
        isDefault: true,
        resolve: () => ({
          text: '你先禮後兵定下三茶之約，與對方平分秋色卻暗中占住先手。烈虎門自知討不到便宜抱拳退場，武館顏面體面保全。',
          skills: { palm: 6, neigong: 4 },
          fame: 7,
          comprehension: 4,
          morality: 5,
          addTracks: { martial: 3, commerce: 2 },
        }),
      },
      {
        id: 'call_allied_merchants',
        label: '遣學徒急請平素受武館照拂的街坊商會到場評理，壓縮對手鬧事空間',
        hint: '巧用人脈化解惡性砸館，保住生計並獲商會酬謝',
        resolve: () => ({
          text: '十幾位老字號掌櫃聞訊趕來替青雲武館站台，烈虎門投鼠忌器只得草草收兵。商會事後多添了兩份長期護院契約。',
          silver: 120,
          fame: 6,
          addTags: ['四海人脈'],
          addTracks: { commerce: 4 },
        }),
      },
      {
        id: 'qingyun_iron_palm',
        label: '單掌劈斷對方用來砸匾的鐵頭木槓，邀烈虎門主親自上台接你一記開碑掌',
        hint: '拳掌威力驚人，一掌立威令踢館眾徒膽寒',
        triggerBadge: '拳掌',
        available: (s) => s.skills.palm >= 26,
        resolve: () => ({
          text: '木槓應聲齊掌斷裂，鐵頭咕嚕滾落階下！烈虎門主臉色鐵青不敢接招，灰溜溜領人撤走，從此城西再無人敢輕覷青雲武館。',
          skills: { palm: 12, neigong: 5 },
          fame: 13,
          silver: 80,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'qingyun_master_backing',
        label: '請出適逢返館的師父在旁壓陣，自己按師門心法連破烈虎三陣',
        hint: '師徒同心護館，邊戰邊得恩師提點破綻',
        triggerBadge: '師父',
        available: (s) => Boolean(s.master?.alive),
        resolve: (s) => ({
          text: `師父${s.master!.name}只坐在一旁品茶點撥兩句步法關鍵，你便把烈虎門三名好手逐一請出大門！武館威名大振，學徒報名絡繹不絕。`,
          skills: { palm: 10, qinggong: 6 },
          fame: 11,
          silver: 100,
          addTracks: { martial: 4 },
        }),
      },
      {
        id: 'secret_imperial_manual_counter',
        label: '使出一式自「前朝武庫錄」參透的反關節卸力奇招，當眾將烈虎教頭輕鬆摔翻',
        hint: '以失傳絕學四兩撥千斤，乾淨利落大勝強敵',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('前朝武庫錄'),
        resolve: () => ({
          text: '你僅憑一記極少見的前朝卸骨擒拿手，三息之間便讓百八十斤的烈虎教頭凌空翻倒！全場哄然叫好，此戰令你名動全州。',
          skills: { palm: 11, qimen: 7 },
          fame: 13,
          comprehension: 5,
          addTracks: { martial: 5, whimsy: 2 },
        }),
      },
    ],
  },

  // 10. 青雲武館 (2/2)
  {
    id: 'sect_story_qingyun_escort_contract',
    title: '州府聯保・武館拓業',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['青雲武館'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '知府衙門有意把來年三條官道押運與商會巡防發包給民間武館，利潤豐厚；但若接下官差，原本免費教導貧家子弟練武的早班便得縮減人手。館內師兄弟為「拓業掙錢」還是「守本育才」爭論不休。',
    options: [
      {
        id: 'accept_escort_and_train',
        label: '親率精銳接下險道押鏢重任，以戰養戰帶出一批實戰好手',
        hint: '賺取厚利並磨練實戰拳腳，有機緣領得鎮館護臂',
        resolve: (s) => {
          const bracer = grantItemIfMissing(s, '青雲鐵臂環');
          return {
            text:
              bracer.length > 0
                ? '你親自壓陣走完三趟險路，連驚走兩撥山賊分文未失！館主大喜之下分你重紅，更將庫藏「青雲鐵臂環」交你佩帶領隊。'
                : '你親自壓陣走完三趟險路未失一鏢，分得豐厚紅利，手下師弟身手亦愈發老練。',
            health: -4,
            silver: 220,
            fame: 9,
            skills: { palm: 8, qinggong: 5 },
            addItems: bracer,
            addTracks: { commerce: 4, martial: 3 },
          };
        },
      },
      {
        id: 'balance_morning_class_and_guard',
        label: '只接城內穩妥巡防小單，保住清晨免費教導貧家少年的習武班',
        hint: '收支平衡兼顧武館初心，名望與心性穩步上升',
        isDefault: true,
        resolve: () => ({
          text: '你推掉遠途險鏢，只承接城門夜市護院小單，省下人手繼續清晨教拳。貧家子弟感恩刻苦，館內風氣淳厚蒸蒸日上。',
          silver: 90,
          morality: 8,
          fame: 7,
          skills: { palm: 5, neigong: 4 },
          addTracks: { karma: 3, commerce: 2 },
        }),
      },
      {
        id: 'focus_pure_martial_school',
        label: '婉拒州府差事，專心編整館內拳譜招式培育下一代武才',
        hint: '不為官商俗務分心，專注武學根基與悟性',
        resolve: () => ({
          text: '你關起後院專心校訂青雲三十六手拳譜，並陪高階弟子日夜拆招。雖少了一筆官銀，武館實學底蘊卻厚實許多。',
          skills: { palm: 8, neigong: 7 },
          comprehension: 5,
          morality: 4,
          addTracks: { martial: 5 },
        }),
      },
      {
        id: 'qingyun_invest_expand',
        label: '自掏一百二十兩墊資擴建外院並添置兵械，兩班並行兼顧義學與押鏢',
        hint: '銀兩充裕以財破局，既賺官府長單又保貧童義學',
        triggerBadge: '銀兩',
        available: (s) => s.silver >= 180,
        resolve: (s) => {
          const bracer = grantItemIfMissing(s, '青雲鐵臂環');
          return {
            text:
              bracer.length > 0
                ? '你先墊出一百二十兩修繕西院練武場、廣募教頭，一舉拿下州府大單又不誤義學！年終分紅賺回雙倍，館主更贈你「青雲鐵臂環」。'
                : '你墊資擴建西院兩班並行，半年後分紅回本翻倍，青雲武館一躍成為州內第一大館！',
            silver: 140,
            fame: 11,
            morality: 6,
            skills: { palm: 6 },
            addItems: bracer,
            addTracks: { commerce: 5 },
          };
        },
      },
      {
        id: 'qingyun_fame_guarantee',
        label: '以自己多年清正名望立保擔當總鏢頭，迫使州府提高酬銀並許武館自治',
        hint: '名望化作實打實的談判籌碼，省力奪得最優合約',
        triggerBadge: '名望',
        available: (s) => s.fame >= 25,
        resolve: (s) => {
          const bracer = grantItemIfMissing(s, '青雲鐵臂環');
          return {
            text:
              bracer.length > 0
                ? '知府久仰你的俠名，竟爽快加價三成並准武館自行調派人手！館內上下一致推你佩上鎮館「青雲鐵臂環」。'
                : '知府久仰你的俠名，爽快加價三成簽下長約，青雲武館上下無不欣喜。',
            silver: 190,
            fame: 10,
            skills: { palm: 6, neigong: 4 },
            addItems: bracer,
            addTracks: { commerce: 4, karma: 2 },
          };
        },
      },
      {
        id: 'secret_military_tally_contract',
        label: '暗中向都司幕僚出示「克扣軍符」一角，輕易壓服貪官拿下最肥沃的軍糧護送線',
        hint: '手握邊關舊柄令官員忌憚，奪取暴利差事',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('克扣軍符'),
        resolve: (s) => {
          const bracer = grantItemIfMissing(s, '青雲鐵臂環');
          return {
            text:
              bracer.length > 0
                ? '那都司幕僚瞥見半枚「克扣軍符」頓時額頭冒汗，乖乖把最安穩肥厚的軍糧護送差事奉上，還暗塞了一百五十兩茶水費！館主將「青雲鐵臂環」賜你領銜總管。'
                : '幕僚見「克扣軍符」不敢作梗，把最肥厚的押運線雙手奉上，令你腰包鼓脹。',
            silver: 280,
            morality: -7,
            fame: 6,
            addItems: bracer,
            addTracks: { commerce: 4, intrigue: 5 },
          };
        },
      },
    ],
  },

  // 11. 玄陰教 (1/2)
  {
    id: 'sect_story_xuanyin_blood_altar',
    title: '黑壇密令・血祭奪經',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['玄陰教'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '玄陰黑壇燃起幽綠骨燈，教中右使傳下密令：要你率三名教眾截殺一名攜帶古派療傷密卷的落單游醫，並將心頭血獻入黑壇淬練陰煞掌訣；若敢抗命，按教規便要受三日寒毒噬心之刑。',
    options: [
      {
        id: 'execute_blood_order',
        label: '狠下心腸按密令伏殺游醫奪卷，依規交差淬練陰毒內息',
        hint: '狠辣取悅魔門高層，內功奇門驟進但心性大損',
        resolve: () => ({
          text: '你於荒嶺月夜出手果決，奪回密卷並依令獻祭交差。右使冷笑讚你夠毒夠穩，傳你兩段玄陰催煞心訣。',
          morality: -14,
          fame: 6,
          skills: { neigong: 10, qimen: 7 },
          addTracks: { martial: 4, intrigue: 3 },
        }),
      },
      {
        id: 'fake_death_take_manual',
        label: '暗中與游醫交易，留他一命遠走他鄉，只帶密卷與假血交差敷衍右使',
        hint: '陽奉陰違保住一線底線，險中求平衡',
        isDefault: true,
        resolve: () => ({
          text: '你逼游醫交出密卷抄本並留下假死痕跡打發他逃入深山，自己拿著動物心血混過黑壇查驗，既交了差又未真添無辜冤魂。',
          morality: 2,
          comprehension: 4,
          skills: { qimen: 6, qinggong: 4 },
          addTracks: { intrigue: 5 },
        }),
      },
      {
        id: 'turn_blade_on_henchmen',
        label: '反手點倒同行的三名狂熱教眾搶先護走游醫，佯稱遭正道伏擊脫身',
        hint: '暗行義舉保人卻要挨些傷勢以圓謊，增長醫緣與心性',
        resolve: () => ({
          text: '你趁夜霧先出手擊昏三名教眾，自劃左臂裝作苦戰敗退；游醫感激不盡，臨別留下一張古方替你調息療傷。',
          health: -5,
          morality: 10,
          skills: { neigong: 5, qinggong: 5 },
          addTags: ['通曉醫理'],
          addTracks: { karma: 4, intrigue: 3 },
        }),
      },
      {
        id: 'xuanyin_qimen_swap',
        label: '以奇門換藥手法替游醫逼出半碗瘀血假作祭品，瞞天過海奪得正本密卷',
        hint: '奇門造詣深厚，兩頭獲利且不留任何馬腳',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 22,
        resolve: () => ({
          text: '你指法玄奇，神不知鬼不覺以假死龜息散與舊血瞞過所有教眾耳目！既得密卷正本領賞，游醫亦逃出生天。',
          skills: { qimen: 11, neigong: 6 },
          comprehension: 5,
          silver: 100,
          addTracks: { intrigue: 6 },
        }),
      },
      {
        id: 'xuanyin_ruthless_ambition',
        label: '不但誅殺游醫，更順手吞併密卷私抄要訣再反手檢舉怠職同行領雙份重賞',
        hint: '極端心狠手辣，威懾同教並榨取最大利益',
        triggerBadge: '心性',
        available: (s) => s.morality <= -25,
        resolve: () => ({
          text: '你行事比魔教長老更絕更毒，連同行教眾的私藏一併抄沒呈上！右使看得眼皮直跳，賞你一百六十兩金銀並賜高階毒經。',
          morality: -16,
          silver: 160,
          skills: { neigong: 9, qimen: 8 },
          fame: 8,
          addTracks: { intrigue: 5, martial: 3 },
        }),
      },
      {
        id: 'secret_gu_jar_harvest',
        label: '暗放「噬魂蠱盅」吸納黑壇煞氣並順勢收服游醫藥囊精華，人未死而魔功大成',
        hint: '以毒蠱異寶吞吐煞氣，省去血祭卻大漲陰毒修為',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('噬魂蠱盅'),
        resolve: () => ({
          text: '「噬魂蠱盅」化作黑霧吞盡壇中陰煞，煞氣倒灌令你功力暴漲！游醫趁亂逃出山谷，右使卻以為祭壇大成連連嘉許。',
          skills: { qimen: 12, neigong: 9 },
          morality: -8,
          fortune: 5,
          addTracks: { martial: 4, whimsy: 3 },
        }),
      },
    ],
  },

  // 12. 玄陰教 (2/2)
  {
    id: 'sect_story_xuanyin_orthodox_ambush',
    title: '正道圍剿・總舵暗道',
    weight: 20,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 68,
      requiresSect: true,
      sects: ['玄陰教'],
      martialUnlocked: true,
      once: true,
    },
    description:
      '天機洩漏！五大正道高手趁夜合圍玄陰教西嶺分壇，火把已封死前後山路，壇主中箭昏迷，壇內秘庫鑰匙與象徵號令權柄的令牌正滾落石階旁，教眾四散驚呼。',
    options: [
      {
        id: 'rescue_altar_master_breakout',
        label: '背起昏迷壇主殺穿西側圍剿缺口，護住教中核心血脈突圍',
        hint: '重義守節但浴血突圍，獲教中重賞與鎮教白骨令',
        resolve: (s) => {
          const token = grantItemIfMissing(s, '玄陰白骨令');
          return {
            text:
              token.length > 0
                ? '你硬捱兩記正道劍氣，背著壇主從亂石坡殺出重圍！壇主醒後感念救命之恩，將「玄陰白骨令」與秘庫半數珍寶盡數交予你。'
                : '你浴血背著壇主殺出重圍，壇主醒後重賞銀兩並傾授護體魔功。',
            health: -10,
            silver: 180,
            skills: { neigong: 9, qinggong: 6 },
            fame: 9,
            addItems: token,
            addTracks: { martial: 5 },
          };
        },
      },
      {
        id: 'evacuate_junior_disciples',
        label: '趁正道主力攻向主殿，帶走年輕弟子與部分秘籍從水牢暗溝撤離',
        hint: '保存實力不盲目硬撼，安穩脫險',
        isDefault: true,
        resolve: () => ({
          text: '你冷靜砸開水牢鐵柵，領十餘名年輕教眾順暗河潛出包圍圈。雖丟了分壇營寨，卻留得青山在，教眾自此對你死心塌地。',
          skills: { qinggong: 7, neigong: 5 },
          fame: 5,
          morality: 3,
          addTracks: { intrigue: 4 },
        }),
      },
      {
        id: 'seize_vault_and_defect',
        label: '搶先捲走秘庫金銀與「玄陰白骨令」獨自脫身，把壇主留給正道斷後',
        hint: '趁火打劫發一筆橫財，卻淪為魔教唾棄之徒',
        resolve: (s) => {
          const token = grantItemIfMissing(s, '玄陰白骨令');
          return {
            text:
              token.length > 0
                ? '你彎腰拾起「玄陰白骨令」並掃空秘庫匣中三百兩金銀，頭也不回遁入夜霧！壇主事後雖逃出一命，卻發令追查你的下落。'
                : '你掃空秘庫三百兩金銀獨自逃遁，雖大發橫財，卻在教內留下背主惡名。',
            silver: 300,
            morality: -14,
            fame: -6,
            skills: { qinggong: 6 },
            addItems: token,
            addTracks: { commerce: 4, intrigue: 4 },
          };
        },
      },
      {
        id: 'xuanyin_qinggong_escape',
        label: '施展鬼影身法在火把刀陣間連換七次方位，反手點燃火藥桶掩護全壇撤出',
        hint: '絕頂輕功攪亂敵陣，幾乎無傷保住人馬與白骨令',
        triggerBadge: '輕功',
        available: (s) => s.skills.qinggong >= 24,
        resolve: (s) => {
          const token = grantItemIfMissing(s, '玄陰白骨令');
          return {
            text:
              token.length > 0
                ? '你在刀光箭雨間如鬼魅穿梭，一腳踢翻火油壇逼退正道先鋒，從容領眾退入暗道並親手收起「玄陰白骨令」。'
                : '你在刀光箭雨間如鬼魅穿梭，一把火逼退正道先鋒，領全壇人馬幾乎無損脫身！',
            skills: { qinggong: 12, qimen: 5 },
            fame: 11,
            silver: 140,
            addItems: token,
            addTracks: { martial: 4, intrigue: 3 },
          };
        },
      },
      {
        id: 'xuanyin_neigong_break_siege',
        label: '催動玄陰寒煞真氣迎面擊退領頭正派劍客，震開北門石門強行突圍',
        hint: '高深內功正面破陣，立下救壇首功並穩掌白骨令',
        triggerBadge: '內功',
        available: (s) => s.skills.neigong >= 30,
        resolve: (s) => {
          const token = grantItemIfMissing(s, '玄陰白骨令');
          return {
            text:
              token.length > 0
                ? '玄陰寒氣透掌而出，一擊震開三名正道名宿並劈碎北門石鎖！壇主脫險後當眾把「玄陰白骨令」拱手相贈。'
                : '玄陰寒氣震退三名正道名宿並劈碎石鎖，你一人一掌殺出通途，威震黑白兩道！',
            health: -3,
            skills: { neigong: 12, palm: 5 },
            fame: 12,
            addItems: token,
            addTracks: { martial: 5 },
          };
        },
      },
      {
        id: 'secret_blood_ledger_bribe',
        label: '取出「染血密帳」幾頁名單甩向帶隊的官府監軍，逼使官兵臨陣停手讓開生路',
        hint: '以權貴把柄要挾圍剿大軍，不戰而破絕境',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('染血密帳'),
        resolve: (s) => {
          const token = grantItemIfMissing(s, '玄陰白骨令');
          return {
            text:
              token.length > 0
                ? '監軍大人接過紙頁一眼認出自家上峰筆跡，嚇得急吹撤軍號角，連帶正道高手亦進退失據！你帶著分壇安然退去，順勢收掌「玄陰白骨令」。'
                : '監軍大人見密帳臉色慘白，急急下令鳴金收兵！你兵不血刃保住整個分壇，壇主直呼神算。',
            morality: -8,
            fame: 10,
            silver: 150,
            skills: { qimen: 7 },
            addItems: token,
            addTracks: { intrigue: 6 },
          };
        },
      },
    ],
  },
];

// ============================================================
// Part 2: 3 篇有機多途徑入派招募事件
// ============================================================
export const SECT_RECRUIT_EVENTS: MainEventDef[] = [
  // 1. 師門薦引・登堂入室
  {
    id: 'sect_recruit_master_referral',
    title: '師門薦引・登堂入室',
    weight: 16,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 16,
      maxAge: 42,
      requiresSect: false,
      requiresMaster: true,
      martialUnlocked: true,
      minMartial: 35,
      forbidsTags: ['門派棄徒', '出家僧人'],
      once: true,
      custom: (s) => Boolean(s.master?.alive),
    },
    description: (s) => {
      const targetSect = getSectForMasterBg(s.master?.backgroundId ?? 'martial_coach', s.gender);
      return `這日師父${s.master!.name}（${s.master!.backgroundLabel}）考較過你的根基後欣慰點頭，取出一封封蠟薦書，問你可願持其手書赴「${targetSect}」登堂入室、藉大派資源更上層樓。`;
    },
    options: (s) => {
      const targetSect = getSectForMasterBg(s.master?.backgroundId ?? 'martial_coach', s.gender);
      const initRank = getInitialSectRank(targetSect);
      const secondRank = getNextSectRank(targetSect, initRank) ?? initRank;
      const isMonastic = targetSect === '般若寺' || targetSect === '清淨庵';
      const joinTags = getMonasticJoinTags(targetSect);

      return [
        {
          id: 'accept_master_referral',
          label: isMonastic
            ? `接過師父薦書，赴「${targetSect}」守戒清修並拜為「${initRank}」`
            : `雙手接過師父薦書，赴「${targetSect}」拜入山門為「${initRank}」`,
          hint: isMonastic
            ? `正式加入「${targetSect}」（含出家戒律印記），獲大派資源與內功傳承`
            : `正式加入「${targetSect}」，開啟大派歷練與職位晉升之路`,
          resolve: () => ({
            text: `你持師父${s.master!.name}手書抵達「${targetSect}」，山門長老見書如見故人，當場收你入列為「${targetSect}・${initRank}」並授一套入室心法！`,
            setSect: targetSect,
            setSectRank: initRank,
            addTags: joinTags,
            skills: { neigong: 6, palm: targetSect === '竹杖幫' || targetSect === '青雲武館' ? 6 : 0, sword: targetSect === '天山劍派' ? 6 : 0 },
            fame: 6,
            morality: targetSect === '玄陰教' ? -6 : 4,
            addTracks: { martial: 4 },
          }),
        },
        {
          id: 'request_sparring_exchange_only',
          label: '謝過恩師美意，只請赴該派旁聽講武切磋三日、仍留紅塵散修之身',
          hint: '不入山門受規矩拘束，與該派弟子對拆獲益良多',
          resolve: () => ({
            text: `你拜謝恩師厚愛，只借薦書在「${targetSect}」外院與眾弟子拆招切磋三日，抄得兩頁練氣札記後從容下山。`,
            skills: { neigong: 5, qinggong: 4 },
            comprehension: 5,
            fame: 4,
            addTracks: { martial: 3 },
          }),
        },
        {
          id: 'stay_solo_with_master',
          label: '婉言拜辭入派之議，言明願專心隨師父一人打磨獨門功夫',
          hint: '保持自由江湖身，穩健增進悟性與師門心法',
          isDefault: true,
          resolve: () => ({
            text: `你向師父${s.master!.name}叩首言明不戀大派名位，只求專精師門一脈。師父大感欣慰，當晚多傳你兩手壓箱變化。`,
            comprehension: 4,
            skills: { neigong: 6 },
            morality: 3,
            addTracks: { martial: 3 },
          }),
        },
        {
          id: 'referral_fame_skip_rank',
          label: `持師父薦書兼報出自身江湖名號，獲「${targetSect}」破格直授「${secondRank}」`,
          hint: '憑名望與恩師雙重背書，跳過初階直接擔任骨幹職位',
          triggerBadge: '名望',
          available: (st) => Boolean(st.master?.alive) && st.fame >= 30,
          resolve: () => ({
            text: `山門長老本已敬重${s.master!.name}，聽聞你亦在江湖頗有威望，當即免去入門試煉，破格拜你為「${targetSect}・${secondRank}」並賜安家銀！`,
            setSect: targetSect,
            setSectRank: secondRank,
            addTags: joinTags,
            silver: 100,
            fame: 8,
            skills: { neigong: 8, palm: 4 },
            addTracks: { martial: 4, karma: 2 },
          }),
        },
        {
          id: 'referral_comprehension_elder_praise',
          label: `當眾於山門拆解「${targetSect}」鎮派石碑殘招，獲執事長老破例納為「${secondRank}」`,
          hint: '高悟性一鳴驚人，直接贏得大派骨幹地位與武學點撥',
          triggerBadge: '悟性',
          available: (st) => Boolean(st.master?.alive) && st.comprehension >= 55,
          resolve: () => ({
            text: `你在殿前隨口點破「${targetSect}」前人碑刻的三處氣機流轉，驚動閉關長老出門相見！長老與${s.master!.name}相視大笑，當即授你「${secondRank}」令牌。`,
            setSect: targetSect,
            setSectRank: secondRank,
            addTags: joinTags,
            comprehension: 6,
            skills: { neigong: 7, sword: 5, qimen: 4 },
            fame: 7,
            addTracks: { martial: 5 },
          }),
        },
        {
          id: 'secret_jade_referral_vault',
          label: '臨別前以「無名古玉」請恩師與山門太上長老共鑑淵源，意外牽出前朝舊約',
          hint: '古玉引出隱秘舊盟，直入骨幹職位並獲大機緣滋養',
          isSecret: true,
          triggerBadge: '寶物',
          available: (st) => Boolean(st.master?.alive) && (st.items ?? []).includes('無名古玉'),
          resolve: () => ({
            text: `「無名古玉」一現，${s.master!.name}與「${targetSect}」太上長老俱各動容！原來古玉正與該派護山秘約相關，你當場獲奉為「${secondRank}」並得傳上乘護山心法。`,
            setSect: targetSect,
            setSectRank: secondRank,
            addTags: joinTags,
            fortune: 8,
            comprehension: 5,
            skills: { neigong: 9, qimen: 6 },
            fame: 8,
            addTracks: { martial: 4, whimsy: 4 },
          }),
        },
      ];
    },
  },

  // 2. 英雄會帖・群派招賢
  {
    id: 'sect_recruit_heroic_banquet',
    title: '英雄會帖・群派招賢',
    weight: 10,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 17,
      maxAge: 38,
      requiresSect: false,
      martialUnlocked: true,
      minMartial: 35,
      minMorality: -15,
      forbidsTags: ['門派棄徒', '出家僧人'],
      once: true,
    },
    description:
      '江南群雄於太湖煙雨樓設下招賢小會，青雲武館、竹杖幫與天山劍派皆有長老親至觀禮。幾番露手演武過後，各家執事紛紛向你遞出橄欖枝，就看你心向何處。',
    options: [
      {
        id: 'join_qingyun_from_banquet',
        label: '抱拳入列「青雲武館」，領受紮實根基與護院銀俸',
        hint: '成為青雲武館「學徒」，得賞銀六十兩並打牢拳掌內功',
        resolve: (s) => {
          const master = !s.master ? createMaster('martial_coach') : undefined;
          const initRank = getInitialSectRank('青雲武館');
          return {
            text: `青雲武館主事見你下盤極穩，當場邀你拜入武館為「${initRank}」${master ? `，更由「${master.name}」親自指點拳腳` : ''}，先支六十兩安家銀！`,
            setSect: '青雲武館',
            setSectRank: initRank,
            setMaster: master,
            silver: 60,
            skills: { palm: 8, neigong: 5 },
            fame: 5,
            addTracks: { martial: 3, commerce: 2 },
          };
        },
      },
      {
        id: 'join_beggar_from_banquet',
        label: '與席末老丐對飲三大碗後投身「竹杖幫」，共闖市井俠途',
        hint: '成為竹杖幫「一袋弟子」，增進拳掌、名望與機緣',
        resolve: () => {
          const initRank = getInitialSectRank('竹杖幫');
          return {
            text: `你嫌大廳客套拘束，提酒壺坐去階下與群丐豪飲大笑！竹杖幫長老拍腿收你為「${initRank}」，自此九州耳目隨你呼應。`,
            setSect: '竹杖幫',
            setSectRank: initRank,
            addTags: ['竹杖幫弟子'],
            fortune: 6,
            fame: 8,
            skills: { palm: 7, qinggong: 4 },
            morality: 4,
            addTracks: { martial: 3, karma: 2 },
          };
        },
      },
      {
        id: 'decline_all_stay_free',
        label: '拱手謝過諸位前輩厚意，言明暫無入派之志、仍願做自在散客',
        hint: '不受任何門規束縛，專注自身悟性與內功修養',
        isDefault: true,
        resolve: () => ({
          text: '你起身敬遍全席英雄後飄然辭別。各派長老雖覺可惜亦敬你性情灑脫，臨行各自點評幾句武學要義。',
          comprehension: 4,
          skills: { neigong: 5 },
          fame: 4,
          addTracks: { martial: 2 },
        }),
      },
      {
        id: 'banquet_sword_join_tianshan',
        label: '席間隨手折柳試演三式清寒劍影，應「天山劍派」長老之邀拜入外門',
        hint: '憑劍法底蘊受名門青眼，成為天山劍派「外門弟子」',
        triggerBadge: '劍法',
        available: (s) => s.skills.sword >= 18,
        resolve: () => {
          const initRank = getInitialSectRank('天山劍派');
          return {
            text: `柳枝輕顫竟發出清亮劍吟！天山劍派執劍長老眼前一亮，破例當席收你為「天山劍派・${initRank}」，贈你一卷北峰劍訣。`,
            setSect: '天山劍派',
            setSectRank: initRank,
            skills: { sword: 10, neigong: 5 },
            fame: 7,
            addTracks: { martial: 4 },
          };
        },
      },
      {
        id: 'banquet_virtue_high_entry',
        label: '當眾斥退試圖羞辱寒門武夫的豪客，仁義氣度令大派破格延攬為骨幹弟子',
        hint: '心性正氣感動名門，直入二階弟子並獲「俠義肝膽」印記',
        triggerBadge: '心性',
        available: (s) => s.morality >= 28,
        resolve: (s) => {
          const preferSword = s.skills.sword >= s.skills.palm;
          const sectName = preferSword ? '天山劍派' : '竹杖幫';
          const secondRank = getNextSectRank(sectName, getInitialSectRank(sectName))!;
          const extraTags = sectName === '竹杖幫' ? ['竹杖幫弟子', '俠義肝膽'] : ['俠義肝膽'];
          return {
            text: `你一句公道話替落魄寒門武夫撐住顏面，滿堂正派長老齊聲喝采！${sectName}長老當席邀你直任「${sectName}・${secondRank}」，傳為煙雨樓一段佳話。`,
            setSect: sectName,
            setSectRank: secondRank,
            addTags: extraTags,
            morality: 8,
            fame: 10,
            skills: preferSword ? { sword: 8, neigong: 6 } : { palm: 8, neigong: 6 },
            addTracks: { karma: 4, martial: 3 },
          };
        },
      },
      {
        id: 'secret_ancestral_dagger_banquet',
        label: '於比藝席間亮出「祖傳短刃」演練貼身奇險短打，驚動諸派搶才破格延攬',
        hint: '短刃寒鋒震驚煙雨樓，任選名門強項絕藝並直登青雲武館親傳席位',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('祖傳短刃'),
        resolve: () => {
          const sectName = '青雲武館';
          const secondRank = getNextSectRank(sectName, getInitialSectRank(sectName))!;
          return {
            text: `你拔出吹毛斷髮的「祖傳短刃」連切三枚飛擲銅錢，滿樓名宿齊齊拍案！青雲武館當即奉上「${secondRank}」腰牌與百兩禮金請你入館領教。`,
            setSect: sectName,
            setSectRank: secondRank,
            silver: 100,
            skills: { qimen: 7, palm: 6, qinggong: 5 },
            fame: 9,
            addTracks: { martial: 4, whimsy: 2 },
          };
        },
      },
    ],
  },

  // 3. 暗帖邀約・異道招攬
  {
    id: 'sect_recruit_unorthodox_envoy',
    title: '暗帖邀約・異道招攬',
    weight: 9,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 17,
      maxAge: 42,
      requiresSect: false,
      martialUnlocked: true,
      minMartial: 30,
      maxMorality: 8,
      forbidsTags: ['門派棄徒', '出家僧人'],
      once: true,
    },
    description:
      '子夜客棧燈火將滅，一隻淬著黑漆的飛鏢無聲釘在你窗欞上，鏢尾捲著「玄陰教」的黑鐵暗帖；樓下茶座角落裡，一名披著斗篷的教中密使正端著冷茶靜候你的答覆。',
    options: [
      {
        id: 'join_xuanyin_envoy',
        label: '推窗躍下接過黑鐵暗帖，拜入「玄陰教」修習無拘魔門霸功',
        hint: '加入玄陰教成為「教眾」，內功奇門驟進但心性轉陰',
        resolve: (s) => {
          const master = !s.master ? createMaster('demon_lord') : undefined;
          const initRank = getInitialSectRank('玄陰教');
          return {
            text: `密使見你毫不猶豫收下暗帖，陰惻惻起身引路。你就此拜入「玄陰教・${initRank}」${master ? `，拜「${master.name}」為引路恩師` : ''}，獲傳一篇陰煞吐納訣！`,
            setSect: '玄陰教',
            setSectRank: initRank,
            setMaster: master,
            morality: -10,
            skills: { neigong: 8, qimen: 6 },
            fame: 4,
            addTracks: { martial: 3, intrigue: 4 },
          };
        },
      },
      {
        id: 'drive_out_demon_envoy',
        label: '反手將黑鐵暗帖拍碎於桌面，正氣喝退玄陰教密使並追逐半條街',
        hint: '斷然拒絕邪道招攬，大增心性與江湖正道聲譽',
        resolve: () => ({
          text: '你一掌震碎鐵帖並喝破密使蹤跡，對方見勢不妙翻牆鼠竄。客棧掌櫃與幾名過路俠客暗讚你骨氣剛正！',
          morality: 12,
          fame: 8,
          skills: { palm: 5 },
          addTracks: { karma: 4, martial: 2 },
        }),
      },
      {
        id: 'refuse_envoy_quietly',
        label: '將暗帖原封壓在茶盞下，淡言自己只求獨行江湖、無意依附教壇',
        hint: '不結怨亦不入教，安穩保持清白獨立之身',
        isDefault: true,
        resolve: () => ({
          text: '密使盯著你半晌，見你神色平靜毫無動搖，只冷哼一聲收帖隱入夜巷。你吹熄油燈閉目調息至天明。',
          skills: { neigong: 4 },
          comprehension: 3,
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'envoy_qimen_counter_trick',
        label: '先以袖風吹散密使茶杯裡預藏的試探迷香，反客為主索要「香主」高位才肯入教',
        hint: '奇門造詣深厚識破暗算，一入教即直封「香主」',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 22,
        resolve: (s) => {
          const master = !s.master ? createMaster('demon_lord') : undefined;
          const secondRank = getNextSectRank('玄陰教', getInitialSectRank('玄陰教'))!;
          return {
            text: `密使萬料不到下在冷茶裡的無色迷煙竟被你隨手反逼回自己袖口！他又驚又服，當即奉上「玄陰教・${secondRank}」腰牌與百兩見面禮。`,
            setSect: '玄陰教',
            setSectRank: secondRank,
            setMaster: master,
            silver: 100,
            morality: -8,
            skills: { qimen: 10, neigong: 6 },
            fame: 6,
            addTracks: { intrigue: 6 },
          };
        },
      },
      {
        id: 'envoy_ruthless_respect',
        label: '冷眼將飛鏢反插密使指縫半寸，直言教中缺的正是你這般不怕流血的狠人',
        hint: '心性冷酷狠辣深合魔門胃口，直任「香主」並獲賜白骨令',
        triggerBadge: '心性',
        available: (s) => s.morality <= -25,
        resolve: (s) => {
          const master = !s.master ? createMaster('demon_lord') : undefined;
          const secondRank = getNextSectRank('玄陰教', getInitialSectRank('玄陰教'))!;
          const token = grantItemIfMissing(s, '玄陰白骨令');
          return {
            text:
              token.length > 0
                ? `飛鏢擦過密使指骨釘入桌木三寸！密使倒吸一口涼氣卻大笑起身，直接呈上「玄陰教・${secondRank}」身分與「玄陰白骨令」，讚你天生便是魔門棟樑。`
                : `飛鏢擦過密使指骨釘入桌木，密使大笑起身直接封你為「玄陰教・${secondRank}」，當晚便帶你去領受重賞！`,
            setSect: '玄陰教',
            setSectRank: secondRank,
            setMaster: master,
            morality: -12,
            fame: 8,
            skills: { neigong: 8, qinggong: 5 },
            addItems: token,
            addTracks: { intrigue: 5, martial: 3 },
          };
        },
      },
      {
        id: 'secret_constable_badge_extort',
        label: '把「血鏽捕快牌」重重拍上茶桌，逼密使交出一本玄陰內功殘譜換取你今夜不報官',
        hint: '黑吃黑逼出教中秘籍並保自由身，亦可順勢拿捏把柄',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('血鏽捕快牌'),
        resolve: () => ({
          text: '密使認出那枚見過血獄的官場舊牌，臉色一沉卻不願在城內生事，咬牙留下一本玄陰行氣秘抄與九十兩銀票翻窗離去。你既得功法又未沾魔籍！',
          silver: 90,
          skills: { neigong: 9, qimen: 6 },
          morality: -5,
          fortune: 4,
          addTracks: { intrigue: 5, commerce: 2 },
        }),
      },
    ],
  },
];
