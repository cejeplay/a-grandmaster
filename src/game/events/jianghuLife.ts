import { pickFreshText, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 去狗血化：江湖雅趣、人間煙火、暗湧智鬥與小人物伏筆事件
// 全部以自然生活處境呈現，唔劇透任何結局走向，且同時兼顧無武功與有武功路線！
export const JIANGHU_LIFE_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'life_imposter',
    title: '冒名小賊',
    weight: 16,
    conditions: {
      minAge: 20,
      maxAge: 62,
      minFame: 22,
      once: true,
    },
    description:
      '你路過鄰縣茶樓，忽見一名瘦猴般的青年竟冒用你的名號吹牛白吃白喝，還拿著把生鏽鐵劍唬弄滿堂客商。',
    options: [
      {
        id: 'play_along',
        label: '暗覺好笑，替他結了酒帳並輕聲點破真身',
        hint: '不傷和氣，或結下一段有趣善緣',
        resolve: (s) => ({
          text: s.tags.includes('天生瘖啞')
            ? '你笑著替他付清十兩酒錢，蘸茶在桌案寫下自己真名。瘦猴嚇得腿軟磕頭，從此改邪歸正逢人便誇你氣度恢弘。'
            : '你笑著替他付清十兩酒錢，附耳報出自己真名。瘦猴嚇得腿軟磕頭，從此改邪歸正逢人便誇你氣度恢弘。',
          silver: -Math.min(s.silver, 10),
          fame: 10,
          morality: 10,
        }),
      },
      {
        id: 'expose_him',
        label: '當場拍案揭穿，罰他掃茶樓地三日',
        hint: '維護名聲，略增威望',
        resolve: () => ({
          text: '你隨手露了一手俐落身手拆穿騙局，滿堂茶客哄堂大笑，你的名號反倒傳得更響。',
          fame: 8,
          morality: 2,
        }),
      },
      {
        id: 'seed_tall_tales',
        label: '不動聲色端坐鄰桌，故意向茶博士透露幾樁誇張逸聞借他之口免費揚名',
        hint: '花幾文茶錢借力打力，微損心性卻賺足名望與機智',
        isDefault: true,
        resolve: (s) => ({
          text: '你壓低聲音編了兩段自己的風雅奇談透給茶博士，瘦猴聽去後越吹越神，一傳十十傳百，倒替你省了不少揚名功夫。',
          silver: -Math.min(s.silver, 5),
          fame: 6,
          comprehension: 4,
          morality: -2,
        }),
      },
      {
        id: 'jinx_imposter',
        label: '笑瞇瞇舉杯大聲祝福他「今日鴻運當頭、財源滾滾」！',
        hint: '奇怪的祝福，或許有意想不到的發展',
        available: (s) => !s.tags.includes('天生瘖啞'),
        resolve: () => ({
          text: '你話音剛落，頭頂茶樓橫樑竟「啪」一聲掉下一塊磚頭正正砸暈那冒牌貨！滿堂鴉雀無聲，你正式覺醒「烏鴉毒嘴」！',
          fame: 8,
          comprehension: 4,
          addTags: ['烏鴉毒嘴'],
        }),
      },
    ],
  },
  {
    id: 'life_pavilion_drinking',
    title: '山亭鬥酒',
    weight: 16,
    conditions: {
      minAge: 16,
      maxAge: 58,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description:
      '秋雨微涼，你在荒山涼亭避雨，遇見一名抱著酒罈的怪客邀你行酒令、對詩評劍——贏了送你一卷秘錄，輸了便要替他去山下提兩壺燒刀子。',
    options: [
      {
        id: 'accept_drink',
        label: '欣然入席，與怪客痛飲行令',
        hint: '悟性或輕功高更易佔優，過程微傷酒氣',
        resolve: (s) => {
          const win = s.comprehension + randInt(0, 35) >= 65;
          if (win) {
            return {
              text: '你接連對出三句奇對、飲酒不醉，怪客拍腿大笑，隨手把半卷輕身步法與酒葫蘆拋給了你！',
              health: -2,
              skills: { qinggong: 6, qimen: 4 },
              unlockMartial: true,
              fortune: 4,
            };
          }
          return {
            text: s.tags.includes('天生跛足')
              ? '你不勝酒力連輸三局，乖乖撐著拐杖冒雨慢慢下山替他打了兩壺烈酒；怪客見你守信厚道，臨別點了你幾處運氣法門。'
              : '你不勝酒力連輸三局，乖乖冒雨跑下山替他打了兩壺烈酒；怪客倒也厚道，臨別點了你幾處運氣法門。',
            health: -4,
            silver: -Math.min(s.silver, 15),
            skills: { neigong: 4 },
            unlockMartial: true,
          };
        },
      },
      {
        id: 'brew_tea_chess',
        label: '自拾松枝煮一壺山泉清茶，與怪客以茶代酒手談三局交換江湖秘聞',
        hint: '不傷酒氣，穩增健康、悟性與機緣',
        isDefault: true,
        resolve: () => ({
          text: '你笑稱飲茶更醒神，與怪客在雨聲中連下三盤殘棋，對方見你棋風清奇，臨別聊了不少州府江湖秘聞。',
          health: 5,
          comprehension: 5,
          fortune: 3,
        }),
      },
      {
        id: 'sing_terribly',
        label: '趁雨勢興起，放開嗓子替怪客高歌一曲江南小調助興！',
        hint: '歌喉極具殺傷力，或有奇效',
        available: (s) => !s.tags.includes('天生瘖啞'),
        resolve: () => ({
          text: '你才唱到第二句，山林百鳥齊齊墜落、怪客捂著耳朵面色發白連忙把內功心法扔給你求你停口！你獲得了「五音不全」！',
          skills: { neigong: 10 },
          unlockMartial: true,
          addTags: ['五音不全'],
        }),
      },
      {
        id: 'drink_stinky_brew',
        label: '趁怪客不備，偷灌兩大口他罈底發酵多年的暗黑怪味藥釀！',
        hint: '大補內力，但體味恐從此一發不可收拾',
        resolve: () => ({
          text: '怪味藥釀直衝天靈蓋令你內功暴漲，代價是從此渾身散發難以洗淨的「奇異臭狐」，怪客捏著鼻子連夜逃下山！',
          skills: { neigong: 9, qimen: 5 },
          unlockMartial: true,
          health: 6,
          addTags: ['奇異臭狐'],
        }),
      },
      {
        id: 'secret_jade_wine_pot_toast',
        label: '亮出隨身「白玉酒壺」溫酒對酌，令怪客甘拜下風並傾囊相授壓箱絕藝',
        hint: '攜帶白玉酒壺方能折服此間酒客',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('白玉酒壺'),
        resolve: () => ({
          text: '你拔開玉壺木塞，清冽酒香瞬時壓過滿亭雨氣！怪客一飲之下拍案叫絕，竟將珍藏多年的踏雨身法與奇門運氣秘錄全數贈予，引你為平生知音！',
          health: 8,
          fortune: 8,
          fame: 10,
          skills: { qinggong: 9, qimen: 7, neigong: 6 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'life_fake_manual',
    title: '假秘笈風波',
    weight: 16,
    conditions: {
      minAge: 18,
      maxAge: 55,
      minComprehension: 40,
      once: true,
    },
    description:
      '城中忽然流出一本號稱前朝失傳的《九天劍訣》，引得七八幫武林人爭得頭破血流。你湊近掃了兩眼，憑眼力竟一眼看穿紙墨與招路全是偽造贗品。',
    options: [
      {
        id: 'expose_fake',
        label: '當眾點破破綻，免去一場無謂血戰',
        hint: '增長名望與心性，或得正派好感',
        resolve: () => ({
          text: '你指出書中經脈行氣處處矛盾，眾豪客如夢初醒停手散去，暗中感激你識破騙局。',
          fame: 12,
          morality: 10,
          comprehension: 3,
        }),
      },
      {
        id: 'profit_fake',
        label: '裝作不知，趁亂倒賣幾本手抄假註解賺一筆',
        hint: '大賺銀兩，損耗心性',
        resolve: () => ({
          text: '你連夜胡謅了幾頁煞有介事的「劍訣心解」高價售予好事豪客，笑納三百兩而去。',
          silver: 300,
          morality: -14,
          addTags: ['市井油滑'],
        }),
      },
      {
        id: 'trace_forger_workshop',
        label: '循墨香與紙紋暗中摸清偽書源頭，堵住造假書坊敲一筆私了銀並毀去雕版',
        hint: '既消滅假書源頭又小賺一筆，增悟性與奇門',
        isDefault: true,
        resolve: (s) => ({
          text: '你沿著松煙墨味一路查到城西地下刻書坊，當場劈碎假秘笈雕版，嚇得坊主奉上一百二十兩封口銀求你放他一馬。',
          silver: 120,
          comprehension: 5,
          morality: 4,
          skills: s.martialUnlocked ? { qimen: 4 } : undefined,
        }),
      },
    ],
  },
  {
    id: 'life_poor_scholar_seed',
    title: '落榜寒士',
    weight: 18,
    conditions: {
      minAge: 16,
      maxAge: 42,
      minSilver: 60,
      once: true,
    },
    description:
      '客棧柴房旁，一名落魄書生盤纏用盡、連赴京趕考的路費都湊不齊，正紅著眼眶想把祖傳硯台當掉換幾個饅頭。',
    options: [
      {
        id: 'fund_scholar',
        label: '贈他五十兩盤纏，勸他留住硯台安心趕考',
        hint: '破費少許銀兩，結一段塵世善緣',
        resolve: (s) => ({
          text: '你隨手遞過五十兩散銀，書生驚愕良久，深深長揖記下你的姓名，背起書箱踏上京道。',
          silver: -Math.min(s.silver, 50),
          morality: 10,
          addFlags: ['helped_scholar'],
        }),
      },
      {
        id: 'buy_inkstone',
        label: '以二十兩公道價收下那方古硯',
        hint: '花小錢換雅物，增長悟性',
        resolve: (s) => ({
          text: '你付二十兩買下古硯，細看之下竟是前朝名家舊物，偶爾摩挲頗能靜氣凝神。',
          silver: -Math.min(s.silver, 20),
          comprehension: 5,
        }),
      },
      {
        id: 'write_referral_letter',
        label: '不贈現銀，改親筆寫信引薦他去相熟書坊抄書賺取趕考盤纏',
        hint: '授人以漁，不花銀兩亦可結一份善緣並長見識',
        isDefault: true,
        resolve: () => ({
          text: '你提筆替他介紹去城中書坊抄錄典籍，書生感激涕零保住了祖傳古硯，臨別還贈你一冊親手註解的風物遊記。',
          morality: 6,
          fame: 4,
          comprehension: 4,
        }),
      },
    ],
  },
  {
    id: 'life_scholar_payoff',
    title: '故交登門・寒士高中',
    weight: 30,
    conditions: {
      requiresFlags: ['helped_scholar'],
      minFlagAgeGap: { flag: 'helped_scholar', years: 10 },
      once: true,
    },
    description:
      '十餘載光陰飛逝，這日門前忽有官轎停駐——步下轎來的清廉知府，竟是當年客棧裡受你五十兩盤纏資助的落魄書生！',
    options: [
      {
        id: 'accept_favor',
        label: '與故交把茶敘舊，收下他託人送來的謝禮與通關文牒',
        hint: '收穫豐厚回報與名望',
        isDefault: true,
        resolve: () => ({
          text: '故交未忘雪中送炭之情，不僅奉還三百兩厚禮，更替你免去官府雜稅，江湖與官場皆給你三分薄面！',
          silver: 320,
          fame: 14,
          morality: 6,
        }),
      },
      {
        id: 'ask_help_people',
        label: '謝絕金銀，只請他替本地百姓減免一年苛捐',
        hint: '大增心性與民間聲望',
        resolve: () => ({
          text: '知府聞言肅然起敬，當場應允減稅開倉。此事傳遍州府，百姓交口稱讚你的胸懷。',
          morality: 18,
          fame: 16,
        }),
      },
      {
        id: 'borrow_archive_records',
        label: '婉謝銀兩，改請借閱州府秘藏的歷年江湖奇案卷宗與輿圖',
        hint: '增長眼界、機緣與奇門身法造詣',
        resolve: () => ({
          text: '知府命人打開密庫讓你暢覽三日，你從諸多奇案筆錄與山川輿圖中摸透無數江湖暗線，悟性與奇門雙雙躍進。',
          comprehension: 8,
          fortune: 5,
          fame: 8,
          skills: { qimen: 7, qinggong: 4 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'life_escort_mystery',
    title: '鏢銀失竊案',
    weight: 15,
    conditions: {
      minAge: 18,
      maxAge: 54,
      once: true,
    },
    description:
      '城南小鏢局一箱五百兩官銀在客棧房中憑空蒸發，門窗完好無損，鏢頭急得團團轉，懸賞一百兩請明眼人查明真相。',
    options: [
      {
        id: 'investigate',
        label: '細察房中腳印與窗栓機關，追查真兇',
        hint: '靠悟性或奇門破案，無須動武',
        resolve: (s) => {
          const solved = s.comprehension + s.skills.qimen * 0.8 + randInt(0, 30) >= 72;
          if (solved) {
            return {
              text: '你從屋瓦微塵與油燈煙痕中揪出監守自盜的鏢局帳房，一兵不血刃追回官銀，獲賞一百二十兩！',
              silver: 120,
              fame: 10,
              comprehension: 4,
              skills: s.martialUnlocked ? { qimen: 4 } : undefined,
            };
          }
          return {
            text: '線索斷於半途，雖未捉到真兇，倒也在查訪中見識了許多江湖門道。',
            comprehension: 3,
          };
        },
      },
      {
        id: 'trade_escort_rumors',
        label: '不冒險查案，改向茶樓老客套話摸清鏢局內幕，順手轉賣消息賺一筆茶資',
        hint: '局外獲利，小賺銀兩與悟性，微損心性',
        isDefault: true,
        resolve: () => ({
          text: '你在茶樓跟三教九流閒扯半日，拼湊出幾家鏢局暗中搶單的內幕，轉手賣給鄰鎮商號淨賺五十五兩。',
          silver: 55,
          comprehension: 4,
          morality: -2,
        }),
      },
      {
        id: 'get_lost_find_loot',
        label: '熱心想沿城南追賊，結果認錯方向糊裡糊塗走進城北荒廟！',
        hint: '方向感成謎，偏偏可能誤打誤撞',
        resolve: () => ({
          text: '你徹底走反方向迷了三小時路，卻一腳踢到竊賊藏在荒廟神像後的半箱碎銀與輕功草圖——坐實「絕世路癡」！',
          silver: 140,
          skills: { qinggong: 5 },
          unlockMartial: true,
          addTags: ['絕世路癡'],
        }),
      },
      {
        id: 'secret_crow_jinx_thief',
        label: '立於客棧中庭笑著高聲祝福「竊銀賊人此刻必定一路平安、絕不腳滑露餡」',
        hint: '身具烏鴉毒嘴者獨門破案奇法',
        isSecret: true,
        available: (s) => s.tags.includes('烏鴉毒嘴'),
        resolve: () => ({
          text: '你話音才落，客棧二樓柴房忽傳一聲巨響——抱著五百兩官銀打算翻牆的鏢局帳房竟平地踩空，連人帶箱從屋頂摔進中庭水缸！鏢頭目瞪口呆，雙手奉上雙倍重賞！',
          silver: 180,
          fame: 14,
          comprehension: 5,
          fortune: 6,
          skills: { qimen: 6, qinggong: 4 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'life_old_noodle_stall',
    title: '舊街陽春麵',
    weight: 18,
    conditions: {
      minAge: 36,
      maxAge: 72,
      once: true,
    },
    description:
      '你偶然重經年少時住過的舊街巷口，當年總愛多給你加一勺肉末的老麵攤還在，只是老攤主已白髮蒼蒼、手腳不再俐落。',
    options: [
      {
        id: 'sit_and_eat',
        label: '安靜吃一碗麵，碗底悄悄壓下二十兩銀子便走',
        hint: '不打擾老人，悄悄報答當年溫情',
        isDefault: true,
        resolve: (s) => ({
          text: '一碗熱氣騰騰的陽春麵下肚，彷彿回到幾十年前的清晨。你沒報姓名，只在碗底留了二十兩銀子便走進人群。',
          silver: -Math.min(s.silver, 20),
          health: 6,
          morality: 10,
        }),
      },
      {
        id: 'chat_and_help',
        label: '主動相認敘舊，捲起袖子幫老人收完晚市攤子',
        hint: '不花重金，重溫舊情、大補心境',
        resolve: () => ({
          text: '老人瞇著眼終於認出你，激動得差點打翻湯勺！你陪他聊了半夜街坊舊事，心中滿是久違的安寧。',
          health: 9,
          morality: 8,
          fame: 3,
        }),
      },
      {
        id: 'watch_from_afar',
        label: '遠遠望了一眼炊煙便轉身離去，不驚擾平靜歲月',
        hint: '心境沉澱，增長少許悟性',
        resolve: () => ({
          text: '你站在街角看麵攤爐火仍旺，微笑轉身走入暮色——有些念想，遠遠看著便已足夠。',
          comprehension: 4,
          health: 3,
        }),
      },
      {
        id: 'hum_song_noodles',
        label: '吃得太開心，拍著桌子放聲唱起兒時童謠給老攤主聽！',
        hint: '真情流露，但音準極度感人',
        available: (s) => !s.tags.includes('天生瘖啞'),
        resolve: () => ({
          text: '你歌聲一出，整條巷子的野貓集體炸毛竄上屋頂，老攤主笑得眼淚直流拍桌稱奇——你喜提「五音不全」與好心情！',
          health: 8,
          skills: { neigong: 4 },
          unlockMartial: true,
          addTags: ['五音不全'],
        }),
      },
    ],
  },
  {
    id: 'life_ordinary_matchmaker',
    title: '尋常煙火・媒妁之言',
    weight: 15,
    conditions: {
      minAge: 20,
      maxAge: 36,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description:
      '鄰里熱心媒婆上門說親，介紹一位性情溫和、不問江湖的尋常人家，言明若願成家安頓，日子倒也踏實安穩。',
    options: [
      {
        id: 'settle_warmth',
        label: '答應這門平淡親事，守一份尋常溫馨',
        hint: '花少許聘禮，長期滋養身心',
        resolve: (s) => ({
          text: '你沒有大排筵席，只與伴侶簡簡單單拜堂成親。從此無論江湖風浪多大，總有一盞暖燈等你歸家。',
          silver: -Math.min(s.silver, 80),
          health: 12,
          morality: 8,
        }),
      },
      {
        id: 'gift_tea_decline',
        label: '備上一份茶禮客氣回絕媒婆，託她替對方另覓良配、自己專心闖蕩',
        hint: '花少許禮金保全體面，增心性、名望與悟性',
        isDefault: true,
        resolve: (s) => ({
          text: '你自知心向江湖不願耽誤他人，備了上好茶餅禮送媒婆並誠心致謝；鄰里皆讚你光明磊落、懂得分寸。',
          silver: -Math.min(s.silver, 15),
          morality: 6,
          fame: 4,
          comprehension: 3,
        }),
      },
      {
        id: 'panic_roof_escape',
        label: '媒婆剛拉起你的袖子，你瞬間社恐發作臉紅結巴、當場翻屋頂逃跑！',
        hint: '極度怕尷尬，卻可能被街坊誤解成高冷奇俠',
        resolve: () => ({
          text: '你緊張到一個字都擠不出來，直接一步蹬牆躍上屋瓦消失無蹤！媒婆與滿街百姓驚呆，紛紛傳言你是看破紅塵的高冷奇人——獲得「極度社恐」！',
          skills: { qinggong: 6 },
          unlockMartial: true,
          fame: 8,
          addTags: ['極度社恐'],
        }),
      },
    ],
  },
  // 自動發生的平和江湖生活事件（改善純旁觀模式嘅故事節奏與真實感！）
  {
    id: 'life_auto_storyteller_rumor',
    title: '茶樓說書',
    weight: 14,
    conditions: {
      minAge: 24,
      maxAge: 68,
      minFame: 25,
      once: true,
    },
    description: '',
    resolveAuto: () => ({
      text: '你在路邊茶樓歇腳，竟聽見說書先生把你早年一件舊事改得神乎其神，引得滿堂聽客連聲喝采，你也忍不住含笑多賞了幾文茶錢。',
      fame: 6,
      health: 3,
    }),
  },
  {
    id: 'life_auto_autumn_harvest_festival',
    title: '中秋燈會',
    weight: 14,
    conditions: {
      minAge: 15,
      maxAge: 65,
      once: true,
    },
    description: '',
    resolveAuto: (s) => ({
      text: pickFreshText(s, [
        '中秋夜城中放起千盞孔明燈，你立於石橋上望著滿河燈火，難得拋開一切煩憂，覺得人間煙火自有可愛之處。',
        '重陽佳節你獨自登高望遠，山風吹散滿身倦意，心境開闊了不少。',
      ]),
      health: 5,
      comprehension: 2,
    }),
  },
  {
    id: 'life_auto_season_reflection',
    title: '歲月靜思',
    weight: 14,
    conditions: {
      minAge: 42,
      maxAge: 74,
      once: true,
    },
    description: '',
    resolveAuto: (s) => ({
      text: s.martialUnlocked
        ? '你於雪夜擦拭常用兵刃，回想從青澀少年走到今日的一路起伏，忽覺許多當年執著之事已雲淡風輕。'
        : '你翻開多年記下的家常帳本與舊信，感嘆半生平淡安穩，何嘗不是另一種福氣。',
      health: 4,
      morality: 5,
      comprehension: 3,
    }),
  },
];

export const JIANGHU_LIFE_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_tea_house_chat',
    title: '茶肆閒談',
    triggerLabel: '高悟性（≥ 52）',
    weight: 13,
    conditions: {
      minAge: 16,
      minComprehension: 52,
      cooldown: 9,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你在茶肆與過路老者手談一局殘棋，落子之間竟悟出幾分攻守進退之妙。',
        '你在書坊淘到一本冷門武林雜記，裡頭對各派門道的點評令你頗受啟發。',
      ]),
      comprehension: 3,
      fame: 2,
    }),
  },
  {
    id: 'minor_street_kindness',
    title: '一飯之恩',
    triggerLabel: '心性仁善（≥ +25）',
    weight: 12,
    conditions: {
      minAge: 15,
      minMorality: 25,
      cooldown: 10,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '雨天渡口船夫認出你向來厚道，執意免去渡資並送你一把油紙傘遮風擋雨。',
        '鎮上藥舖夥計感念你平日待人寬和，替你挑了幾味最上等的安神茶葉。',
      ]),
      health: 4,
      morality: 3,
    }),
  },
];
