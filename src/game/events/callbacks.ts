import { getTotalMartial } from '../attributes';
import { pickFreshText, randInt } from '../eventRunner';
import { TAG_POOLS } from '../tagPools';
import type { MainEventDef, MinorEventDef } from '../types';

// 伏筆回收事件 ＋ 5 大印記群組共振事件 ＋ 壯晚年（26–70歲）人生曲線事件
// 100% 透過標準條件庫驅動（2–3 條入口可達，無千分之一冷門特例！）
export const CALLBACK_AND_ARC_MAIN_EVENTS: MainEventDef[] = [
  // ===== 童年伏筆回收（拉出跨 20–30 年的人生曲線！） =====
  {
    id: 'callback_white_fox',
    title: '故人重逢・雪狐報恩',
    weight: 28,
    conditions: {
      minAge: 22,
      maxAge: 58,
      requiresFlags: ['saved_fox'],
      once: true,
    },
    description:
      '你在山谷突遭暴雨困於危崖，忽見一隻通體雪白、左足留有舊傷疤的靈狐冒雨現身，嘴裡竟叼著一株罕見血靈芝輕輕放在你腳邊——正是童年那隻小白狐！',
    options: [
      {
        id: 'accept_herb',
        label: '含笑撫摸白狐，當場服下血靈芝調息療傷',
        hint: '大幅回復健康、增進內功與機緣',
        isDefault: true,
        resolve: () => ({
          text: '昔年一念善心，數十載後竟換得雪狐千里報恩！服下靈芝後你氣血如潮、功力暗進。',
          health: 22,
          fortune: 8,
          morality: 6,
          skills: { neigong: 7 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
        }),
      },
      {
        id: 'share_herb_villagers',
        label: '只取一角留作紀念，把大半血靈芝贈予山下重病老醫濟世',
        hint: '捨寶行善，大增心性、名望與機緣',
        resolve: () => ({
          text: '白狐似通人性般輕點狐首。你將大半靈芝交給山下藥舖救活數名垂危山民，善名傳遍十里。',
          health: 8,
          fortune: 10,
          morality: 16,
          fame: 12,
        }),
      },
      {
        id: 'follow_fox_cave',
        label: '冒雨隨白狐潛入危崖岩洞避雨，細探牠棲身之處',
        hint: '冒些許風寒之險，或另有前人遺澤',
        resolve: () => ({
          text: '你在岩洞深處發現前代隱士留下的避雨石龕與半截古藥杵，對調息奇門多了一番體悟，只是衣衫濕透略染寒氣。',
          health: -4,
          comprehension: 6,
          fortune: 6,
          skills: { qimen: 6, qinggong: 4 },
          unlockMartial: true,
        }),
      },
      {
        id: 'secret_medical_fox_cure',
        label: '以醫道妙法替雪狐徹底拔除左足陳傷，並依古方精煉血靈芝成丹',
        hint: '身懷青囊醫典或通曉醫理者方可施展',
        isSecret: true,
        triggerBadge: '印記',
        available: (s) =>
          (s.items ?? []).includes('青囊醫典') || s.tags.includes('通曉醫理'),
        resolve: () => ({
          text: '你細心為雪狐針灸拔除左足多年寒毒，再以古法文火煉芝成九轉培元丹。靈狐感激長鳴，竟又從岩縫叼出一株伴生靈草相贈，你氣血沛然、醫武雙進！',
          health: 28,
          fortune: 12,
          morality: 12,
          comprehension: 5,
          skills: { neigong: 9, qimen: 6 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
        }),
      },
      {
        id: 'fortune_fox_spirit_spring',
        label: '憑過人機緣感應白狐引路，竟在崖底霧隙尋得一處百年溫玉靈泉',
        hint: '福緣深厚者每每逢凶化吉、再添奇遇',
        triggerBadge: '機緣',
        available: (s) => s.fortune >= 45,
        resolve: () => ({
          text: '白狐領你繞過崩石，竟在峭壁後露出一眼冒著淡淡藥香的溫玉靈泉！你就著泉水服下血靈芝，周身沉痾頓消，福澤與內息同時暴漲。',
          health: 24,
          fortune: 10,
          comprehension: 5,
          skills: { neigong: 7, qinggong: 4 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
        }),
      },
      {
        id: 'qimen_array_cave',
        label: '依奇門方位推演岩壁石紋，撥開暗陣進入古藥師閉關石室',
        hint: '精通奇門者方能看穿天然山勢背後的奇門陣眼',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 25,
        resolve: () => ({
          text: '你凝神按八卦九宮輕推三塊青苔山石，危崖岩壁竟緩緩移開半丈！石室內整齊擺著前代異人的藥鼎與奇門圖譜，讓你大開眼界。',
          health: 14,
          comprehension: 7,
          skills: { qimen: 8, neigong: 4 },
          unlockMartial: true,
        }),
      },
      {
        id: 'secret_dual_pouch_refine',
        label: '解開「雙面藥囊」取奇藥調和血靈芝寒熱二性，煉出亦正亦邪的奇效藥散',
        hint: '身懷雙面藥囊方能把靈芝藥性催發到極致',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('雙面藥囊'),
        resolve: () => ({
          text: '你以雙面藥囊中的冷香毒引相激血靈芝元氣，霎時丹氣翻湧，不僅徹底逼出體內寒毒暗傷，更額外餘下數包奇散在黑市換得二百兩重金！',
          health: 22,
          silver: 200,
          fortune: 6,
          skills: { qimen: 7, neigong: 5 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
        }),
      },
    ],
  },
  {
    id: 'callback_childhood_bully',
    title: '狹路相逢・舊日惡少',
    weight: 26,
    conditions: {
      minAge: 22,
      maxAge: 52,
      requiresAnyTags: ['好勇鬥狠', '睚眥必報', '清心寡慾'],
      once: true,
    },
    description:
      '客棧飲茶時，你認出隔壁桌那名耀武揚威的鹽幫小頭目，竟是童年把你推入泥水搶糖餅的惡少！對方顯然還沒認出如今的你。',
    options: [
      {
        id: 'humiliate_bully',
        label: '亮出真本事當眾教訓他一頓，了卻童年鬱氣',
        hint: '按武功決勝，快意恩仇',
        resolve: (s) =>
          getTotalMartial(s.skills) >= 75
            ? {
                text: '你彈指震飛他手中酒碗，三兩句道出當年舊事，惡少嚇得跪地求饒奉上百兩賠罪銀！',
                silver: 100,
                fame: 8,
                morality: -4,
              }
            : {
                text: '對方身邊幫眾眾多，你動手吃了暗虧負傷退走，暗暗發誓更要苦修。',
                health: -14,
              },
      },
      {
        id: 'toast_warning',
        label: '點一壺烈酒送去鄰桌，提筆留字點破舊事、敲山震虎令他收斂',
        hint: '略花酒錢，不動干戈亦顯威儀與氣度',
        isDefault: true,
        resolve: (s) => ({
          text: '惡少見字條上寫著童年醜事，酒碗險些脫手，四下張望卻不見你蹤影，從此在鎮上收斂許多。你從容結帳離去，心中豁然開朗。',
          silver: -Math.min(s.silver, 15),
          morality: 10,
          fame: 6,
          comprehension: 4,
        }),
      },
      {
        id: 'expose_salt_smuggling',
        label: '不動聲色竊聽鹽幫私鹽暗號與船期，轉身密報官府與對頭幫會',
        hint: '借刀殺人賺取線報賞銀，手段略顯陰沉',
        resolve: (s) => ({
          text: '三日後官兵按你的密報一舉端掉私鹽碼頭，惡少鋃鐺入獄，你暗中收下線人賞銀，報了一箭之仇。',
          silver: 130,
          morality: -6,
          comprehension: 4,
          skills: s.martialUnlocked ? { qimen: 4 } : undefined,
        }),
      },
    ],
  },
  {
    id: 'callback_hairpin_patron',
    title: '昔年善緣・貴人相助',
    weight: 26,
    conditions: {
      minAge: 24,
      maxAge: 56,
      requiresAnyTags: ['俠義肝膽', '散盡家財', '赤子仁心'],
      once: true,
    },
    description:
      '你行經州府時被一名錦衣夫人攔轎相認——原來她正是早年受過你大恩的故人！如今她已執掌一方大戶，執意要重禮相報。',
    options: [
      {
        id: 'take_silver',
        label: '坦然收下謝禮銀兩與人脈引薦',
        hint: '得銀兩與名望',
        resolve: () => ({
          text: '故人感念舊德贈銀三百兩，並替你在當地名流間廣為引薦，聲望大漲。',
          silver: 300,
          fame: 10,
        }),
      },
      {
        id: 'ask_secret_book',
        label: '不取銀兩，只請借閱府中珍藏的古武殘篇',
        hint: '精進武功與悟性',
        resolve: () => ({
          text: '你婉拒金銀只求一觀府中藏書，竟從泛黃武學雜錄裡悟出幾式高明步法與內息。',
          skills: { neigong: 5, qinggong: 5 },
          unlockMartial: true,
          comprehension: 4,
          morality: 6,
        }),
      },
      {
        id: 'fund_charity_school',
        label: '婉拒私禮，轉請她以這筆謝銀在城中設一間義學與免費藥棚',
        hint: '捨私惠眾，大增心性、名望與福緣',
        isDefault: true,
        resolve: () => ({
          text: '夫人聽罷動容不已，當即依言出資興辦義學藥棚，並立碑記下這段佳話。你與故人飲茶敘舊半日，心境安寧舒暢。',
          health: 6,
          morality: 14,
          fame: 12,
          fortune: 4,
        }),
      },
    ],
  },

  // ===== 壯年與晚年（26–70 歲）多路線主事件（徹底消滅壯晚年空窗！） =====
  {
    id: 'midlife_war_refugees',
    title: '烽煙四起・亂世抉擇',
    weight: 18,
    conditions: {
      minAge: 26,
      maxAge: 56,
      once: true,
    },
    description:
      '邊關戰事突發，流民湧入中原，米價飛漲、盜匪橫行。無論江湖豪客還是尋常百姓，都被捲入這場動盪之中。',
    options: [
      {
        id: 'escort_refugees',
        label: '護送一批流民穿過匪區前往江南',
        hint: '提升心性與名望，略有受傷風險',
        resolve: (s) => {
          const strong = getTotalMartial(s.skills) >= 100;
          return {
            text: strong
              ? '你一路擊退三股流寇，平安將數百流民護送至江南，沿途百姓無不傳頌你的俠名！'
              : '你冒險帶流民繞行山間小路，雖吃盡苦頭受了輕傷，總算救下數十條性命。',
            health: strong ? -4 : -14,
            morality: 16,
            fame: 14,
            skills: s.martialUnlocked ? { palm: 4, qinggong: 3 } : undefined,
          };
        },
      },
      {
        id: 'war_profiteer',
        label: '趁亂低價收購田宅貨棧，大發亂世財',
        hint: '大賺銀兩，心性大跌',
        triggerBadge: '銀兩',
        available: (s) => s.silver >= 300,
        resolve: () => ({
          text: '你趁勢抄底收購數間商舖囤糧轉售，半年內暴賺六百兩，卻也落得冷血商賈之名。',
          silver: 600,
          morality: -20,
          addTags: ['視財如命'],
        }),
      },
      {
        id: 'fortify_village_militia',
        label: '出資助山村鄉鄰修築木寨、籌糧組織鄉勇聯防自守',
        hint: '破費少許盤纏，保境安民並增長威望與見識',
        isDefault: true,
        resolve: (s) => ({
          text: '你拿出部分銀兩與山民共築寨牆、演練聯防，匪徒見防守嚴密不敢輕犯，一村老小安然度過兵災。',
          silver: -Math.min(s.silver, 60),
          health: 4,
          morality: 8,
          fame: 6,
          comprehension: 3,
        }),
      },
      {
        id: 'faint_bandaging',
        label: '熱心替傷兵包紮，卻剛看到兩滴鮮血就腿軟昏倒在地！',
        hint: '極度暈血，卻被逼出絕不見血的點穴手法',
        resolve: () => ({
          text: '你見血就暈的體質讓眾人哭笑不得，醒來後咬牙改練隔衣封脈點穴法，竟因此奇門大進並獲得「極度暈血」！',
          skills: { qimen: 8 },
          unlockMartial: true,
          morality: 6,
          addTags: ['極度暈血'],
        }),
      },
      {
        id: 'fame_rally_jianghu_relief',
        label: '憑赫赫聲望振臂高呼，號召沿途義商與江湖同道共開糧道救援',
        hint: '名望夠響時一呼百應，無須隻身犯險便能惠及萬民',
        triggerBadge: '名望',
        available: (s) => s.fame >= 45,
        resolve: () => ({
          text: '你只亮出名號書寫幾封飛鴿急信，十數家商號與附近武館聞訊紛紛出錢出力，官道難民順利安置，你的聲望愈加如日中天！',
          morality: 18,
          fame: 18,
          fortune: 5,
          comprehension: 3,
        }),
      },
      {
        id: 'secret_golden_armor_charge',
        label: '仗著貼身「金絲軟甲」硬扛箭雨衝鋒，隻身截斷匪首退路救出難民車隊',
        hint: '身披金絲軟甲，方敢如此直衝箭陣',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('金絲軟甲'),
        resolve: () => ({
          text: '流寇亂箭與長刀劈在你身上竟火星四濺、分毫未傷！匪眾驚呼遇見天兵望風潰逃，你奪回糧車分予難民並收繳匪贓百八十兩，俠名震動數州！',
          health: 4,
          silver: 180,
          morality: 18,
          fame: 20,
          skills: { neigong: 6, palm: 6, qinggong: 4 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'midlife_black_market_auction',
    title: '鬼市奇珍拍賣',
    weight: 16,
    conditions: {
      minAge: 24,
      maxAge: 58,
      minSilver: 450,
      once: true,
    },
    description:
      '子夜荒廟舉行十年一度的江湖「鬼市」，台上正拍賣一株百年續命雪參與一卷殘缺古劍譜，起價皆為四百兩。',
    options: [
      {
        id: 'buy_manual',
        label: '豪擲四百兩拍下殘缺古劍譜',
        hint: '精進劍法與奇門',
        resolve: () => ({
          text: '你力壓群雄拍下古劍譜，夜歸細研後對劍道與破招奇法領悟良多。',
          silver: -400,
          skills: { sword: 9, qimen: 5 },
          unlockMartial: true,
        }),
      },
      {
        id: 'buy_ginseng',
        label: '花四百兩買下百年雪參固本延壽',
        hint: '大幅回復健康並祛除暗傷',
        resolve: () => ({
          text: '你買下百年雪參細火慢燉服下，周身氣血充盈，多年暗疾一掃而空！',
          silver: -400,
          health: 26,
          removeTags: ['暗傷纏身'],
        }),
      },
      {
        id: 'broker_auction_intel',
        label: '不競台上重寶，轉而在場下與各路管事交易暗盤消息、撿漏前朝古幣',
        hint: '不動大本錢，反倒小賺一筆並長見識',
        isDefault: true,
        resolve: (s) => ({
          text: '你冷眼旁觀豪客抬價火併，自己在角落低價收了幾枚無人識貨的古銀幣，又換得不少江湖秘聞，滿載而歸。',
          silver: 80,
          comprehension: 5,
          fame: 4,
          skills: s.martialUnlocked ? { qimen: 3 } : undefined,
        }),
      },
      {
        id: 'buy_armor_afraid_pain',
        label: '怕疼怕挨刀！花 350 兩專程搶買角落那件貼身「金絲軟甲」保命',
        hint: '換得保命寶物「金絲軟甲」，並坐實極度怕痛',
        triggerBadge: '銀兩',
        available: (s) => s.silver >= 350 && !(s.items ?? []).includes('金絲軟甲'),
        resolve: (s) => ({
          text: '你一想到刀劍劃在肉上就渾身發抖，果斷砸下三百五十兩搶走「金絲軟甲」裡三層外三層穿好，自此既是「極度怕痛」又極難被傷到！',
          silver: -Math.min(s.silver, 350),
          skills: { qinggong: 5 },
          unlockMartial: true,
          addItems: ['金絲軟甲'],
          addTags: ['極度怕痛'],
        }),
      },
      {
        id: 'qimen_spot_fake_lot',
        label: '以奇門眼力識破壓軸拍品暗藏機關夾層，冷門低價撿走真正秘寶',
        hint: '奇門造詣深厚者能看穿鬼市老狐狸的障眼法',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 25,
        resolve: (s) => ({
          text: '眾人爭搶台上雪參與劍譜之際，你一眼看穿角落那尊破銅爐底部的奇門暗鎖，只花八十兩便收下爐內藏著的前代奇門手札與碎銀！',
          silver: -Math.min(s.silver, 80),
          comprehension: 6,
          fortune: 5,
          skills: { qimen: 8, sword: 3 },
        }),
      },
      {
        id: 'secret_ghost_scale_rig',
        label: '亮出「黑心鬼秤」與鬼市大掌櫃暗中對秤壓價，硬生生砍半收走珍品拓本且賺回佣金',
        hint: '手持黑心鬼秤方能鎮住鬼市管事的暗盤規矩',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('黑心鬼秤'),
        resolve: (s) => ({
          text: '鬼市大掌櫃一見你袖底那桿黑心鬼秤，當場抱拳苦笑認栽！你趁機只付百餘兩便抱走雪參精華與殘譜拓本，還另抽了暗盤佣金。',
          silver: -Math.min(s.silver, 120),
          health: 16,
          skills: { sword: 6, qimen: 5 },
          unlockMartial: true,
          removeTags: ['暗傷纏身'],
        }),
      },
    ],
  },
  {
    id: 'midlife_confidant',
    title: '紅塵知己',
    weight: 18,
    conditions: {
      minAge: 22,
      maxAge: 46,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description:
      '你在江南煙雨畫舫結識一位性情投契的江湖知己，彼此對飲談心三日，對方輕聲問你可願暫放執念、攜手同行一段歲月。',
    options: [
      {
        id: 'travel_together',
        label: '共遊湖山數載，共享一段快意紅塵',
        hint: '大補健康與心性，略耗銀兩',
        resolve: (s) => ({
          text: s.tags.includes('天生跛足')
            ? '你們乘畫舫同遊江南山水數載，飲酒論劍、琴瑟和鳴，成為你一生最溫暖的回憶。'
            : '你們策馬同遊江南山水數載，飲酒論劍、琴瑟和鳴，成為你一生最溫暖的回憶。',
          health: 12,
          silver: -Math.min(s.silver, 150),
          morality: 10,
          skills: s.martialUnlocked ? { qinggong: 4 } : undefined,
        }),
      },
      {
        id: 'exchange_tokens_oath',
        label: '互贈信物並徹夜切磋各自所學，立下他日江湖再會之約後揮別',
        hint: '不羈情長，精進悟性、名望與機緣',
        isDefault: true,
        resolve: (s) => ({
          text: '兩人不作兒女之態，臨別以竹簡互抄數式心得，飲盡離別酒後拱手相別，從此各自奔赴遠方。',
          comprehension: 5,
          fame: 5,
          fortune: 4,
          skills: s.martialUnlocked ? { neigong: 3, qinggong: 3 } : undefined,
        }),
      },
      {
        id: 'sleep_on_boat',
        label: '聽知己撫琴太催眠，竟靠在畫舫欄杆上當場打起雷鳴鼾聲！',
        hint: '大煞風景卻睡得奇香，氣血爆棚',
        resolve: () => ({
          text: '知己彈到深情處轉頭一看，你已抱著酒壺睡得四仰八叉！對方笑罵你是個木頭，你一覺醒來神清氣爽，獲得「倒頭大睡」！',
          health: 15,
          skills: { neigong: 5 },
          unlockMartial: true,
          addTags: ['倒頭大睡'],
        }),
      },
    ],
  },
  {
    id: 'elder_take_apprentice',
    title: '衣缽傳承・收徒問道',
    weight: 26,
    conditions: {
      minAge: 42,
      maxAge: 70,
      martialUnlocked: true,
      minMartial: 110,
      once: true,
    },
    description:
      '你兩鬢斑白之際，一名衣衫單薄卻眼神倔強的少年跪在門前三天三夜，懇求拜你為師、承繼你的畢生武學。',
    options: [
      {
        id: 'teach_apprentice',
        label: '收作關門弟子，傾囊相授畢生心得',
        hint: '略耗心神，但教學相長並大幅揚名',
        resolve: () => ({
          text: '你收下這名倔強少年，日夜拆解畢生武學心得；教學相長之間竟反過來令自己悟透最後一層關卡，名聲廣傳！',
          health: -6,
          fame: 18,
          morality: 12,
          skills: { neigong: 6, palm: 4, sword: 4 },
        }),
      },
      {
        id: 'give_manual_only',
        label: '不收徒，只贈他一本手寫心得與盤纏',
        hint: '略耗盤纏，保住精力並留下一份香火情',
        isDefault: true,
        resolve: (s) => ({
          text: '你自覺精力有限，只贈他半卷筆記與二十兩路費，目送年輕背影踏入江湖。',
          silver: -Math.min(s.silver, 20),
          morality: 8,
          fame: 6,
        }),
      },
      {
        id: 'test_apprentice_trials',
        label: '先立三道心性考驗，命他替山腳孤寡挑水劈柴一年再定去留',
        hint: '不傷元氣，以行代教提升心性、悟性與奇門內功',
        resolve: () => ({
          text: '少年咬牙替鄰里苦幹一整年毫無怨言，你見其心性沉穩便隔空點撥數式根基，自己觀人悟道亦有所得。',
          morality: 12,
          comprehension: 5,
          fame: 10,
          skills: { neigong: 4, qimen: 3 },
        }),
      },
    ],
  },
  {
    id: 'elder_old_friends_reunion',
    title: '暮年故人聚',
    weight: 24,
    conditions: {
      minAge: 45,
      maxAge: 75,
      once: true,
    },
    description:
      '秋葉飄零，幾位與你同時代的老友約在山巔老酒館重聚。昔日英豪如今多已白髮蒼蒼，席間談起半生恩怨，令人唏噓。',
    options: [
      {
        id: 'drink_all_night',
        label: '把酒言歡至天明，笑談半生荒唐與熱血',
        hint: '舒暢胸懷，回復健康',
        isDefault: true,
        resolve: (s) => ({
          text: s.tags.includes('出家僧人')
            ? '你與老友們圍爐烹茶、笑談年輕時的荒唐與熱血，心中積鬱盡消，精神竟煥發不少。'
            : '你與老友們痛飲陳釀、笑談年輕時的荒唐與熱血，心中積鬱盡消，精神竟煥發不少。',
          health: 10,
          morality: 6,
          fame: 4,
        }),
      },
      {
        id: 'spar_old_friends',
        label: '趁興致高昂，邀老友於月下拆招十合印證畢生武學',
        hint: '略耗氣力，但武學與名望再添一筆佳話',
        available: (s) => s.martialUnlocked,
        resolve: () => ({
          text: '白髮老友於月下以竹枝代兵刃過了十招，招式雖不復當年凌厲，意境卻已爐火純青！',
          health: -4,
          skills: { neigong: 4, sword: 3, palm: 3 },
          fame: 8,
        }),
      },
      {
        id: 'quiet_farewell',
        label: '靜聽眾人說完往事，替大家結清酒帳後悄悄先行',
        hint: '看淡聚散，略耗銀兩、增悟性',
        resolve: (s) => ({
          text: '你聽著滿堂笑聲暗覺足夠，悄悄在櫃檯壓下三十兩酒錢，披著秋風獨自下山。',
          silver: -Math.min(s.silver, 30),
          comprehension: 5,
          morality: 6,
        }),
      },
      {
        id: 'record_jianghu_chronicle',
        label: '挑燈鋪紙，與諸位老友合力口述半生見聞寫成江湖舊事錄',
        hint: '略耗筆墨費，大幅增長名望與悟性',
        resolve: (s) => ({
          text: '幾位白髮故人輪流口述數十年風雲秘辛，你揮毫疾書輯成一冊《秋山舊話》，日後成為茶樓說書人爭相傳誦的奇書！',
          silver: -Math.min(s.silver, 20),
          fame: 12,
          comprehension: 6,
          morality: 6,
        }),
      },
    ],
  },
  {
    id: 'combo_dark_underground',
    title: '黑道暗流推舉',
    weight: 20,
    conditions: {
      minAge: 22,
      maxAge: 55,
      minTagsFrom: { pool: TAG_POOLS.DARK, count: 2 },
      once: true,
    },
    description:
      '你身上陰鬱狠辣之氣藏無可藏，三教九流的地下幫會頭目暗中設宴，願奉上重金請你坐鎮黑市做幕後靠山。',
    options: [
      {
        id: 'rule_underground',
        label: '接掌地下黑市暗線，黑白通吃',
        hint: '大增銀兩、奇門與名望，心性下跌',
        resolve: () => ({
          text: '你冷眼接下黑市帳簿，三言兩語立下鐵血規矩，從此暗中財源滾滾、威懾一方。',
          silver: 450,
          fame: 12,
          morality: -16,
          skills: { qimen: 6 },
          unlockMartial: true,
        }),
      },
      {
        id: 'extort_tribute_leave',
        label: '不當他們的靠山，反手以冷厲威勢勒索一筆見面茶資後揚長而去',
        hint: '獨來獨往不沾泥淖，順手大撈一筆',
        isDefault: true,
        resolve: () => ({
          text: '你冷笑拍碎酒盞，直言「請得動我，先付茶錢」。滿堂幫眾噤若寒蟬，乖乖湊出百六兩現銀送你出門。',
          silver: 160,
          fame: 8,
          morality: -6,
          comprehension: 3,
        }),
      },
      {
        id: 'turn_tables_ambush',
        label: '假意舉杯周旋，席間突襲擒下為首悍匪轉交官府換取重賞',
        hint: '冒些許負傷風險，以黑制黑贏得賞銀與正名',
        resolve: (s) => ({
          text: '你趁眾頭目推杯換盞之際驟然出手制住首惡，雖在突圍時擦傷肩頭，卻憑一己之力瓦解地下黑幫，得官府重賞！',
          health: -8,
          silver: 220,
          morality: 14,
          fame: 12,
          skills: s.martialUnlocked ? { qimen: 4, palm: 3 } : undefined,
        }),
      },
      {
        id: 'secret_stinky_underground',
        label: '不動一兵一卒，運功散開滿身「奇異臭狐」燻翻整座密室黑道頭目',
        hint: '身懷奇異體味者獨門妙計',
        isSecret: true,
        triggerBadge: '印記',
        available: (s) => s.tags.includes('奇異臭狐'),
        resolve: () => ({
          text: '你緩緩抬起雙臂運功散發驚天異味，密室中一眾亡命徒瞬間臉色鐵青、連連乾嘔，紛紛把銀票與密冊扔在地上奪門狂奔！你兵不血刃笑納三百二十兩，竟還順手清掉一窩黑幫！',
          silver: 320,
          fame: 14,
          morality: 8,
          skills: { qimen: 8, neigong: 4 },
          unlockMartial: true,
        }),
      },
      {
        id: 'fame_command_without_blood',
        label: '憑兇名與江湖威望坐鎮主位，不發一語便令群匪爭相奉上孝敬銀',
        hint: '名望夠響時無須費神立威，坐收黑白兩道供奉',
        triggerBadge: '名望',
        available: (s) => s.fame >= 45,
        resolve: () => ({
          text: '你只端起茶盞輕吹茶沫，滿堂悍匪望見你的名號氣勢便自覺矮了半截，爭先恐後捧上三百二十兩敬銀與各州暗樁名單。',
          silver: 320,
          fame: 12,
          morality: -8,
          comprehension: 4,
        }),
      },
      {
        id: 'qimen_rig_banquet_traps',
        label: '暗中於酒席四周佈下奇門迷煙與毒針陣，反客為主吞併三家堂口密庫',
        hint: '奇門深厚者以局控場，輕鬆收編群梟',
        triggerBadge: '奇門',
        available: (s) => s.skills.qimen >= 30,
        resolve: () => ({
          text: '酒過三巡，席間眾頭目忽然渾身發麻動彈不得——原是你早已在燭影與地磚間佈下奇門迷陣！你從容收繳三百八十兩密庫現銀，群梟無不膽寒臣服。',
          silver: 380,
          fame: 10,
          morality: -12,
          skills: { qimen: 7 },
        }),
      },
      {
        id: 'secret_bone_edict_subjugate',
        label: '將「玄陰白骨令」重重拍落八仙桌，以暗堂血令懾服群雄跪聽號令',
        hint: '持有玄陰白骨令者方能直接號令黑道群魔',
        isSecret: true,
        triggerBadge: '寶物',
        available: (s) => (s.items ?? []).includes('玄陰白骨令'),
        resolve: () => ({
          text: '那枚森寒白骨血令一出，方才還桀驁不馴的地下頭目霎時齊齊離席跪拜！你不但笑納五百兩獻金，更從此掌下多出一支暗黑耳目與陰寒奇招。',
          silver: 500,
          fame: 16,
          morality: -16,
          skills: { qimen: 8, palm: 5 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'combo_prodigy_self_art',
    title: '奇才頓悟・自創招式',
    weight: 22,
    conditions: {
      minAge: 22,
      maxAge: 58,
      martialUnlocked: true,
      minMartial: 110,
      minTagsFrom: { pool: TAG_POOLS.PRODIGY, count: 2 },
      once: true,
    },
    description:
      '你身兼數種世所罕見的武學奇稟，這日於飛瀑前練功時，腦中過往所學忽然融為一爐，竟觸摸到自創獨門絕學的契機！',
    options: [
      {
        id: 'forge_style',
        label: '廢寢忘食閉關十日，創出專屬成名絕技！',
        hint: '略耗氣血，全方面精進武學與名望',
        isDefault: true,
        resolve: () => ({
          text: '十日枯坐後你一嘯長空，自創獨門絕學震動山谷，從此在江湖上開創出屬於自己的武道流派！',
          health: -8,
          fame: 18,
          skills: { neigong: 7, sword: 6, palm: 6, qinggong: 5 },
        }),
      },
      {
        id: 'blend_into_breath',
        label: '不強求開宗立派，將所悟化入日常吐納固本養生',
        hint: '不傷元氣，大幅補血並提升內功與悟性',
        resolve: () => ({
          text: '你笑著散去執念，把滿身奇才化作最平和綿長的呼吸法門，氣血沛然、受用終身。',
          health: 14,
          comprehension: 6,
          skills: { neigong: 8 },
        }),
      },
      {
        id: 'carve_cliff_legacy',
        label: '以掌指將頓悟招意刻於飛瀑石壁，留待天下有緣武人參悟',
        hint: '微耗氣力，大增心性、名望與拳劍造詣',
        resolve: () => ({
          text: '你迎著水霧在青石峭壁刻下十二式飛瀑奇招，日後無數過客駐足瞻仰，感念你不藏私的宗師胸懷。',
          health: -4,
          fame: 16,
          morality: 14,
          comprehension: 5,
          skills: { palm: 5, sword: 5 },
        }),
      },
    ],
  },
];

// 5 大印記群組共振「次要插曲」——徹底消滅死印記，全部加上 maxTriggersPerLife 杜絕跳針！
export const COMBO_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_pool_virtue_resonance',
    title: '仁德感召',
    triggerLabel: '印記共振：仁善聖賢組（≥2）',
    weight: 16,
    conditions: {
      minAge: 20,
      minMorality: 15,
      minTagsFrom: { pool: TAG_POOLS.VIRTUE, count: 2 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你一生善名遠播，途經山鎮時茶館掌櫃堅持分文不收，還悄悄送上一包上好金創藥。',
        '昔日受你接濟的落難書生如今高中地方官，特派人送來謝禮與讚頌匾額。',
      ]),
      health: 6,
      fame: 6,
      silver: 60,
    }),
  },
  {
    id: 'minor_pool_wealth_resonance',
    title: '商脈奇財',
    triggerLabel: '印記共振：市井財閥組（≥2）',
    weight: 16,
    conditions: {
      minAge: 14,
      minTagsFrom: { pool: TAG_POOLS.WEALTH, count: 2 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你憑毒辣商界眼光提前囤下一批藥材，入冬後價格翻倍，輕鬆淨賺一筆橫財。',
        '你在市井酒樓三言兩語撮合一樁大買賣，雙方各奉上豐厚中人謝銀。',
      ]),
      silver: randInt(140, 320),
      fame: 3,
    }),
  },
  {
    id: 'minor_pool_dark_resonance',
    title: '煞氣懾敵',
    triggerLabel: '印記共振：陰鬱魔道組（≥2）',
    weight: 16,
    conditions: {
      minAge: 16,
      minTagsFrom: { pool: TAG_POOLS.DARK, count: 2 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '黑店夥計見你眼神冷冽煞氣逼人，嚇得雙腿發軟不敢下藥，反倒畢恭畢敬奉上好酒好菜。',
        '兩名亡命徒欲攔路打劫，看清你身上陰森氣勢後竟掉頭就跑，留下一包碎銀。',
      ]),
      silver: 50,
      fame: 5,
      skills: s.martialUnlocked ? { qimen: 3 } : undefined,
    }),
  },
  {
    id: 'minor_pool_prodigy_resonance',
    title: '奇稟天成',
    triggerLabel: '印記共振：天生奇才組（≥2）',
    weight: 16,
    conditions: {
      minAge: 14,
      martialUnlocked: true,
      minMartial: 65,
      minTagsFrom: { pool: TAG_POOLS.PRODIGY, count: 2 },
      cooldown: 8,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你身負異稟，觀江水奔流忽有所感，竟將兩門迥異招式的運氣法門無縫銜接。',
        '過路名宿見你舉手投足渾然天成，嘆服你乃百年難遇之奇才，贈言數句令你茅塞頓開。',
      ]),
      skills: { neigong: 4, sword: 3, palm: 3 },
      fame: 4,
    }),
  },
  {
    id: 'minor_alliance_leader_duty',
    title: '盟主號令',
    triggerLabel: '印記：武林盟主',
    weight: 15,
    conditions: {
      requiresTags: ['武林盟主'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '兩大門派為爭山頭險些火併，你以武林盟主之身一紙書信便化干戈為玉帛，天下愈發敬服。',
        '各派掌門遣使前來拜會請益武道，席間彼此印證高深招式，令你更臻化境。',
      ]),
      fame: 8,
      silver: 120,
      skills: { neigong: 3 },
    }),
  },
  {
    id: 'minor_iron_sword_resonance',
    title: '玄鐵劍鳴',
    triggerLabel: '印記：玄鐵名劍',
    weight: 15,
    conditions: {
      requiresTags: ['玄鐵名劍'],
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '暴雨夜裡你負玄鐵重劍演練招式，劍勢沉雄竟令山澗逆流，劍法大進！',
        '江湖劍客聞你手持玄鐵名劍，紛紛避讓三分，不敢輕攖其鋒。',
      ]),
      skills: { sword: 5, neigong: 2 },
      fame: 5,
    }),
  },
];
