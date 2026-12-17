import { getTotalMartial } from '../attributes';
import { getParentByBg, randInt } from '../eventRunner';
import type { MainEventDef } from '../types';

// 11–18 歲少年期「父母背景交錯網狀成長與心性抉擇」（推離 4–10 歲童年，符合半大少年心智並全數帶心性觸動！）
export const PARENT_GROWTH_CHOICE_EVENTS: MainEventDef[] = [
  {
    id: 'pchoice_alley_hustle',
    title: '市集學算・初識世態',
    weight: 20,
    conditions: {
      minAge: 11,
      maxAge: 17,
      maxSilver: 500,
      requiresParentBg: ['beggar', 'peasant', 'vendor', 'artisan', 'innkeeper'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['beggar', 'peasant', 'vendor', 'artisan', 'innkeeper']);
      return `${p ? `${p.role}${p.info.name}` : '家中長輩'}忙得不可開交，讓你獨自顧著市集攤位半日。一名闊氣行商挑了件不起眼的舊貨，出價卻比市價高出一倍，還催你立刻成交。`;
    },
    options: [
      {
        id: 'sell_fast_profit',
        label: '見好就收直接成交，多賺一倍銀子補貼家裡',
        hint: '實打實進帳銀兩，但偏重利慾',
        isDefault: true,
        resolve: () => ({
          text: '你俐落收下雙倍銀錢交給家人，雖知對方另有所圖，仍覺有錢落袋最實在。',
          silver: randInt(45, 95),
          comprehension: 4,
          morality: -6,
          addTags: ['財緣亨通'],
        }),
      },
      {
        id: 'inspect_hidden_value',
        label: '故意拖延細看舊貨夾層，當場揭穿行商暗藏私心',
        hint: '機警多思，或得奇物但略顯計較',
        resolve: () => ({
          text: '你竟在舊貨底座摸出一枚溫潤古玉！行商見事跡敗露悻悻離去，你反倒留下一件奇物。',
          comprehension: 8,
          fortune: 5,
          morality: -4,
          addItems: ['無名古玉'],
        }),
      },
      {
        id: 'honest_price',
        label: '老實提醒行商出價太高，只按公道價收銀交個朋友',
        hint: '誠信待人，大增心性與善緣',
        resolve: () => ({
          text: '行商大笑稱讚你童叟無欺，臨走記下你家名號，日後常照顧生意。',
          silver: 30,
          morality: 12,
          fame: 6,
          addTags: ['赤子仁心'],
        }),
      },
    ],
  },
  {
    id: 'pchoice_debt_collector',
    title: '豪紳逼債・門前風波',
    weight: 20,
    conditions: {
      minAge: 11,
      maxAge: 17,
      maxSilver: 450,
      requiresParentBg: ['beggar', 'peasant', 'vendor', 'scholar', 'wanderer'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['beggar', 'peasant', 'vendor', 'scholar', 'wanderer']);
      return `鎮上惡霸帶著打手登門翻出一張不知真假的陳年借據，逼${p ? `${p.role}${p.info.name}` : '家人'}即日還清三十兩利錢，否則就要搬空家當。`;
    },
    options: [
      {
        id: 'spot_fake_receipt',
        label: '冷靜湊近檢查借據墨跡與印泥，當眾找出偽造破綻！',
        hint: '以智護親，增悟性與正氣',
        resolve: () => ({
          text: '你一眼看出借據紅印竟比紙張還新，當著滿街鄰居戳破騙局，惡霸灰頭土臉帶人逃走！',
          comprehension: 10,
          morality: 10,
          fame: 8,
          addTags: ['過目不忘'],
        }),
      },
      {
        id: 'stand_with_stick',
        label: '抄起門後扁擔擋在親人身前，咬牙與打手死扛到底！',
        hint: '略受傷勢，卻煉出血性與俠氣',
        resolve: () => ({
          text: '你雖挨了兩記推搡卻死死護住親人不退半步，街坊紛紛上前聲援趕走惡霸，你自此筋骨強橫！',
          health: -6,
          morality: 12,
          skills: { palm: 6 },
          unlockMartial: true,
          addTags: ['軍旅鐵骨'],
        }),
      },
      {
        id: 'bargain_delay',
        label: '強忍屈辱陪笑遞茶套近乎，軟磨硬泡把還債期拖到明年',
        hint: '圓滑低頭保住家當，心漸老辣',
        isDefault: true,
        resolve: () => ({
          text: '你吞下怒氣三言兩語捧得打手頭目飄飄然，總算保住家當，卻也在心底嚐盡世態炎涼。',
          comprehension: 5,
          silver: 15,
          morality: -6,
          addTags: ['市井油滑'],
        }),
      },
    ],
  },
  {
    id: 'pchoice_workshop_secret',
    title: '塵封暗格・親人禁忌',
    weight: 20,
    conditions: {
      minAge: 12,
      maxAge: 17,
      requiresParentBg: ['artisan', 'physician', 'poisoner', 'merchant', 'innkeeper'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['artisan', 'physician', 'poisoner', 'merchant', 'innkeeper']);
      const who = p ? `${p.role}${p.info.name}` : '長輩';
      return `幫${who}整理後院舊櫃時，你在夾層裡翻出一幅當年長輩明令「此生不准碰」的偏門毒藥與暗鎖殘圖，紙角還留著一滴早已發黑的舊血。`;
    },
    options: [
      {
        id: 'return_taboo_scroll',
        label: '壓下好奇心，雙手把殘圖原封交還親人守住家規',
        hint: '守住親情信諾，大增心性與醫理',
        isDefault: true,
        resolve: () => ({
          text: '親人接過殘圖長嘆一聲，說此物曾害苦先人，見你克制貪念倍感欣慰，改而細心傳你正統安身技藝。',
          health: 6,
          morality: 14,
          comprehension: 5,
          addTags: ['通曉醫理'],
        }),
      },
      {
        id: 'secretly_copy_night',
        label: '按捺不住少年好奇，深夜偷偷臨摹一遍再塞回原處',
        hint: '瞞著親人偷學奇技，心懷一絲愧疚',
        resolve: () => ({
          text: '你挑燈偷學了數月，做出能自動彈合的精巧暗鎖，奇門根基驟進，卻總不敢直視親人關切的眼神。',
          skills: { qimen: 8 },
          unlockMartial: true,
          comprehension: 5,
          morality: -8,
          addTags: ['心靈手巧'],
        }),
      },
      {
        id: 'sell_blueprint',
        label: '偷偷抄錄一份拿到黑市賣給好古富商，換回銀票補貼家計',
        hint: '背棄家訓換巨銀，心性明顯轉冷',
        resolve: () => ({
          text: '富商一見殘圖雙眼發亮，當場奉上一百二十兩現銀。家裡寬裕了許多，你卻明白自己背著親人跨過了底線。',
          silver: 120,
          morality: -14,
          addTags: ['視財如命'],
        }),
      },
    ],
  },
  {
    id: 'pchoice_guest_book',
    title: '名流夜訪・燈下問對',
    weight: 20,
    conditions: {
      minAge: 12,
      maxAge: 17,
      requiresParentBg: ['innkeeper', 'merchant', 'official', 'scholar', 'noble_sect'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['innkeeper', 'merchant', 'official', 'scholar', 'noble_sect']);
      return `秋雨夜，一名氣度不凡的神秘過客拜訪${p ? `${p.role}${p.info.name}` : '家中'}，席間忽然轉頭考你：「若天下大亂，你信手中刀劍、庫中銀票，還是紙上文章？」`;
    },
    options: [
      {
        id: 'answer_books',
        label: '朗聲答「人心與文章方能定百年」，不卑不亢',
        hint: '心懷家國正道，增悟性與心性',
        isDefault: true,
        resolve: () => ({
          text: '神秘過客撫掌大笑，贈你一卷珍藏江湖雜論，讚你年少便懷清朗胸襟！',
          comprehension: 12,
          morality: 10,
          fame: 6,
          addTags: ['過目不忘'],
        }),
      },
      {
        id: 'answer_silver',
        label: '冷靜直言「亂世唯銀錢糧草最實在」，條理分明',
        hint: '清醒重利，得過客贈銀與商緣',
        resolve: () => ({
          text: '過客眸光一閃稱你看得太透、不像尋常少年，臨走留下一百兩見面禮與商號腰牌！',
          silver: 100,
          comprehension: 6,
          morality: -8,
          addTags: ['財緣亨通'],
        }),
      },
      {
        id: 'answer_blade',
        label: '抱拳道「亂世只能信自己一雙拳劍」，請前輩賜教',
        hint: '銳氣逼人，開闢武途但偏重強權',
        resolve: () => ({
          text: '過客哈哈大笑以筷子代劍演了三式起手勢，你心中燃起好勝火種，體內隱隱生氣！',
          skills: { sword: 7, neigong: 5 },
          unlockMartial: true,
          morality: -4,
          fortune: 5,
        }),
      },
    ],
  },
  {
    id: 'pchoice_courtyard_challenge',
    title: '登門試手・庭院較技',
    weight: 20,
    conditions: {
      minAge: 11,
      maxAge: 17,
      requiresParentBg: ['escort', 'instructor', 'general', 'hero', 'noble_sect'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['escort', 'instructor', 'general', 'hero', 'noble_sect']);
      return `一名外地年輕武師上門向${p ? `${p.role}${p.info.name}` : '家中'}遞帖切磋，語帶輕蔑地看著院旁的你，問你敢不敢替家門接他三招。`;
    },
    options: [
      {
        id: 'take_three_moves',
        label: '為護家門尊嚴拎棍上場，咬牙硬接前輩三招！',
        hint: '略受傷勢，但正氣與拳掌齊漲',
        isDefault: true,
        resolve: () => ({
          text: '你雖被震得虎口發麻，卻硬是站穩馬步護住家門顏面！武師肅然起敬，臨走指點了你兩手發勁法門。',
          health: -5,
          morality: 10,
          skills: { palm: 7, neigong: 5 },
          unlockMartial: true,
          fame: 8,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'dodge_with_footwork',
        label: '笑著不跟他爭意氣，繞著石桌靈活閃避化解三招',
        hint: '豁達機靈，免傷氣血並長輕功',
        resolve: () => ({
          text: '你不被激將所動，像泥鰍般借石桌閃過三招，逗得滿院大笑，輕功與心胸同有進境！',
          morality: 6,
          skills: { qinggong: 9 },
          unlockMartial: true,
          comprehension: 4,
        }),
      },
      {
        id: 'spot_stance_flaw',
        label: '當著滿院賓客冷冷點破他下盤兩處醜陋破綻令其下不來台',
        hint: '銳利鋒芒，增劍心悟性但略顯刻薄',
        resolve: () => ({
          text: '外地武師被你一句話說得滿臉通紅悻悻離去，你雖顯露驚人劍道眼力，也惹來幾分鋒芒忌憚。',
          comprehension: 8,
          morality: -6,
          skills: { sword: 6 },
          unlockMartial: true,
          addTags: ['天生劍心'],
        }),
      },
    ],
  },
  {
    id: 'pchoice_court_bribe',
    title: '官場暗箱・私禮抉擇',
    weight: 20,
    conditions: {
      minAge: 12,
      maxAge: 17,
      requiresParentBg: ['constable', 'official', 'general', 'merchant'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['constable', 'official', 'general', 'merchant']);
      return `一名涉案豪紳趁${p ? `${p.role}${p.info.name}` : '長輩'}不在家，悄悄塞給你一隻裝滿碎銀與名茶的錦盒，笑著請你在家人耳邊替他說幾句好話。`;
    },
    options: [
      {
        id: 'reject_bribe_loudly',
        label: '當場將錦盒原封推回門外，朗聲謝絕一切私禮',
        hint: '守住家風清名，心性與名望雙漲',
        isDefault: true,
        resolve: () => ({
          text: '豪紳碰了一鼻子灰悻悻而去，家人得知後欣慰非常，官民皆誇你清正不阿。',
          morality: 14,
          fame: 10,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'keep_evidence_expose',
        label: '表面收下錦盒穩住對方，轉身原封交給家人作行賄鐵證！',
        hint: '老辣沉穩，反將豪紳一軍',
        resolve: () => ({
          text: '家人憑你留下的物證一舉辦妥大案，暗嘆你小小年紀便極懂權謀深淺！',
          comprehension: 9,
          fame: 8,
          morality: -2,
          addTags: ['深沉城府'],
        }),
      },
      {
        id: 'pocket_half_tea',
        label: '婉言不替他說話，卻順手把名茶與五十兩茶資扣作「誤工費」',
        hint: '靈活務實，荷包鼓起一筆',
        resolve: () => ({
          text: '豪紳見討不到便宜又不敢聲張，你順手得了一筆私房銀，更懂官場人情世故。',
          silver: 80,
          morality: -8,
          addTags: ['市井油滑'],
        }),
      },
    ],
  },
  {
    id: 'pchoice_wild_herb_poison',
    title: '深山奇草・試毒辨藥',
    weight: 20,
    conditions: {
      minAge: 11,
      maxAge: 17,
      requiresParentBg: ['physician', 'poisoner', 'hermit', 'peasant', 'bandit'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['physician', 'poisoner', 'hermit', 'peasant', 'bandit']);
      return `隨${p ? `${p.role}${p.info.name}` : '長輩'}進深山採藥時，你在陰濕岩縫發現兩株罕見奇草：一株碧綠清香能養氣，另一株紫斑豔麗卻含奇毒。`;
    },
    options: [
      {
        id: 'taste_poison_herb',
        label: '大著膽子輕舔一小片紫斑奇草以身試性，摸清解毒之理',
        hint: '極度冒險扣血，卻有機會煉成百毒抗性',
        resolve: () => ({
          text: '你腹痛發熱整整一夜硬是熬了過來，醒來只覺耳聰目明、尋常毒物再難近身！',
          health: -10,
          morality: -6,
          fortune: 8,
          skills: { qimen: 6 },
          unlockMartial: true,
          addTags: ['百毒不侵'],
        }),
      },
      {
        id: 'harvest_green_herb',
        label: '穩妥採下碧綠清香草曬乾煎湯，替全家強身健體',
        hint: '大補健康與孝心，增山野靈覺',
        isDefault: true,
        resolve: () => ({
          text: '碧草湯清甜潤肺，你與家人整年神清氣爽，對深山草木愈發敏銳。',
          health: 12,
          morality: 10,
          fortune: 6,
          addTags: ['山野靈覺'],
        }),
      },
      {
        id: 'sell_both_herbs',
        label: '連根挖光兩株奇草拿去城中大藥房高價轉賣',
        hint: '換取豐厚銀兩，但略損愛惜草木之心',
        resolve: () => ({
          text: '大藥房老掌櫃如獲至寶爽快付了一百一十兩，還順手教了你幾味珍藥炮製法。',
          silver: 110,
          morality: -6,
          comprehension: 4,
          addTags: ['通曉醫理'],
        }),
      },
    ],
  },
  {
    id: 'pchoice_night_escort',
    title: '雨夜暗箱・半路託孤',
    weight: 20,
    conditions: {
      minAge: 12,
      maxAge: 17,
      requiresParentBg: ['escort', 'constable', 'hero', 'wanderer', 'bandit'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['escort', 'constable', 'hero', 'wanderer', 'bandit']);
      return `大雨滂沱，一名身受重傷的蒙面客躲進${p ? `${p.role}${p.info.name}` : '家裡'}柴房，喘著氣遞來一隻小鐵匣，懇求你替他藏過今晚追兵，事後必有重謝。`;
    },
    options: [
      {
        id: 'hide_box_honor',
        label: '守諾替他將鐵匣埋在院中桂花樹下，一字不漏扛過盤查',
        hint: '重信守諾，結下神秘江湖善緣',
        isDefault: true,
        resolve: () => ({
          text: '三日後蒙面客安然脫險回來取匣，感念你膽識過人，留下一袋酬銀與江湖密信作謝禮！',
          silver: 180,
          morality: 10,
          fortune: 8,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'peek_inside_box',
        label: '好奇心起悄悄撬開鐵匣看一眼，記下裡頭密信內容再封好',
        hint: '增長見識與奇門手法，但背負隱密',
        resolve: () => ({
          text: '你憑靈巧手指撬開暗鎖，竟背下了匣中半篇絕密身法與江湖秘聞，事後神不知鬼不覺物歸原主。',
          comprehension: 8,
          morality: -8,
          skills: { qinggong: 7, qimen: 5 },
          unlockMartial: true,
          addTags: ['深沉城府'],
        }),
      },
      {
        id: 'refuse_and_heal',
        label: '不收不明鐵匣免惹滅門之禍，只替他包紮傷口指條山間暗道',
        hint: '明哲保身亦存仁義',
        resolve: () => ({
          text: '蒙面客點頭稱讚你年少老成，順手教了你兩手點穴止血法門便連夜遁入山林。',
          morality: 6,
          skills: { neigong: 5, qimen: 4 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'pchoice_forbidden_scroll',
    title: '舊閣殘卷・詭異心法',
    weight: 20,
    conditions: {
      minAge: 12,
      maxAge: 17,
      requiresParentBg: ['cultist', 'poisoner', 'hermit', 'noble_sect', 'scholar'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['cultist', 'poisoner', 'hermit', 'noble_sect', 'scholar']);
      return `你在${p ? `${p.role}${p.info.name}` : '家中'}書房深處發現一卷被紅繩封死的無名殘卷，開篇寫著「逆行經脈、進境千里」，旁註卻警告「心志不堅者易生偏執」。`;
    },
    options: [
      {
        id: 'practice_reverse',
        label: '不信邪，按殘卷法門偷練七日衝擊內息！',
        hint: '武功突飛猛進，但略耗元氣與心性',
        resolve: () => ({
          text: '逆行經脈令你胸口劇痛半日，熬過之後內力與身法竟陡然大增，性子卻多了幾分孤冷執拗！',
          health: -8,
          skills: { neigong: 11, qinggong: 6 },
          unlockMartial: true,
          morality: -8,
          addTags: ['孤僻執念'],
        }),
      },
      {
        id: 'read_theory_only',
        label: '不動氣練功，只當奇書拆解其行氣道理與破綻',
        hint: '安全無傷，大幅增長悟性與奇門',
        isDefault: true,
        resolve: () => ({
          text: '你將殘卷道理與正統心法相互印證，悟出不少克敵破招之法，思緒愈發清明。',
          comprehension: 10,
          skills: { qimen: 6 },
          unlockMartial: true,
        }),
      },
      {
        id: 'seal_and_burn',
        label: '深知速成必有後患，重新封好還給長輩專心打紮實根基',
        hint: '心境沉穩，補氣血與正氣',
        resolve: () => ({
          text: '長輩見你克制貪念甚為欣慰，親自帶你從最紮實的吐納築基練起。',
          health: 8,
          morality: 10,
          skills: { neigong: 6 },
          unlockMartial: true,
          addTags: ['清心寡慾'],
        }),
      },
    ],
  },
  {
    id: 'pchoice_mountain_oath',
    title: '山崖觀雲・年少立志',
    weight: 20,
    conditions: {
      minAge: 11,
      maxAge: 17,
      requiresParentBg: ['hermit', 'wanderer', 'hero', 'bandit', 'cultist', 'instructor'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['hermit', 'wanderer', 'hero', 'bandit', 'cultist', 'instructor']);
      return `${p ? `${p.role}${p.info.name}` : '長輩'}帶你登上城外孤峰俯瞰茫茫雲海與山下萬家燈火，問你將來踏入江湖，最想仗著哪門本事安身立命？`;
    },
    options: [
      {
        id: 'vow_sword_art',
        label: '折一枝青松揮向雲海，立誓苦修劍道與身法',
        hint: '劍法與輕功齊進，或覺醒劍心',
        isDefault: true,
        resolve: () => ({
          text: '你在孤峰迎風練了半日松枝劍，長輩點頭笑稱你眉宇間已見劍客氣象！',
          skills: { sword: 8, qinggong: 5 },
          morality: 8,
          unlockMartial: true,
          addTags: ['天生劍心'],
        }),
      },
      {
        id: 'vow_palm_strength',
        label: '雙拳互擊震落枝頭松雪，立誓練出一雙開山鐵拳',
        hint: '拳掌與內功齊進，氣勢剛猛',
        resolve: () => ({
          text: '你對著山岩反覆試勁直至掌心通紅，長輩順勢傳你一套紮實剛猛拳架！',
          health: 5,
          morality: -4,
          skills: { palm: 9, neigong: 5 },
          unlockMartial: true,
          addTags: ['天生蠻力'],
        }),
      },
      {
        id: 'vow_wander_freedom',
        label: '席地而坐笑看山風：「何必爭名奪利，逍遙看遍山河最好！」',
        hint: '機緣與心境大漲，不落俗套',
        resolve: () => ({
          text: '長輩聞言朗聲大笑，說這江湖萬千高手裡最難得的便是這份自在心境。',
          fortune: 10,
          health: 8,
          morality: 6,
          addTags: ['山野靈覺'],
        }),
      },
    ],
  },

  // ===== 父母重大災難／生死抉擇與家傳經書寶物事件（6–18 歲） =====
  {
    id: 'pchoice_disaster_rescue',
    title: '山洪夜襲・塌樑護子',
    weight: 9,
    conditions: {
      minAge: 9,
      maxAge: 17,
      once: true,
      custom: (s) =>
        (s.fatherAlive || s.motherAlive) &&
        !s.triggeredEvents.includes('pchoice_bandit_raid_home') &&
        !s.triggeredEvents.includes('pchoice_family_heirloom_scripture'),
    },
    description: (s) => {
      const target = s.fatherAlive
        ? { role: '父親', name: s.character.father.name }
        : { role: '母親', name: s.character.mother.name };
      return `連日暴雨引發山洪衝垮後牆！危急關頭，${target.role}${target.name}雙臂死死頂住搖搖欲墜的沉重房樑，嘶聲大喊讓你抱起桌上的家傳布包立刻往門外衝！`;
    },
    options: (s) => {
      const parentSide: 'father' | 'mother' = s.fatherAlive ? 'father' : 'mother';
      const role = parentSide === 'father' ? '父親' : '母親';
      const pName =
        parentSide === 'father' ? s.character.father.name : s.character.mother.name;
      return [
        {
          id: 'flee_with_bundle',
          label: `含淚聽從${role}吩咐，抱起家傳布包全力衝出危屋求生`,
          hint: '保住自己性命與遺物，但身後危屋恐撐不住……',
          resolve: () => ({
            text: `你才剛跌出門檻，身後屋樑便轟然崩塌！${role}${pName}以身軀替你換來一線生機，從此永別。你緊抱懷中沾泥的「慈親玉墜」，心中從此多了一道深沉執念。`,
            killParent: parentSide,
            morality: -6,
            comprehension: 6,
            addItems: ['慈親玉墜'],
            addTags: ['孤僻執念'],
          }),
        },
        {
          id: 'rush_back_pull_parent',
          label: `不顧生死折返死拉住${role}一起往外衝！`,
          hint: '極度兇險，可能重傷甚至仍難改悲劇',
          isDefault: true,
          resolve: (st) => {
            const saved =
              getTotalMartial(st.skills) >= 24 ||
              st.fortune + randInt(0, 45) >= 65;
            if (saved) {
              return {
                text: `你拚命拽住${role}${pName}滾出塌屋，雖被飛石砸傷胸口留下一絲暗創，幸好親人無恙，還順手搶出了「家傳心經」！`,
                health: -14,
                morality: 14,
                addItems: ['家傳心經'],
                addTags: ['俠義肝膽', '暗傷纏身'],
              };
            }
            return {
              text: `你拚死折返卻終究慢了半步，${role}${pName}在最後一刻奮力將你推出泥流，自己卻被垮塌的土牆吞沒。你重傷昏迷，醒來時只握著一塊冰涼玉墜。`,
              health: -18,
              killParent: parentSide,
              morality: 6,
              addItems: ['慈親玉墜'],
              addTags: ['背負血仇'],
            };
          },
        },
        {
          id: 'pry_back_window',
          label: '急中生智抄起長木撬開後窗，引開積水替兩人蹚出退路！',
          hint: '考驗臨機悟性，沖走財物換全家活命',
          resolve: (st) => ({
            text: `你冷靜撬開後窗洩去半數洪水，終於幫${role}${pName}爭得撤離空隙！屋內銀錢大半被沖走，唯獨那冊油紙包著的「家傳心經」完好無損。`,
            silver: -Math.min(st.silver, 120),
            comprehension: 8,
            health: -4,
            addItems: ['家傳心經'],
          }),
        },
        {
          id: 'secret_lift_beam_heroic',
          label: `怒吼一聲單肩頂起千斤橫樑，把${role}連同家當硬扛出山洪！`,
          hint: '憑過人蠻力或內息扭轉死局',
          isSecret: true,
          available: (st) =>
            st.tags.includes('天生蠻力') ||
            st.tags.includes('巨碩之軀') ||
            st.skills.neigong >= 28,
          resolve: () => ({
            text: `你爆發出驚世氣力硬生生扛住塌樑，把${role}${pName}安然護出洪流！鄉親驚呼神力，家人激動地將「家傳心經」與「慈親玉墜」鄭重交予你保管！`,
            health: -4,
            fame: 14,
            morality: 12,
            addItems: ['家傳心經', '慈親玉墜'],
          }),
        },
      ];
    },
  },
  {
    id: 'pchoice_bandit_raid_home',
    title: '惡匪破門・夜血驚魂',
    weight: 9,
    conditions: {
      minAge: 11,
      maxAge: 18,
      once: true,
      custom: (s) =>
        (s.fatherAlive || s.motherAlive) &&
        !s.triggeredEvents.includes('pchoice_disaster_rescue') &&
        !s.triggeredEvents.includes('pchoice_family_heirloom_scripture'),
    },
    description: (s) => {
      const target = s.motherAlive
        ? { role: '母親', name: s.character.mother.name }
        : { role: '父親', name: s.character.father.name };
      return `三更半夜一夥流竄馬匪撞開大門，兇神惡煞舉刀架向${target.role}${target.name}，威逼交出全部家當與祖傳舊物，否則便血洗門庭！`;
    },
    options: (s) => {
      const parentSide: 'father' | 'mother' = s.motherAlive ? 'mother' : 'father';
      const role = parentSide === 'father' ? '父親' : '母親';
      const pName =
        parentSide === 'father' ? s.character.father.name : s.character.mother.name;
      return [
        {
          id: 'stab_bandit_back',
          label: '悄悄摸出床底「祖傳短刃」，趁惡匪不備從背後拚死一刺！',
          hint: '武功夠高可重創馬匪；力有未逮恐招致慘劇',
          resolve: (st) => {
            const win =
              getTotalMartial(st.skills) + randInt(0, 35) >= 65 ||
              st.skills.sword >= 25 ||
              st.skills.qimen >= 25;
            if (win) {
              return {
                text: `你一匕刺中匪首肩窩，趁亂與${role}${pName}聯手逼退驚慌的馬匪！經此血戰你膽氣大漲，正式佩起「祖傳短刃」！`,
                health: -8,
                fame: 10,
                skills: { sword: 6, qimen: 4 },
                unlockMartial: true,
                addItems: ['祖傳短刃'],
                addTags: ['好勇鬥狠'],
              };
            }
            return {
              text: `你偷襲失手反遭匪首狂怒揮刀砍來——${role}${pName}毫不猶豫撲上替你擋下致命一刀！馬匪聽到官兵鑼響逃竄後，你握著染血的「祖傳短刃」立誓此仇必報！`,
              health: -12,
              killParent: parentSide,
              morality: -10,
              addItems: ['祖傳短刃'],
              addTags: ['背負血仇'],
            };
          },
        },
        {
          id: 'hand_over_silver_protect',
          label: `搶先推出全部銀箱懇求馬匪饒過${role}性命`,
          hint: '散財保命，守住親人平安',
          isDefault: true,
          resolve: (st) => {
            const lost = Math.min(st.silver, Math.max(80, Math.round(st.silver * 0.6)));
            return {
              text: `馬匪劫走 ${lost} 兩現銀呼嘯而去，總算沒傷${role}${pName}分毫。劫後餘生，${role}將暗藏衣袋的「慈親玉墜」掛在你頸上。`,
              silver: -lost,
              morality: 8,
              addItems: ['慈親玉墜'],
            };
          },
        },
        {
          id: 'stall_with_wine',
          label: '裝出乖巧模樣奉上烈酒拖延時間，暗中派鄰家小狗衝出去報信',
          hint: '靠悟性周旋，險中求全',
          resolve: (st) => {
            const ok = st.comprehension + randInt(0, 35) >= 60;
            return ok
              ? {
                  text: `你一番話術哄得馬匪貪杯耽擱，巡街捕快及時趕到將其圍捕！你保住${role}${pName}與家財，還獲官府賞銀六十兩！`,
                  silver: 60,
                  comprehension: 6,
                  fame: 8,
                  addTags: ['深沉城府'],
                }
              : {
                  text: `馬匪識破你拖延之意怒砸家具搶走碎銀，幸好捕快鑼聲已近才倉皇遁去，${role}${pName}與你僅受些驚嚇輕傷。`,
                  health: -10,
                  silver: -Math.min(st.silver, 80),
                };
          },
        },
        {
          id: 'secret_smoke_poison_home',
          label: '不動聲色把烈性蒙汗藥散撒進屋內炭盆，瞬間放倒整屋馬匪！',
          hint: '百毒抗性或醫典在手，兵不血刃解危',
          isSecret: true,
          available: (st) =>
            st.tags.includes('百毒不侵') ||
            st.tags.includes('通曉醫理') ||
            (st.items ?? []).includes('青囊醫典'),
          resolve: () => ({
            text: `濃煙一晃，十餘名馬匪還沒反應過來便齊齊軟倒在地！你與${role}${pName}安然無恙，還從匪首身上搜出百兩贓銀與「祖傳短刃」！`,
            silver: 110,
            fame: 12,
            skills: { qimen: 6 },
            unlockMartial: true,
            addItems: ['祖傳短刃'],
          }),
        },
      ];
    },
  },
  {
    id: 'pchoice_family_heirloom_scripture',
    title: '樟木舊箱・傳家之物',
    weight: 10,
    conditions: {
      minAge: 10,
      maxAge: 17,
      once: true,
      custom: (s) =>
        (s.fatherAlive || s.motherAlive) &&
        !s.triggeredEvents.includes('pchoice_disaster_rescue') &&
        !s.triggeredEvents.includes('pchoice_bandit_raid_home'),
    },
    description: (s) => {
      const who =
        s.fatherAlive && s.motherAlive
          ? `父親${s.character.father.name}與母親${s.character.mother.name}`
          : s.fatherAlive
            ? `父親${s.character.father.name}`
            : `母親${s.character.mother.name}`;
      return `這日夜裡，${who}打開塵封已久的樟木箱，取出三樣家傳舊物——一冊泛黃的「家傳心經」、一枚溫潤的「慈親玉墜」，以及一柄鋒利的「祖傳短刃」，要你挑一樣常伴身側。`;
    },
    options: [
      {
        id: 'pick_family_scripture',
        label: '恭敬捧起「家傳心經」，立志細讀參悟其中妙理',
        hint: '獲寶物「家傳心經」，增長悟性與內功',
        isDefault: true,
        resolve: () => ({
          text: '你接過墨香猶存的「家傳心經」日夜誦讀，竟從字裡行間悟出幾分養氣與做人道理。',
          comprehension: 8,
          skills: { neigong: 6 },
          unlockMartial: true,
          addItems: ['家傳心經'],
        }),
      },
      {
        id: 'pick_family_jade',
        label: '收下「慈親玉墜」貼身佩戴，感念雙親養育恩情',
        hint: '獲寶物「慈親玉墜」，大增機緣與氣血',
        resolve: () => ({
          text: '溫潤玉墜貼近心口暖意融融，令你精神倍增，彷彿時時刻刻都有親人默默庇佑。',
          health: 10,
          fortune: 10,
          morality: 6,
          addItems: ['慈親玉墜'],
        }),
      },
      {
        id: 'pick_family_dagger',
        label: '接過寒光閃閃的「祖傳短刃」，決意練一手防身利器',
        hint: '獲寶物「祖傳短刃」，增長劍法與奇門',
        resolve: () => ({
          text: '你抽出「祖傳短刃」輕輕一揮便斷落案前燭芯，自此走南闖北多了件稱手利刃！',
          skills: { sword: 7, qimen: 5 },
          unlockMartial: true,
          addItems: ['祖傳短刃'],
        }),
      },
      {
        id: 'secret_find_box_compartment',
        label: '輕叩箱底察覺空響，竟打開暗格一併發現先祖留下的銀票與批註！',
        hint: '憑心靈手巧或極高悟性窺破舊箱機關',
        isSecret: true,
        available: (st) => st.tags.includes('心靈手巧') || st.comprehension >= 48,
        resolve: () => ({
          text: '你指尖輕按木榫彈開樟木箱暗格，裡頭竟藏著先祖手批與一百五十兩舊銀！長輩大喜，索性將「家傳心經」與銀兩全數交給你！',
          silver: 150,
          comprehension: 8,
          skills: { neigong: 6, qimen: 4 },
          unlockMartial: true,
          addItems: ['家傳心經'],
        }),
      },
    ],
  },
];
