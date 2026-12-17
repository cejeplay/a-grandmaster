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
        triggerBadge: '印記',
        available: (s) => !s.tags.includes('天生瘖啞'),
        resolve: () => ({
          text: '你話音剛落，頭頂茶樓橫樑竟「啪」一聲掉下一塊磚頭正正砸暈那冒牌貨！滿堂鴉雀無聲，你正式覺醒「烏鴉毒嘴」！',
          fame: 8,
          comprehension: 4,
          addTags: ['烏鴉毒嘴'],
        }),
      },
      {
        id: 'reputation_pressure',
        label: '僅憑真名報號立於樓口，令滿堂茶客與掌櫃自發拆穿假貨',
        hint: '名望夠高時不怒自威，兼收威望與人情',
        triggerBadge: '名望',
        available: (s) => s.fame >= 45,
        resolve: () => ({
          text: '你只報出名號並亮出平日常用的印信，茶樓掌櫃與老客登時紛紛指認那瘦猴是冒牌貨！眾人見你風度氣派，反更欽佩你的聲望。',
          fame: 10,
          morality: 6,
          comprehension: 2,
        }),
      },
      {
        id: 'sword_sheath_disarm',
        label: '彈指以劍鞘隔空震飛他手中鏽劍，順勢演示兩招真劍式',
        hint: '劍法初成者露一手真功夫，懾服宵小',
        triggerBadge: '劍法',
        available: (s) => s.skills.sword >= 18,
        resolve: () => ({
          text: '你指尖微彈劍鞘，一道清越劍氣隔桌震落那柄鏽鐵劍，緊接著行雲流水點出兩式真劍意。滿座喝采聲中，那冒牌青年抱頭鼠竄。',
          fame: 10,
          skills: { sword: 4 },
          comprehension: 3,
        }),
      },
      {
        id: 'secret_badge_shakedown',
        label: '暗中摸出「血鏽捕快牌」拍在桌上，喝令茶博士與假貨一併吐出詐財',
        hint: '身懷血鏽捕快牌方能令這等市井宵小嚇破膽',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('血鏽捕快牌'),
        resolve: (s) => ({
          text: '那塊發黑生鏽的公門鐵牌一拍上桌，冒牌青年與暗中包庇的茶房掌櫃登時面如土色！你冷聲訓誡幾句，二人連忙雙手奉上百兩壓驚銀求饒，從此不敢再造次。',
          silver: 100,
          fame: 6,
          morality: -6,
          skills: s.martialUnlocked ? { qimen: 3 } : undefined,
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
        triggerBadge: '印記',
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
        id: 'comprehension_poetry_duel',
        label: '以高超悟性反客為主，連出三道涉劍意與禪機的險對難倒怪客',
        hint: '悟性過人者方能以文會友、折服怪客',
        triggerBadge: '悟性',
        available: (s) => s.comprehension >= 50,
        resolve: () => ({
          text: '你信口吟出三副機鋒暗藏劍理的絕妙對聯，怪客苦思半晌終究抱拳認輸，甘願將懷中半卷身法與奇門批註雙手奉上！',
          comprehension: 5,
          fame: 6,
          fortune: 4,
          skills: { qinggong: 5, qimen: 5 },
          unlockMartial: true,
        }),
      },
      {
        id: 'neigong_evaporate_wine',
        label: '運轉深厚內功以掌心逼酒化氣，連飲數壇仍面不改色',
        hint: '內功紮實者以真氣逼酒，盡顯高手風範',
        triggerBadge: '內功',
        available: (s) => s.skills.neigong >= 22,
        resolve: () => ({
          text: '酒氣剛入喉便被你渾厚內息從指尖化作白霧逼出！怪客見你內家修為如此精純，嘆服之下將壓箱底的運氣秘訣盡數相授。',
          skills: { neigong: 7, qinggong: 3 },
          unlockMartial: true,
          fame: 6,
          fortune: 4,
        }),
      },
      {
        id: 'secret_jade_wine_pot_toast',
        label: '亮出隨身「白玉酒壺」溫酒對酌，令怪客甘拜下風並傾囊相授壓箱絕藝',
        hint: '攜帶白玉酒壺方能折服此間酒客',
        isSecret: true,
        triggerBadge: '寶物',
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
      {
        id: 'sword_demonstrate_truth',
        label: '拔劍依假譜招式當場演示，令眾人親眼看見氣脈滯澀的破綻，再補兩式真劍路',
        hint: '劍法深厚者以實招破妄，既息爭端又揚劍名',
        triggerBadge: '劍法',
        available: (s) => s.skills.sword >= 25,
        resolve: () => ({
          text: '你長劍出鞘依假譜演示三招，果然招招自相牴牾；隨即手腕一轉補出兩式圓融劍意，滿場豪客嘆服不已，紛爭瞬息消弭。',
          fame: 14,
          morality: 8,
          skills: { sword: 6 },
          comprehension: 4,
        }),
      },
      {
        id: 'qimen_reverse_trap',
        label: '識破假譜實為黑道設局誘殺之餌，反布奇門暗號引一干貪徒互咬脫身',
        hint: '精研奇門者看出局中之局，漁翁得利',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 20,
        resolve: () => ({
          text: '你細察偽書頁角竟藏著引血暗記，料定背後有人設伏收網，便暗換暗記方向令幾幫惡客自相撲空，自己順手拾得遺落的兩百兩散銀與幾味好藥。',
          silver: 200,
          health: 4,
          comprehension: 4,
          skills: { qimen: 6 },
          morality: -4,
        }),
      },
      {
        id: 'secret_stolen_manuscript_compare',
        label: '取出「盜名舊手稿」對照字跡筆鋒，揪出竟是同一名寒門抄手暗中炮製',
        hint: '攜帶盜名舊手稿方能辨出這段隱秘筆跡',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('盜名舊手稿'),
        resolve: () => ({
          text: '你翻開泛黃舊稿逐字比對，赫然認出假秘笈的起筆折鋒與故友遺稿如出一轍！你順藤摸瓜尋到當年偷稿賣字的書賈，逼其吐出三百兩贓銀並追回失傳真訣殘篇。',
          silver: 300,
          comprehension: 6,
          fame: 8,
          skills: { sword: 6, neigong: 4 },
          unlockMartial: true,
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
      {
        id: 'generous_sponsor_scholar',
        label: '豪贈二百兩置辦車馬與書篋，囑他無後顧之憂專心赴試',
        hint: '銀兩充裕時慷慨雪中送炭，結下更深遠的塵緣',
        triggerBadge: '銀兩',
        available: (s) => s.silver >= 350,
        resolve: (s) => ({
          text: '你一口氣拿出二百兩置辦行裝與好墨好紙，書生紅著眼眶跪謝記下恩情，誓言來日必有厚報。',
          silver: -Math.min(s.silver, 200),
          morality: 14,
          fame: 8,
          fortune: 4,
          addFlags: ['helped_scholar'],
        }),
      },
      {
        id: 'virtuous_mentor_scholar',
        label: '贈銀三十兩之餘，更敞懷分享半生歷練心得替他點撥世道人情',
        hint: '心性正大光明者以德化人，令寒士終身銘記',
        triggerBadge: '心性',
        available: (s) => s.morality >= 20,
        resolve: (s) => ({
          text: '你贈他三十兩盤纏後又促膝長談半夜，言談間盡是濟世正氣。書生如沐春風，臨別對你執弟子之禮。',
          silver: -Math.min(s.silver, 30),
          morality: 12,
          fame: 6,
          comprehension: 4,
          addFlags: ['helped_scholar'],
        }),
      },
      {
        id: 'secret_blood_ledger_warning',
        label: '暗自翻出「染血密帳」抄錄幾名貪墨考官罪狀交予他，囑其避開暗箭並借勢上達',
        hint: '身懷染血密帳方能看透京城科場背後的暗流',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('染血密帳'),
        resolve: () => ({
          text: '書生接過你密抄的幾筆京官勾結要害，頓時驚出一身冷汗！你雖沒多花銀兩，卻替他避開科場舞弊殺身之禍，更藉密帳勢力震懾暗樁賺得一百五十兩謝儀。',
          silver: 150,
          comprehension: 5,
          morality: -4,
          fame: 6,
          addFlags: ['helped_scholar'],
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
      {
        id: 'fame_joint_banquet',
        label: '請他借知府之名連袂出面，邀州府名流共設江湖義倉與俠義榜',
        hint: '名望夠高者與清官聯手，聲威更上層樓',
        triggerBadge: '名望',
        available: (s) => s.fame >= 35,
        resolve: () => ({
          text: '當世名俠與清廉知府聯名設倉立榜，一時間官民同心、各方商賈爭相捐資，你的威望瞬間響徹半壁江山！',
          fame: 18,
          morality: 10,
          fortune: 5,
          silver: 150,
        }),
      },
      {
        id: 'morality_clean_remonstrance',
        label: '不求私惠，贈他一冊民間疾苦見聞錄並勉勵其始終清正為民',
        hint: '心性光明者以道相交，不沾世俗利益',
        triggerBadge: '心性',
        available: (s) => s.morality >= 25,
        resolve: () => ({
          text: '知府捧讀你多年行旅記下的民生見聞，良久動容長拜！他從此施政更為清廉果斷，而你心中亦覺坦蕩清朗、內息愈純。',
          morality: 18,
          fame: 12,
          health: 6,
          comprehension: 5,
          skills: { neigong: 5 },
          unlockMartial: true,
        }),
      },
      {
        id: 'secret_imperial_edict_network',
        label: '閉門屏退左右，亮出「前朝密令」與之共議暗閣調度與官場暗棋',
        hint: '手持前朝密令方能與朝廷重臣共弈大局',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('前朝密令'),
        resolve: () => ({
          text: '知府見那玄鐵密令神色劇變，旋即肅然起敬！二人密談竟夜，從此官場情報與九州暗閣線索互為表裡，他更奉上四百兩暗資與一卷秘傳兵法。',
          silver: 400,
          fame: 14,
          comprehension: 6,
          fortune: 6,
          skills: { qimen: 7 },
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
        triggerBadge: '印記',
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
      {
        id: 'qimen_trace_mechanism',
        label: '以奇門機關術細驗窗框木紋與暗格夾層，當場破出暗道機關擒賊',
        hint: '奇門造詣深厚者一望便知機關虛實',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 20,
        resolve: () => ({
          text: '你伸指在廂房牆角輕叩三下，赫然彈開一處極隱蔽的旋轉木壁，正撞見躲在夾層數銀子的內鬼帳房！鏢頭大喜過望，雙手奉上一百五十兩謝銀。',
          silver: 150,
          fame: 12,
          comprehension: 4,
          skills: { qimen: 6 },
        }),
      },
      {
        id: 'qinggong_rooftop_intercept',
        label: '憑輕功掠上客棧飛簷截查夜行蹤跡，於三里外荒林追回整箱官銀',
        hint: '輕功卓絕者踏瓦無聲，絕不錯過半刻時機',
        triggerBadge: '輕功',
        available: (s) => s.skills.qinggong >= 20,
        resolve: () => ({
          text: '你足尖點瓦追出兩條長街，於荒林岔口一記騰躍攔下正欲運銀潛逃的內賊！鏢頭見你身法神速欽佩萬分，立即獻上一百五十兩花紅。',
          silver: 150,
          fame: 12,
          skills: { qinggong: 6 },
        }),
      },
      {
        id: 'secret_black_escort_flag',
        label: '暗中展開「暗記黑鏢旗」向綠林暗樁打聽去向，半日內鎖定銷贓黑市',
        hint: '手持暗記黑鏢旗方能直接調動黑道線眼',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('暗記黑鏢旗'),
        resolve: () => ({
          text: '你只把那面繡著黑紋的舊鏢旗往酒館暗角一掛，半個時辰內便有綠林線人主動遞上內鬼落腳處與分贓明細！你取回官銀領賞之外，還順手抄了黑市二百兩私貨。',
          silver: 240,
          fame: 10,
          comprehension: 4,
          morality: -4,
          skills: { qimen: 5 },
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
