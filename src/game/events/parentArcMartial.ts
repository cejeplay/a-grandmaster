import { getParentByBg, randInt } from '../eventRunner';
import type { GameState, MainEventDef } from '../types';

function getOriginParent(
  s: GameState,
  bg: string
): { role: string; name: string; alive: boolean; ref: string } | null {
  const fMatch = s.character.father.backgroundId === bg;
  const mMatch = s.character.mother.backgroundId === bg;
  if (fMatch && mMatch) {
    if (s.fatherAlive && !s.motherAlive) {
      const name = s.character.father.name;
      return { role: '父親', name, alive: true, ref: `父親${name}` };
    }
    if (s.motherAlive && !s.fatherAlive) {
      const name = s.character.mother.name;
      return { role: '母親', name, alive: true, ref: `母親${name}` };
    }
    const name = s.character.father.name;
    const alive = s.fatherAlive;
    return {
      role: '父親',
      name,
      alive,
      ref: alive ? `父親${name}` : `昔日父親${name}`,
    };
  }
  if (fMatch) {
    const name = s.character.father.name;
    const alive = s.fatherAlive;
    return {
      role: '父親',
      name,
      alive,
      ref: alive ? `父親${name}` : `昔日父親${name}`,
    };
  }
  if (mMatch) {
    const name = s.character.mother.name;
    const alive = s.motherAlive;
    return {
      role: '母親',
      name,
      alive,
      ref: alive ? `母親${name}` : `昔日母親${name}`,
    };
  }
  return null;
}

