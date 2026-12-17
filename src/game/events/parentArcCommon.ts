import { getTotalMartial } from '../attributes';
import { getParentByBg, randInt } from '../eventRunner';
import type { GameState, MainEventDef } from '../types';

function getOriginParent(
  s: GameState,
  bg: string
): { role: string; name: string; alive: boolean } {
  if (s.character.father.backgroundId === bg) {
    return {
      role: '父親',
      name: s.character.father.name,
      alive: s.fatherAlive,
    };
  }
  return {
    role: '母親',
    name: s.character.mother.name,
    alive: s.motherAlive,
  };
}

// 平民五類父母出身・跨歲三幕傳承（流民乞丐／農戶／市井小販／手藝工匠／客棧掌櫃）
export const PARENT_ARC_COMMON: MainEventDef[] = [
  // =========================================================================
  // 1. beggar（流民乞丐／流落孤女）— 舊義之約
  // =========================================================================
  {
    id: 'pstory_beggar_1',
    title: '破窯分餅・舊義之約',
    weight: 13,
    focusTags: ['jianghu', 'martial'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      once: true,
      requiresParentBg: ['beggar'],
    },
    description: (s) => {
      const p = getParentByBg(s, ['beggar']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `寒夜${who}將僅剩的半塊冷餅遞給疤面老丐，老丐臨行低聲留下一句街頭暗語，囑你莫忘。`;
    },
    options: [
      {
        id: 'beggar_1_memorize',
        label: '牢記暗語追出巷口，替老丐披上舊蓑衣',
        hint: '結下舊義，增心性與拳腳根骨',
        resolve: () => ({
          text: '老丐拍拍你肩頭，傳你兩招護身推掌便沒入風雪，那句暗語從此烙在你心底。',
          morality: 10,
          fame: 4,
          skills: { palm: 5, qinggong: 3 },
          unlockMartial: true,
          addTags: ['逆運硬骨'],
          addFlags: ['pstory_beggar_1'],
          addTracks: { karma: 1, martial: 1 },
        }),
      },
      {
        id: 'beggar_1_streetwise',
        label: '向老丐討問市井門道，留心茶樓酒肆風聲',
        hint: '習市井機變，增悟性與碎銀',
        isDefault: true,
        resolve: () => ({
          text: '老丐見你機靈，將半生混跡三教九流的眼力傾囊相授，你自此在坊間如魚得水。',
          comprehension: 8,
          silver: randInt(25, 45),
          morality: -4,
          addTags: ['市井油滑'],
          addTracks: { intrigue: 1 },
        }),
      },
      {
        id: 'beggar_1_keep_ration',
        label: '心疼冷餅太金貴，冷眼送客護住家中餘糧',
        hint: '顧惜溫飽，增健康與銀兩偏冷',
        resolve: () => ({
          text: '你守住餘糧安穩熬過寒冬，身骨硬朗不少，卻再也沒在街頭見過那名疤面老丐。',
          health: 8,
          silver: randInt(30, 50),
          morality: -8,
          fortune: 3,
          addTags: ['逆運硬骨'],
          addTracks: { commerce: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_beggar_2',
    title: '荒城暗語・施粥黑幕',
    weight: 75,
    focusTags: ['jianghu', 'martial'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_beggar_1'],
      minFlagAgeGap: { flag: 'pstory_beggar_1', years: 6 },
      martialUnlocked: true,
      minMartial: 40,
    },
    description: (s) => {
      const p = getOriginParent(s, 'beggar');
      return `饑年你行經州城，群丐聽見昔日${p.role}${p.name}所傳暗語，跪求你揭發貪墨義糧的粥棚管事。`;
    },
    options: [
      {
        id: 'beggar_2_solo_raid',
        label: '夜闖糧倉奪糧分予飢民，事了拂衣而去',
        hint: '快意行俠，大增心性與名望',
        isDefault: true,
        resolve: () => ({
          text: '你翻牆放倒護院開倉放糧，救活百餘流民，雖未再追查舊脈，俠名已傳遍州府。',
          morality: 16,
          fame: 15,
          skills: { qinggong: 8, palm: 6 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'beggar_2_rally_beggars',
        label: '持暗語串聯群丐取證，押管事公審追查幕後',
        hint: '續接舊義之約，增武藝與人脈',
        resolve: () => ({
          text: '群丐齊證將貪徒繩之以法，白鬚老丐聞訊趕來，言有當年故人正候你赴最後一約。',
          morality: 12,
          fame: 12,
          comprehension: 5,
          skills: { palm: 8, qinggong: 6 },
          unlockMartial: true,
          addFlags: ['pstory_beggar_2'],
          addTracks: { karma: 1, martial: 1, intrigue: 1 },
        }),
      },
      {
        id: 'beggar_2_extort_steward',
        label: '截下密帳反敲管事厚銀，僅撥三成濟助粥棚',
        hint: '得鉅銀與城府，心性驟損',
        resolve: () => ({
          text: '管事嚇得雙手奉上重銀封口，流民勉強糊口，群丐望你的眼神卻從敬重轉為忌憚。',
          silver: randInt(160, 240),
          comprehension: 7,
          morality: -15,
          fame: -6,
          addTags: ['深沉城府'],
          addTracks: { commerce: 2, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_beggar_3',
    title: '九節託孤・青竹傳薪',
    weight: 105,
    focusTags: ['jianghu', 'martial'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_beggar_2'],
      minFlagAgeGap: { flag: 'pstory_beggar_2', years: 6 },
      custom: (s) => getTotalMartial(s.skills) >= 90 || s.fame >= 25,
    },
    description: (s) => {
      const p = getOriginParent(s, 'beggar');
      return `昔日受${p.role}${p.name}半餅之恩的老丐原是竹杖幫退隱九節長老，今遭叛徒圍殺破祠，危在旦夕。`;
    },
    options: [
      {
        id: 'beggar_3_inherit_staff',
        label: '殺入重圍救下老丐，承接九節青竹杖與絕學',
        hint: '得神兵絕學，大增掌法與輕功',
        resolve: (s) => ({
          text: s.items.includes('九節青竹杖')
            ? '你力挫叛徒救出老丐，他含笑將畢生掌法輕功傾囊相授，天下群丐聞名無不拱手稱尊。'
            : '你力挫叛徒救出老丐，他含笑奉上九節青竹杖與絕學心法，天下群丐聞名無不拱手稱尊。',
          morality: 20,
          fame: 25,
          health: -6,
          skills: { palm: 18, qinggong: 16, neigong: 10 },
          unlockMartial: true,
          addItems: s.items.includes('九節青竹杖') ? undefined : ['九節青竹杖'],
          addTags: ['俠義肝膽', '鐵掌開碑'],
          addTracks: { martial: 2, karma: 2 },
        }),
      },
      {
        id: 'beggar_3_honor_free',
        label: '助老丐擊退叛徒卻婉拒幫務，只求丐眾安生',
        hint: '不戀權位，大增心性內息名望',
        isDefault: true,
        resolve: () => ({
          text: '老丐讚你胸襟曠達，臨終將畢生內息心法相贈，昔日半塊冷餅之義至此圓滿無憾。',
          morality: 22,
          fame: 20,
          fortune: 10,
          skills: { neigong: 16, palm: 12, qinggong: 10 },
          unlockMartial: true,
          addTags: ['赤子仁心', '四海人脈'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'beggar_3_seize_network',
        label: '趁雙方俱傷奪走青竹杖與秘藏，獨霸暗樁',
        hint: '強奪信物鉅財，心性大墜',
        resolve: (s) => ({
          text: s.items.includes('九節青竹杖')
            ? '你踏過血泊奪走幫中秘籍與銀庫，暗中收編多處眼線，從此黑道聞你名號皆色變。'
            : '你踏過血泊奪走九節青竹杖與銀庫，暗中收編多處眼線，從此黑道聞你名號皆色變。',
          silver: randInt(260, 380),
          morality: -24,
          fame: -10,
          skills: { palm: 14, qimen: 12 },
          unlockMartial: true,
          addItems: s.items.includes('九節青竹杖') ? undefined : ['九節青竹杖'],
          addTags: ['深沉城府', '好勇鬥狠'],
          addTracks: { intrigue: 2, martial: 1 },
        }),
      },
    ],
  },

  // =========================================================================
  // 2. peasant（平凡農夫／平凡農婦）— 旱年水盟
  // =========================================================================
  {
    id: 'pstory_peasant_1',
    title: '旱溪刻界・祖田水盟',
    weight: 13,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      once: true,
      requiresParentBg: ['peasant'],
    },
    description: (s) => {
      const p = getParentByBg(s, ['peasant']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `酷旱裂土，${who}領你在乾溪石碑重刻水界，低聲道出本村與上游豪族一筆塵封的護渠血債。`;
    },
    options: [
      {
        id: 'peasant_1_save_crop',
        label: '先挑水救活自家禾苗，勸親人莫背舊怨',
        hint: '顧全溫飽，增健康與微財',
        resolve: () => ({
          text: '你揮汗挑水保住數畝薄田，秋收後家境稍寬，亦從中煉出一副耐勞硬朗的好體魄。',
          health: 10,
          silver: randInt(25, 45),
          morality: -4,
          addTags: ['逆運硬骨'],
          addTracks: { commerce: 1 },
        }),
      },
      {
        id: 'peasant_1_rubbing_oath',
        label: '跪在碑前拓下界文，立誓來日必護鄉梓水源',
        hint: '記下水盟舊誓，增心性與悟性',
        isDefault: true,
        resolve: () => ({
          text: '你將石界拓紙貼身收好，親人望著乾裂溪床長嘆一聲，眼中卻燃起久違的期盼。',
          morality: 10,
          comprehension: 5,
          health: 5,
          fame: 4,
          addTags: ['赤子仁心'],
          addFlags: ['pstory_peasant_1'],
          addTracks: { karma: 1 },
        }),
      },
      {
        id: 'peasant_1_survey_gate',
        label: '暗記上游水閘地勢漏洞，立志學藝脫離苦農',
        hint: '察勢謀生，增悟性與奇門',
        resolve: () => ({
          text: '你摸透山谷水流走勢，自此懂得借勢行事，心中早早埋下走出窮鄉僻壤的念頭。',
          comprehension: 8,
          morality: -6,
          skills: { qimen: 5 },
          unlockMartial: true,
          addTags: ['山野靈覺'],
          addTracks: { craft: 1, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_peasant_2',
    title: '斷流絕水・鄉老求援',
    weight: 75,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_peasant_1'],
      minFlagAgeGap: { flag: 'pstory_peasant_1', years: 6 },
      custom: (s) =>
        s.fame >= 15 || s.silver >= 200 || getTotalMartial(s.skills) >= 45,
    },
    description: (s) => {
      const p = getOriginParent(s, 'peasant');
      return `上游豪紳築壩斷流逼乾故鄉良田，幾位鄉老捧著昔日${p.role}${p.name}所刻界拓，千里尋你求救。`;
    },
    options: [
      {
        id: 'peasant_2_dig_wells',
        label: '解囊替全村開鑿深井，免鄉親受制於人',
        hint: '散財解急，大增心性與鄉望',
        resolve: () => ({
          text: '重銀化作清冽井水救活鄉民，只是上游豪紳仍霸著溪源未受懲治，村人終究低人一頭。',
          silver: -80,
          morality: 18,
          fame: 16,
          fortune: 6,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'peasant_2_night_breach',
        label: '夜潛山壩掘開缺口放水灌田，隱名離去',
        hint: '暗破石壩，增武藝與硬骨',
        isDefault: true,
        resolve: () => ({
          text: '轟然水聲救活千畝青苗，豪紳氣急敗壞卻查無憑證，你拂去泥濘悄然奔赴遠方。',
          morality: 10,
          fame: 10,
          health: -5,
          skills: { palm: 8, qinggong: 6 },
          unlockMartial: true,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 1, karma: 1 },
        }),
      },
      {
        id: 'peasant_2_unite_villages',
        label: '收下界拓聯結鄉勇蒐證，誓算清十年總帳',
        hint: '迎戰強權，續水盟大局',
        resolve: () => ({
          text: '你重立水盟號召下游三村聯名，並查出豪紳勾結胥吏黑幕，一場硬仗已無可避免。',
          morality: 12,
          fame: 14,
          comprehension: 6,
          skills: { neigong: 6, palm: 6 },
          unlockMartial: true,
          addFlags: ['pstory_peasant_2'],
          addTracks: { karma: 1, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_peasant_3',
    title: '公堂對質・青山決水',
    weight: 105,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_peasant_2'],
      minFlagAgeGap: { flag: 'pstory_peasant_2', years: 6 },
      custom: (s) =>
        getTotalMartial(s.skills) >= 80 || s.silver >= 400 || s.fame >= 35,
    },
    description: (s) => {
      const p = getOriginParent(s, 'peasant');
      return `十年水怨終至決戰！豪紳賄衙護壩，千百鄉親聚於溪畔，望你高舉昔日${p.role}${p.name}的石界拓本。`;
    },
    options: [
      {
        id: 'peasant_3_justice_smash',
        label: '擊潰護院並持鐵證逼縣令當堂拆壩歸水',
        hint: '以武護法，大增名望心性武功',
        resolve: () => ({
          text: '你拳震惡奴、鐵證如山，縣令懾於群情下令拆壩，清溪重奔下游，鄉人立碑頌你大德。',
          morality: 24,
          fame: 28,
          health: 8,
          skills: { palm: 14, neigong: 12 },
          unlockMartial: true,
          addTags: ['俠義肝膽', '赤子仁心'],
          addTracks: { karma: 2, martial: 2 },
        }),
      },
      {
        id: 'peasant_3_buyout_canal',
        label: '斥資買斷兩岸水權修築義渠，化怨為生機',
        hint: '重金定百年水契，增名望健康',
        isDefault: true,
        resolve: () => ({
          text: '你以重銀與威望迫使豪紳讓出河岸，修築石渠惠澤四鄉，連上游村落亦服你公正仁厚。',
          silver: -150,
          morality: 20,
          fame: 24,
          health: 12,
          fortune: 12,
          comprehension: 8,
          addTags: ['四海人脈', '散盡家財'],
          addTracks: { karma: 2, commerce: 2 },
        }),
      },
      {
        id: 'peasant_3_seize_water',
        label: '逼豪紳割讓私田水壩，由你獨掌三村水利',
        hint: '奪田吞財成霸主，心性大墜',
        resolve: () => ({
          text: '惡霸伏首獻契，三村水費田賦從此盡歸你名下，故土雖得水源，鄉人見你卻敬畏如官府。',
          silver: randInt(320, 480),
          morality: -22,
          fame: -8,
          comprehension: 10,
          addTags: ['深沉城府', '視財如命'],
          addTracks: { commerce: 2, intrigue: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // 3. vendor（市井小販／市井婦人）— 茶路舊契
  // =========================================================================
  {
    id: 'pstory_vendor_1',
    title: '焙火辨茶・南幫舊怨',
    weight: 13,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      once: true,
      requiresParentBg: ['vendor'],
    },
    description: (s) => {
      const p = getParentByBg(s, ['vendor']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `深夜${who}教你以鼻息辨識劣茶磚，指著舊商契嘆道，當年便是江南茶行聯手將自家趕出南路。`;
    },
    options: [
      {
        id: 'vendor_1_honest_stall',
        label: '練熟辨貨講價本事，在本城做穩小本買賣',
        hint: '腳踏實地生財，增銀兩悟性',
        isDefault: true,
        resolve: () => ({
          text: '你練就火眼金睛，街市上無人敢拿次貨欺瞞，小小茶攤日漸紅火，歲入頗豐。',
          silver: randInt(40, 70),
          comprehension: 6,
          morality: 4,
          addTags: ['財緣亨通'],
          addTracks: { commerce: 1 },
        }),
      },
      {
        id: 'vendor_1_mix_tea',
        label: '暗摻陳茶壓低本錢，先狠賺一筆快錢再說',
        hint: '厚利落袋得圓滑，心性微損',
        resolve: () => ({
          text: '你憑三寸不爛之舌賣出高價，銀袋鼓了起來，卻也悄悄摸清商海裡最黑的那套規矩。',
          silver: randInt(70, 110),
          comprehension: 4,
          morality: -10,
          addTags: ['市井油滑'],
          addTracks: { commerce: 1, intrigue: 1 },
        }),
      },
      {
        id: 'vendor_1_vow_route',
        label: '背熟南行印記與貨路，發誓來日重闖南茶道',
        hint: '立志重振茶路，增悟性與商略',
        resolve: () => ({
          text: '你把舊茶契細細摺好收入懷中，親人見你眼中精光閃動，笑著再教你三條走貨暗訣。',
          comprehension: 8,
          silver: randInt(25, 45),
          morality: 6,
          fame: 4,
          addTags: ['市井油滑'],
          addFlags: ['pstory_vendor_1'],
          addTracks: { commerce: 1, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_vendor_2',
    title: '寒冬囤茶・南行壟斷',
    weight: 75,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_vendor_1'],
      minFlagAgeGap: { flag: 'pstory_vendor_1', years: 6 },
      minSilver: 200,
      minComprehension: 35,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'vendor');
      return `數載商海有成，你行至江口正遇昔日逼垮${p.role}${p.name}的江南茶行囤茶抬價，壓榨沿途小販。`;
    },
    options: [
      {
        id: 'vendor_2_challenge_cartel',
        label: '暗購茶山直供貨源，掛舊字號正面宣戰南行',
        hint: '亮出舊契決戰商海，增悟性名望',
        resolve: () => ({
          text: '你截下兩船新茶打響字號，江南茶行大驚失色，派人遞帖約定來年秋市一決雌雄。',
          silver: -90,
          comprehension: 8,
          fame: 14,
          morality: 8,
          addFlags: ['pstory_vendor_2'],
          addTracks: { commerce: 2, intrigue: 1 },
        }),
      },
      {
        id: 'vendor_2_dump_profit',
        label: '趁茶價飛漲暗中拋貨套利，賺滿銀箱便收手',
        hint: '借勢大撈一筆，增鉅銀偏私',
        isDefault: true,
        resolve: () => ({
          text: '你在高點清光存茶大賺一筆，江南茶行吃個暗虧卻抓不到把柄，你自此笑傲商場。',
          silver: randInt(190, 290),
          comprehension: 6,
          morality: -12,
          addTags: ['財緣亨通'],
          addTracks: { commerce: 2 },
        }),
      },
      {
        id: 'vendor_2_aid_peddlers',
        label: '將平價好茶盡分小販解困，了卻心願離茶道',
        hint: '扶助微商，大增心性與人脈',
        resolve: () => ({
          text: '數十戶茶販免於破產，人人念你仁厚義氣，昔日家門遺憾也隨這盞平價熱茶消散。',
          silver: -60,
          morality: 18,
          fame: 16,
          fortune: 6,
          addTags: ['赤子仁心', '四海人脈'],
          addTracks: { karma: 2, commerce: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_vendor_3',
    title: '秋市茶戰・百年商道',
    weight: 105,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_vendor_2'],
      minFlagAgeGap: { flag: 'pstory_vendor_2', years: 6 },
      minSilver: 450,
      minComprehension: 50,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'vendor');
      return `秋茶開市，江南茶行傾銷壓價！滿江商船靜候勝負，你撫過昔日${p.role}${p.name}的舊茶契迎來終戰。`;
    },
    options: [
      {
        id: 'vendor_3_break_monopoly',
        label: '平價開倉並揭穿劣茶黑幕，粉碎南行壟斷',
        hint: '破壟斷惠蒼生，大增名望心性',
        resolve: () => ({
          text: '江南茶行信譽掃地轟然倒塌，百姓喝得起平價好茶，你的字號成了商界仁義標竿。',
          silver: -120,
          morality: 24,
          fame: 26,
          comprehension: 10,
          fortune: 10,
          addTags: ['俠義肝膽', '財緣亨通'],
          addTracks: { karma: 2, commerce: 2 },
        }),
      },
      {
        id: 'vendor_3_swallow_guild',
        label: '借銀莊抽貸逼破資金鏈，冷血吞併江南茶幫',
        hint: '獨霸茶路得鉅財鬼秤，心性驟墜',
        resolve: (s) => ({
          text: s.items.includes('黑心鬼秤')
            ? '昔日仇敵跪地交出印鑑與商棧，江南茶路從此唯你獨尊，滿倉銀子皆沾商戰血霜。'
            : '昔日仇敵跪地交出印鑑與黑心鬼秤，江南茶路從此唯你獨尊，滿倉銀子皆沾商戰血霜。',
          silver: randInt(480, 720),
          comprehension: 10,
          morality: -24,
          fame: -6,
          addItems: s.items.includes('黑心鬼秤') ? undefined : ['黑心鬼秤'],
          addTags: ['視財如命', '深沉城府'],
          addTracks: { commerce: 3, intrigue: 2 },
        }),
      },
      {
        id: 'vendor_3_fair_guild',
        label: '收編中小茶商另立公道茶盟，重訂公平茶規',
        hint: '立公道茶盟，大增悟性名望人脈',
        isDefault: true,
        resolve: () => ({
          text: '大小茶商齊聚麾下簽訂新約，你以仁智並濟重塑茶道秩序，天下商旅聞名無不敬服。',
          silver: randInt(160, 260),
          comprehension: 12,
          fame: 20,
          morality: 14,
          fortune: 8,
          addTags: ['四海人脈', '財緣亨通'],
          addTracks: { commerce: 2, intrigue: 1, karma: 1 },
        }),
      },
    ],
  },

  // =========================================================================
  // 4. artisan（手藝工匠／織布繡娘）— 奇巧師門
  // =========================================================================
  {
    id: 'pstory_artisan_1',
    title: '銅齒殘鎖・奇巧家訓',
    weight: 13,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      once: true,
      requiresParentBg: ['artisan'],
    },
    description: (s) => {
      const p = getParentByBg(s, ['artisan']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `${who}取出箱底未完工的銅齒鎖交給你，叮囑切莫替陌生人磨出最後一道齒槽，以免招禍。`;
    },
    options: [
      {
        id: 'artisan_1_study_lock',
        label: '珍藏殘鎖與圖樣，日夜鑽研齒輪咬合之理',
        hint: '承奇巧心法，增悟性與奇門',
        resolve: () => ({
          text: '你拆裝百遍漸悟機簧奧妙，指尖靈巧遠勝同齡，也牢牢記住了這道不能輕啟的忌諱。',
          comprehension: 8,
          morality: 6,
          skills: { qimen: 7 },
          unlockMartial: true,
          addTags: ['心靈手巧'],
          addFlags: ['pstory_artisan_1'],
          addTracks: { craft: 2 },
        }),
      },
      {
        id: 'artisan_1_civil_craft',
        label: '改將銅件製成日常省力器具，惠鄰賺手藝錢',
        hint: '巧藝惠鄰里，增心性與銀兩',
        isDefault: true,
        resolve: () => ({
          text: '你造出的省力紡車與水車大受歡迎，既得實惠銀錢，也免去捲入江湖機關是非之憂。',
          silver: randInt(40, 65),
          morality: 10,
          comprehension: 5,
          addTags: ['心靈手巧'],
          addTracks: { craft: 1, commerce: 1 },
        }),
      },
      {
        id: 'artisan_1_hidden_dart',
        label: '暗磨毒針機簧改作防身小匣，留作保命底牌',
        hint: '製暗機防身，增奇門卻偏陰狠',
        resolve: () => ({
          text: '你違背家訓暗添毒針彈簧，機括雖小卻足以見血封喉，自此出手多了一分冷峻戒心。',
          comprehension: 5,
          morality: -10,
          skills: { qimen: 9 },
          unlockMartial: true,
          addTags: ['深沉城府'],
          addTracks: { craft: 1, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_artisan_2',
    title: '蒙面重金・古庫開關',
    weight: 75,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_artisan_1'],
      minFlagAgeGap: { flag: 'pstory_artisan_1', years: 6 },
      minComprehension: 35,
      custom: (s) =>
        s.skills.qimen >= 18 ||
        s.tags.includes('心靈手巧') ||
        s.tags.includes('千機巧手'),
    },
    description: (s) => {
      const p = getOriginParent(s, 'artisan');
      return `蒙面客捧四百兩雪銀登門，求你依昔日${p.role}${p.name}銅齒鎖法，配出開啟古崖秘庫的最後一齒。`;
    },
    options: [
      {
        id: 'artisan_2_burn_blueprint',
        label: '斷然拒銀並焚去殘圖，恪守家訓遠離險局',
        hint: '守祖訓，大增心性悟性與巧藝',
        resolve: () => ({
          text: '蒙面客見你油鹽不進只得拂袖而去，你望著爐火中化灰的殘圖，心中一片坦蕩清朗。',
          morality: 18,
          fame: 12,
          comprehension: 8,
          skills: { qimen: 8 },
          unlockMartial: true,
          addTags: ['赤子仁心', '千機巧手'],
          addTracks: { karma: 2, craft: 1 },
        }),
      },
      {
        id: 'artisan_2_take_silver',
        label: '收下四百兩重金照單磨齒，銀貨兩訖不管後果',
        hint: '立得四百兩鉅銀，心性驟損',
        isDefault: true,
        resolve: () => ({
          text: '四百兩銀票落袋，三日後聽聞古崖傳出慘嚎與毒煙，你摸著冰涼銀錠，一夜未能合眼。',
          silver: 400,
          comprehension: 6,
          morality: -18,
          skills: { qimen: 10 },
          unlockMartial: true,
          addTags: ['視財如命'],
          addTracks: { commerce: 2, craft: 1 },
        }),
      },
      {
        id: 'artisan_2_counter_notch',
        label: '表面應允配鑰，暗留反制機關隨行探查古庫',
        hint: '設反制赴崖探秘，增奇門悟性',
        resolve: () => ({
          text: '你在齒槽多留半分暗榫，不動聲色隨蒙面客奔赴絕壁古庫，誓要揭開師門百年秘辛。',
          comprehension: 10,
          morality: 6,
          skills: { qimen: 12 },
          unlockMartial: true,
          addTags: ['千機巧手'],
          addFlags: ['pstory_artisan_2'],
          addTracks: { craft: 2, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_artisan_3',
    title: '絕壁機室・天工破局',
    weight: 105,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_artisan_2'],
      minFlagAgeGap: { flag: 'pstory_artisan_2', years: 6 },
      minComprehension: 50,
      custom: (s) => s.skills.qimen >= 38 || s.tags.includes('千機巧手'),
    },
    description: (s) => {
      const p = getOriginParent(s, 'artisan');
      return `絕壁石門洞開，內藏昔日${p.role}${p.name}先祖封存的殺陣機室！蒙面客拔刀欲滅口，箭雨已然上弦。`;
    },
    options: [
      {
        id: 'artisan_3_outsmart_claim',
        label: '撥動暗榫鎖死殺陣制服歹人，取走先祖千機匣',
        hint: '智破絕陣得神機，大增奇門悟性',
        resolve: (s) => ({
          text: s.items.includes('千機暗器')
            ? '反制機關瞬間鎖死滿壁毒箭，歹人束手就擒，你承繼祖傳天工秘卷，奇門造詣登峰造極！'
            : '反制機關瞬間鎖死滿壁毒箭，歹人束手就擒，你承繼千機暗器與秘卷，奇門造詣登峰造極！',
          comprehension: 14,
          morality: 14,
          fame: 22,
          skills: { qimen: 22, qinggong: 8 },
          unlockMartial: true,
          addItems: s.items.includes('千機暗器') ? undefined : ['千機暗器'],
          addTags: ['千機巧手'],
          addTracks: { craft: 3, martial: 2 },
        }),
      },
      {
        id: 'artisan_3_seal_chamber',
        label: '引動石門自毀永封殺器，僅抄走匠藝心法',
        hint: '毀殺器保蒼生，大增心性悟性',
        isDefault: true,
        resolve: () => ({
          text: '你驅走歹人後親手崩塌密室，讓亂世殺機永埋山腹，只帶走純粹精微的天工巧思。',
          comprehension: 16,
          morality: 24,
          fame: 20,
          fortune: 10,
          skills: { qimen: 18, neigong: 8 },
          unlockMartial: true,
          addTags: ['赤子仁心', '千機巧手'],
          addTracks: { karma: 2, craft: 2 },
        }),
      },
      {
        id: 'artisan_3_trap_slaughter',
        label: '反手觸發絕命箭陣坑殺同行，獨吞密室奇珍',
        hint: '血洗機室得寶鉅財，心性驟墜',
        resolve: (s) => ({
          text: s.items.includes('千機暗器')
            ? '慘叫聲在石壁間戛然而止，你踏過屍骸收走滿箱金銀秘卷，手藝越絕、心腸越冷。'
            : '慘叫聲在石壁間戛然而止，你踏過屍骸收走千機暗器與金銀，手藝越絕、心腸越冷。',
          silver: randInt(320, 460),
          comprehension: 12,
          morality: -26,
          fame: -10,
          skills: { qimen: 22 },
          unlockMartial: true,
          addItems: s.items.includes('千機暗器') ? undefined : ['千機暗器'],
          addTags: ['深沉城府', '千機巧手'],
          addTracks: { craft: 2, intrigue: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // 5. innkeeper（客棧掌櫃／客棧老闆娘）— 十年客棧約
  // =========================================================================
  {
    id: 'pstory_innkeeper_1',
    title: '櫃底封罈・雪紅之約',
    weight: 13,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      once: true,
      requiresParentBg: ['innkeeper'],
    },
    description: (s) => {
      const p = getParentByBg(s, ['innkeeper']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `雪夜重傷異客留下一罈紅蠟酒於櫃底，託${who}代守至「大雪轉紅之日」便消失於夜色中。`;
    },
    options: [
      {
        id: 'innkeeper_1_peek_seal',
        label: '趁夜揭開蠟封窺探線索，默記後再悄然復原',
        hint: '窺破暗秘，增悟性與城府',
        resolve: () => ({
          text: '你在蠟封夾層瞥見半張密圖便悄悄復原，雖不敢久留是非之物，卻自此學會審時度勢。',
          comprehension: 8,
          silver: randInt(25, 45),
          morality: -8,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'innkeeper_1_keep_vow',
        label: '牢記紅雪約言，將酒罈移入地窖妥善珍藏',
        hint: '重諾守約，增心性人脈與機緣',
        resolve: () => ({
          text: '你一諾千金守口如瓶，往來茶客皆讚你家客棧信義過人，生意與人脈也越做越廣。',
          morality: 10,
          fortune: 5,
          fame: 5,
          silver: randInt(20, 35),
          addTags: ['四海人脈'],
          addFlags: ['pstory_innkeeper_1'],
          addTracks: { karma: 1, intrigue: 1 },
        }),
      },
      {
        id: 'innkeeper_1_report_yamen',
        label: '怕惹殺身之禍，勸親人報官交罈領賞求安穩',
        hint: '避禍求安，得賞銀保太平',
        isDefault: true,
        resolve: () => ({
          text: '衙門收走酒罈賞了幾十兩銀子，客棧免受風波牽連，只是江湖客私下嫌你家不夠義氣。',
          silver: randInt(55, 85),
          health: 6,
          morality: -4,
          fame: -4,
          addTags: ['市井油滑'],
          addTracks: { commerce: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_innkeeper_2',
    title: '雙派搜鎮・蠟封秘蹤',
    weight: 75,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_innkeeper_1'],
      minFlagAgeGap: { flag: 'pstory_innkeeper_1', years: 6 },
      minSilver: 220,
      minComprehension: 35,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'innkeeper');
      return `兩大仇派殺入市鎮重金搜捕昔日${p.role}${p.name}所藏紅蠟酒罈，原來蠟封內藏著滅門真相。`;
    },
    options: [
      {
        id: 'innkeeper_2_divert_factions',
        label: '借商路耳目調虎離山，死守酒罈靜候原主',
        hint: '智守舊約，續十年紅雪之約',
        resolve: () => ({
          text: '你放出假訊引開兩幫眼線，懷抱酒罈安然脫身，靜待當年那名異客現身了結舊約。',
          comprehension: 8,
          morality: 12,
          fame: 12,
          fortune: 6,
          addFlags: ['pstory_innkeeper_2'],
          addTracks: { intrigue: 2, karma: 1 },
        }),
      },
      {
        id: 'innkeeper_2_publicize_truth',
        label: '將蠟封密信公諸武林官府，迫使兩派罷兵',
        hint: '公開真相平禍，大增心性名望',
        isDefault: true,
        resolve: () => ({
          text: '真相大白於天下，一場血洗市鎮的慘劇消弭無形，雖失私約卻救下滿鎮無辜百姓。',
          morality: 16,
          fame: 18,
          comprehension: 6,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'innkeeper_2_auction_jar',
        label: '暗中向出價最高一方拍賣酒罈，坐收厚利',
        hint: '高價賣密，得鉅銀損心性',
        resolve: () => ({
          text: '重金秘密過手，兩派隨即在城外殺得血流成河，你關起門窗獨自清點冰冷銀票。',
          silver: randInt(250, 360),
          comprehension: 6,
          morality: -20,
          fame: -10,
          addTags: ['深沉城府', '視財如命'],
          addTracks: { commerce: 2, intrigue: 2 },
        }),
      },
    ],
  },
  {
    id: 'pstory_innkeeper_3',
    title: '紅雪歸人・十年一諾',
    weight: 105,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      once: true,
      requiresFlags: ['pstory_innkeeper_2'],
      minFlagAgeGap: { flag: 'pstory_innkeeper_2', years: 6 },
      minSilver: 450,
      minComprehension: 50,
      forbidsTags: ['出家僧人'],
    },
    description: (s) => {
      const p = getOriginParent(s, 'innkeeper');
      return `雪夜染紅，當年異客白髮歸來討取昔日${p.role}${p.name}代守的紅蠟酒罈，兩派追兵已殺至門前。`;
    },
    options: [
      {
        id: 'innkeeper_3_deliver_promise',
        label: '奉還完好酒罈，傾力護送白髮異客殺出重圍',
        hint: '十年一諾圓滿，得酒壺與身法',
        resolve: (s) => ({
          text: s.items.includes('白玉酒壺')
            ? '異客暢飲陳釀大笑而去，臨別傳你畢生身法內息，稱讚你家兩代人信義重於泰山！'
            : '異客暢飲陳釀大笑而去，臨別贈你白玉酒壺與身法，稱讚你家兩代人信義重於泰山！',
          morality: 22,
          fame: 24,
          fortune: 12,
          skills: { qinggong: 16, neigong: 12 },
          unlockMartial: true,
          addItems: s.items.includes('白玉酒壺') ? undefined : ['白玉酒壺'],
          addTags: ['俠義肝膽', '四海人脈'],
          addTracks: { karma: 2, whimsy: 2, martial: 1 },
        }),
      },
      {
        id: 'innkeeper_3_mediate_feud',
        label: '啟封揭穿幕後真兇，斡旋兩派化解十年血仇',
        hint: '智解宿怨，大增悟性名望得酒壺',
        isDefault: true,
        resolve: (s) => ({
          text: s.items.includes('白玉酒壺')
            ? '原來兩派滅門另有黑手，三方收兵共飲冰釋前嫌，白髮異客含淚拱手長拜致謝。'
            : '原來兩派滅門另有黑手，三方收兵共飲冰釋前嫌，白髮異客含淚贈你白玉酒壺致謝。',
          comprehension: 14,
          morality: 20,
          fame: 26,
          fortune: 10,
          silver: randInt(120, 200),
          addItems: s.items.includes('白玉酒壺') ? undefined : ['白玉酒壺'],
          addTags: ['四海人脈', '過目不忘'],
          addTracks: { intrigue: 2, karma: 2, whimsy: 1 },
        }),
      },
      {
        id: 'innkeeper_3_extort_all',
        label: '扣下蠟封逼三方重金贖秘，反掌兩派命脈',
        hint: '挾秘牟取鉅財權勢，心性大墜',
        resolve: () => ({
          text: '白髮異客氣極吐血，兩派不得不奉重銀封口，你從此執掌地下耳目、富甲一方。',
          silver: randInt(460, 680),
          comprehension: 12,
          morality: -26,
          fame: -12,
          addTags: ['深沉城府', '視財如命'],
          addTracks: { commerce: 3, intrigue: 3 },
        }),
      },
    ],
  },
];
