import { MARTIAL_SKILL_LIST } from '../attributes';
import { randInt } from '../eventRunner';
import type { MainEventDef, MartialSkillId, MinorEventDef } from '../types';

// 極罕有・極境獻祭／驚天逆轉事件（需單項屬性登峰造極＋極低權重，數世難遇一次！）
// 玩家可選擇「腰斬／歸零／變負」已登頂嘅屬性，換取海量功力、巨財、寶物或一次過獲得 2–3 個稀有印記！
export const ULTRA_RARE_MAIN_EVENTS: MainEventDef[] = [
  // 1. 名望 100 極罕事件：盛名之累・驚天污名（名望 100 → 20 換三印記，或 100 → -50 換巨財與絕世功力！）
  {
    id: 'ultra_fame_100_fall',
    title: '盛名之累・驚天密約',
    weight: 5,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      minAge: 28,
      minFame: 100,
      once: true,
    },
    description:
      '你名望已達「天下皆知」絕頂之境，卻也成了各方勢力眼中最大的籌碼。這夜，朝廷權貴與黑道巨梟竟罕見聯手登門——一樁足以動搖九州的驚天醜聞亟需一名聲望蓋世的替罪羊，對方開出令人窒息的籌碼，問你敢不敢拿半生清譽來換一場逆天造化！',
    options: [
      {
        id: 'fame_drop_to_20_marks',
        label: '點頭承下部分黑鍋、主動走下神壇，暗中收編三方把柄與密網',
        hint: '名望驟跌至約 20，但一次過獲三枚稀有印記與大幅悟性奇門',
        resolve: (st) => ({
          text: '次日茶樓流言四起，你的威名一夜從雲端摔落塵埃；可沒人知道，朝野與黑白兩道欠你天大人情，無數隱秘門路從此盡歸你掌中！',
          fame: -(st.fame - 20),
          silver: 650,
          comprehension: 18,
          skills: { qimen: 20, neigong: 10 },
          unlockMartial: true,
          addTags: ['深沉城府', '四海人脈', '無名閒人'],
        }),
      },
      {
        id: 'fame_crash_negative_50',
        label: '徹底撕破偽善面具！獨吞秘庫黃金與禁典，任由全天下罵你遺臭萬年！',
        hint: '名望狂瀉至 -50（天下唾棄），換取驚天巨財、重寶與海量武學功力',
        resolve: (st) => ({
          text: '你當眾踹翻武林公約、席捲朝野秘銀與諸派禁典揚長而去！一夜之間正邪同聲痛罵、千夫所指，你的口袋與丹田卻充盈到前所未有之境！',
          fame: -(st.fame + 50),
          morality: -40,
          silver: 2800,
          skills: { neigong: 34, palm: 24, sword: 24 },
          unlockMartial: true,
          addItems: ['前朝密令'],
          addTags: ['視財如命', '魔氣入體'],
        }),
      },
      {
        id: 'refuse_and_bloody_stand',
        label: '當場撕碎密約，孤身血戰滅口死士，誓死守住百年清名！',
        hint: '重傷散財，換取極高正氣、雙仁德印記與實戰大進',
        isDefault: true,
        resolve: (st) => ({
          text: '你怒喝一聲擲茶碎約，血戰十餘名絕頂死士至黎明！雖遍體鱗傷且散銀善後，你的鐵骨錚錚卻令天下豪傑無不動容！',
          health: -28,
          silver: -Math.min(st.silver, 450),
          morality: 30,
          skills: { neigong: 18, sword: 18 },
          unlockMartial: true,
          addTags: ['俠義肝膽', '赤子仁心'],
        }),
      },
      {
        id: 'secret_fame_double_cross',
        label: '暗中偽造雙重密卷挑動皇室與黑道火併，自己坐收漁利！',
        hint: '憑絕頂智謀反客為主，僅損少許名望便吞下巨財與秘令',
        isSecret: true,
        available: (st) =>
          st.comprehension >= 115 ||
          st.tags.includes('千機巧手') ||
          st.tags.includes('奇門宗師'),
        resolve: () => ({
          text: '你連夜設局讓權貴與巨梟互相咬死，自己只沾了點無傷大雅的風言風語，卻白白搬走大半秘銀與「前朝密令」！',
          fame: -20,
          silver: 1800,
          skills: { qimen: 26 },
          unlockMartial: true,
          addItems: ['前朝密令'],
          addTags: ['四海人脈'],
        }),
      },
    ],
  },

  // 2. 悟性 ≥ 100 極罕事件：太上忘智・大愚破界（大減悟性換肉身功力暴漲或逆天機緣！）
  {
    id: 'ultra_comp_100_forget',
    title: '太上忘智・玄石奇劫',
    weight: 5,
    focusTags: ['cultivate', 'martial'],
    conditions: {
      minAge: 26,
      minComprehension: 100,
      once: true,
    },
    description:
      '你在絕壁深處撞見一塊太古無字玄石，石紋隱隱與你破百的神智共振。石下刻有一行細字：「智極必傷天和，若肯自散過剩巧思、返璞歸愚，可得上古純陽霸體或無邊天運。」',
    options: [
      {
        id: 'sacrifice_comp_for_power',
        label: '主動散去半生繁瑣機巧，以混沌赤子之心硬承石中霸道真氣！',
        hint: '悟性暴減 65，換取驚人氣血、海量功力與三枚稀世印記',
        resolve: () => ({
          text: '你閉目忘卻一切繁雜招理與人心算計，渾身筋骨如獲新生！頭腦雖變得憨直遲鈍許多，丹田與雙拳卻充斥著移山倒海般的恐怖巨力！',
          comprehension: -65,
          health: 45,
          skills: { neigong: 38, palm: 34, qinggong: 24 },
          unlockMartial: true,
          addTags: ['大智若愚', '天生蠻力', '不老氣海'],
        }),
      },
      {
        id: 'sacrifice_comp_for_fortune',
        label: '不再機關算盡，把半數聰明化作無邊好運交給老天安排！',
        hint: '悟性大減 45，換取機緣暴漲 65、巨銀與古玉靈覺',
        resolve: () => ({
          text: '你哈哈大笑拍碎案上算籌，自此不再費神算計半步！奇妙的是，出山才三天你便連撿前朝古玉與巨額密銀，連落石都繞著你走！',
          comprehension: -45,
          fortune: 65,
          silver: 1200,
          addItems: ['無名古玉'],
          addTags: ['山野靈覺', '財緣亨通'],
        }),
      },
      {
        id: 'keep_comp_crack_stone',
        label: '絕不自廢靈智！熬七日七夜以絕頂悟性反推玄石太古陣理',
        hint: '損耗氣血，將悟性與奇門再推一層極境',
        isDefault: true,
        resolve: () => ({
          text: '你咬破舌尖硬撐七日不眠，終將無字玄石的太古脈絡全數解析！雖吐出一口逆血，神智與奇門造詣卻已非當世凡人可及！',
          health: -22,
          comprehension: 22,
          skills: { qimen: 30 },
          unlockMartial: true,
          addTags: ['過目不忘', '心靈手巧'],
        }),
      },
    ],
  },

  // 3. 單門武功 ≥ 100 極罕事件：化功歸元・散功重鑄（自廢最強一門換四門齊飛或逆天續命！）
  {
    id: 'ultra_martial_100_shatter',
    title: '化功歸元・散仙贈丹',
    weight: 5,
    focusTags: ['martial', 'cultivate'],
    conditions: {
      minAge: 28,
      once: true,
      custom: (s) =>
        Math.max(
          s.skills.neigong,
          s.skills.palm,
          s.skills.sword,
          s.skills.qinggong,
          s.skills.qimen
        ) >= 100,
    },
    description: (s) => {
      const topSkill = [...MARTIAL_SKILL_LIST].sort(
        (a, b) => s.skills[b.id] - s.skills[a.id]
      )[0];
      return `一名踏霧而來的白髮散仙看穿你「${topSkill.label}」已破百關卻氣機偏枯，隨手拋來一枚「化功歸元丹」：「敢不敢自散大半${topSkill.label}修為，換一身四海歸一的通天造化？」`;
    },
    options: (s) => {
      const topSkill = [...MARTIAL_SKILL_LIST].sort(
        (a, b) => s.skills[b.id] - s.skills[a.id]
      )[0];
      const otherIds = MARTIAL_SKILL_LIST.map((m) => m.id).filter(
        (id) => id !== topSkill.id
      );
      const spreadSkills: Partial<Record<MartialSkillId, number>> = {
        [topSkill.id]: -65,
      };
      for (const id of otherIds) {
        spreadSkills[id] = 30;
      }
      return [
        {
          id: 'shatter_spread_all',
          label: `吞丹自散大半${topSkill.label}，將磅礴真元反哺其餘四門絕學！`,
          hint: `${topSkill.label} 暴跌 65，但另外四門武功一口氣各暴漲約 30 並獲雙奇印`,
          resolve: () => ({
            text: `丹藥入腹如雷霆炸響！你狠心散去大半${topSkill.label}火候，澎湃真元瞬間衝入其餘四門經脈，反令你融會貫通、總體修為不降反升！`,
            skills: spreadSkills,
            comprehension: 10,
            addTags: ['武庫傳人', '無相之體'],
          }),
        },
        {
          id: 'shatter_for_longevity',
          label: `徹底散去八成${topSkill.label}修為，盡數反哺五臟換取逆天壽元與靈珍！`,
          hint: `${topSkill.label} 狂降 80，換取健康回滿、千年雪蓮與雙養生神印`,
          resolve: (st) => {
            const getsLotus = !st.items.includes('千年雪蓮');
            return {
              text: getsLotus
                ? `你將登峰造極的${topSkill.label}功力化作漫天靈霧滋養五臟六腑！雖失了絕頂戰力，白髮卻轉青、氣血如日方升，散仙更欣慰贈你一株「千年雪蓮」！`
                : `你將登峰造極的${topSkill.label}功力化作漫天靈霧滋養五臟六腑！雖失了絕頂戰力，白髮卻轉青、氣血如日方升，壽元頓增數載！`,
              skills: { [topSkill.id]: -80 },
              health: 65,
              fortune: 28,
              addItems: getsLotus ? ['千年雪蓮'] : undefined,
              addTags: ['百毒不侵', '先天真元'],
            };
          },
        },
        {
          id: 'force_push_top_skill',
          label: `絕不散功！以重傷為代價強吞丹藥，硬生生把${topSkill.label}推向二百破界！`,
          hint: '氣血大損，換取最強一門武功猛漲突破',
          isDefault: true,
          resolve: () => ({
            text: `你七竅滲血強行鎮壓歸元丹狂暴藥力，硬是沒散半分舊功，反將「${topSkill.label}」一舉衝出前所未見的破界之勢！`,
            health: -32,
            skills: { [topSkill.id]: 42 },
            fame: 16,
          }),
        },
      ];
    },
  },

  // 4. 銀兩 ≥ 3500 極罕事件：傾家豪賭・前朝秘庫（散盡九成銀兩換武庫神兵，或反坑大賺黑金換名望暴跌！）
  {
    id: 'ultra_silver_3500_gamble',
    title: '黃金千斤鎖・前朝秘庫',
    weight: 5,
    focusTags: ['wealth', 'martial'],
    conditions: {
      minAge: 25,
      minSilver: 3500,
      once: true,
    },
    description:
      '你富甲一方的消息引來一名自稱前朝司庫後人的黑衣客：深山之中藏有一座「千斤黃金鎖」秘庫，非砸入數千兩現銀不能壓動天平開門；裡頭要麼藏著失傳百年的前朝神兵與絕學孤本，要麼就是一場傾家蕩產的豪賭！',
    options: [
      {
        id: 'spend_all_open_vault',
        label: '豪擲九成身家壓開千斤鎖，把前朝武庫神兵秘典盡數收入囊中！',
        hint: '散盡九成銀兩，換取前朝武庫錄、玄鐵名劍、五門齊飛與三枚印記',
        resolve: (st) => {
          const spent = Math.round(st.silver * 0.9);
          return {
            text: `數千兩白銀傾瀉入機關天平，石門轟然洞開！你身無分文走出山谷，懷中卻抱著「前朝武庫錄」與「玄鐵名劍」，五門武功頃刻突飛猛進！`,
            silver: -spent,
            skills: { neigong: 20, palm: 18, sword: 22, qinggong: 18, qimen: 20 },
            unlockMartial: true,
            addItems: ['前朝武庫錄', '玄鐵名劍'],
            addTags: ['散盡家財', '武庫傳人', '四海人脈'],
          };
        },
      },
      {
        id: 'donate_seven_tenths_charity',
        label: '不賭前朝死物，反手將七成家財盡數捐去建九州義倉與藥棚！',
        hint: '大耗家財，換取心性名望機緣三線暴衝與三枚善緣印記',
        isDefault: true,
        resolve: (st) => {
          const spent = Math.round(st.silver * 0.7);
          return {
            text: `你謝絕尋寶豪賭，將 ${spent} 兩雪花銀化作九州義倉與萬民藥棚！一夜之間四方百姓立生祠叩拜，冥冥之中福緣暴漲！`,
            silver: -spent,
            morality: 55,
            fame: 40,
            fortune: 38,
            health: 22,
            addTags: ['散盡家財', '佛緣深厚', '赤子仁心'],
          };
        },
      },
      {
        id: 'scam_vault_map_for_gold',
        label: '反手偷摹假庫圖高價賣給三大豪門，坐賺黑心巨富！',
        hint: '再暴賺 2600 兩銀子，但名望狂瀉 70、心性大墮',
        resolve: () => ({
          text: '你連夜畫出三份假藏寶圖騙光三大家族家底，自己暴賺二千六百兩！事發後三派聯手發海捕文書痛罵你卑鄙無恥，聲名一落千丈！',
          silver: 2600,
          fame: -70,
          morality: -45,
          addTags: ['視財如命', '深沉城府'],
        }),
      },
    ],
  },

  // 5. 心性極端（≥ +95 或 ≤ -90）極罕事件：一念成魔・一念成佛（心性徹底翻轉換驚人異變！）
  {
    id: 'ultra_morality_extreme_flip',
    title: '紅塵試心・一念神魔',
    weight: 5,
    focusTags: ['jianghu', 'cultivate'],
    conditions: {
      minAge: 30,
      once: true,
      custom: (s) => s.morality >= 95 || s.morality <= -90,
    },
    description: (s) =>
      s.morality >= 95
        ? '你半生行善積德、心懷大慈，這夜卻親眼撞見幾名素日滿口仁義的名門泰斗暗中屠村奪寶、還將罪名嫁禍給無辜流民！望著沖天火光，你堅守半生的道心竟劇烈震顫起來……'
        : '你半生心狠手辣、惡名震懾九州，這夜血戰重傷倒在破廟雪地時，一名不知你是大魔頭的清澈孤童竟把最後半塊溫熱烤餅塞進你滿是血污的掌心。你鐵石般的心防，竟忽然裂開一道縫隙……',
    options: (s) => {
      const isSaint = s.morality >= 95;
      return [
        {
          id: 'flip_morality_completely',
          label: isSaint
            ? '徹底看透名門虛偽！怒極入魔血洗偽君子老巢，從此只信手中殺伐！'
            : '當場折斷魔兵、散去一身戾氣！立地回頭護送孤童並重修慈悲大道！',
          hint: isSaint
            ? '心性由大善墜入魔道、名望大跌，換取駭人武功暴漲與巨額贓銀'
            : '心性由大魔翻轉為大善，換取氣血大補、內功機緣暴升與三枚善印',
          resolve: () =>
            isSaint
              ? {
                  text: '你長嘯一聲震裂山門，孤身屠盡那幫偽君子滿堂爪牙並抄空其金庫！從此天下視你為墮魔煞星，你的殺伐功力卻一夜暴漲至駭人聽聞之境！',
                  morality: -165,
                  fame: -55,
                  silver: 1600,
                  skills: { neigong: 30, sword: 30, qimen: 26 },
                  unlockMartial: true,
                  addTags: ['魔氣入體', '好勇鬥狠', '睚眥必報'],
                }
              : {
                  text: '你望著掌心溫熱的半塊餅，平生頭一次落淚折劍。你化去體內狂躁魔氣、護送孤童安家並散盡戾念，丹田反生出前所未有的澄明真元！',
                  morality: 165,
                  fame: 60,
                  health: 35,
                  fortune: 35,
                  skills: { neigong: 34, palm: 18 },
                  unlockMartial: true,
                  removeTags: ['魔氣入體', '睚眥必報'],
                  addTags: ['佛緣深厚', '赤子仁心', '清心寡慾'],
                },
        },
        {
          id: 'transcend_good_evil',
          label: '不墮魔亦不成聖，從此看破正邪虛妄、心如止水歸於中道',
          hint: '心性歸零，大增悟性與奇門造詣',
          isDefault: true,
          resolve: (st) => ({
            text: '你靜立雪夜良久，忽覺世間善惡不過執念一線。放下一切好惡之後，你靈台一片空明，武學與世情盡入化境。',
            morality: -st.morality,
            comprehension: 24,
            skills: { qimen: 22, neigong: 12 },
            unlockMartial: true,
            addTags: ['清心寡慾', '深沉城府'],
          }),
        },
        {
          id: 'double_down_extreme',
          label: isSaint
            ? '以血肉之軀硬扛到底，絕不讓惡人的卑劣污染自己半點初心！'
            : '冷笑一聲起身離去——魔道既已踏上，便絕不回頭軟弱半步！',
          hint: '耗血堅守本心，大幅強化本色功力與聲勢',
          resolve: () => ({
            text: isSaint
              ? '你含淚埋葬遇難鄉親、隻身將偽君子罪證公諸天下！雖遭圍殺重創，一身浩然正氣與拳劍修為卻臻至絕巔！'
              : '你把烤餅放回孤童懷中並留下一錠金元寶，旋即轉身沒入風雪——從此魔威更盛，無人敢攖其鋒！',
            health: -20,
            skills: { neigong: 24, palm: 22 },
            unlockMartial: true,
            fame: isSaint ? 20 : -20,
          }),
        },
      ];
    },
  },

  // 6. 機緣 ≥ 100 極罕事件：霧海棋叟・透支天運（燒乾機緣換雙重寶＋全武功，或換暴衝悟性與巨銀！）
  {
    id: 'ultra_fortune_100_spend',
    title: '霧海古亭・典當氣運',
    weight: 5,
    focusTags: ['cultivate', 'wealth'],
    conditions: {
      minAge: 26,
      minFortune: 100,
      once: true,
    },
    description:
      '你機緣破百、氣運滿溢，竟在半夢半醒間走入一座雲霧古亭。盲眼老棋叟輕敲白子笑道：「你這身百年鴻運留著也是浪費，不如當場典當七成給我，換你一樣凡人求一輩子都求不到的逆天造化？」',
    options: [
      {
        id: 'pawn_fortune_for_relics',
        label: '爽快燒乾七成天運！換取兩件絕世奇寶與一身實打實的蓋世神功！',
        hint: '機緣暴跌 75，直接獲千年雪蓮、千機暗器、五門大漲與逆運硬骨',
        resolve: (st) => {
          const newItems = ['千年雪蓮', '千機暗器'].filter(
            (i) => !st.items.includes(i)
          );
          return {
            text:
              newItems.length > 0
                ? `棋叟拍掌大笑收走你周身紫氣！大夢醒來，你往後雖喝水都會塞牙，枕畔卻赫然放著「${newItems.join('」與「')}」，丹田功力更暴漲數十年！`
                : '棋叟拍掌大笑收走你周身紫氣！大夢醒來，你往後雖喝水都會塞牙，丹田五門功力卻暴漲數十年！',
            fortune: -75,
            skills: { neigong: 18, palm: 16, sword: 16, qinggong: 16, qimen: 18 },
            unlockMartial: true,
            addItems: newItems.length > 0 ? newItems : undefined,
            addTags: ['逆運硬骨', '天煞孤星'],
          };
        },
      },
      {
        id: 'pawn_fortune_for_mind_gold',
        label: '把飄渺運氣全數折現成絕頂腦袋與真金白銀！',
        hint: '機緣大減 60，換取悟性暴衝 55、銀兩 1800 與雙智財印記',
        resolve: () => ({
          text: '「運氣靠不住，腦子跟銀子最實在！」你落子交易後靈台豁然洞開，三日內便靠一眼看穿商局淨賺一千八百兩！',
          fortune: -60,
          comprehension: 55,
          silver: 1800,
          addTags: ['過目不忘', '財緣亨通'],
        }),
      },
      {
        id: 'decline_and_play_chess',
        label: '笑辭典當，只陪盲眼棋叟靜靜下完半局清棋',
        hint: '守住破百機緣，穩添氣血、內息與福澤',
        isDefault: true,
        resolve: () => ({
          text: '棋叟撫鬚笑讚你不貪不躁，指點了你幾手吐納氣機的訣竅；一覺醒來神清氣爽，紫氣依舊長伴左右。',
          fortune: 16,
          health: 16,
          skills: { neigong: 12 },
          unlockMartial: true,
        }),
      },
    ],
  },

  // 7. 健康 ≥ 90 極罕事件：九轉血魂鼎・燃血換功（豪賭半條命換五十年功力或血玉秘藏！）
  {
    id: 'ultra_health_blood_pact',
    title: '苗疆禁壇・九轉血魂鼎',
    weight: 4.5,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 30,
      maxAge: 62,
      minHealth: 90,
      once: true,
    },
    description:
      '你在十萬大山深處誤闖失傳古壇，壇心立著一尊血玉巨鼎。石碑銘文警告：凡氣血鼎盛者若敢割腕燃血祭鼎，必折半生陽壽，卻可於一夜之間換得前人五十年功力或整座祭壇金庫！',
    options: [
      {
        id: 'burn_blood_for_martial',
        label: '狠心割腕以半身精血點燃古鼎，強奪五十年絕世功力！',
        hint: '健康暴扣 55 並留暗傷，換取四門武功狂升與不老氣海',
        resolve: () => ({
          text: '血霧沖天而起，你臉色慘白險些昏死過去，經脈卻被磅礴古真元生生撐開——一夜之間宛如苦修了半個甲子！',
          health: -55,
          skills: { neigong: 40, palm: 30, sword: 30, qinggong: 26 },
          unlockMartial: true,
          addTags: ['不老氣海', '暗傷纏身'],
        }),
      },
      {
        id: 'burn_blood_for_treasury',
        label: '以精血澆開祭壇金石機關，掃空古壇秘銀、軟甲與三門異術！',
        hint: '健康重損 45，換取 2400 兩銀子、金絲軟甲與三枚印記',
        resolve: () => ({
          text: '鮮血滲入石縫後暗格轟然彈開，裡頭滿是前朝金條、一件「金絲軟甲」與毒醫機關殘卷！你強撐著虛弱身軀滿載而歸！',
          health: -45,
          silver: 2400,
          skills: { qimen: 18 },
          unlockMartial: true,
          addItems: ['金絲軟甲'],
          addTags: ['百毒不侵', '千機巧手', '視財如命'],
        }),
      },
      {
        id: 'seal_cauldron_take_herbs',
        label: '不作折壽豪賭，反手封毀邪鼎並採走壇邊千年靈草',
        hint: '穩健保命，增健康、醫理與正道心性',
        isDefault: true,
        resolve: () => ({
          text: '你一掌震碎祭壇引血槽杜絕後患，只摘下壇邊數株沾染靈氣的珍稀草藥煎湯養元，反倒氣血愈盛、醫理大進！',
          health: 10,
          morality: 16,
          skills: { qimen: 14 },
          unlockMartial: true,
          addTags: ['通曉醫理'],
        }),
      },
    ],
  },
];