// 商武與名門五脈終身三幕親緣傳承（5 出身 × 3 幕 = 15 個事件）
export const PARENT_ARC_MARTIAL: MainEventDef[] = [
  // =========================================================================
  // 一、行商富賈／商賈之女（merchant）— 沉船商仇
  // =========================================================================
  {
    id: 'pstory_merchant_1',
    title: '水漬船單・沉舟舊怨',
    weight: 13,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['merchant'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['merchant']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `燈下整理舊箱，${who}摩挲一張水漬斑駁的江運船單，低聲道出昔年摯友暗鑿船底、吞沒全家百箱絲綢的舊恨。`;
    },
    options: [
      {
        id: 'merchant_1_learn_trade',
        label: '勸親人放下舊怨，留心學記家傳算盤與貨路',
        hint: '增銀兩悟性與心性，得財緣亨通',
        isDefault: true,
        resolve: () => ({
          text: '你寬慰親人來日方長，潛心學熟江南水陸商道與記帳之法，家業漸起，心境亦寬。',
          silver: randInt(90, 150),
          comprehension: 6,
          morality: 8,
          addTags: ['財緣亨通'],
          addTracks: { commerce: 2 },
        }),
      },
      {
        id: 'merchant_1_ruthless_craft',
        label: '問明當年行賄關節，暗學黑市壓價與商戰門道',
        hint: '進帳銀兩與悟性，漸染利慾之心',
        resolve: () => ({
          text: '你追問商場傾軋內幕，反倒摸清行市操縱訣竅，未及弱冠便賺得厚利，對銀錢愈發執著。',
          silver: randInt(160, 240),
          comprehension: 8,
          morality: -10,
          addTags: ['視財如命'],
          addTracks: { commerce: 2, intrigue: 1 },
        }),
      },
      {
        id: 'merchant_1_copy_tally',
        label: '細抄船單行號與暗印，誓要親手討回這筆血帳',
        hint: '大增悟性與財運，心懷銳利商算',
        resolve: () => ({
          text: '你一筆一畫臨摹船單暗印收進袖底，從此鑽研江運商律與算學，暗中積蓄實力。',
          silver: randInt(80, 130),
          comprehension: 10,
          fortune: 4,
          morality: -4,
          addTags: ['財緣亨通'],
          addFlags: ['pstory_merchant_1'],
          addTracks: { commerce: 2, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_merchant_2',
    title: '江淮糧標・仇家重逢',
    weight: 75,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_merchant_1'],
      minFlagAgeGap: { flag: 'pstory_merchant_1', years: 6 },
      minSilver: 350,
      minComprehension: 40,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'merchant');
      const who = p ? p.ref : '家中長輩';
      return `你已是商場新銳，赴金陵競奪江淮大宗漕糧標書，卻見堂上氣派豪商正是當年害慘${who}的叛友商號！`;
    },
    options: [
      {
        id: 'merchant_2_probe_fraud',
        label: '暗查對方船隊暗倉與倉單漏洞，先奪半成糧標',
        hint: '破財佈局增悟性，摸清商號底細',
        resolve: () => ({
          text: '你花重銀買通碼頭腳夫，既奪下急需糧標，更查出該商號長年虛報沉船詐保的破綻！',
          silver: -140,
          comprehension: 12,
          fame: 8,
          morality: -4,
          addTags: ['深沉城府'],
          addFlags: ['pstory_merchant_2'],
          addTracks: { commerce: 2, intrigue: 2 },
        }),
      },
      {
        id: 'merchant_2_steady_flip',
        label: '按市價穩健競標不正面衝突，趁高價倒手獲利',
        hint: '穩賺厚銀與人脈，避開商戰風波',
        isDefault: true,
        resolve: () => ({
          text: '你沉住氣不與舊仇硬碰，反借兩家競價之勢高價拋出囤糧，穩穩賺進大把白銀。',
          silver: randInt(280, 420),
          comprehension: 6,
          fame: 6,
          morality: 4,
          addTags: ['四海人脈'],
          addTracks: { commerce: 3 },
        }),
      },
      {
        id: 'merchant_2_denounce_publicly',
        label: '當眾掀出舊年沉船船單斥責其不義，逼其讓標',
        hint: '揚名增心性，卻打草驚蛇損銀兩',
        resolve: () => ({
          text: '你當場亮出舊單痛斥其昔年惡行，雖贏得滿堂商客側目敬重，卻遭對方聯手抬價排擠。',
          silver: -120,
          fame: 16,
          morality: 14,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, commerce: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_merchant_3',
    title: '江瀾收網・商海清算',
    weight: 105,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_merchant_2'],
      minFlagAgeGap: { flag: 'pstory_merchant_2', years: 6 },
      minSilver: 700,
      minComprehension: 55,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'merchant');
      const who = p ? p.ref : '家中長輩';
      return `秋汛將至，仇家商號傾盡家資押注南運船隊。你手握其船運把柄與滿倉現銀，替${who}清算舊帳的時機已至！`;
    },
    options: [
      {
        id: 'merchant_3_bankrupt',
        label: '聯手錢莊抽乾其銀根，低價吞併整條江運商路',
        hint: '暴賺巨銀，心性大降成冷血巨賈',
        resolve: () => ({
          text: '你一夜抽銀逼得仇家商號傾家蕩產，數十艘商船盡歸名下，江淮商界無不畏你手段冷酷！',
          silver: 1300,
          morality: -18,
          fame: 10,
          comprehension: 8,
          addTags: ['視財如命'],
          addTracks: { commerce: 4, intrigue: 2 },
        }),
      },
      {
        id: 'merchant_3_expose_compensate',
        label: '公開其鑿船詐保鐵證，將賠銀全數撫卹水手遺孤',
        hint: '大漲名望心性，贏得四海人脈',
        resolve: () => ({
          text: '你當眾揭發其多年沉船害命罪證，將查沒賠銀盡分當年溺亡水手遺屬，義商之名傳遍大江南北！',
          fame: 26,
          morality: 24,
          silver: 260,
          addTags: ['四海人脈'],
          addTracks: { karma: 4, commerce: 2 },
        }),
      },
      {
        id: 'merchant_3_merge_firms',
        label: '以把柄逼其交出股權，合併商號立約重開太平航線',
        hint: '獲豐厚銀兩與大悟性，商路長青',
        isDefault: true,
        resolve: () => ({
          text: '你免去血本無歸之爭，逼對方交出主事權併入自家字號，從此江運暢通無阻，財悟雙收。',
          silver: 700,
          comprehension: 14,
          morality: 6,
          fame: 14,
          addTags: ['財緣亨通'],
          addTracks: { commerce: 3, intrigue: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // 二、鏢局鏢師／鏢局女眷（escort）— 最後紅鏢
  // =========================================================================
  {
    id: 'pstory_escort_1',
    title: '褪色紅旗・未竟鏢諾',
    weight: 13,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['escort'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['escort']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `驟雨敲簷，${who}親手高掛一面褪色紅鏢旗，望著殘缺旗角嘆道，二十年前曾有一趟急鏢未能護送到岸，至今難安。`;
    },
    options: [
      {
        id: 'escort_1_remember_vow',
        label: '記下紅旗暗記與護鏢規矩，誓替親人了卻舊諾',
        hint: '增拳掌輕功與心性，凝俠義肝膽',
        isDefault: true,
        resolve: () => ({
          text: '你鄭重記下鏢局暗語與那趟未竟鏢路，自此苦練拳腳步法，立志守住一個「信」字。',
          skills: { palm: 6, qinggong: 6 },
          unlockMartial: true,
          morality: 10,
          fame: 4,
          addTags: ['俠義肝膽'],
          addFlags: ['pstory_escort_1'],
          addTracks: { martial: 2, karma: 1 },
        }),
      },
      {
        id: 'escort_1_train_iron',
        label: '請教當年遇襲破綻，專在雨夜苦練保命硬功',
        hint: '略耗體力，增內功拳掌與硬骨',
        resolve: () => ({
          text: '你逐一拆解當年失手處，雨夜負重苦練下盤與護體內息，雖添疲累，筋骨卻硬如精鐵。',
          health: -4,
          skills: { palm: 8, neigong: 6 },
          unlockMartial: true,
          morality: 4,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 2 },
        }),
      },
      {
        id: 'escort_1_learn_bribe',
        label: '直言走鏢賣命不划算，轉向親人討教黑道過路術',
        hint: '得銀兩悟性與輕功，心性漸偏圓滑',
        resolve: () => ({
          text: '你熟背各路山頭切口與打點章法，不靠硬拚便替家中省下不少盤纏，行事愈發精明。',
          silver: randInt(55, 95),
          comprehension: 6,
          skills: { qinggong: 6 },
          unlockMartial: true,
          morality: -8,
          addTags: ['市井油滑'],
          addTracks: { commerce: 1, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_escort_2',
    title: '半枚鐵印・黑棺紅鏢',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_escort_1'],
      minFlagAgeGap: { flag: 'pstory_escort_1', years: 6 },
      martialUnlocked: true,
      minMartial: 55,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'escort');
      const who = p ? p.ref : '家中長輩';
      return `一名素衣青年捧著半枚玄鐵鏢印尋上門來，稱乃昔日託鏢主家之孫，懇請你承接${who}舊諾，護送一口封死烏木棺穿越匪區！`;
    },
    options: [
      {
        id: 'escort_2_triple_fee',
        label: '開價三倍鏢銀才肯出馬，只保送到關口便交割',
        hint: '進帳厚銀與拳掌，心性名望略損',
        resolve: () => ({
          text: '你按規矩收足重金，一路硬橋硬馬殺出關口便銀貨兩訖，不問棺中究係何人何物。',
          silver: randInt(240, 360),
          skills: { palm: 10 },
          unlockMartial: true,
          morality: -8,
          fame: -4,
          addTracks: { commerce: 2, martial: 1 },
        }),
      },
      {
        id: 'escort_2_honor_seal',
        label: '核對印紋當場接下紅鏢，分文不取踏上險道',
        hint: '增名望心性與輕功，身入匪境',
        resolve: () => ({
          text: '你雙手合起半枚鐵印，插起紅旗親自押棺北上，沿途連過三處暗哨，身法更見矯健！',
          skills: { qinggong: 10, palm: 8 },
          unlockMartial: true,
          fame: 12,
          morality: 12,
          addTags: ['俠義肝膽'],
          addFlags: ['pstory_escort_2'],
          addTracks: { martial: 2, karma: 2 },
        }),
      },
      {
        id: 'escort_2_hire_guards',
        label: '婉拒護棺差事，改以重銀替對方另雇官軍護行',
        hint: '破財保身增悟性，穩妥了結舊債',
        isDefault: true,
        resolve: (s) => ({
          text: '你深知此行兇險莫測，自掏腰包替主家疏通官道驛卒護送，雖破了財卻保得雙方周全。',
          silver: -Math.min(s.silver, 140),
          comprehension: 8,
          morality: 6,
          fame: 4,
          addTracks: { karma: 1, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_escort_3',
    title: '狼牙峽伏・終護紅鏢',
    weight: 105,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_escort_2'],
      minFlagAgeGap: { flag: 'pstory_escort_2', years: 6 },
      minMartial: 115,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'escort');
      const who = p ? p.ref : '家中長輩';
      return `行至狼牙峽絕壁，數十名黑衣死士滾木封路，叫囂交出烏木棺便饒你不死。紅鏢旗在狂風中獵獵作響，彷彿${who}正凝望於你！`;
    },
    options: [
      {
        id: 'escort_3_fight_through',
        label: '怒吼「人在鏢在」，硬撼死士血戰殺出狼牙峽！',
        hint: '重傷換拳輕大進，名動綠林得厚酬',
        resolve: (s) => {
          const hasFlag = s.items.includes('暗記黑鏢旗');
          return {
            text: hasFlag
              ? '你浴血力斃匪首護棺入城，終圓廿載紅鏢之諾！主家重金叩謝，江湖皆敬你一諾千金。'
              : '你浴血力斃匪首護棺入城，拾得匪寨「暗記黑鏢旗」，終圓廿載紅鏢之諾，俠名震動南北！',
            health: -20,
            skills: { palm: 12, qinggong: 10 },
            unlockMartial: true,
            fame: 28,
            morality: 18,
            silver: hasFlag ? 700 : 180,
            addItems: hasFlag ? undefined : ['暗記黑鏢旗'],
            addTags: ['逆運硬骨'],
            addTracks: { martial: 4, karma: 3 },
          };
        },
      },
      {
        id: 'escort_3_decoy_route',
        label: '假借議和放出空棺誘敵，暗借棧道飛渡絕壁',
        hint: '大增悟性與輕功，智破絕境保周全',
        isDefault: true,
        resolve: () => ({
          text: '你巧設空棺疑兵引開埋伏，趁夜率隊借懸崖棧道飛馳過峽，未損一人便圓滿交鏢！',
          comprehension: 16,
          skills: { qinggong: 16 },
          unlockMartial: true,
          fame: 14,
          morality: 10,
          addTracks: { martial: 2, intrigue: 3 },
        }),
      },
      {
        id: 'escort_3_side_deal',
        label: '撬開棺縫窺破密卷真相，與匪首暗分重金撤離',
        hint: '暴得千兩白銀，心性驟墜毀鏢譽',
        resolve: () => ({
          text: '你撬開夾層見內藏官銀與密帳，乾脆與匪首暗中分贓揚長而去，昔年紅鏢信譽自此蒙塵。',
          silver: 1000,
          morality: -20,
          fame: -16,
          addTags: ['視財如命'],
          addTracks: { commerce: 3, intrigue: 3 },
        }),
      },
    ],
  },

  // =========================================================================
  // 三、武館教頭／武師傳人（instructor）— 破招之憾
  // =========================================================================
  {
    id: 'pstory_instructor_1',
    title: '舊傷肩骨・破招之憾',
    weight: 13,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['instructor'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['instructor']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `陰雨寒夜，${who}揉著隱隱作痛的右肩舊傷苦笑，說昔年擂台便因一式變招稍慢半拍，痛失武館魁首之名。`;
    },
    options: [
      {
        id: 'instructor_1_tend_shoulder',
        label: '端藥替親人推拿活血，勸其勿再掛懷昔日虛名',
        hint: '增健康心性與內功，家門安寧和睦',
        isDefault: true,
        resolve: () => ({
          text: '你細心熬藥替親人舒活肩脈，陪其從吐納養氣練起，雖無爭勝之心，根基反倒紮實沉厚。',
          health: 8,
          morality: 10,
          skills: { neigong: 8 },
          unlockMartial: true,
          addTags: ['赤子仁心'],
          addTracks: { martial: 1, karma: 1 },
        }),
      },
      {
        id: 'instructor_1_study_flaw',
        label: '請親人演練當年敗招，徹夜拆解尋求化險奇法',
        hint: '增拳掌悟性與心靈手巧，誓破舊局',
        resolve: () => ({
          text: '你盯著那半拍破綻反覆推演至天明，雖挨了幾記試手微痛，卻已隱隱摸出以巧破拙的門徑！',
          health: -4,
          comprehension: 8,
          morality: 6,
          skills: { palm: 8 },
          unlockMartial: true,
          addTags: ['心靈手巧'],
          addFlags: ['pstory_instructor_1'],
          addTracks: { martial: 2, craft: 1 },
        }),
      },
      {
        id: 'instructor_1_hard_fist',
        label: '咬牙立誓加倍硬練剛拳，要用鐵臂壓垮一切對手',
        hint: '損微血大增拳掌硬骨，略顯爭強',
        resolve: () => ({
          text: '你日夜猛擊砂袋練出滿手老繭，拳勢愈發剛猛霸道，逢人切磋皆要分個高下才罷休。',
          health: -6,
          morality: -6,
          skills: { palm: 10 },
          unlockMartial: true,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 2 },
        }),
      },
    ],
  },
  {
    id: 'pstory_instructor_2',
    title: '演武台譏・門風受辱',
    weight: 75,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      requiresFlags: ['pstory_instructor_1'],
      minFlagAgeGap: { flag: 'pstory_instructor_1', years: 6 },
      martialUnlocked: true,
      minMartial: 55,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'instructor');
      const who = p ? p.ref : '家中長輩';
      return `城中演武大會上，昔年對頭武館的首席弟子當眾點破你拳路破綻，譏笑${who}一脈不過是花拳繡腿！`;
    },
    options: [
      {
        id: 'instructor_2_endure_cultivate',
        label: '拱手認下招式不足，返家閉門重修內家心法',
        hint: '微損名望，穩增內功與悟性修養',
        isDefault: true,
        resolve: () => ({
          text: '你壓下火氣抱拳致謝離場，回去靜心打熬內息，將嘲諷化作進境資糧，不與一時口舌計較。',
          fame: -6,
          morality: 10,
          comprehension: 8,
          skills: { neigong: 12 },
          unlockMartial: true,
          addTracks: { martial: 2, karma: 1 },
        }),
      },
      {
        id: 'instructor_2_brawl_rage',
        label: '當場暴怒撲上以命換傷，趁亂一拳震傷對方肩骨',
        hint: '負傷損心性，拳掌驟漲顯狠辣',
        resolve: () => ({
          text: '你不顧比武規矩貼身硬扛兩掌，反手重擊其右肩！對方慘叫倒地，群豪皆議你下手太毒。',
          health: -12,
          morality: -12,
          fame: -4,
          skills: { palm: 14 },
          unlockMartial: true,
          addTags: ['好勇鬥狠'],
          addTracks: { martial: 2 },
        }),
      },
      {
        id: 'instructor_2_formal_challenge',
        label: '從容亮出改良半式震退其試探，約期登門正式切磋',
        hint: '增名望拳掌悟性，接下正大戰約',
        resolve: () => ({
          text: '你順勢卸去對方刁鑽扣腕，反遞半式新拳逼其倒退三步，滿場喝彩！對方鐵青臉色接下戰帖。',
          fame: 12,
          comprehension: 8,
          morality: 6,
          skills: { palm: 10, neigong: 6 },
          unlockMartial: true,
          addFlags: ['pstory_instructor_2'],
          addTracks: { martial: 3 },
        }),
      },
    ],
  },
  {
    id: 'pstory_instructor_3',
    title: '登館問拳・百年雪恥',
    weight: 105,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      requiresFlags: ['pstory_instructor_2'],
      minFlagAgeGap: { flag: 'pstory_instructor_2', years: 6 },
      minMartial: 115,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'instructor');
      const who = p ? p.ref : '家中長輩';
      return `你應約親赴對頭武館正堂，老館主攜門人列陣迎戰，起手正是當年重創${who}肩骨的殺招「鎖雲扣」！`;
    },
    options: [
      {
        id: 'instructor_3_shatter_move',
        label: '施展千錘百鍊的破勢反拳，當堂震碎鎖雲扣！',
        hint: '拳內大進名震武林，贏得護臂秘寶',
        resolve: (s) => {
          const hasRing = s.items.includes('青雲鐵臂環');
          return {
            text: hasRing
              ? '你以改良新招硬破「鎖雲扣」，一掌震退老館主三步！全堂俯首稱服，家傳拳法終洗雪廿年舊憾！'
              : '你以改良新招硬破「鎖雲扣」，老館主慨嘆服輸，親贈鎮館「青雲鐵臂環」，家門拳威震動全城！',
            skills: { palm: 14, neigong: 12 },
            unlockMartial: true,
            fame: 28,
            morality: 8,
            silver: hasRing ? 350 : 120,
            addItems: hasRing ? undefined : ['青雲鐵臂環'],
            addTags: ['逆運硬骨'],
            addTracks: { martial: 4, karma: 1 },
          };
        },
      },
      {
        id: 'instructor_3_gentle_win',
        label: '內息綿綿化勁收掌於三寸前，點到即止留其顏面',
        hint: '大增心性與深厚內功，盡顯宗師度',
        isDefault: true,
        resolve: () => ({
          text: '你勁力透背卻於毫釐間收手，老館主額頭滲汗、當眾拱手認敗，武林上下盛讚你有宗師氣度！',
          morality: 22,
          fame: 18,
          skills: { neigong: 18 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { martial: 3, karma: 3 },
        }),
      },
      {
        id: 'instructor_3_trade_manuals',
        label: '收招拱手提議互換拳譜切磋，化解兩家數十年心結',
        hint: '悟性大漲且獲四海人脈，化敵為友',
        resolve: () => ({
          text: '你坦蕩分享破招心得，老館主亦傾囊相授本門勁路，兩家盡釋前嫌、合辦武會，聲望大開！',
          comprehension: 18,
          morality: 14,
          fame: 16,
          skills: { palm: 10 },
          unlockMartial: true,
          addTags: ['四海人脈'],
          addTracks: { martial: 2, craft: 2, karma: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // 四、落魄劍客／江湖散人（wanderer）— 未寄舊信
  // =========================================================================
  {
    id: 'pstory_wanderer_1',
    title: '醉月喃語・未寄舊信',
    weight: 13,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['wanderer'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['wanderer']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `月下獨酌，${who}醉眼摩挲一封泛黃未寄的舊信，輕哼起奇異雙劍節拍，喃喃自責廿年前危急時拋下了結義故人。`;
    },
    options: [
      {
        id: 'wanderer_1_comfort_parent',
        label: '替親人披衣斟茶，勸說既往已矣只求平安度日',
        hint: '增健康心性與內功，陪伴親人解憂',
        resolve: () => ({
          text: '你默默守在身旁聽盡往事，親人酒醒後長嘆釋懷，反倒將壓箱底的吐納心法傾囊相授。',
          health: 6,
          morality: 10,
          skills: { neigong: 8 },
          unlockMartial: true,
          addTags: ['赤子仁心'],
          addTracks: { karma: 1, martial: 1 },
        }),
      },
      {
        id: 'wanderer_1_lone_blade',
        label: '冷眼看透江湖義氣原是虛言，獨自提木劍練狠招',
        hint: '劍法驟進心漸孤冷，得孤僻執念',
        isDefault: true,
        resolve: () => ({
          text: '你聽完只覺世間交情薄如紙，自此夜夜獨自揮劍不願輕信他人，劍路卻愈發凌厲決絕。',
          morality: -8,
          skills: { sword: 10 },
          unlockMartial: true,
          addTags: ['孤僻執念'],
          addTracks: { martial: 2 },
        }),
      },
      {
        id: 'wanderer_1_memorize_rhythm',
        label: '細聽那段雙劍節拍並記下故人名號，決意代傳此信',
        hint: '增劍法輕功與俠氣，銘記未了義債',
        resolve: () => ({
          text: '你牢記那段古怪劍拍與未寄信上名號，月下試演步法竟隱合劍理，心中暗誓有朝一日必償此債。',
          morality: 8,
          comprehension: 4,
          skills: { sword: 8, qinggong: 6 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addFlags: ['pstory_wanderer_1'],
          addTracks: { martial: 2, karma: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_wanderer_2',
    title: '荒驛雙拍・孤客寒鋒',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_wanderer_1'],
      minFlagAgeGap: { flag: 'pstory_wanderer_1', years: 6 },
      martialUnlocked: true,
      minMartial: 50,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'wanderer');
      const who = p ? p.ref : '家中長輩';
      return `塞外殘雪古道，你與一名神情陰鬱的獨行劍客錯身起爭，對方出手快如雷霆，劍韻竟與${who}醉後所哼節拍分毫不差！`;
    },
    options: [
      {
        id: 'wanderer_2_echo_rhythm',
        label: '收劍改用親人舊拍應和半式，道出那封未寄舊信',
        hint: '增劍法心性，令孤客驟然收鋒',
        resolve: () => ({
          text: '你劍尖輕敲舊拍、報出故人名諱，孤客渾身一震急收殺招，冷聲約你月圓之夜赴老石橋一見！',
          skills: { sword: 12, qinggong: 6 },
          unlockMartial: true,
          morality: 8,
          fame: 6,
          addFlags: ['pstory_wanderer_2'],
          addTracks: { martial: 2, karma: 2 },
        }),
      },
      {
        id: 'wanderer_2_duel_fierce',
        label: '不提舊事只管傾力硬拚，從其殺招中偷學變式',
        hint: '負傷損微德，劍法悟性大幅精進',
        resolve: () => ({
          text: '你與對方雪中疾鬥五十餘合，肩頭被劃開血口卻窺破雙劍精髓，兩人最終各自拂袖離去。',
          health: -12,
          morality: -6,
          comprehension: 8,
          skills: { sword: 14 },
          unlockMartial: true,
          addTags: ['孤僻執念'],
          addTracks: { martial: 3 },
        }),
      },
      {
        id: 'wanderer_2_evade_snow',
        label: '借輕功點雪遠遁避其鋒芒，暗自記下此人行蹤',
        hint: '全身而退，增輕功與江湖見識',
        isDefault: true,
        resolve: () => ({
          text: '你見對方殺氣太盛不願無端纏鬥，踏雪疾退數丈脫身，雖未交談卻將那套快劍節拍牢記於心。',
          skills: { qinggong: 12 },
          unlockMartial: true,
          comprehension: 6,
          morality: 2,
          addTracks: { martial: 1, intrigue: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_wanderer_3',
    title: '寒橋酒劍・宿債終清',
    weight: 105,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_wanderer_2'],
      minFlagAgeGap: { flag: 'pstory_wanderer_2', years: 6 },
      minMartial: 110,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'wanderer');
      const who = p ? p.ref : '家中長輩';
      return `月灑斷橋，孤客提一壺烈酒橫劍相候。讀罷你代遞的泛黃舊信，他默然良久，嘆道終究欠${who}一場未盡的酒與劍！`;
    },
    options: [
      {
        id: 'wanderer_3_finish_duel',
        label: '拔劍上橋代親人了卻未竟之約，月下暢快一戰！',
        hint: '劍輕大成凝天生劍心，或得古斷劍',
        resolve: (s) => {
          const hasBlade = s.items.includes('無主斷劍');
          return {
            text: hasBlade
              ? '雙劍合拍激盪霜華，百招過後兩人同時收鋒大笑！孤客解劍長嘯遠去，你自此劍心通明！'
              : '雙劍合拍激盪霜華，百招後兩人盡興收鋒！孤客擲下隨身「無主斷劍」長嘯遠去，你劍心大明！',
            skills: { sword: 14, qinggong: 12 },
            unlockMartial: true,
            fame: 18,
            morality: 8,
            silver: hasBlade ? 300 : undefined,
            addItems: hasBlade ? undefined : ['無主斷劍'],
            addTags: ['天生劍心'],
            addTracks: { martial: 4, karma: 2 },
          };
        },
      },
      {
        id: 'wanderer_3_drink_bury',
        label: '棄劍席地共飲橋頭烈酒，替兩代人一醉泯前塵',
        hint: '大增心性健康與內功，盡釋宿怨',
        isDefault: true,
        resolve: () => ({
          text: '你與孤客對月豪飲至霜滿肩頭，他將半生內息訣竅笑著點撥於你，往昔心結終隨江水東流。',
          morality: 20,
          health: 16,
          skills: { neigong: 16 },
          unlockMartial: true,
          fame: 10,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 3, martial: 2 },
        }),
      },
      {
        id: 'wanderer_3_slay_enemy',
        label: '問明昔年設局挑撥的幕後仇家，聯手一夜清剿！',
        hint: '名望暴漲得厚賞，聯手手刃元凶',
        resolve: () => ({
          text: '你與孤客夜襲當年離間雙親與故人的黑幫巢穴，連斬元凶並繳獲重銀，雙劍合璧之名傳遍江湖！',
          fame: 24,
          silver: 500,
          morality: 12,
          skills: { sword: 10 },
          unlockMartial: true,
          addTracks: { martial: 2, karma: 2, commerce: 1 },
        }),
      },
    ],
  },

  // =========================================================================
  // 五、名門傳人／世家千金（noble_sect）— 無名牌位
  // =========================================================================
  {
    id: 'pstory_noble_sect_1',
    title: '宗祠削名・暗室孤香',
    weight: 13,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['noble_sect'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['noble_sect']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `深宵走入莊嚴大宗祠，你發現最末座竟立著一塊刮去名字的無字牌位，而${who}正避開族人，在暗影中默默上香。`;
    },
    options: [
      {
        id: 'noble_1_focus_sword',
        label: '悄悄退去假作無事，專注苦練世家傳承劍法',
        hint: '劍法悟性俱升，心懷高門謹慎',
        resolve: () => ({
          text: '你深知世家規矩森嚴，收起好奇之心閉門苦練家傳劍訣，劍意日漸純熟，深得族長誇讚。',
          skills: { sword: 10 },
          unlockMartial: true,
          comprehension: 6,
          morality: -4,
          addTags: ['天生劍心'],
          addTracks: { martial: 2 },
        }),
      },
      {
        id: 'noble_1_ask_ancestor',
        label: '輕步上前一同上香，低聲追問無名先祖的來歷',
        hint: '增悟性劍法與城府，窺見家族隱秘',
        resolve: () => ({
          text: '親人嘆息道出那位先祖曾為外人仗義直言而被除名，你默默記下族譜缺頁，自此心思愈發沉穩。',
          comprehension: 8,
          morality: 6,
          skills: { sword: 8 },
          unlockMartial: true,
          addTags: ['深沉城府'],
          addFlags: ['pstory_noble_sect_1'],
          addTracks: { intrigue: 2, martial: 1 },
        }),
      },
      {
        id: 'noble_1_study_politics',
        label: '向親人細究族規森嚴何由，反借此事練就察言之術',
        hint: '增銀兩悟性與人脈，深諳門閥權術',
        isDefault: true,
        resolve: () => ({
          text: '你不動聲色揣摩大族宗法與各房明爭暗鬥，年紀輕輕便深通世故，獲長輩厚賞銀錢。',
          silver: randInt(100, 180),
          comprehension: 8,
          morality: -8,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, commerce: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_noble_sect_2',
    title: '旁支發難・宗譜風雲',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_noble_sect_1'],
      minFlagAgeGap: { flag: 'pstory_noble_sect_1', years: 6 },
      martialUnlocked: true,
      minMartial: 55,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'noble_sect');
      const who = p ? p.ref : '家中長輩';
      return `世家秋祭大典上，野心勃勃的旁支長老突然發難，指斥${who}一脈私祭罪祖，威脅當眾揭穿削名舊案以奪嫡位！`;
    },
    options: [
      {
        id: 'noble_2_bribe_elders',
        label: '散出厚銀收買諸房執事，私下壓住旁支流言',
        hint: '破財保名，增悟性與門閥手腕',
        resolve: (s) => ({
          text: '你連夜重金打點各房實權長老，讓旁支攻訐無疾而終，雖耗去不少積蓄，地位卻穩如磐石。',
          silver: -Math.min(s.silver, 220),
          comprehension: 10,
          morality: -6,
          fame: 8,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 3 },
        }),
      },
      {
        id: 'noble_2_demand_tribunal',
        label: '當堂拔劍鎮場，反請宗老院開祠公審舊案真相',
        hint: '增名望劍法與正氣，迎戰宗堂公議',
        isDefault: true,
        resolve: () => ({
          text: '你一劍震落旁支長老手中偽譜，朗聲要求擇日開宗祠公審！滿堂子弟震動，旁支被迫應允。',
          fame: 14,
          morality: 10,
          skills: { sword: 12 },
          unlockMartial: true,
          addFlags: ['pstory_noble_sect_2'],
          addTracks: { martial: 2, intrigue: 2 },
        }),
      },
      {
        id: 'noble_2_leave_clan',
        label: '厭倦高門血統傾軋，當場棄譜離莊自闖江湖',
        hint: '增心性輕功與俠名，擺脫世家枷鎖',
        resolve: () => ({
          text: '你冷笑將嫡系玉牌留置香案，踏月飄然離莊而去，從此不受世家門規拘束，心境豁然開朗。',
          morality: 14,
          fame: 10,
          skills: { qinggong: 12 },
          unlockMartial: true,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_noble_sect_3',
    title: '宗祠公審・血脈明晦',
    weight: 105,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_noble_sect_2'],
      minFlagAgeGap: { flag: 'pstory_noble_sect_2', years: 6 },
      minMartial: 120,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'noble_sect');
      const who = p ? p.ref : '家中長輩';
      return `百名族老齊聚宗堂公審。你已查明無名先祖實為救民蒙冤，而${who}一生苦守的清白與全族大權，此刻全繫你一念！`;
    },
    options: [
      {
        id: 'noble_3_restore_honor',
        label: '當眾昭雪無名先祖冤屈，重刻牌位並演劍立威',
        hint: '名望心性劍法大漲，或獲寒霜劍鞘',
        isDefault: true,
        resolve: (s) => {
          const hasSheath = s.items.includes('天山寒霜鞘');
          return {
            text: hasSheath
              ? '你當眾揭露昔年冤案、親手重刻先祖姓名並以絕妙劍氣鎮服旁支，全族拜服，義名播於天下！'
              : '你當眾替先祖平反昭雪，宗老院汗顏俯首，奉上鎮祠「天山寒霜鞘」為證，你的劍名響徹武林！',
            fame: 28,
            morality: 22,
            skills: { sword: 22 },
            unlockMartial: true,
            silver: hasSheath ? 400 : undefined,
            addItems: hasSheath ? undefined : ['天山寒霜鞘'],
            addTags: ['天生劍心'],
            addTracks: { martial: 4, karma: 3 },
          };
        },
      },
      {
        id: 'noble_3_burn_archives',
        label: '焚毀陳年宗譜與秘密檔冊，立誓破除門第血統之爭',
        hint: '大增悟性內功與心性，終結門閥舊習',
        resolve: () => ({
          text: '你一把火燒盡挑起內鬥的秘檔，宣布今後唯賢唯德不問出身，眾人心服口服，你亦內境昇華！',
          morality: 10,
          comprehension: 18,
          fame: 18,
          skills: { neigong: 18 },
          unlockMartial: true,
          addTags: ['清心寡慾'],
          addTracks: { karma: 3, martial: 2 },
        }),
      },
      {
        id: 'noble_3_seize_clan',
        label: '反手以舊案要挾所有反對長老，鐵腕獨攬世家大權',
        hint: '暴得巨銀權勢，心性大降城府極深',
        resolve: () => ({
          text: '你扣下真憑實據逐一拿捏各房把柄，一夜逼退反對派獨掌世家庫銀與大權，全族噤若寒蟬！',
          silver: 900,
          morality: -18,
          fame: 14,
          comprehension: 10,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 4, commerce: 2 },
        }),
      },
    ],
  },
];
