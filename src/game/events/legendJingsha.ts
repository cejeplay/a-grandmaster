import { randInt } from '../eventRunner';
import type { MainEventDef } from '../types';
import { canMeetNewLegend } from './legendaryShared';

// 七手神尼・靜殺（三脈九幕：破廟修羅／殘軀接骨／七疤心魔真相）
export const LEGEND_JINGSHA_EVENTS: MainEventDef[] = [
  // =========================================================================
  // 甲脈：破廟修羅
  // =========================================================================
  {
    id: 'legend_jingsha_a1',
    title: '暴雨破廟・七影拆骨',
    weight: 16,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 20,
      maxAge: 54,
      martialUnlocked: true,
      once: true,
      custom: (s) =>
        canMeetNewLegend(s, 'jingsha') &&
        (s.skills.palm >= 15 || s.fame >= 15),
    },
    description:
      '雷雨破廟內，魔教精銳圍攻眉心七疤的「七手神尼・靜殺」。她袖底驟幻七道殘影，咔嚓生拆眾敵雙臂，滿廟哀嚎卻無一亡命！',
    options: [
      {
        id: 'retreat_to_roof_observe',
        label: '拔兵替神尼攔住偷襲暗弩，大喝助陣',
        hint: '略受弩傷，換得正氣與威名',
        isDefault: true,
        resolve: () => ({
          text: '你揮袖掃落淬毒暗弩，肩頭微擦見血。靜殺收掌掃清餘敵，合十還禮後躍入暴雨，江湖傳開你的俠名。',
          health: -12,
          fame: 10,
          morality: 8,
          skills: { palm: 6 },
          unlockMartial: true,
          addTracks: { martial: 1, karma: 1 },
          addFlags: ['legend_met_jingsha'],
        }),
      },
      {
        id: 'loot_disarmed_cultists',
        label: '趁魔教眾人雙臂脫臼，順手搜刮其錢袋',
        hint: '輕鬆賺銀，略損正氣與名聲',
        resolve: () => ({
          text: '見一眾魔教精銳連腰帶都護不住，你順手摸走數隻沉重錢袋飛身沒入雨幕，只留身後一片痛罵。',
          silver: randInt(160, 250),
          morality: -8,
          fame: -6,
          skills: { qinggong: 5 },
          unlockMartial: true,
          addTracks: { commerce: 1 },
          addFlags: ['legend_met_jingsha'],
        }),
      },
      {
        id: 'block_flank_watch_seven_shadows',
        label: '冷笑嘲諷她拆骨不殺更毒，反試她一掌',
        hint: '恐遭震傷招怨，拳掌輕功精進',
        resolve: () => ({
          text: '七道掌影震得你肩骨劇痛，靜殺卻駐足回眸，在濕泥踏下七道深掌印後飄然離去，魔教殘黨亦死記住你面容。',
          health: -16,
          fame: 4,
          skills: { palm: 11, qinggong: 6 },
          unlockMartial: true,
          addTracks: { martial: 3 },
          addFlags: ['legend_met_jingsha', 'legend_jingsha_a_1'],
        }),
      },
      {
        id: 'secret_palm_echo_in_rain',
        label: '運掌震碎飛刀，隔空硬對她七影掌風',
        hint: '硬接掌威，微傷換取拳掌大進',
        isSecret: true,
        available: (s) =>
          s.skills.palm >= 40 || s.tags.includes('鐵掌開碑'),
        resolve: () => ({
          text: '你凌空拍散重刀餘勢，順勢硬接她外溢七影掌風寸步未退！靜殺眉心七疤微動，低宣佛號躍入暴雨。',
          health: -8,
          fame: 10,
          skills: { palm: 15, neigong: 7 },
          unlockMartial: true,
          addTracks: { martial: 3, karma: 1 },
          addFlags: ['legend_met_jingsha', 'legend_jingsha_a_1'],
        }),
      },
    ],
  },

  {
    id: 'legend_jingsha_a2',
    title: '魔教圍殺・血戰荒坡',
    weight: 34,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['legend_jingsha_a_1'],
      minFlagAgeGap: { flag: 'legend_jingsha_a_1', years: 3 },
      once: true,
    },
    description:
      '當年破廟結怨，三年後魔教護法率數十套著玄鐵假臂的殘廢死士圍死荒坡，咆哮要拿你祭旗引出「七手神尼・靜殺」！',
    options: [
      {
        id: 'pay_blood_toll_and_track',
        label: '擲出重金與假情報詐退前鋒，趁亂破圍',
        hint: '散財損譽，傷勢較輕進益輕功',
        isDefault: true,
        resolve: (state) => ({
          text: '你拋出大把現銀與假線報擾亂前排死士，趁隙施展輕功殺出荒坡。江湖譏你賄敵，你倒落得全身而退。',
          silver: -Math.min(state.silver, 240),
          health: -10,
          fame: -14,
          skills: { qinggong: 11 },
          unlockMartial: true,
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'bloody_breakthrough_using_dislocation',
        label: '硬頂鐵臂血戰半時辰，效法拆骨反制',
        hint: '重創結仇，拳掌內功大進',
        resolve: () => ({
          text: '你肋下連受重擊仍死扣護法肩井卸其鐵臂，硬撕血路脫身！此戰暗傷纏身且血仇更深，雙掌勁力卻脫胎換骨。',
          health: -26,
          fame: 14,
          skills: { palm: 16, neigong: 10 },
          unlockMartial: true,
          addTags: ['暗傷纏身', '背負血仇'],
          addTracks: { martial: 4 },
          addFlags: ['legend_jingsha_a_2'],
        }),
      },
      {
        id: 'yield_and_swear_no_involvement',
        label: '引爆山坡火藥桶連敵帶崖震塌，殺出一線',
        hint: '負傷損正氣，奇門威名見長',
        resolve: () => ({
          text: '你點燃魔教自備火藥桶震塌山道，半數死士被亂石活埋！你帶傷衝出煙塵，手段狠辣令江湖聞之色變。',
          health: -14,
          morality: -14,
          fame: 10,
          skills: { qimen: 10 },
          unlockMartial: true,
          addTracks: { martial: 2, intrigue: 1 },
        }),
      },
    ],
  },

  {
    id: 'legend_jingsha_a3',
    title: '再臨破廟・生拆千鈞',
    weight: 42,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['legend_jingsha_a_2'],
      minFlagAgeGap: { flag: 'legend_jingsha_a_2', years: 3 },
      once: true,
    },
    description:
      '重返破廟，「七手神尼・靜殺」道出真相：魔教昔年以毒蠱驅三百良民作盾，她寧揹酷刑罵名也要生拆關節免其送命！',
    options: [
      {
        id: 'defend_temple_for_jingsha',
        label: '勸她歇息，獨堵廟門血戰最後一波死士',
        hint: '重傷苦戰揚名，可得烏木佛珠',
        resolve: () => ({
          text: '你看出靜殺暗損內息，獨擋廟門血戰至黎明！她以佛門真元替你穩住心脈，留下「七疤烏木珠」報此大恩。',
          health: -24,
          morality: 24,
          fame: 24,
          skills: { palm: 18, neigong: 14 },
          unlockMartial: true,
          removeTags: ['背負血仇'],
          addItems: ['七疤烏木珠'],
          addTags: ['俠義肝膽'],
          addTracks: { martial: 3, karma: 4 },
        }),
      },
      {
        id: 'spread_cult_truth_leave',
        label: '婉拒動武，將魔教擄民真相公告天下',
        hint: '風險較低，穩得俠名與盤纏',
        isDefault: true,
        resolve: () => ({
          text: '你深深一揖後奔走武林揭發魔教毒計，正道群豪紛起聲援並贈厚禮，滿身舊怨也隨真相大白煙消雲散。',
          silver: randInt(120, 220),
          morality: 16,
          fame: 20,
          skills: { palm: 10 },
          unlockMartial: true,
          removeTags: ['背負血仇'],
          addTracks: { karma: 3 },
        }),
      },
      {
        id: 'take_seven_shadow_trial',
        label: '迎難硬接她七道真影快掌，在碎骨間悟道',
        hint: '極重震傷，換取佛珠與佛心',
        resolve: (s) => ({
          text: '七道疾勁震得你雙臂欲碎，剎那萬念澄明竟以指骨化力！靜殺含笑替你戴上「七疤烏木珠」，聯手震退餘孽。',
          health: -26,
          fame: 18,
          comprehension: 10,
          skills: { palm: 26, neigong: 14, qinggong: 10 },
          unlockMartial: true,
          removeTags: ['背負血仇'],
          addItems: ['七疤烏木珠'],
          addTags: ['七影佛心'],
          addTracks: { martial: 5, karma: 2 },
          setEnding: {
            id: 'ending_legend_jingsha_asura',
            title: '七影修羅',
            epitaph: `${s.character.name}於 ${s.age} 歲硬接七手神尼靜殺七道真影快掌而不退，碎骨悟道、得傳七疤烏木珠，武威震世，史稱「七影修羅」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'secret_counter_seven_shadows',
        label: '剛猛拳意化繁為簡，反扣第七道殘影腕脈',
        hint: '登峰掌力折服，輕傷全收重寶',
        isSecret: true,
        available: (s) =>
          s.skills.palm >= 70 || s.tags.includes('開山掌聖'),
        resolve: (s) => ({
          text: '你不退反進一掌破開六道虛影直扣脈門！靜殺眼中欣慰，替你化解暗傷並傳下「七疤烏木珠」與「七影佛心」。',
          health: -10,
          fame: 22,
          morality: 14,
          comprehension: 14,
          skills: { palm: 30, neigong: 16 },
          unlockMartial: true,
          removeTags: ['背負血仇', '暗傷纏身'],
          addItems: ['七疤烏木珠'],
          addTags: ['七影佛心'],
          addTracks: { martial: 5, karma: 2 },
          setEnding: {
            id: 'ending_legend_jingsha_asura',
            title: '七影修羅',
            epitaph: `${s.character.name}於 ${s.age} 歲一掌破開七手神尼六道虛影直扣腕脈，以絕世剛猛折服神尼、承接七疤烏木珠，留名「七影修羅」。`,
            category: 'legend',
          },
        }),
      },
    ],
  },

  // =========================================================================
  // 乙脈：殘軀接骨渡厄
  // =========================================================================
  {
    id: 'legend_jingsha_b1',
    title: '斷骨逢尼・鬼手回春',
    weight: 16,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 18,
      maxAge: 54,
      once: true,
      custom: (s) =>
        canMeetNewLegend(s, 'jingsha') &&
        (s.health <= 85 || s.morality >= 15),
    },
    description:
      '山道失足肩骨錯位，灰影忽閃——眉心七疤的「七手神尼・靜殺」在你肩背疾扣七下！劇痛過後，錯位筋骨竟嚴絲合縫歸位！',
    options: [
      {
        id: 'bow_and_follow_to_valley',
        label: '強忍酸痛扛起她沉重藥簍，死纏入山',
        hint: '傷勢好轉，初窺正骨與拳掌',
        resolve: () => ({
          text: '你不顧她冷眼背起藥簍隨行，靜殺終帶你走入收留殘疾廢武者的深山殘寮，替你敷藥時更點撥幾處筋骨發力竅門。',
          health: 12,
          morality: 12,
          comprehension: 6,
          skills: { palm: 7, neigong: 6 },
          unlockMartial: true,
          addTags: ['通曉醫理'],
          addTracks: { karma: 2, craft: 2 },
          addFlags: ['legend_met_jingsha', 'legend_jingsha_b_1'],
        }),
      },
      {
        id: 'offer_silver_and_leave',
        label: '留下半袋碎銀充作診資，磕頭謝恩告辭',
        hint: '耗些碎銀，體魄復原且增正氣',
        isDefault: true,
        resolve: (state) => ({
          text: '你將碎銀輕放山石恭敬磕頭，靜殺雙手合十回禮後隱入松林。此後你筋骨大安，步履更見穩健。',
          health: 15,
          silver: -Math.min(state.silver, 80),
          morality: 10,
          addTracks: { karma: 1 },
          addFlags: ['legend_met_jingsha'],
        }),
      },
      {
        id: 'fear_reputation_flee',
        label: '趁剛接好筋骨，厚臉皮討教一記快掌',
        hint: '恐再震傷，換得拳掌輕功進益',
        resolve: () => ({
          text: '靜殺聞言竟真隨手拂來一掌把你掀進草叢！你揉著發麻肩頭爬起，卻從那記力道裡悟透不少輕掌竅門。',
          health: -6,
          fame: 4,
          skills: { palm: 8, qinggong: 6 },
          unlockMartial: true,
          addTracks: { martial: 2 },
          addFlags: ['legend_met_jingsha'],
        }),
      },
      {
        id: 'secret_sense_bone_meridian',
        label: '細品七指力道，當場點破拆接同源之妙',
        hint: '一語中的，回春兼得拳掌大進',
        isSecret: true,
        available: (s) =>
          s.tags.includes('通曉醫理') || s.comprehension >= 65,
        resolve: () => ({
          text: '你脫口道破那七指暗合人體承力樞紐，拆可廢武、接可續命！靜殺停步凝視半晌，淡淡道出深山藥寮地名。',
          health: 16,
          comprehension: 10,
          morality: 10,
          skills: { palm: 11, neigong: 8 },
          unlockMartial: true,
          addTracks: { craft: 3, karma: 2 },
          addFlags: ['legend_met_jingsha', 'legend_jingsha_b_1'],
        }),
      },
    ],
  },

  {
    id: 'legend_jingsha_b2',
    title: '荒山殘寮・廢武重塑',
    weight: 34,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      requiresFlags: ['legend_jingsha_b_1'],
      minFlagAgeGap: { flag: 'legend_jingsha_b_1', years: 3 },
      once: true,
    },
    description:
      '重訪「七手神尼・靜殺」收留殘疾廢武者的深山殘寮，二十餘名落難人尚在養傷，大雪封山藥糧告罄，尋仇豪強竟放火燒林！',
    options: [
      {
        id: 'buy_medicine_and_bribe_militia',
        label: '重金賄賂縣城巡防營喝退豪強，遷寮下山',
        hint: '銀兩大出血，輕傷換取仁名',
        isDefault: true,
        resolve: (state) => ({
          text: '你掏空銀袋請動官兵嚇退縱火豪強，連夜把滿寮傷者安置到縣城善堂。眾人皆獲生機，靜殺卻獨自隱入雪嶺。',
          silver: -Math.min(state.silver, 320),
          health: -6,
          morality: 16,
          fame: 12,
          comprehension: 6,
          addTracks: { commerce: 2, karma: 2 },
        }),
      },
      {
        id: 'evacuate_only_yourself',
        label: '獨自冒雪夜襲豪強莊園，斬首逼退火隊',
        hint: '負傷損正氣，掌法威名大增',
        resolve: () => ({
          text: '你冒雪摸進莊園手刃縱火豪強，嚇得惡奴四散奔逃！草寮雖保，滿袖鮮血卻令靜殺默然轉身閉門不見。',
          health: -16,
          morality: -12,
          fame: 14,
          skills: { palm: 14, qinggong: 8 },
          unlockMartial: true,
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'channel_qi_and_guard_hut',
        label: '耗真氣替殘疾人續脈，冒雪死堵火線',
        hint: '大耗氣血，內掌修為與仁心增',
        resolve: () => ({
          text: '你連渡真氣護住傷者心脈，頂著寒風烈焰與靜殺死守山坡至天明！雖凍創交加元氣大損，滿寮無一折損。',
          health: -22,
          morality: 20,
          fame: 8,
          skills: { neigong: 12, palm: 10 },
          unlockMartial: true,
          addTags: ['赤子仁心'],
          addTracks: { karma: 4, craft: 2 },
          addFlags: ['legend_jingsha_b_2'],
        }),
      },
    ],
  },

  {
    id: 'legend_jingsha_b3',
    title: '拆接一理・七影渡厄',
    weight: 42,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      requiresFlags: ['legend_jingsha_b_2'],
      minFlagAgeGap: { flag: 'legend_jingsha_b_2', years: 3 },
      once: true,
    },
    description:
      '雪霽天晴，殘寮眾人重握碗筷。「七手神尼・靜殺」取下「七疤烏木珠」輕語：「傷人一念嗔，救人七分克制，此珠歸有溫之人。」',
    options: [
      {
        id: 'take_only_killing_form',
        label: '覺渡人太慢，只求教拆骨破招凌厲發勁',
        hint: '拳掌輕功速進，心性偏戾',
        isDefault: true,
        resolve: () => ({
          text: '靜殺窺破你眼中求勝鋒芒，嘆息演練半套拆骨快掌便閉門謝客。你掌勢凌厲三分，眉宇間卻添一絲戾氣。',
          morality: -14,
          fame: 8,
          skills: { palm: 22, qinggong: 8 },
          unlockMartial: true,
          addTags: ['好勇鬥狠'],
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'accept_beads_and_palm_truth',
        label: '雙手接過烏木珠，對拆三百招正骨悟道',
        hint: '歷苦淬煉，得佛珠與七影佛心',
        resolve: (s) => ({
          text: '你接過猶帶體溫的「七疤烏木珠」，連日對拆三百招正骨快掌，痛極震開舊疾！終悟拆接同源，修成七影佛心。',
          health: -14,
          morality: 22,
          fame: 16,
          comprehension: 14,
          skills: { palm: 24, neigong: 18 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
          addItems: ['七疤烏木珠'],
          addTags: ['七影佛心'],
          addTracks: { craft: 4, karma: 4 },
          setEnding: {
            id: 'ending_legend_jingsha_mercy',
            title: '慈手渡厄',
            epitaph: `${s.character.name}於 ${s.age} 歲與七手神尼對拆三百招悟透拆接同源，承七疤烏木珠濟世渡厄，仁心俠骨流芳，史稱「慈手渡厄」。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'stay_build_clinic_no_treasure',
        label: '婉辭佛珠只求心訣，捐銀興建山村醫舍',
        hint: '散財行善回春，仁名佛心俱得',
        resolve: (state) => ({
          text: '你輕推回佛珠，傾囊在山腳建起正骨義舍。靜殺感佩你菩薩心腸，傾囊相授畢生心法，助你修得「七影佛心」。',
          silver: -Math.min(state.silver, 260),
          health: 12,
          morality: 32,
          fame: 24,
          comprehension: 12,
          skills: { neigong: 16, palm: 14 },
          unlockMartial: true,
          addTags: ['七影佛心', '通曉醫理'],
          addTracks: { karma: 5 },
        }),
      },
      {
        id: 'secret_heal_jingsha_old_fractures',
        label: '察覺她雙腕陳年骨裂，反用正骨替其歸傷',
        hint: '醫理厚德反哺，無傷全收重寶',
        isSecret: true,
        available: (s) =>
          s.tags.includes('通曉醫理') && s.morality >= 45,
        resolve: (s) => ({
          text: '你察覺她常年強收殺勁震裂腕骨，反用七影手法溫養歸骨！靜殺眼泛淚光，將「七疤烏木珠」與佛心全數相傳。',
          health: 10,
          morality: 28,
          fame: 20,
          comprehension: 16,
          skills: { palm: 26, neigong: 20 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
          addItems: ['七疤烏木珠'],
          addTags: ['七影佛心'],
          addTracks: { craft: 4, karma: 5 },
          setEnding: {
            id: 'ending_legend_jingsha_mercy',
            title: '慈手渡厄',
            epitaph: `${s.character.name}於 ${s.age} 歲以七影正骨手法反哺治癒七手神尼雙腕舊創，承其七疤烏木珠與慈悲佛心，留名「慈手渡厄」。`,
            category: 'virtue',
          },
        }),
      },
    ],
  },

  // =========================================================================
  // 丙脈：七疤心魔真相
  // =========================================================================
  {
    id: 'legend_jingsha_c1',
    title: '子夜碎木魚・顫抖佛手',
    weight: 16,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 24,
      maxAge: 54,
      once: true,
      custom: (s) =>
        canMeetNewLegend(s, 'jingsha') &&
        (s.comprehension >= 45 ||
          s.tags.includes('佛緣深厚') ||
          s.tags.includes('出家僧人') ||
          s.tags.includes('清心寡慾')),
    },
    description:
      '寒山古剎子夜，你撞見冷峻如鐵的「七手神尼・靜殺」孤跪蒲團渾身劇顫，身旁竟擺著三個被她失控震碎的焦黑木魚！',
    options: [
      {
        id: 'sit_quietly_chant_with_her',
        label: '輕取新木魚坐於殿角，緩敲清心梵音',
        hint: '微受寒煞，悟性與內功精進',
        isDefault: true,
        resolve: () => ({
          text: '沉穩木魚聲迴盪偏殿，翻湧殺氣一點點平息。你雖微染寒煞，黎明見殿窗留下一顆念珠，人已悄然遠去。',
          health: -6,
          comprehension: 10,
          morality: 10,
          skills: { neigong: 8 },
          unlockMartial: true,
          addTracks: { karma: 2 },
          addFlags: ['legend_met_jingsha'],
        }),
      },
      {
        id: 'question_her_coldly',
        label: '冷聲喝問她造孽幾多，竟連木魚都怕',
        hint: '恐遭煞氣重創，內掌與悟性進',
        resolve: () => ({
          text: '如刀掌風把你震飛出殿口吐鮮血！可靜殺並未補掌，只死盯顫抖雙手低念一處荒嶺寺名，便消失於夜色。',
          health: -16,
          comprehension: 10,
          fame: 4,
          skills: { neigong: 9, palm: 7 },
          unlockMartial: true,
          addTracks: { martial: 2, karma: 1 },
          addFlags: ['legend_met_jingsha', 'legend_jingsha_c_1'],
        }),
      },
      {
        id: 'quietly_close_door_leave',
        label: '暗中摸走焦黑木魚殘片，參悟掌勁痕跡',
        hint: '險中求藝，輕功拳掌小幅見長',
        resolve: () => ({
          text: '待她氣息略平，你翻窗摸走一塊灼焦木片遁出古剎，連日參詳其上螺旋掌印，拳腳身法皆有所得。',
          health: -4,
          comprehension: 6,
          skills: { palm: 7, qinggong: 6 },
          unlockMartial: true,
          addTracks: { martial: 1, intrigue: 1 },
          addFlags: ['legend_met_jingsha'],
        }),
      },
    ],
  },

  {
    id: 'legend_jingsha_c2',
    title: '眉心七疤・香火噬心',
    weight: 34,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      requiresFlags: ['legend_jingsha_c_1'],
      minFlagAgeGap: { flag: 'legend_jingsha_c_1', years: 3 },
      once: true,
    },
    description:
      '野寺重逢，山腳貪官縱馬踐踏香客。「七手神尼・靜殺」目眥欲裂舉香烙眉——原來七疤非戒，而是七次強壓屠念的血誓！',
    options: [
      {
        id: 'grab_burning_incense_barehanded',
        label: '徒手攥滅她眉心烈香，硬承滔天煞氣',
        hint: '灼傷落暗疾，內功與掌法大進',
        resolve: () => ({
          text: '你死攥粗香皮開肉綻，強以真氣疏導狂湧殺念！煞氣反衝令你吐血，靜殺望著你焦黑手掌驟然清醒。',
          health: -24,
          morality: 18,
          comprehension: 10,
          skills: { neigong: 14, palm: 10 },
          unlockMartial: true,
          addTags: ['暗傷纏身', '佛緣深厚'],
          addTracks: { karma: 3, martial: 2 },
          addFlags: ['legend_jingsha_c_2'],
        }),
      },
      {
        id: 'unleash_fury_together_against_tyrant',
        label: '奪香冷笑狗官該死，親衝下山斬盡惡吏',
        hint: '心性名望狂跌，拳劍修為暴漲',
        resolve: () => ({
          text: '你厲喝殺出野寺斬盡貪官惡兵！官府通緝令你惡名遠播、魔氣滋生，回寺時靜殺已不在原處。',
          health: -14,
          morality: -22,
          fame: -22,
          skills: { palm: 16, sword: 10 },
          unlockMartial: true,
          addTags: ['魔氣入體', '背負血仇'],
          addTracks: { martial: 4, intrigue: 1 },
        }),
      },
      {
        id: 'ring_temple_bell_alert_all',
        label: '猛撞古剎洪鐘震散兵馬，趁亂救走香客',
        hint: '輕傷救民，正氣與名望雙增',
        isDefault: true,
        resolve: () => ({
          text: '洪鐘震動四野，貪官疑有伏兵慌忙撤退。你護送驚魂香客下山，野寺鐘聲散盡後早已人去樓空。',
          health: -6,
          fame: 10,
          morality: 12,
          skills: { neigong: 6 },
          unlockMartial: true,
          addTracks: { karma: 2 },
        }),
      },
    ],
  },

  {
    id: 'legend_jingsha_c3',
    title: '佛魔一念・瘋拳破七影',
    weight: 42,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      requiresFlags: ['legend_jingsha_c_2'],
      minFlagAgeGap: { flag: 'legend_jingsha_c_2', years: 3 },
      once: true,
    },
    description:
      '霜降鐘樓，「七手神尼・靜殺」數十年嗜血狂性徹底爆發，七道黑影撕裂石柱！她嘶聲喝道：「接我未曾放開的七影瘋拳！」',
    options: [
      {
        id: 'absorb_her_killing_intent',
        label: '趁她迷離逆吸煞氣入脈，強奪烏木佛珠',
        hint: '墮魔損名，強奪佛珠與兇功',
        isDefault: true,
        resolve: (s) => ({
          text: '你逆吸七影煞氣扯斷「七疤烏木珠」揚長而去！自此掌勁狠辣震懾武林，心中卻永遠埋下嗜血魔根。',
          health: -18,
          morality: -34,
          fame: -26,
          skills: { palm: 28, neigong: 16 },
          unlockMartial: true,
          addItems: ['七疤烏木珠'],
          addTags: ['魔氣入體', '孤僻執念'],
          addTracks: { martial: 4, intrigue: 2 },
          setEnding: {
            id: 'ending_legend_jingsha_asura',
            title: '七影修羅',
            epitaph: `${s.character.name}於 ${s.age} 歲在霜降鐘樓逆吸七手神尼畢生煞氣、強奪七疤烏木珠，七影兇掌震懾武林，世稱「七影修羅」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'suppress_madness_with_zen',
        label: '盤膝運真元誦清心梵音，溫潤疏導殺氣',
        hint: '內腑受損，得佛珠並祛暗傷',
        resolve: (s) => ({
          text: '三更苦熬你咳血數口，終將滔天狂氣化作繞指柔勁！靜殺眉心七疤似淡三分，含笑贈珠印證「七影佛心」。',
          health: -22,
          morality: 26,
          fame: 14,
          comprehension: 16,
          skills: { neigong: 24, palm: 18 },
          unlockMartial: true,
          removeTags: ['魔氣入體', '暗傷纏身'],
          addItems: ['七疤烏木珠'],
          addTags: ['七影佛心', '清心寡慾'],
          addTracks: { karma: 5 },
          setEnding: {
            id: 'ending_legend_jingsha_mercy',
            title: '慈手渡厄',
            epitaph: `${s.character.name}於 ${s.age} 歲以清心梵音溫潤疏導七手神尼滔天殺念，助其渡過心魔大劫並受贈烏木佛珠，史稱「慈手渡厄」。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'endure_seven_shadow_mad_fists',
        label: '寸步不退硬扛七影瘋拳，逼散其心魔',
        hint: '承受重創，拳掌大成得重寶',
        resolve: (s) => ({
          text: '石柱崩裂間你骨裂血染青磚仍一步不讓！直到她力盡跪哭、心魔冰消，親手交付「七疤烏木珠」與七影佛心。',
          health: -34,
          fame: 18,
          morality: 16,
          comprehension: 14,
          skills: { palm: 32, neigong: 20, qinggong: 10 },
          unlockMartial: true,
          removeTags: ['魔氣入體'],
          addItems: ['七疤烏木珠'],
          addTags: ['七影佛心', '暗傷纏身'],
          addTracks: { martial: 5, karma: 3 },
          setEnding: {
            id: 'ending_legend_jingsha_asura',
            title: '七影修羅',
            epitaph: `${s.character.name}於 ${s.age} 歲寸步不退硬扛七手神尼靜殺七影瘋拳，以血肉之軀震散其心魔並盡得真傳，留名「七影修羅」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'secret_mirror_zen_shatter_demon',
        label: '以無相禪喝直指本心，一聲震碎心魔',
        hint: '深厚佛緣悟性，微傷全收重寶',
        isSecret: true,
        available: (s) =>
          (s.tags.includes('佛緣深厚') ||
            s.tags.includes('清心寡慾') ||
            s.tags.includes('出家僧人')) &&
          s.comprehension >= 80,
        resolve: (s) => ({
          text: '你一聲清喝「七疤非罪，乃大慈大悲！」震散漫天煞氣。靜殺含淚卸下「七疤烏木珠」，徹夜印證圓滿佛心。',
          health: -8,
          morality: 30,
          fame: 24,
          comprehension: 20,
          skills: { palm: 30, neigong: 24 },
          unlockMartial: true,
          removeTags: ['魔氣入體', '暗傷纏身', '背負血仇'],
          addItems: ['七疤烏木珠'],
          addTags: ['七影佛心'],
          addTracks: { karma: 5, martial: 4 },
          setEnding: {
            id: 'ending_legend_jingsha_mercy',
            title: '慈手渡厄',
            epitaph: `${s.character.name}於 ${s.age} 歲以一聲無相禪喝震碎七手神尼數十年心魔，印證圓滿七影佛心、慈手渡人，留名「慈手渡厄」。`,
            category: 'virtue',
          },
        }),
      },
    ],
  },
];