// 負名望（聲名狼藉／天下唾棄）專屬反應插曲，令名望跌落負數後江湖真實產生反應！
export const ULTRA_RARE_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_infamous_blackmarket',
    title: '黑市奉茶',
    triggerLabel: '聲名狼藉（名望 ≤ -20）',
    weight: 14,
    conditions: {
      minAge: 20,
      maxFame: -20,
      cooldown: 6,
      maxTriggersPerLife: 3,
    },
    resolve: () => ({
      text: '正道茶樓拒你於門外，地下黑市的頭目卻把你奉為上賓，悄悄塞給你一筆乾股紅利與偏門運氣法門。',
      silver: randInt(120, 260),
      skills: { qimen: 4, neigong: 3 },
      fame: -4,
    }),
  },
  {
    id: 'minor_infamous_bounty',
    title: '重賞圍剿',
    triggerLabel: '天下唾棄（名望 ≤ -40）',
    weight: 13,
    conditions: {
      minAge: 24,
      maxFame: -40,
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: () => ({
      text: '數名貪圖高額懸賞的江湖好手聯手伏擊你，你在亂刃中血戰突圍，雖掛了彩卻愈戰愈勇，兇名震懾三州！',
      health: -8,
      skills: { sword: 5, palm: 5, qinggong: 4 },
      silver: randInt(80, 180),
      fame: -6,
    }),
  },
];
