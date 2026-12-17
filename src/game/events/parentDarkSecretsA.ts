import { getParentByBg, randInt } from '../eventRunner';
import type { MainEventDef } from '../types';

// 12–22 歲「父母陰暗面・家門秘辛（上）」：涵蓋 10 種出身背景，每條皆以親情與良知的撕裂為核心
export const PARENT_DARK_SECRETS_A: MainEventDef[] = [
  {
    id: 'pdark_beggar_cripple',
    title: '破廟分贓・殘童泣血',
    weight: 16,
    focusTags: ['jianghu', 'cultivate'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      maxSilver: 450,
      requiresParentBg: ['beggar'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['beggar']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `雨夜你溜進城郊破廟送飯，卻見${who}正與人販清點碎銀，角落蜷縮著被故意折斷腿骨的流浪孤兒，那雙渾濁的眼正死死盯著你。`;
    },
    options: [
      {
        id: 'rescue_orphan',
        label: '掀翻火盆帶孤兒逃離破廟，當場與親人決裂',
        hint: '割裂親情，大增心性與俠名',
        resolve: () => ({
          text: '你抱起血泊中的孤兒衝入暴雨，身後傳來親人撕裂般的怒罵與哀求，從此你再也沒回過那間破屋。',
          morality: 18,
          fame: 10,
          health: -8,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'accept_blood_coins',
        label: '默不作聲退回暗處，收下親人塞來的沾血碎銀',
        hint: '得銀與血書，心性驟墜染愧',
        isDefault: true,
        resolve: () => ({
          text: '你攥緊那把帶著鐵鏽味的銅錢與孤兒塞來的血書殘頁，往後每逢雨夜，耳畔總迴盪著骨裂般的哭嚎。',
          silver: randInt(45, 80),
          comprehension: 4,
          morality: -18,
          addItems: ['血書殘頁'],
          addTags: ['孤僻執念'],
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'secretly_relocate_orphan',
        label: '假作不見，事後偷走分贓銀兩偷偷安頓孤兒',
        hint: '隱瞞家醜，微增心性與城府',
        resolve: () => ({
          text: '你趁親人熟睡偷出黑銀替孤兒延醫送出城外，卻替親人守住了秘密，從此飯桌前兩人相對無言。',
          silver: -15,
          comprehension: 6,
          morality: 8,
          addTags: ['深沉城府'],
          addTracks: { karma: 1, intrigue: 1 },
        }),
      },
    ],
  },

  {
    id: 'pdark_peasant_sluice',
    title: '大旱夜閘・毒殺耕牛',
    weight: 16,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['peasant'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['peasant']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `大旱連月，深夜你提燈巡田，卻撞見${who}撬開鄰田水閘引水自澆，還將一包砒霜拌進草料，親手毒倒了鄰家唯一賴以活命的老耕牛。`;
    },
    options: [
      {
        id: 'stop_and_alert_neighbor',
        label: '奪下毒包高聲驚醒鄰戶，寧挨打也不願同罪',
        hint: '護住鄰家，大增心性卻傷身',
        resolve: () => ({
          text: '你被親人一記扁擔抽得背脊淤青，卻救下了老牛與鄰田禾苗，只是那頓秋收飯你始終嚥不下去。',
          health: -10,
          morality: 18,
          fame: 8,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'erase_footprints_harvest',
        label: '咬牙幫親人抹平田埂腳印，含淚吞下豐收新米',
        hint: '家田得救得秘物，心性大損',
        isDefault: true,
        resolve: () => ({
          text: '秋收滿倉那日，鄰家老農投井自盡，你拾起井邊血書殘頁貼身藏好，碗裡雪白的新米嚼起來全是苦土味。',
          silver: randInt(40, 75),
          health: 6,
          morality: -18,
          addItems: ['血書殘頁'],
          addTracks: { intrigue: 1, commerce: 1 },
        }),
      },
      {
        id: 'secret_grain_repayment',
        label: '暗藏毒包，秋收後匿名把半倉糧銀塞給鄰家',
        hint: '暗補冤債，增心性卻背秘密',
        resolve: () => ({
          text: '你瞞著親人夜夜搬糧抵債，鄰家得以活命，可每次聽見親人誇你懂事，心底總湧起一陣作嘔。',
          silver: -20,
          comprehension: 5,
          morality: 6,
          addTags: ['深沉城府'],
          addTracks: { karma: 1, intrigue: 1 },
        }),
      },
    ],
  },

  {
    id: 'pdark_vendor_toxic_rice',
    title: '荒年毒米・白粉摻糧',
    weight: 16,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['vendor'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['vendor']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `城外流民餓殍遍野，深夜你推開後院柴房，驚見${who}正把發霉發黑的陳米拌入生石灰與白粉，明日要按天價賣給城外逃荒難民。`;
    },
    options: [
      {
        id: 'ruin_poisoned_rice',
        label: '提水潑毀整倉毒米，寧受家法也要守住底線',
        hint: '毀糧救人，大增心性損銀兩',
        resolve: () => ({
          text: '你一桶井水澆透了整倉毒米，親人痛罵你敗家不孝，你低頭拭去臉上掌印，只覺胸口終於透了氣。',
          silver: -30,
          health: -6,
          morality: 20,
          fame: 10,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'help_weigh_blood_rice',
        label: '默然遞過麻袋幫忙稱重，記熟這門狠毒商道',
        hint: '暴利入袋得鬼秤，心性驟降',
        isDefault: true,
        resolve: () => ({
          text: '荒年過後家裡換了新瓦房，親人把暗藏機關的黑心鬼秤交到你手裡，卻再也不敢與你談起城外荒墳。',
          silver: randInt(90, 150),
          comprehension: 5,
          morality: -20,
          addItems: ['黑心鬼秤'],
          addTags: ['視財如命'],
          addTracks: { commerce: 2, intrigue: 1 },
        }),
      },
      {
        id: 'betray_supplier_keep_scale',
        label: '偷換鬼秤並暗中舉報同夥，獨吞這筆黑心帳',
        hint: '收繳鬼秤借刀除患，偏陰狠',
        resolve: () => ({
          text: '你私下收走黑心鬼秤，又匿名揭發囤糧的幕後豪商保住親人，手裡沾著黑銀，冷眼看盡世態炎涼。',
          silver: randInt(35, 65),
          comprehension: 8,
          morality: -8,
          addItems: ['黑心鬼秤'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
        }),
      },
    ],
  },

  {
    id: 'pdark_artisan_poison_chair',
    title: '暗室毒機・奪命巧工',
    weight: 16,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['artisan'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['artisan']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `你偷推開親人嚴禁踏入的暗工坊，驚見${who}收了惡豪重金，正為一張紫檀太師椅裝配塗毒暗箭，用來謀害城南不肯低頭的良家老翁。`;
    },
    options: [
      {
        id: 'jam_mechanism_warn_elder',
        label: '趁夜拆毀毒箭機簧，並匿名傳信救下老翁一命',
        hint: '廢機救人，增心性與奇門悟',
        resolve: () => ({
          text: '你連夜拆鬆了暗簧令毒箭卡死，親人險遭惡豪報復，卻終究沒沾人命，只是你再不敢多看那雙巧手。',
          morality: 18,
          skills: { qimen: 8 },
          unlockMartial: true,
          health: -6,
          addTags: ['心靈手巧'],
          addTracks: { craft: 1, karma: 2 },
        }),
      },
      {
        id: 'memorize_lethal_blueprint',
        label: '忍住寒意偷記這套毒機圖紙，裝作一切無恙',
        hint: '奇門大進得殘頁，心性大墜',
        isDefault: true,
        resolve: () => ({
          text: '半月後老翁暴斃，你挑燈細研偷記的奪命機簧與苦主血書殘頁，奇門驟進，卻總不敢直視親人的眼。',
          skills: { qimen: 14 },
          unlockMartial: true,
          silver: randInt(55, 95),
          morality: -18,
          addItems: ['血書殘頁'],
          addTracks: { craft: 2, intrigue: 1 },
        }),
      },
      {
        id: 'reverse_trap_on_tyrant',
        label: '暗改觸發機簧，讓毒箭反噬收買親人的惡豪',
        hint: '以毒攻毒得殘頁，心性偏狠',
        resolve: () => ({
          text: '惡豪試坐太師椅當場毒發身亡，你悄悄燒掉契約卻留下苦主血書殘頁，才明白巧手原是一把雙刃刀。',
          skills: { qimen: 11 },
          unlockMartial: true,
          comprehension: 5,
          morality: -8,
          addItems: ['血書殘頁'],
          addTags: ['深沉城府'],
          addTracks: { craft: 1, intrigue: 2 },
        }),
      },
    ],
  },

  {
    id: 'pdark_innkeeper_drugged_tea',
    title: '寒夜黑店・蒙汗毒茶',
    weight: 16,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['innkeeper'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['innkeeper']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `打烊後的寒夜，你端水下樓，正撞見${who}在落單行商的熱茶裡抖落半包蒙汗藥，灶台旁還擺著一把拭得發亮的剔骨尖刀。`;
    },
    options: [
      {
        id: 'spill_tea_save_merchant',
        label: '假裝失手打翻毒茶，趁夜送走驚魂未定的行商',
        hint: '保住客命，大增心性與俠緣',
        resolve: () => ({
          text: '滾燙茶水潑了你滿手紅泡，卻救下一條人命；親人在昏黃燈火下長嘆掩面，你才知這間客棧有多髒。',
          health: -6,
          morality: 18,
          fame: 8,
          fortune: 4,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'stay_silent_scrub_blood',
        label: '僵立暗處裝作未見，翌日幫親人清理後院血跡',
        hint: '分得橫財與藥囊，心性重創',
        isDefault: true,
        resolve: () => ({
          text: '親人把沉甸甸的銀袋與雙面藥囊塞進你懷裡，從此你每晚替客人斟茶，手指總忍不住微微發抖。',
          silver: randInt(80, 140),
          skills: { qimen: 8 },
          unlockMartial: true,
          morality: -20,
          addItems: ['雙面藥囊'],
          addTracks: { intrigue: 2, commerce: 1 },
        }),
      },
      {
        id: 'rob_without_killing',
        label: '暗換安神湯只取行商碎銀，硬逼親人放過人命',
        hint: '劫財不害命得藥囊，心性折損',
        resolve: () => ({
          text: '你奪下雙面藥囊只放倒行商取了路費，天亮前親自送他上馬；你保住了客棧，卻也弄髒了自己的手。',
          silver: randInt(30, 55),
          comprehension: 6,
          morality: -8,
          addItems: ['雙面藥囊'],
          addTags: ['市井油滑'],
          addTracks: { intrigue: 1, karma: 1 },
        }),
      },
    ],
  },

  {
    id: 'pdark_scholar_stolen_manuscript',
    title: '盜名舊稿・寒門泣冤',
    weight: 16,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['scholar'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['scholar']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `書齋起風吹落匾額後的暗盒，你翻出${who}封存多年的泛黃手稿——滿口仁義的親人，當年竟剽竊病故同窗遺作揚名，還逼死了對方孤兒。`;
    },
    options: [
      {
        id: 'expose_plagiarism',
        label: '當眾公開原稿署名，寧毀家聲也要還故人清白',
        hint: '洗冤毀譽，大增心性與悟性',
        resolve: () => ({
          text: '文壇嘩然，親人一夜白頭閉門不出；你站在空蕩冷清的書齋裡，終於敢挺直腰桿讀一句聖賢書。',
          morality: 20,
          comprehension: 8,
          fame: -8,
          silver: -25,
          addTags: ['清心寡慾'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'study_stolen_manuscript',
        label: '悄悄藏起原稿日夜苦讀，靠故人真才實學精進',
        hint: '大增悟性得舊稿，心性沉淪',
        isDefault: true,
        resolve: () => ({
          text: '你把盜名舊手稿鎖進貼身木匣，憑書中絕學才名大噪，卻每逢提筆就彷彿看見那對孤兒泣血的眼神。',
          comprehension: 14,
          fame: 10,
          morality: -16,
          addItems: ['盜名舊手稿'],
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'secret_tomb_memorial',
        label: '焚毀外洩名錄保住親人，暗中替故人建塚立碑',
        hint: '護親暗祭得舊稿，心性微減',
        resolve: () => ({
          text: '你留下盜名舊手稿卻瞞下醜聞，年年清明獨自去城郊荒塚燒紙，滿腹經綸再也洗不淨心頭寒意。',
          comprehension: 9,
          silver: -20,
          morality: -6,
          addItems: ['盜名舊手稿'],
          addTags: ['深沉城府'],
          addTracks: { karma: 1, intrigue: 1 },
        }),
      },
    ],
  },

  {
    id: 'pdark_physician_night_poison',
    title: '仁心白晝・夜售劇毒',
    weight: 16,
    focusTags: ['cultivate', 'wealth'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['physician'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['physician']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `白日裡懸壺濟世的${who}，子夜卻在後門壓低聲音，將一包見血封喉的無色劇毒賣給大宅姬妾，換來整整兩錠染著胭脂香的雪花紋銀。`;
    },
    options: [
      {
        id: 'deliver_antidote_at_night',
        label: '連夜趕去大宅暗送解藥，拆穿這場買毒謀殺',
        hint: '救人一命，大增心性與醫德',
        resolve: () => ({
          text: '你趁夜把解毒散塞進正室窗隙，大宅風波平息，親人從此看你的眼神既愧疚又帶著一絲畏懼。',
          morality: 18,
          fame: 8,
          comprehension: 5,
          addTags: ['通曉醫理'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'inherit_dual_pouch',
        label: '低頭收好親人遞來的銀錠，偷學這手醫毒雙修',
        hint: '得銀與毒囊奇門增，心性降',
        isDefault: true,
        resolve: () => ({
          text: '你從親人藥櫃裡接過那只雙面藥囊，救人與奪命不過一指之差，可藥房裡的草香從此總透著血腥。',
          silver: randInt(70, 120),
          skills: { qimen: 10 },
          unlockMartial: true,
          morality: -18,
          addItems: ['雙面藥囊'],
          addTags: ['通曉醫理'],
          addTracks: { craft: 1, intrigue: 2 },
        }),
      },
      {
        id: 'swap_with_feign_death',
        label: '偷將劇毒換成假死藥，既收銀兩又留正室活路',
        hint: '偷天換日得藥囊，心性微損',
        resolve: () => ({
          text: '你悄悄調換藥粉並藏起雙面藥囊，那位夫人假死逃出深宅，你守住了家門秘密卻再也信不過仁醫匾額。',
          comprehension: 8,
          skills: { qimen: 6 },
          unlockMartial: true,
          morality: -5,
          addItems: ['雙面藥囊'],
          addTags: ['深沉城府'],
          addTracks: { craft: 1, karma: 1 },
        }),
      },
    ],
  },

  {
    id: 'pdark_constable_framed_woodcutter',
    title: '黑銀刑訊・屈打頂罪',
    weight: 16,
    focusTags: ['jianghu', 'martial'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['constable'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['constable']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `大牢燈火搖曳，你送宵夜進衙卻見${who}收了惡霸沉甸甸的黑銀，正用鐵尺逼迫無辜老樵夫按血手印，替惡霸少爺頂下殺人的死罪。`;
    },
    options: [
      {
        id: 'free_woodcutter_expose',
        label: '暗中放走老樵夫並遞狀揭案，不惜與親人反目',
        hint: '雪冤護義，大增心性卻受創',
        resolve: () => ({
          text: '老樵夫連夜逃出生天，惡霸勾結官府把你打得渾身是傷，親人丟了差事，卻跪在雨裡說對不住你。',
          health: -12,
          morality: 20,
          fame: 12,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'keep_watch_take_badge',
        label: '嚥下噁心替親人把風，從此學會官場黑白通吃',
        hint: '得銀與捕牌，心性暴跌染血',
        isDefault: true,
        resolve: () => ({
          text: '樵夫斬首那日，你摸著親人給的血鏽捕快牌與黑銀，衙門裡人人敬你三分，你卻夜夜夢見斷頭台。',
          silver: randInt(75, 130),
          fame: -6,
          morality: -20,
          addItems: ['血鏽捕快牌'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
        }),
      },
      {
        id: 'blackmail_bully_commute',
        label: '拓下黑帳與腰牌為憑，逼惡霸賠銀改判輕罪',
        hint: '以黑制黑得捕牌，心性偏冷',
        resolve: () => ({
          text: '你暗扣血鏽捕快牌反過來要挾惡霸，老樵夫保住一命卻仍挨了流放，你忽然明白公道有時也得靠狠。',
          comprehension: 8,
          skills: { palm: 6 },
          unlockMartial: true,
          morality: -6,
          addItems: ['血鏽捕快牌'],
          addTracks: { intrigue: 2, karma: 1 },
        }),
      },
    ],
  },

  {
    id: 'pdark_official_sand_relief',
    title: '沙土賑糧・沉江滅口',
    weight: 16,
    focusTags: ['wealth', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['official'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['official']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `書房密室門未合嚴，你聽見${who}低聲下令：把十萬石賑災糧全換成沙土糠皮，再把上書告御狀的寒門書生套上麻袋沉入大江滅口。`;
    },
    options: [
      {
        id: 'report_to_censorate',
        label: '連夜偷密報送往都察院，豁出家門救書生一命',
        hint: '大義滅親，心性與清名驟升',
        resolve: () => ({
          text: '書生被攔江救下，家門隨即抄沒流離；親人戴枷回頭看了你最後一眼，那眼神成了你一生的霜雪。',
          silver: -50,
          morality: 22,
          fame: 15,
          addTags: ['俠義肝膽'],
          addTracks: { karma: 2 },
        }),
      },
      {
        id: 'guard_secret_blood_ledger',
        label: '冷靜退回走廊緘口不言，暗記整本貪墨密帳',
        hint: '得巨財與密帳，心性墮入深淵',
        isDefault: true,
        resolve: () => ({
          text: '江水吞沒了寒門書生，親人讚你沉得住氣並託付染血密帳，錦衣玉食之下卻全是數不盡的餓殍白骨。',
          silver: randInt(120, 200),
          comprehension: 8,
          morality: -22,
          addItems: ['染血密帳'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 3 },
        }),
      },
      {
        id: 'bribe_boatman_keep_ledger',
        label: '暗買船夫救走書生，順手扣下密帳作保命籌碼',
        hint: '留活口握密帳，心性冷峻深沉',
        resolve: () => ({
          text: '你花重金買通水手放書生遠遁，轉頭收起染血密帳不露聲色，從此這座朱門大宅裡你再也不信任何人。',
          silver: -30,
          comprehension: 10,
          morality: -6,
          addItems: ['染血密帳'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2, karma: 1 },
        }),
      },
    ],
  },

  {
    id: 'pdark_general_false_heads',
    title: '克扣撫卹・殺良冒功',
    weight: 16,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 12,
      maxAge: 22,
      requiresParentBg: ['general'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['general']);
      const who = p ? `${p.role}${p.info.name}` : '家中親人';
      return `大帳燈燭昏暗，你替傷兵取藥時撞破${who}正劃去陣亡士卒的撫卹名冊，帳外還堆著幾顆被殺害充作敵首邀功的無辜邊民頭顱。`;
    },
    options: [
      {
        id: 'slash_false_merit_book',
        label: '拔刀劈碎假功簿，冒死替陣亡孤寡討回公道',
        hint: '寧折不彎，大增心性與武骨',
        resolve: () => ({
          text: '你當眾掀翻功簿挨了四十軍棍，撫卹銀終究發了下去；親人被削職那晚，你伏在草蓆上痛哭失聲。',
          health: -14,
          morality: 22,
          fame: 12,
          skills: { sword: 8 },
          unlockMartial: true,
          addTags: ['軍旅鐵骨'],
          addTracks: { karma: 2, martial: 1 },
        }),
      },
      {
        id: 'accept_corrupt_tally',
        label: '垂眸掩上大帳門簾，接受親人賜下的私鑄軍符',
        hint: '得財武與軍符，心性沉重染血',
        isDefault: true,
        resolve: () => ({
          text: '軍功捷報傳回京城那日，你攥著沉甸甸的克扣軍符與私銀，寒風吹過營旗，總像邊民冤魂在低泣。',
          silver: randInt(90, 160),
          skills: { sword: 10, palm: 6 },
          unlockMartial: true,
          morality: -22,
          addItems: ['克扣軍符'],
          addTracks: { martial: 1, intrigue: 2 },
        }),
      },
      {
        id: 'secretly_pay_pensions',
        label: '私扣半枚軍符，暗中變賣家產補發士卒撫卹',
        hint: '暗補血債握軍符，心性難安',
        resolve: () => ({
          text: '你收起克扣軍符，暗地變賣玉器補齊陣亡將士家眷的口糧；你保住了將門體面，卻永遠失掉了赤誠。',
          silver: -35,
          comprehension: 6,
          skills: { neigong: 6 },
          unlockMartial: true,
          morality: 6,
          addItems: ['克扣軍符'],
          addTags: ['深沉城府'],
          addTracks: { karma: 1, intrigue: 1 },
        }),
      },
    ],
  },
];
