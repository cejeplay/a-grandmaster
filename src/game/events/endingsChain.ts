import { getTotalMartial } from '../attributes';
import { randInt } from '../eventRunner';
import { TAG_POOLS } from '../tagPools';
import type { MainEventDef } from '../types';

// 9 條「並行開啟、自然沉澱、零劇透」多階段人生大線
// - 不設全局互斥鎖：玩家可同時展開多條命運支線，中間自然穿插其他江湖與日常事件
// - 每幕之間強制隔 4–5 年（minFlagAgeGap），不急促連播
// - 標題與選項完全不劇透結局，維持真實江湖臨場感
export const ENDING_CHAIN_EVENTS: MainEventDef[] = [
  // =====================================================================
  // 路線 1：百曉生（零武功要求！雅趣・智識・情報線）
  // =====================================================================
  {
    id: 'end_chronicler_act1',
    title: '茶樓舊檔',
    weight: 18,
    conditions: {
      minAge: 22,
      maxAge: 52,
      once: true,
      custom: (s) =>
        s.comprehension >= 56 ||
        s.character.father.backgroundId === 'innkeeper' ||
        s.character.mother.backgroundId === 'innkeeper' ||
        s.tags.includes('過目不忘') ||
        (s.items ?? []).includes('前朝密令'),
    },
    description:
      '你在舊書攤收得半冊殘缺的《前朝武林異聞錄》，上頭記滿各派掌故與奇人去向。你忽生雅興，想效法古人親筆續寫當世江湖人物誌。',
    options: [
      {
        id: 'start_notes',
        label: '備好紙墨，開始隨手記下所見所聞的江湖秘辛',
        hint: '略耗心神，或令你對武林脈絡瞭如指掌',
        resolve: () => ({
          text: '你買了幾刀宣紙隨身攜帶，自此行經茶樓市集總留心記下各方人物軼事。',
          comprehension: 4,
          fame: 4,
          addFlags: ['chain_chronicler_1'],
        }),
      },
      {
        id: 'sell_rare_pages',
        label: '轉手將殘冊高價售予書坊，換筆現銀並打聽茶客口風',
        hint: '落袋為安，不沾江湖筆墨是非',
        isDefault: true,
        resolve: () => ({
          text: '你將殘冊轉售給愛書的掌櫃換得一筆潤筆銀，順道在茶樓聽了不少市井新事。',
          silver: 95,
          comprehension: 2,
          fortune: 2,
        }),
      },
      {
        id: 'copy_secret_moves',
        label: '只挑冊中零星奇門心得臨摹演練，其餘掌故擱置一旁',
        hint: '棄文從武，小幅進益奇門造詣',
        resolve: () => ({
          text: '你對人物八卦興致缺缺，倒從殘頁夾縫裡琢磨出幾手偏門手法，頗有收穫。',
          comprehension: 2,
          skills: { qimen: 4 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'end_chronicler_act2',
    title: '風雲實錄',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_chronicler_1'],
      minFlagAgeGap: { flag: 'chain_chronicler_1', years: 5 },
      forbidsFlags: ['chain_chronicler_2'],
      once: true,
    },
    description:
      '多年積累的手稿已裝訂成三大冊《當世江湖實錄》，連幾大名門隱瞞多年的舊事都寫得清清楚楚。書坊老闆願意重金刊印，卻也提醒你必會得罪不少武林名宿。',
    options: [
      {
        id: 'publish_book',
        label: '秉筆直書，交予書坊刊印流傳天下',
        hint: '聲名鵲起，但恐引來各派登門問責',
        resolve: () => ({
          text: '《江湖實錄》一經問世洛陽紙貴，茶館說書人爭相傳誦，你一夜之間成為江湖最神秘的執筆人！',
          silver: 220,
          fame: 18,
          addFlags: ['chain_chronicler_2'],
        }),
      },
      {
        id: 'anonymize_and_spread',
        label: '隱去真名改以雅號評點，照舊刊行江湖',
        hint: '避其鋒芒仍可流傳天下，銀兩與名聲較為平緩',
        resolve: () => ({
          text: '你將各方名宿盡數改以代號隱寫，明眼人一看便懂、卻抓不到你半分把柄，書稿依舊在江湖悄然傳開。',
          silver: 130,
          comprehension: 4,
          fame: 10,
          addFlags: ['chain_chronicler_2'],
        }),
      },
      {
        id: 'sell_to_collector',
        label: '封存敏感真本，只將無傷大雅的軼事抄售給藏書名家',
        hint: '見好就收，安穩得銀而不涉險局',
        isDefault: true,
        resolve: () => ({
          text: '你把最要命的秘聞鎖進鐵匣，只挑出風雅趣談抄贈藏家，換得厚銀也換來一身清靜。',
          silver: 160,
          comprehension: 5,
          health: 4,
        }),
      },
    ],
  },
  {
    id: 'end_chronicler_act3',
    title: '群雄登門問筆',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_chronicler_2'],
      minFlagAgeGap: { flag: 'chain_chronicler_2', years: 5 },
      once: true,
    },
    description:
      '幾位被你點破底細的名門執事與黑道頭目先後登門：一方願奉上千兩封口銀買斷你的情報網，另一方則逼你焚毀原稿。',
    options: [
      {
        id: 'stand_by_truth',
        label: '一笑拒絕銀兩與威脅，當眾公佈最終修訂本！',
        hint: '守住文人風骨，從此留名江湖青史',
        isDefault: true,
        resolve: (s) => ({
          text: '你面對利誘與劍鋒面不改色，淡淡一句「史筆如鐵，豈為銀折」，將《江湖實錄》終卷散發天下，自此正邪無人不敬你三分！',
          setEnding: {
            id: 'ending_chronicler_master',
            title: '百曉宗師',
            epitaph: `${s.character.name}以一支素筆縱橫武林，於 ${s.age} 歲著成《當世江湖實錄》終卷，不倚武力而令正邪皆敬，後世尊為天下第一百曉生。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'build_info_guild',
        label: '順水推舟，以封口銀為本創立天下暗閣情報網',
        hint: '退居幕後，成為最神秘的江湖推手',
        resolve: (s) => ({
          text: '你收下各派厚銀從此不再公開著書，轉而在煙雨茶樓背後織起一張覆蓋九州的暗閣耳目網，舉手投足間悄然左右天下大勢。',
          silver: 1000,
          setEnding: {
            id: 'ending_shadow_broker',
            title: '執棋國師',
            epitaph: `${s.character.name}於 ${s.age} 歲封筆退入幕後，手握九州秘聞與各派軟肋，雖不入宗師譜，卻無人敢輕動其分毫。`,
            category: 'wealth',
          },
        }),
      },
      {
        id: 'burn_and_roam',
        label: '當眾將敏感原稿付之一炬，只換兩道相安與自由身',
        hint: '急流勇退，保住清靜並繼續遊歷江湖',
        resolve: () => ({
          text: '你笑著將寫滿把柄的幾頁投進火盆，正邪兩道皆鬆了一口氣並奉上厚禮致意，你自此一身輕快續行江湖路。',
          silver: 360,
          comprehension: 8,
          health: 10,
          morality: 10,
          fame: 12,
        }),
      },
      {
        id: 'secret_chronicler_edict',
        label: '亮出懷中「前朝密令」，反客為主收編兩方耳目並公佈實錄終卷！',
        hint: '憑前朝密令震懾群雄，兼得青史名望與九州財勢',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('前朝密令'),
        resolve: (s) => ({
          text: '你緩緩拍出玄鐵「前朝密令」，滿堂來客霎時臉色劇變、不敢妄動！你既從容將《江湖實錄》終卷公諸於世，又順勢收編各方探子脈絡，成為名實兼備的天下執筆者！',
          silver: 880,
          comprehension: 10,
          fame: 25,
          setEnding: {
            id: 'ending_chronicler_master',
            title: '百曉宗師',
            epitaph: `${s.character.name}手握前朝密令與一支鐵筆，於 ${s.age} 歲著成《當世江湖實錄》終卷並令正邪耳目盡皆折服，後世尊為天下第一百曉生。`,
            category: 'legend',
          },
        }),
      },
    ],
  },

  // =====================================================================
  // 路線 2：杏林怪醫（零武功要求！醫毒奇門・人間百態線）
  // =====================================================================
  {
    id: 'end_doctor_act1',
    title: '怪客求診',
    weight: 18,
    conditions: {
      minAge: 20,
      maxAge: 52,
      once: true,
      custom: (s) =>
        s.tags.includes('通曉醫理') ||
        s.tags.includes('藥罐奇人') ||
        (s.items ?? []).includes('青囊醫典') ||
        s.skills.qimen >= 40 ||
        s.character.father.backgroundId === 'physician' ||
        s.character.mother.backgroundId === 'physician',
    },
    description:
      '雨夜敲門聲急促，一名渾身寒毒發作的神秘客昏倒在你門前，懷裡卻掉出一塊魔教長老令牌。救與不救，皆在你一念之間。',
    options: [
      {
        id: 'heal_stranger',
        label: '醫者不論正邪，先下針逼毒救人再說',
        hint: '耗費精力，或就此踏出一段獨特杏林之路',
        resolve: () => ({
          text: '你連夜煎藥施針將對方從鬼門關拉回。神秘客醒來未留姓名，只留下一枚烏木令與一句「日後江湖任行」。',
          health: -4,
          skills: { qimen: 5 },
          unlockMartial: true,
          addFlags: ['chain_doctor_1'],
        }),
      },
      {
        id: 'trade_herbs_away',
        label: '隔門留下驅寒散與乾糧，並收下對方跌落的藥方殘頁',
        hint: '不沾魔教瓜葛，穩健習得些許藥理',
        isDefault: true,
        resolve: () => ({
          text: '你不願惹上魔教是非，從門縫遞出驅寒草藥後便關緊木門，次日只在門檻拾得對方遺留的一頁珍稀藥記。',
          morality: 3,
          comprehension: 4,
          silver: 40,
        }),
      },
      {
        id: 'report_to_guards',
        label: '趁夜通報城中捕快查驗令牌，並順手收走散落毒囊研習',
        hint: '立正道之名，兼得些許奇門見識',
        resolve: () => ({
          text: '捕快聞訊趕至時神秘客已負傷遁走，官府嘉許你舉報有功，你亦從遺落藥囊裡辨出數種罕見異毒。',
          morality: 6,
          fame: 6,
          skills: { qimen: 3 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'end_doctor_act2',
    title: '正邪同堂求醫',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_doctor_1'],
      minFlagAgeGap: { flag: 'chain_doctor_1', years: 5 },
      forbidsFlags: ['chain_doctor_2'],
      once: true,
    },
    description:
      '你的醫名漸漸傳開。這日院中竟同時迎來兩名垂危傷客——一位是驕橫的名門少主，另一位是當年救過你的落魄散人，而珍稀解毒靈藥只夠救一人。',
    options: [
      {
        id: 'split_dose_risk',
        label: '大膽以偏方配伍拆藥並施，硬生生救活兩人！',
        hint: '考驗悟性與奇門造詣，成則聲震醫武兩界',
        resolve: (s) => {
          const ok = s.comprehension + s.skills.qimen + randInt(0, 30) >= 82;
          return ok
            ? {
                text: '你靈機一動以銀針護脈、拆分主藥，竟奇蹟般令兩人同時轉危為安！正邪兩道從此對你口服心服。',
                fame: 18,
                morality: 14,
                skills: { qimen: 6 },
                addFlags: ['chain_doctor_2'],
              }
            : {
                text: '你竭力保住散人性命，名門少主卻落了病根，雖遭對方怨懟，你仍問心無愧。',
                morality: 8,
                fame: 6,
                addFlags: ['chain_doctor_2'],
              };
        },
      },
      {
        id: 'prioritize_old_friend',
        label: '念舊情先救落魄散人，另開緩毒湯方替名門少主拖延時日',
        hint: '重義輕利，得仁名但略耗心力',
        isDefault: true,
        resolve: () => ({
          text: '你先將靈藥盡數用在落魄散人身上，又連夜以尋常草藥替少主暫壓毒性。雖遭名門微詞，江湖卻敬你重情重義。',
          morality: 12,
          fame: 8,
          health: -3,
          addFlags: ['chain_doctor_2'],
        }),
      },
      {
        id: 'prioritize_noble_fee',
        label: '收下名門重金先救少主，再以厚銀急購替代靈藥救治散人',
        hint: '圓滑周全，得豐厚診金但名聲褒貶不一',
        resolve: () => ({
          text: '你先收下名門奉上的重銀救起少主，旋即砸銀派人快馬購回替代藥材吊住散人性命，世人皆言你手段老辣卻不失醫道。',
          silver: 220,
          fame: 10,
          morality: -4,
          addFlags: ['chain_doctor_2'],
        }),
      },
      {
        id: 'secret_snow_lotus_cure',
        label: '取出隨身「千年雪蓮」切半入藥，一藥雙救兩位傷客且全無後患！',
        hint: '憑極品靈珍穩妥救活二人，醫名震動四方',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('千年雪蓮'),
        resolve: () => ({
          text: '你從容取出一角「千年雪蓮」配入主藥，藥力瞬間倍增！名門少主與落魄散人雙雙平安脫險，兩家感激涕零並奉上厚禮，你的醫名從此響徹九州！',
          fame: 24,
          morality: 18,
          silver: 320,
          skills: { qimen: 8 },
          addFlags: ['chain_doctor_2'],
        }),
      },
    ],
  },
  {
    id: 'end_doctor_act3',
    title: '杏林問心',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_doctor_2'],
      minFlagAgeGap: { flag: 'chain_doctor_2', years: 5 },
      once: true,
    },
    description:
      '數十載懸壺行跡，連正邪各派巨擘受了內傷都要親自登門求見。此時京城太醫院與雲霧藥谷同時向你發出邀約。',
    options: [
      {
        id: 'stay_jianghu_doc',
        label: '兩處皆不赴，在市井開一間「見死必救」的怪醫草堂',
        hint: '行醫江湖，令正邪兩道皆奉為上賓',
        isDefault: true,
        resolve: (s) => ({
          text: '你掛起一塊「來者不拒，規矩由我」的木牌，從此無論王侯宗師還是草莽乞兒皆平等施針，成為武林無人敢犯的一代鬼手神醫！',
          setEnding: {
            id: 'ending_ghost_physician',
            title: '毒手鬼醫',
            epitaph: `${s.character.name}於 ${s.age} 歲開辦草堂懸壺江湖，醫術通神而不論正邪，令武林各大門派甘願放下刀劍相敬如賓。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'retire_herb_valley',
        label: '入雲霧藥谷閉關編纂《百草奇經》，從此不見俗客',
        hint: '遠離紅塵，著醫典傳諸後世',
        resolve: (s) => ({
          text: '你攜百箱珍稀藥種歸隱雲霧幽谷，耗盡餘生寫成《百草奇經》，成為後世醫者口中傳說般的谷中藥仙。',
          setEnding: {
            id: 'ending_valley_healer',
            title: '幽谷藥仙',
            epitaph: `${s.character.name}於 ${s.age} 歲隱入雲霧藥谷著成醫典傳世，一生未曾爭雄，卻救活無數江湖英豪。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'wandering_clinic',
        label: '謝絕太醫院與藥谷邀約，背起藥箱繼續雲遊四海行醫問道',
        hint: '不拘一隅，精進醫武並續寫江湖行跡',
        resolve: () => ({
          text: '你笑謝兩方美意，只揹起一只舊藥箱踏上官道，走到哪裡醫到哪裡，反倒在民間採得更多奇方異草。',
          health: 14,
          fame: 14,
          morality: 12,
          silver: 240,
          skills: { qimen: 6 },
        }),
      },
    ],
  },

  // =====================================================================
  // 路線 3：山水著書（年長・高悟性或高內功・靜水深流隱逸線）
  // =====================================================================
  {
    id: 'end_scholar_retire_act1',
    title: '倦看風雲',
    weight: 18,
    conditions: {
      minAge: 38,
      once: true,
      custom: (s) => s.comprehension >= 58 || s.skills.neigong >= 52,
    },
    description:
      '見過太多起落浮沉，你在秋風落葉間忽然生出淡泊之意，想尋一處清幽名山靜坐整理自己半生所悟的心得與見聞。',
    options: [
      {
        id: 'seek_mountain',
        label: '暫放塵務，攜行囊訪名山尋一處清靜草廬',
        hint: '調養心境，慢慢梳理半生所學',
        resolve: () => ({
          text: '你在煙雨山腰搭起一間竹籬草廬，每日聽風看雲，把過往經歷一筆一畫記成手稿。',
          health: 8,
          comprehension: 4,
          addFlags: ['chain_hermit_1'],
        }),
      },
      {
        id: 'roam_taverns',
        label: '趁秋色正好改赴江南酒肆訪友論劍，暫不入山',
        hint: '留在紅塵結交高朋，增長氣運與聲望',
        isDefault: true,
        resolve: (s) => ({
          text: s.tags.includes('出家僧人')
            ? '你搖頭一笑，覺著紅塵煙火猶勝山中清寂，於是掛單南下訪友烹茶論道，反倒添了幾分好氣色。'
            : '你搖頭一笑，覺著紅塵酒香猶勝山中松風，於是攜劍南下訪友對酌，反倒添了幾分好氣色。',
          fame: 6,
          health: 4,
          fortune: 4,
        }),
      },
      {
        id: 'mentor_youth_locally',
        label: '留在城中茶樓開壇說武，將半生閱歷換作盤纏與人望',
        hint: '以學識生財，滋養心境與文名',
        resolve: (s) => ({
          text: s.tags.includes('天生瘖啞')
            ? '你在城中茶樓懸掛墨寶長卷評點武林見聞與養氣門道，看客日日爆滿，既得豐厚潤筆又博得一片敬重。'
            : '你在城中茶樓設席講述武林見聞與養氣門道，聽眾日日爆滿，既得豐厚茶資又博得一片敬重。',
          silver: 140,
          comprehension: 4,
          morality: 6,
        }),
      },
    ],
  },
  {
    id: 'end_scholar_retire_act2',
    title: '燈下著述',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_hermit_1'],
      minFlagAgeGap: { flag: 'chain_hermit_1', years: 4 },
      forbidsFlags: ['chain_hermit_2'],
      once: true,
    },
    description:
      '幾載寒暑過去，草廬油燈下你竟整理出一套融匯世情與養氣之道的厚重手卷。山下常有慕名而來的年輕人立於竹門外靜聽你講學。',
    options: [
      {
        id: 'finish_manuscript',
        label: '傾注心血校訂定稿，讓所悟心得盡善盡美',
        hint: '略耗神思，但所著心血足以傳世',
        isDefault: true,
        resolve: () => ({
          text: '你花去整整一冬反覆刪改定稿，掩卷一刻只覺半生所學盡歸平淡真實。',
          health: -4,
          comprehension: 6,
          fame: 10,
          addFlags: ['chain_hermit_2'],
        }),
      },
      {
        id: 'plain_notes',
        label: '不求字字雕琢，改寫成淺白易懂的鄉野札記贈予山下樵童',
        hint: '不傷元氣，更重人間溫度',
        resolve: () => ({
          text: '你把高深見解寫成三歲孩童也能聽懂的大白話故事，山下百姓爭相傳抄，你也樂得輕鬆自在。',
          health: 4,
          morality: 10,
          fame: 6,
          addFlags: ['chain_hermit_2'],
        }),
      },
      {
        id: 'debate_visitors',
        label: '邀山下慕名青年入廬辯道三日，借問答補全手卷疏漏',
        hint: '教學相長，兼增悟性與內功體會',
        resolve: () => ({
          text: '你推開竹門邀年輕後輩入室對談，在唇槍舌劍與拆招印證間反倒補全了手卷最後幾處關竅。',
          comprehension: 8,
          skills: { neigong: 4 },
          fame: 8,
          addFlags: ['chain_hermit_2'],
        }),
      },
    ],
  },
  {
    id: 'end_scholar_retire_act3',
    title: '草廬傳燈',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_hermit_2'],
      minFlagAgeGap: { flag: 'chain_hermit_2', years: 4 },
      once: true,
    },
    description:
      '暮年春暖花開，書卷已成。你可以選擇下山開辦書院武堂廣收門生，或將手稿留在石室、獨自走進更深的雲山之中。',
    options: [
      {
        id: 'open_academy',
        label: '下山開館講學，將文武心得傳予後世子弟',
        hint: '開館授徒，文武之道傳承千秋',
        isDefault: true,
        resolve: (s) => ({
          text: '你在江南湖畔開辦講堂，門下弟子遍布九州，晚年桃李滿天下，世人尊稱你為一代大儒宗師。',
          setEnding: {
            id: 'ending_grand_mentor',
            title: '一代大儒',
            epitaph: `${s.character.name}晚年於 ${s.age} 歲開館著書講學，化干戈為教化，門生遍布武林與朝野，文武流芳。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'vanish_clouds',
        label: '把書稿留贈有緣人，獨自負杖走入雲霧深山',
        hint: '功成身退，飄然歸隱雲霧深山',
        resolve: (s) => ({
          text: '某日清晨山下人再訪草廬，只見案頭放著一部墨香猶存的傳世手稿，而你已不知所蹤。',
          setEnding: {
            id: 'ending_cloud_hermit',
            title: '雲深隱士',
            epitaph: `${s.character.name}看淡浮名，於 ${s.age} 歲留書草廬後飄然歸隱深山，只留傳說在山風松濤間流傳。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'publish_and_travel',
        label: '將書稿託付山下書院刊印，自己輕裝再踏江湖十年',
        hint: '書成身不隱，帶著豐厚收穫繼續遊歷紅塵',
        resolve: () => ({
          text: '你把手稿交給書院山長後便瀟灑下山，自覺心境通透勝過往昔，趁腿腳還健朗再看幾回九州風光。',
          comprehension: 10,
          health: 12,
          fame: 16,
          silver: 220,
        }),
      },
    ],
  },

  // =====================================================================
  // 路線 4：白髮鎮魔（高武功 ＋ 正派 ＋ 年長）
  // =====================================================================
  {
    id: 'end_demon_king_act1',
    title: '魔影重現',
    weight: 18,
    conditions: {
      minAge: 40,
      minMartial: 210,
      minMorality: 45,
      once: true,
    },
    description:
      '你年逾半百、威望素著。這日江湖急報：百年前血洗中原的絕世大魔頭「幽冥血尊」破關而出，連敗數大掌門，群雄束手無策，懇請你重出江湖。',
    options: [
      {
        id: 'step_out',
        label: '雖已白髮，仍願仗劍出山追查魔蹤',
        hint: '重入江湖風波，兇險異常',
        resolve: () => ({
          text: '你拂去長袍塵土，接下群雄求援帖，決意追查幽冥血尊下落！',
          fame: 12,
          morality: 8,
          addFlags: ['chain_whitehair_1'],
        }),
      },
      {
        id: 'coach_young_heroes',
        label: '婉拒親赴前線，將破魔要訣傾囊相授予年輕一代出征',
        hint: '保全元氣，同時提攜後進並揚名武林',
        isDefault: true,
        resolve: () => ({
          text: '你將當年研究魔功罩門的心得細細指點給幾位青年英傑，送他們領銜出征，群雄亦感念你老成持重。',
          morality: 6,
          fame: 8,
          health: 6,
          comprehension: 4,
        }),
      },
      {
        id: 'fortify_hometown',
        label: '散財購置糧械加固故里防線，親守一方百姓不受魔災',
        hint: '耗費銀兩但大增仁德，穩守後方並打磨真氣',
        resolve: (s) => ({
          text: '你自掏腰包在州縣要道設防練勇，魔教斥候數次窺探皆無功而返，鄉里百姓對你感恩戴德。',
          silver: -Math.min(s.silver, 100),
          morality: 10,
          health: 4,
          skills: { neigong: 3 },
        }),
      },
    ],
  },
  {
    id: 'end_demon_king_act2',
    title: '十萬大山火海',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_whitehair_1'],
      minFlagAgeGap: { flag: 'chain_whitehair_1', years: 4 },
      minMorality: 20,
      forbidsFlags: ['chain_whitehair_2'],
      once: true,
    },
    description:
      '追查數載終於逼近血尊老巢山腳，魔尊卻故意放火焚燒山下村落，逼你在「先救百姓耗損真氣」與「趁機直搗魔壇」之間二選一。',
    options: [
      {
        id: 'save_villagers',
        label: '俠之大者，先撲滅魔火救出全村百姓',
        hint: '耗損氣血，但問心無愧',
        resolve: () => ({
          text: '你運足內力劈開火牆救出數百村民，雖受火毒燻傷，胸中浩然正氣卻圓滿無瑕！',
          health: -12,
          morality: 16,
          fame: 12,
          addFlags: ['chain_whitehair_2', 'whitehair_saved_people'],
        }),
      },
      {
        id: 'rush_lair',
        label: '長痛不如短痛，趁隙直搗魔尊老巢',
        hint: '保留全盛戰力，心性略降',
        isDefault: true,
        resolve: () => ({
          text: '你忍痛別過火光直撲山頂魔壇，決意搶先斬首以絕後患。',
          morality: -8,
          skills: { qinggong: 4 },
          addFlags: ['chain_whitehair_2'],
        }),
      },
      {
        id: 'rally_militia_split',
        label: '鳴響信號召聚山外義士救火，自己孤身斷後截殺魔教餘黨',
        hint: '折中應敵，傷耗較輕並兼顧百姓安危',
        resolve: () => ({
          text: '你連發三支響箭調來山外援軍滅火，自己則橫擋山道擊潰數波魔教死士，既保住村落又未透支全數真氣。',
          health: -6,
          morality: 10,
          fame: 10,
          skills: { palm: 3 },
          addFlags: ['chain_whitehair_2', 'whitehair_saved_people'],
        }),
      },
    ],
  },
  {
    id: 'end_demon_king_act3',
    title: '斷雲峰決戰',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_whitehair_2'],
      minFlagAgeGap: { flag: 'chain_whitehair_2', years: 4 },
      minMorality: 15,
      once: true,
    },
    description:
      '月黑風高，你終於在斷雲峰頂與「幽冥血尊」四目相對。魔尊狂笑：「白髮老兒，今日不是你碎骨於此，便是我百年魔功盡毀！」',
    options: [
      {
        id: 'final_duel',
        label: '燃盡畢生修為，正面與幽冥血尊決一死戰！',
        hint: '以硬實力決生死，勝則封神、敗則壯烈犧牲',
        isDefault: true,
        resolve: (s) => {
          const bonus = s.flags.includes('whitehair_saved_people') ? 25 : 0;
          const power = getTotalMartial(s.skills) + bonus + randInt(0, 50);
          if (power >= 295) {
            return {
              text: '三百招生死激戰震碎山巔巨石！你於最後一息悟透武道極境，一擊貫穿血尊護體魔氣將其伏誅。天下重歸太平，你亦封劍歸山！',
              fame: 30,
              setEnding: {
                id: 'ending_whitehair_victory',
                title: '白髮斬魔',
                epitaph: `${s.character.name}於 ${s.age} 歲白髮出山，斷雲峰頂力斬絕世魔頭「幽冥血尊」，保中原百年太平，從此封劍隱世，後世尊為武林萬古宗師。`,
                category: 'legend',
              },
            };
          }
          return {
            text: '幽冥血尊魔功蓋世，你血戰百餘合終因年邁力竭重創倒地——但在彌留之際反手一擊廢去其半身修為，令隨後趕來的群雄得以將魔頭合圍伏誅！',
            health: -100,
            fame: 30,
            setEnding: {
              id: 'ending_whitehair_sacrifice',
              title: '血染孤峰',
              epitaph: `${s.character.name}雖於 ${s.age} 歲力戰幽冥血尊而亡，臨終一擊卻廢去魔頭半身功力救下天下蒼生。江湖群雄於斷雲峰立碑刻銘，俠骨千秋不朽。`,
              category: 'tragic',
            },
          };
        },
      },
      {
        id: 'exploit_flaw',
        label: '不硬拚內力，以言語與奇招誘其魔功反噬自亂陣腳！',
        hint: '憑悟性與奇門／輕功巧破魔威，同樣兇險萬分',
        resolve: (s) => {
          const witPower =
            s.comprehension * 1.4 +
            s.skills.qimen * 1.2 +
            s.skills.qinggong * 0.8 +
            getTotalMartial(s.skills) * 0.35 +
            randInt(0, 45);
          if (witPower >= 275) {
            return {
              text: '你一眼看破血尊強行破關留下的經脈死穴，虛晃數招引其魔氣逆衝丹田，反手一指封喉平息百年魔劫！',
              fame: 30,
              setEnding: {
                id: 'ending_whitehair_victory',
                title: '白髮斬魔',
                epitaph: `${s.character.name}於 ${s.age} 歲以智破力，在斷雲峰頂巧誘絕世魔頭「幽冥血尊」魔功反噬並將其伏誅，名垂青史。`,
                category: 'legend',
              },
            };
          }
          return {
            text: '血尊識破你的誘敵之計狂怒反撲，你捨身以雙掌鎖住其命門，硬生生拖至正道援軍趕到，最終力竭倒於峰頂殘雪之中。',
            health: -100,
            fame: 30,
            setEnding: {
              id: 'ending_whitehair_sacrifice',
              title: '血染孤峰',
              epitaph: `${s.character.name}於 ${s.age} 歲斷雲峰一役捨身牽制魔尊，以性命換取中原百年安寧，千秋萬代受人敬仰。`,
              category: 'tragic',
            },
          };
        },
      },
      {
        id: 'seal_and_withdraw',
        label: '震塌魔壇石柱暫困血尊，趁亂引正道聯軍合圍並全身而退',
        hint: '不逞匹夫之勇，負傷退場但保住性命續行江湖',
        resolve: () => ({
          text: '你以巧勁擊斷峰頂巨柱封死退路，拖住血尊半個時辰直至正道大軍湧上山巔，自己則在煙塵中負傷脫身，重創魔頭後依然健在人間。',
          health: -12,
          fame: 22,
          morality: 14,
          skills: { neigong: 5, qinggong: 5 },
        }),
      },
      {
        id: 'secret_blackiron_slay',
        label: '拔出沉雄「玄鐵名劍」，以重劍無鋒一舉劈碎血尊百年魔罡！',
        hint: '憑絕世神兵壓制魔威，大幅提升斬魔勝算',
        isSecret: true,
        available: (s) =>
          (s.items ?? []).includes('玄鐵名劍') || s.tags.includes('玄鐵名劍'),
        resolve: (s) => {
          const power = getTotalMartial(s.skills) + 85 + randInt(0, 40);
          if (power >= 270) {
            return {
              text: '「玄鐵名劍」一出手便如泰山壓頂，劍氣竟將幽冥血尊百年護體魔罡生生劈成兩半！你順勢回劍封魔，斷雲峰頂魔雲盡散，天下從此太平！',
              fame: 35,
              setEnding: {
                id: 'ending_whitehair_victory',
                title: '白髮斬魔',
                epitaph: `${s.character.name}於 ${s.age} 歲白髮提玄鐵名劍獨登斷雲峰，一劍破盡幽冥血尊百年魔罡，保中原安寧，後世敬稱萬古劍尊。`,
                category: 'legend',
              },
            };
          }
          return {
            text: '你揮動玄鐵名劍震傷血尊肺腑，卻遭魔尊拼死反撲重創，最終憑最後一劍將魔頭釘死崖壁，自己亦微笑闔目於雪峰之上。',
            health: -100,
            fame: 35,
            setEnding: {
              id: 'ending_whitehair_sacrifice',
              title: '血染孤峰',
              epitaph: `${s.character.name}於 ${s.age} 歲手提玄鐵名劍於斷雲峰與幽冥血尊同歸於盡，重劍立峰百年不倒，俠骨永垂青史。`,
              category: 'tragic',
            },
          };
        },
      },
    ],
  },

  // =====================================================================
  // 路線 5：銀海通天（零武功要求！商道縱橫線）
  // =====================================================================
  {
    id: 'end_tycoon_act1',
    title: '鹽鐵密約',
    weight: 18,
    conditions: {
      minAge: 26,
      minSilver: 2000,
      forbidsTags: ['出家僧人'],
      once: true,
      custom: (s) =>
        s.silver >= 2600 ||
        TAG_POOLS.WEALTH.filter((t) => s.tags.includes(t)).length >= 1,
    },
    description:
      '你憑財力與人脈名動商界。朝廷密使暗中找上門，透露江南海運鹽引即將易手，若肯押注一千兩銀本入局，數年內足以掌控半壁商道。',
    options: [
      {
        id: 'bet_salt',
        label: '豪擲一千兩入局，涉足江南海運鹽利',
        hint: '押出大筆現銀，高風險高回報',
        resolve: () => ({
          text: '你面不改色簽下鹽鐵密約、押出千兩現銀，從此捲入更深廣的天下商局。',
          silver: -1000,
          fame: 8,
          addFlags: ['chain_tycoon_1'],
        }),
      },
      {
        id: 'invest_grain_safely',
        label: '婉拒官商險局，轉將銀本投入糧行茶莊穩健生息',
        hint: '避開朝堂風浪，安穩增財並保清譽',
        isDefault: true,
        resolve: () => ({
          text: '你笑謝密使好意，轉而將本錢分投江南糧行與茶莊，年終帳面穩穩進帳，睡得格外踏實。',
          silver: 220,
          comprehension: 4,
          morality: 4,
        }),
      },
      {
        id: 'tip_off_rivals',
        label: '不親身入局，轉手將鹽引變動風聲高價賣予南方商幫',
        hint: '空手套白狼得厚利，唯心性略損',
        resolve: () => ({
          text: '你不動自家一文銀本，僅憑這條內線消息便從南方幾大鹽商手裡換回一筆豐厚謝儀。',
          silver: 340,
          morality: -6,
          fame: 4,
        }),
      },
    ],
  },
  {
    id: 'end_tycoon_act2',
    title: '錢莊擠兌風暴',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_tycoon_1'],
      minFlagAgeGap: { flag: 'chain_tycoon_1', years: 4 },
      minSilver: 1500,
      forbidsTags: ['出家僧人'],
      forbidsFlags: ['chain_tycoon_2'],
      once: true,
    },
    description:
      '鹽運開通暴利滾滾而來，卻引來京城豪門聯手造謠，一夜之間你名下錢莊遭上千儲戶圍堵擠兌，稍有不慎便會血本無歸。',
    options: [
      {
        id: 'counter_buy',
        label: '調動四海商脈現銀穩住局面，反手低價吞併對手商號',
        hint: '考驗悟性與運氣，成則銀海倍增',
        resolve: (s) => {
          const ok = s.comprehension + s.fortune + randInt(0, 40) >= 95;
          return ok
            ? {
                text: '你當街抬出十口大箱白銀任人兌換，謠言不攻自破，反將對手商號盡數吞併！',
                silver: 1800,
                fame: 14,
                addFlags: ['chain_tycoon_2', 'tycoon_won_crisis'],
              }
            : {
                text: '你變賣數處田莊才勉強平息擠兌風潮，雖元氣受損卻仍保住了鹽運根基。',
                silver: 400,
                health: -8,
                addFlags: ['chain_tycoon_2'],
              };
        },
      },
      {
        id: 'bribe_court',
        label: '連夜備下厚禮打點官府，請知府貼榜闢謠穩住儲戶',
        hint: '速平風波，卻與朝中權貴利益捆綁更深',
        isDefault: true,
        resolve: () => ({
          text: '你連夜送上重禮請知府貼榜闢謠，風波雖平，卻與朝中權貴綁得更緊。',
          silver: 600,
          morality: -12,
          addFlags: ['chain_tycoon_2', 'tycoon_court_tie'],
        }),
      },
      {
        id: 'open_ledgers_public',
        label: '當眾公開錢莊帳冊並加息三成留存，以信譽化解擠兌',
        hint: '讓利於民，穩贏民心並保住商道根基',
        resolve: () => ({
          text: '你坦蕩攤開歷年實帳並承諾留存者加息三成，儲戶見你家底厚實反倒爭相續存，你的金字招牌更勝往昔！',
          silver: 900,
          morality: 12,
          fame: 16,
          addFlags: ['chain_tycoon_2', 'tycoon_won_crisis'],
        }),
      },
      {
        id: 'secret_tycoon_edict',
        label: '暗中出示「前朝密令」查出幕後豪門把柄，反逼對手連夜賠銀息事！',
        hint: '憑密令調動暗線反殺，不戰而收巨利',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('前朝密令'),
        resolve: () => ({
          text: '你不動聲色動用「前朝密令」翻出京城豪門私吞官銀的鐵證，對方嚇得連夜登門奉上巨額賠銀並撤回謠言，你一戰吞盡江南大半銀脈！',
          silver: 2400,
          fame: 22,
          comprehension: 6,
          addFlags: ['chain_tycoon_2', 'tycoon_won_crisis'],
        }),
      },
    ],
  },
  {
    id: 'end_tycoon_act3',
    title: '京城密旨',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_tycoon_2'],
      minFlagAgeGap: { flag: 'chain_tycoon_2', years: 4 },
      minSilver: 2500,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description:
      '如今你手握江南大半銀脈，連武林各大門派買糧購藥都要看你臉色。這日京城傳來密旨，邀你入朝掌管天下戶部鹽茶。',
    options: [
      {
        id: 'merchant_alliance',
        label: '急流勇退，散半數家財建天下商盟、隱居煙雨江南',
        hint: '見好就收，保住富貴與清名',
        isDefault: true,
        resolve: (s) => ({
          text: '你深諳鳥盡弓藏之道，捐半數家財修建義倉商盟，自此隱居江南園林，以無冕之身左右天下商道！',
          setEnding: {
            id: 'ending_jiangnan_tycoon',
            title: '江南財神',
            epitaph: `${s.character.name}未靠一招半式稱雄，卻以商道縱橫天下，於 ${s.age} 歲急流勇退建四海商盟，坐擁銀海而全身而退，後世奉為江南財神。`,
            category: 'wealth',
          },
        }),
      },
      {
        id: 'bet_emperor',
        label: '孤注一擲入朝與皇室分利，博取權傾朝野',
        hint: '伴君如伴虎，成王敗寇',
        resolve: (s) => {
          const win =
            s.comprehension +
              (s.flags.includes('tycoon_won_crisis') ? 30 : 0) +
              randInt(0, 40) >=
            100;
          if (win) {
            return {
              text: '你憑過人手腕周旋於帝王與百官之間，封一品皇商，銀票通行四海，以商賈之身權傾朝野！',
              setEnding: {
                id: 'ending_imperial_tycoon',
                title: '一品皇商',
                epitaph: `${s.character.name}於 ${s.age} 歲登頂一品皇商，未曾仗劍江湖，卻令天下門派與百官盡數折腰，成就千古商界神話。`,
                category: 'wealth',
              },
            };
          }
          return {
            text: '伴君如伴虎，數年後朝堂政變清算舊黨，你滿門家資一夜查抄充公，流放邊荒，半生繁華終成泡影。',
            silver: -s.silver,
            setEnding: {
              id: 'ending_tycoon_fall',
              title: '抄家流放',
              epitaph: `${s.character.name}曾富可敵國、笑傲江南，卻於 ${s.age} 歲捲入朝堂風波家財散盡，留下「千金散盡還復空」的唏噓傳說。`,
              category: 'tragic',
            },
          };
        },
      },
      {
        id: 'decline_stay_free',
        label: '託病婉拒密旨並將大半商號化整為零，繼續逍遙商海',
        hint: '不入朝亦不隱退，保住身家續走江湖',
        resolve: () => ({
          text: '你向京使奉上一箱江南名茶稱病婉謝，暗中將商號分設於九州各埠，既避開朝堂漩渦又繼續財源滾滾。',
          silver: 800,
          comprehension: 8,
          fame: 12,
          fortune: 8,
        }),
      },
    ],
  },

  // =====================================================================
  // 路線 6：魔道登頂（陰鬱魔道印記組 ≥ 2 或 極低心性 ＋ 高武功）
  // =====================================================================
  {
    id: 'end_demon_lord_act1',
    title: '關外血盟使者',
    weight: 18,
    conditions: {
      minAge: 30,
      minMartial: 150,
      forbidsTags: ['出家僧人'],
      once: true,
      custom: (s) =>
        s.morality <= -45 ||
        (s.morality <= -15 &&
          TAG_POOLS.DARK.filter((t) => s.tags.includes(t)).length >= 2),
    },
    description:
      '你煞氣與威名震懾黑道，關外散落的三大魔宗秘密派使前來叩首，願奉你為魔道共主，重整血盟。',
    options: [
      {
        id: 'unite_demons',
        label: '接下血盟黑旗，收編關外群魔',
        hint: '聲勢大震，但必與中原正道勢同水火',
        resolve: () => ({
          text: '你冷笑著奪過血盟大旗插於峰頂，自此統領魔道群雄，江湖正派聞風色變！',
          morality: -18,
          fame: 16,
          addFlags: ['chain_demonlord_1'],
        }),
      },
      {
        id: 'crush_envoys',
        label: '一掌震碎血盟令牌，冷斥關外群魔不配與己為伍',
        hint: '不結魔黨，憑獨行霸氣揚威並煉掌勢',
        isDefault: true,
        resolve: () => ({
          text: '你一掌將黑鐵令牌震成齏粉，冷聲喝退三宗使者，江湖聞你行事孤絕，反更敬畏三分。',
          fame: 10,
          skills: { palm: 4 },
          morality: 4,
        }),
      },
      {
        id: 'extort_tribute',
        label: '不接血盟虛名，反逼三宗獻上珍藏秘冊與貢銀作買路財',
        hint: '不背魔主惡名，順手搜刮財寶與武學',
        resolve: () => ({
          text: '你嗤笑血盟共主不過靶子，卻扣住使者逼三宗送上三百六十兩貢銀與幾卷偏門功法方才放人。',
          silver: 360,
          skills: { neigong: 4, qimen: 3 },
          morality: -8,
        }),
      },
    ],
  },
  {
    id: 'end_demon_lord_act2',
    title: '六派圍山',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_demonlord_1'],
      minFlagAgeGap: { flag: 'chain_demonlord_1', years: 4 },
      maxMorality: 10,
      forbidsTags: ['出家僧人'],
      forbidsFlags: ['chain_demonlord_2'],
      once: true,
    },
    description:
      '當年你接下關外血盟黑旗一事終究傳遍天下。中原六大名門正派見你勢大，集結精銳連夜圍困總舵，並扣押了數名對你忠心耿耿的手下逼你下山受降。',
    options: [
      {
        id: 'blood_breakout',
        label: '親率死士正面殺出，震懾圍山聯軍',
        hint: '血戰立威，重創之餘兇名更盛',
        resolve: () => ({
          text: '你單槍匹馬衝入正道陣中連傷數名長老，殺得圍山聯軍陣腳大亂！',
          health: -14,
          morality: -14,
          skills: { neigong: 6, palm: 5 },
          addFlags: ['chain_demonlord_2'],
        }),
      },
      {
        id: 'poison_trap',
        label: '引爆預埋山谷的煙霧機關與暗樁，令聯軍自亂陣腳退兵',
        hint: '巧用機關退敵，保全氣血並精進奇門',
        isDefault: true,
        resolve: () => ({
          text: '你冷眼拉動暗樁，漫山煙霧機關令正道聯軍自亂陣腳，雙方約定擇日山頂一戰。',
          skills: { qimen: 6 },
          morality: -8,
          addFlags: ['chain_demonlord_2'],
        }),
      },
      {
        id: 'night_duel_hostage',
        label: '子夜單身夜襲聯軍糧營，擒其執法長老逼六派換囚退軍',
        hint: '以戰逼和，略有負傷但大增身法劍勢與威名',
        resolve: () => ({
          text: '你趁月黑風高孤身潛入正道大營，三招制住一名執法長老迫使六派放還手下，雙方暫退並定下決戰之期！',
          health: -8,
          skills: { qinggong: 6, sword: 4 },
          fame: 14,
          addFlags: ['chain_demonlord_2'],
        }),
      },
      {
        id: 'secret_silk_armor_charge',
        label: '仗著貼身「金絲軟甲」硬扛六派劍雨暗箭，單騎破陣救回全部死士！',
        hint: '憑護身奇寶毫髮無損殺穿重圍，威震黑道',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('金絲軟甲'),
        resolve: () => ({
          text: '六派箭雨與長老劍氣落在你貼身「金絲軟甲」上竟盡數彈飛！你絲毫無傷直破中軍救回全數死士，嚇得正道聯軍連退十里，只敢約期再戰！',
          skills: { neigong: 8, palm: 6 },
          fame: 22,
          morality: -6,
          addFlags: ['chain_demonlord_2'],
        }),
      },
    ],
  },
  {
    id: 'end_demon_lord_act3',
    title: '夕陽魔壇',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_demonlord_2'],
      minFlagAgeGap: { flag: 'chain_demonlord_2', years: 4 },
      maxMorality: 10,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description:
      '夕陽如血，六大門派掌門聯手擺下天羅劍陣將你圍於壇心。你握緊武器，面臨半生恩怨的最終時刻。',
    options: [
      {
        id: 'crush_orthodox',
        label: '狂笑迎戰六大掌門，以武力壓服天下！',
        hint: '孤身力壓六派，奠定無上魔威',
        isDefault: true,
        resolve: (s) => {
          const power = getTotalMartial(s.skills) + randInt(0, 55);
          if (power >= 255) {
            return {
              text: '你一人獨破六大掌門合擊劍陣，打得中原正道俯首稱盟！自此無人敢言正邪，天下唯你獨尊！',
              setEnding: {
                id: 'ending_supreme_demon',
                title: '千古魔尊',
                epitaph: `${s.character.name}於 ${s.age} 歲獨破中原六大門派合圍，登頂絕世魔尊之位，狂放不羈、毀譽參半，令武林震顫百年。`,
                category: 'dark',
              },
            };
          }
          return {
            text: '六大掌門合擊威力驚天，你浴血斬落兩派大旗後終被萬劍貫體，卻仍昂首狂笑而終，死亦不屈！',
            health: -100,
            setEnding: {
              id: 'ending_demon_fall',
              title: '萬劍穿心',
              epitaph: `${s.character.name}於 ${s.age} 歲孤身力抗天下正道，最終萬劍穿心、笑傲而亡，江湖後人談之色變。`,
              category: 'dark',
            },
          };
        },
      },
      {
        id: 'drop_blade',
        label: '望著滿山鋒鏑忽有所悟，散盡教眾獨步天涯',
        hint: '放下屠刀，棄兵孤影遠離塵囂',
        resolve: (s) => ({
          text: '你望著漫山劍陣忽然收手大笑，當眾折斷血盟大旗，從此隱姓埋名浪跡塞外，再不涉中原紛爭。',
          morality: 30,
          setEnding: {
            id: 'ending_redeemed_wanderer',
            title: '棄兵天涯',
            epitaph: `${s.character.name}半生縱橫魔道，卻於 ${s.age} 歲決戰之刻頓悟棄兵，孤身遠走大漠，留給江湖無盡謎團。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'vanish_underground',
        label: '以替身虛晃一槍，攜血盟秘庫重寶遁入黑夜另圖東山再起',
        hint: '留得青山在，帶著厚財與身法續闖江湖',
        resolve: () => ({
          text: '你冷笑引燃壇邊火油彈製造混亂，趁六大掌門急退之際攜秘庫銀票掠出重圍，身影徹底消失於蒼茫暮色之中。',
          silver: 550,
          skills: { qinggong: 8, qimen: 6 },
          fame: 16,
          morality: -10,
        }),
      },
    ],
  },

  // =====================================================================
  // 路線 7：仁心濟世（零武功要求！高心性 ＋ 仁善印記組 ≥ 2）
  // =====================================================================
  {
    id: 'end_saint_act1',
    title: '江南大疫',
    weight: 16,
    conditions: {
      minAge: 34,
      minMorality: 55,
      minTagsFrom: { pool: TAG_POOLS.VIRTUE, count: 2 },
      once: true,
    },
    description:
      '江南州府爆發罕見熱疫，城門緊閉，城內流民恐慌無助。聽聞你仁德素著，許多家眷跪在城外懇求你搭把手。',
    options: [
      {
        id: 'enter_plague_city',
        label: '不顧染疫風險，入城設棚煮藥照料病患',
        hint: '極耗元氣，卻能救人無數',
        resolve: () => ({
          text: '你背上藥囊與乾糧步入疫城設棚施藥，惶恐的百姓見你到來漸漸定下心神。',
          health: -10,
          morality: 16,
          fame: 14,
          addFlags: ['chain_saint_1'],
        }),
      },
      {
        id: 'organize_supply_line',
        label: '坐鎮城外籌措藥糧並組織義商車隊，源源不斷接濟疫城',
        hint: '略散家財，無染疫之憂且惠及城內外',
        isDefault: true,
        resolve: (s) => ({
          text: '你在城外搭起轉運倉棚、自掏腰包收購柴米草藥送入城中，雖未親涉險地，仍救活無數斷糧家戶。',
          silver: -Math.min(s.silver, 120),
          morality: 12,
          fame: 8,
        }),
      },
      {
        id: 'patrol_quarantine',
        label: '憑自身威望維持城外秩序，痛懲趁疫哄抬藥價的不法奸商',
        hint: '整肅亂象，既保民安又沒收不義之財充作藥資',
        resolve: () => ({
          text: '你親自巡視城郊藥市，揪出數名囤積居奇的奸商逼其平價放藥並罰出藥金，城外秩序頓時井然。',
          morality: 10,
          silver: 110,
          fame: 6,
        }),
      },
    ],
  },
  {
    id: 'end_saint_act2',
    title: '古方試藥',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_saint_1'],
      minFlagAgeGap: { flag: 'chain_saint_1', years: 4 },
      minMorality: 25,
      forbidsFlags: ['chain_saint_2'],
      once: true,
    },
    description:
      '幾年後異地疫氣再現，城中老醫找出一方險峻古藥卻無人敢試藥性。你站在煎藥爐前，深知此藥烈性非凡。',
    options: [
      {
        id: 'test_medicine',
        label: '親口試藥，以自身經脈搶時間驗出解毒劑量',
        hint: '極傷元氣，但能最快救下滿城病患',
        isDefault: true,
        resolve: (s) => {
          const resilient =
            s.tags.includes('通曉醫理') ||
            s.tags.includes('百毒不侵') ||
            s.skills.neigong >= 50;
          return {
            text: resilient
              ? '你仰頭飲下烈藥，憑深厚醫理／內功細辨藥性流向，終於配出對症良方！'
              : '烈藥入腹令你吐血昏迷一日，醒來時卻靠最後一絲清醒寫下了救命藥方！',
            health: resilient ? -8 : -22,
            morality: 18,
            addFlags: ['chain_saint_2'],
          };
        },
      },
      {
        id: 'brew_and_verify',
        label: '重金搜羅百草反覆配伍減毒，不以身犯險而求穩妥良方',
        hint: '耗費銀兩與心血，較護自身健康',
        resolve: (s) => ({
          text: '你散財購齊數十味珍稀藥材、三日不眠反覆中和毒性，終配出藥性溫和的救疫方，保全自己亦救了全城。',
          silver: -Math.min(s.silver, 220),
          health: -4,
          comprehension: 5,
          morality: 12,
          addFlags: ['chain_saint_2'],
        }),
      },
      {
        id: 'gather_old_doctors',
        label: '連夜召集江南七位宿醫共議古方，合眾人經驗化烈為平',
        hint: '不獨自冒險也不耗巨資，穩步推進並增醫理名聲',
        resolve: () => ({
          text: '你徹夜與七位白髮老醫逐味推敲藥性君臣，以眾智折中改出溫和良方，雖熬得眼底發青，終究保住滿城病患。',
          health: -6,
          comprehension: 6,
          fame: 12,
          morality: 14,
          addFlags: ['chain_saint_2'],
        }),
      },
      {
        id: 'secret_saint_medical_classic',
        label: '翻開隨身「青囊醫典」對照古方炮製真解，零傷元氣便配出十全良方！',
        hint: '憑醫道至寶洞悉藥性關鍵，無損己身而救全城',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('青囊醫典'),
        resolve: () => ({
          text: '你翻開「青囊醫典」，竟在泛黃夾頁裡找到此古方真正的君臣炮製火候！不費半滴精血、未損一分元氣，便煉出藥到病除的解疫神湯，滿城醫者齊聲嘆服！',
          health: 4,
          comprehension: 8,
          morality: 22,
          fame: 18,
          skills: { qimen: 6 },
          addFlags: ['chain_saint_2'],
        }),
      },
    ],
  },
  {
    id: 'end_saint_act3',
    title: '晨鐘與義莊',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_saint_2'],
      minFlagAgeGap: { flag: 'chain_saint_2', years: 4 },
      minMorality: 25,
      once: true,
    },
    description:
      '疫氣徹底退散，十里鄉民夾道感念。歷經多年操勞，你迎來晚年最寧靜的一個清晨。',
    options: [
      {
        id: 'dawn_bell',
        label: '婉謝官府封賞，將餘生交付天下義莊與善堂',
        hint: '布衣終老，萬民敬仰',
        isDefault: true,
        resolve: (s) => {
          if (s.health >= 32) {
            return {
              text: '你婉拒朝廷匾額封賞，從此行醫濟世、開辦天下義莊，萬民為你立生祠香火不絕！',
              setEnding: {
                id: 'ending_living_saint',
                title: '布衣活佛',
                epitaph: `${s.character.name}於 ${s.age} 歲平定江南大疫、開辦天下義莊，功成身退行善終老，被萬民尊為「布衣聖人」。`,
                category: 'virtue',
              },
            };
          }
          return {
            text: '大疫平息那夜，你微笑著靠在藥棚木柱上安然合眼。十里百姓素衣送葬，鐘聲響徹雲霄。',
            health: -100,
            setEnding: {
              id: 'ending_martyr_saint',
              title: '疫城殉道',
              epitaph: `${s.character.name}於 ${s.age} 歲以身試藥平息大疫，最終油盡燈枯殉道於藥棚之中，百姓素衣哭送，千秋傳頌。`,
              category: 'virtue',
            },
          };
        },
      },
      {
        id: 'carve_remedy_stones',
        label: '趁官府登門，借其勢將救疫古方刻石立碑頒行九州後歸隱',
        hint: '善借官勢造福後世，悄然退隱山林',
        resolve: (s) => ({
          text: '你沒要半兩賞銀，只請朝廷將救疫古方刻於九州官道石碑，待墨跡未乾便已負囊消失於煙雨山村。',
          setEnding: {
            id: 'ending_living_saint',
            title: '布衣活佛',
            epitaph: `${s.character.name}於 ${s.age} 歲留下刻石救疫良方澤被九州，功成不居，成為百姓代代口耳相傳的布衣聖人。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'keep_wandering_aid',
        label: '留下一紙義莊章程交由鄉賢打理，背起行囊續走四海濟世路',
        hint: '身不繫一處，帶著功德與好氣色繼續遊歷天下',
        resolve: () => ({
          text: '你替江南義莊立下長久章程後便婉拒挽留，趁晨霧未散背著藥囊繼續踏上官道，哪裡有苦難便往哪裡去。',
          health: 12,
          morality: 18,
          fame: 16,
          fortune: 8,
        }),
      },
    ],
  },

  // =====================================================================
  // 路線 8：殘缺封神（先天殘缺／異相印記 ＋ 單門武功 ≥ 62）
  // =====================================================================
  {
    id: 'end_quirk_god_act1',
    title: '宗師譜除名',
    weight: 18,
    conditions: {
      minAge: 28,
      minTagsFrom: { pool: TAG_POOLS.QUIRK, count: 1 },
      once: true,
      custom: (s) => Math.max(...Object.values(s.skills)) >= 62,
    },
    description:
      '中原武林編纂《天下宗師譜》，名門宿老卻因你身具奇特殘缺／異相而將你除名，冷言「形骸不全者難登大雅之堂」。',
    options: [
      {
        id: 'swear_prove',
        label: '撕碎名門請柬，決意順應自身異相自創獨門絕學',
        hint: '閉關尋道，不再依循正統招數',
        resolve: () => ({
          text: '你冷笑一聲轉身步入深山絕壁，決意以自身獨有之形，走出一條前無古人的武道！',
          fame: 8,
          addFlags: ['chain_quirk_1'],
        }),
      },
      {
        id: 'laugh_and_challenge_local',
        label: '懶得與腐儒爭譜，改赴城外擂台隨手連敗三名自負名門弟子',
        hint: '以拳腳當場回敬輕蔑，揚眉吐氣而不閉關',
        isDefault: true,
        resolve: () => ({
          text: '你不屑爭那張虛名紙譜，轉頭走上城外比武台三招放倒三名出言不遜的名門弟子，看台江湖客無不拍手稱快！',
          fame: 10,
          skills: { palm: 4 },
          morality: 4,
        }),
      },
      {
        id: 'write_satire_poem',
        label: '在茶樓牆上題詩辛辣諷刺名門以貌取人，引得草莽一片叫好',
        hint: '以筆鋒反擊成見，兼增悟性、銀兩與名氣',
        resolve: () => ({
          text: '你提筆揮就一首諷世打油詩貼在酒樓大堂，說書人爭相傳唱，幾位豪爽草莽更塞給你酒錢致敬！',
          comprehension: 5,
          fame: 8,
          silver: 80,
        }),
      },
    ],
  },
  {
    id: 'end_quirk_god_act2',
    title: '破而後立',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_quirk_1'],
      minFlagAgeGap: { flag: 'chain_quirk_1', years: 4 },
      forbidsFlags: ['chain_quirk_2'],
      once: true,
    },
    description:
      '數載潛思間，你忽然明悟世間拳劍皆為常人而設——唯獨順應自身缺陷與異相，方能化腐朽為神奇！',
    options: [
      {
        id: 'create_art',
        label: '閉關十日，將多年體悟凝成剛猛獨門奇招',
        hint: '略耗氣血，大幅精進多門武藝',
        isDefault: true,
        resolve: () => ({
          text: '那一夜星河垂落，你終於創出前所未聞的無雙奇功，直指武道本源！',
          health: -8,
          skills: { neigong: 7, sword: 5, qimen: 5 },
          addFlags: ['chain_quirk_2'],
        }),
      },
      {
        id: 'craft_clever_art',
        label: '走訪市井百工觀其借力巧勁，化殘缺為詭譎奇門招數',
        hint: '不傷元氣，提升悟性與奇門身法',
        resolve: () => ({
          text: '你從鐵匠揮錘與船夫撐篙間悟出獨門借力法門，反將自身異相變成世人最難捉摸的殺招！',
          comprehension: 6,
          skills: { qimen: 8, qinggong: 5 },
          addFlags: ['chain_quirk_2'],
        }),
      },
      {
        id: 'sparring_wild_beasts',
        label: '入深山觀猿鶴騰挪之態，順應天性修得渾然拳腳與身法',
        hint: '道法自然，滋養氣血並大進拳掌輕功',
        resolve: () => ({
          text: '你在深谷間日夜觀摩白猿攀枝、山鶴掠水，徹底拋開常人招架束縛，化自身異相為靈動無比的拳掌與步法！',
          health: 4,
          skills: { palm: 6, qinggong: 6 },
          addFlags: ['chain_quirk_2'],
        }),
      },
    ],
  },
  {
    id: 'end_quirk_god_act3',
    title: '獨上武林總壇',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_quirk_2'],
      minFlagAgeGap: { flag: 'chain_quirk_2', years: 4 },
      once: true,
    },
    description:
      '你重返中原，單人獨騎踏上編纂《宗師譜》的武林總壇，向當年出言輕視你的三大名家遞出拜帖！',
    options: [
      {
        id: 'challenge_all',
        label: '以自創奇功正面車輪大戰三大名門泰斗！',
        hint: '憑頂尖武學正面折服群雄',
        isDefault: true,
        resolve: (s) => {
          const peak = Math.max(...Object.values(s.skills));
          const score = peak * 2 + getTotalMartial(s.skills) * 0.5 + randInt(0, 45);
          if (score >= 255) {
            return {
              text: '你以自創絕學連敗三大名門泰斗，全場鴉雀無聲！宿老羞愧焚毀舊譜，親手將你的名字刻上《宗師譜》第一頁！',
              setEnding: {
                id: 'ending_quirk_god',
                title: '殘身封神',
                epitaph: `${s.character.name}生具異相殘缺卻於 ${s.age} 歲自創絕學連敗當世泰斗，打破武林千年成見，被譽為古今第一奇人宗師。`,
                category: 'legend',
              },
            };
          }
          return {
            text: '你雖最終惜敗於三大名家車輪戰下吐血退場，但那招驚豔絕倫的自創奇招卻令天下武人震服，名動千秋！',
            health: -30,
            setEnding: {
              id: 'ending_quirk_legend',
              title: '怪傑絕響',
              epitaph: `${s.character.name}於 ${s.age} 歲孤身挑戰天下名門，雖未全勝，卻以殘缺之軀打出驚世一戰，成為江湖人口耳相傳的絕代怪傑。`,
              category: 'legend',
            },
          };
        },
      },
      {
        id: 'demonstrate_and_break',
        label: '點到為止，只請三大名家各出一招鎮派絕學、由你逐一拆解！',
        hint: '考驗單門極致與悟性，不以蠻力壓人',
        resolve: (s) => {
          const peak = Math.max(...Object.values(s.skills));
          const score = peak * 2 + s.comprehension * 1.1 + randInt(0, 40);
          if (score >= 250) {
            return {
              text: '你三招拆盡三大名門百年鎮派絕學，未傷一人卻令滿堂宿老面紅耳赤、拱手折服，自此奉你為千古異數！',
              setEnding: {
                id: 'ending_quirk_god',
                title: '殘身封神',
                epitaph: `${s.character.name}於 ${s.age} 歲以殘缺異相三招拆盡天下名門絕學，氣度與武道並絕古今，令千年成見灰飛煙滅。`,
                category: 'legend',
              },
            };
          }
          return {
            text: '你拆去兩招鎮派絕學，終在第三招前惜敗半步；然而那份化腐朽為神奇的見識，已令全場武人深深銘記。',
            setEnding: {
              id: 'ending_quirk_legend',
              title: '怪傑絕響',
              epitaph: `${s.character.name}於 ${s.age} 歲獨步總壇拆解名門絕技，雖未全破卻驚豔武林，留下一段不屈怪傑的傳說。`,
              category: 'legend',
            },
          };
        },
      },
      {
        id: 'leave_mark_and_go',
        label: '只揮一招震裂總壇石匾便拂袖而去，不求入譜只留驚鴻一瞥',
        hint: '意盡而止，挾無雙威名繼續笑傲江湖',
        resolve: () => ({
          text: '你笑說「這破譜我原就不稀罕」，反手一招凌空將總壇高懸的巨石匾額震出細密裂紋，在滿場震駭目光中瀟灑轉身下山！',
          fame: 24,
          skills: { neigong: 6, qimen: 6 },
          health: 8,
        }),
      },
    ],
  },

  // =====================================================================
  // 路線 9：血海宿命（背負血仇 或 門派棄徒 ＋ 武功 ≥ 120）
  // =====================================================================
  {
    id: 'end_revenge_act1',
    title: '舊案血信',
    weight: 16,
    conditions: {
      minAge: 26,
      minMartial: 120,
      requiresAnyTags: ['背負血仇', '門派棄徒'],
      once: true,
    },
    description:
      '多年暗中打聽終於有了眉目——當年害你家破人亡／背負污名的幕後主使，竟是如今端坐高堂、受萬人敬仰的一代名門泰斗。',
    options: [
      {
        id: 'pursue_truth',
        label: '收好證據暗中佈局，誓要當眾揭穿其偽善面具',
        hint: '暗中蒐證追查，為血案討回公道',
        resolve: () => ({
          text: '你將沾血的舊信貼身藏好，開始耐心地追查那位道貌岸然的武林泰斗！',
          fame: 6,
          addFlags: ['chain_revenge_1'],
        }),
      },
      {
        id: 'let_go_early',
        label: '親手將血信投入火盆焚盡，斬斷心魔決意重新活過',
        hint: '徹底放下執念，調養心境並卸去血仇枷鎖',
        isDefault: true,
        resolve: () => ({
          text: '你凝視火舌吞盡染血舊紙，長舒一口濁氣，決意不再讓往日仇恨綁住餘生。',
          morality: 12,
          health: 8,
          removeTags: ['背負血仇'],
        }),
      },
      {
        id: 'hand_to_magistrate',
        label: '抄錄血信副本暗遞清廉御史台，借朝廷法度公辦陳年舊案',
        hint: '不走私仇死局，借官府之力昭雪並獲賞銀',
        resolve: () => ({
          text: '你將確鑿罪證連夜送入清廉御史府中，未久朝廷派員查辦削去那泰斗半數勢力，你也算了卻一樁心頭大事。',
          morality: 10,
          fame: 8,
          silver: 120,
          removeTags: ['背負血仇'],
        }),
      },
    ],
  },
  {
    id: 'end_revenge_act2',
    title: '壽宴對質',
    weight: 24,
    conditions: {
      requiresFlags: ['chain_revenge_1'],
      minFlagAgeGap: { flag: 'chain_revenge_1', years: 4 },
      forbidsFlags: ['chain_revenge_2'],
      once: true,
    },
    description:
      '那位武林泰斗七十大壽，賓客雲集。你孤身步入壽堂擲出血證，對方臉色驟變，竟立刻反咬你勾結魔道，號令賓客圍捕滅口。',
    options: [
      {
        id: 'break_banquet',
        label: '正面殺出重圍，當場與其立下荒原單獨了斷之約',
        hint: '略有負傷，但氣勢震懾滿堂',
        isDefault: true,
        resolve: () => ({
          text: '你在壽宴上亮出真本事全身而退，令眾賓客半信半疑，仇敵被迫應下日後荒原了斷！',
          health: -12,
          fame: 14,
          addFlags: ['chain_revenge_2'],
        }),
      },
      {
        id: 'scatter_copies',
        label: '將預備好的數十份血信拓本撒向半空，趁亂抽身而去！',
        hint: '免去混戰重傷，令宿敵醜聞傳遍江湖',
        resolve: () => ({
          text: '漫天血信飄落壽堂，賓客紛紛拾起低呼譁然！你借機掠出高牆，宿敵名聲掃地，被迫與你約定荒原一決生死！',
          fame: 18,
          skills: { qinggong: 4, qimen: 4 },
          addFlags: ['chain_revenge_2'],
        }),
      },
      {
        id: 'bribe_old_servant',
        label: '重金請出當年目擊舊案的老僕當堂作證，逼得宿敵陣腳大亂再行約戰',
        hint: '耗費銀兩但保全己身，令群雄深信不疑',
        resolve: (s) => ({
          text: '你花銀安排當年倖存老僕在壽堂當眾指認細節，賓客瞬間譁然倒戈！宿敵羞憤交加，只得與你約定日後荒原單獨了斷！',
          silver: -Math.min(s.silver, 120),
          morality: 10,
          fame: 16,
          comprehension: 4,
          addFlags: ['chain_revenge_2'],
        }),
      },
    ],
  },
  {
    id: 'end_revenge_act3',
    title: '秋風古道',
    weight: 28,
    conditions: {
      requiresFlags: ['chain_revenge_2'],
      minFlagAgeGap: { flag: 'chain_revenge_2', years: 4 },
      once: true,
    },
    description:
      '秋風蕭瑟的古道荒原，你與多年宿敵拔兵相向。十數載恩怨情仇，全繫於今日一戰。',
    options: [
      {
        id: 'kill_nemesis',
        label: '全力出手，了結多年血債',
        hint: '快意恩仇，以血還血了結舊恨',
        isDefault: true,
        resolve: (s) => {
          const score = getTotalMartial(s.skills) + randInt(0, 55);
          if (score >= 220) {
            return {
              text: '你一招破去仇敵成名絕技，親手了結多年血債！真相大白於天下後，你頓覺萬念俱空，封劍歸隱山林。',
              setEnding: {
                id: 'ending_revenge_done',
                title: '大仇得報',
                epitaph: `${s.character.name}忍辱負重半生，於 ${s.age} 歲手刃偽善宿敵、昭雪舊案，隨後封劍歸隱，留下一段快意恩仇的江湖傳奇。`,
                category: 'legend',
              },
            };
          }
          return {
            text: '仇敵臨死反撲陰毒無比，你以命換命貫穿其胸膛，自己亦身中致命一掌，與宿敵同歸於荒原秋草之中。',
            health: -100,
            setEnding: {
              id: 'ending_mutual_death',
              title: '血債同歸',
              epitaph: `${s.character.name}於 ${s.age} 歲古道決戰，以命相搏與宿敵同歸於盡，恩怨俱滅於秋風黃土。`,
              category: 'tragic',
            },
          };
        },
      },
      {
        id: 'spare_nemesis',
        label: '挑飛其兵刃卻收手不殺，留其身敗名裂',
        hint: '以德報怨，令仇敵遺臭餘生',
        resolve: (s) => ({
          text: '你點中仇敵死穴卻未取其性命，只當眾揭穿其畢生醜行。見對方身敗名裂，你仰天一笑轉身雲遊四海。',
          morality: 25,
          setEnding: {
            id: 'ending_forgive_wander',
            title: '一笑泯仇',
            epitaph: `${s.character.name}於 ${s.age} 歲大勝宿敵卻收手不殺，以胸襟化解半生血仇，從此瀟灑雲遊四海。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'cripple_and_leave',
        label: '一舉廢去其半身武功逼其赴官自首，自己收兵離去續闖江湖',
        hint: '既報血仇又不絕後路，洗去舊恨重啟新程',
        resolve: () => ({
          text: '你連破宿敵數道殺招後一掌震散其丹田真氣，將罪狀與人一併押送官府，從此大仇得雪而身猶在紅塵！',
          fame: 22,
          morality: 12,
          skills: { sword: 6, neigong: 5 },
          removeTags: ['背負血仇'],
        }),
      },
      {
        id: 'secret_revenge_weapon',
        label: '亮出隨身秘寶「玄鐵名劍／千機暗器」搶占先機，一舉破盡宿敵殺招！',
        hint: '憑神兵巧器壓制宿敵臨死反撲，穩妥了結十載恩怨',
        isSecret: true,
        available: (s) =>
          (s.items ?? []).includes('玄鐵名劍') ||
          s.tags.includes('玄鐵名劍') ||
          (s.items ?? []).includes('千機暗器'),
        resolve: (s) => {
          const hasSword =
            (s.items ?? []).includes('玄鐵名劍') || s.tags.includes('玄鐵名劍');
          return {
            text: hasSword
              ? '你拔出「玄鐵名劍」迎風一斬，沉重劍鋒直接崩斷宿敵兵刃與護體真氣！十數載血債一劍清償，你拂去劍上秋霜，從此封劍歸隱山林！'
              : '宿敵剛想施展陰毒殺招，你袖底「千機暗器」已搶先封死其周身大穴！多年血仇毫髮無傷得報，真相大白天下後你瀟灑歸隱而去！',
            fame: 26,
            setEnding: {
              id: 'ending_revenge_done',
              title: '大仇得報',
              epitaph: `${s.character.name}忍辱負重半生，於 ${s.age} 歲憑神兵利器於秋風古道一舉手刃偽善宿敵、昭雪舊案，隨後飄然隱世，快意恩仇傳頌江湖。`,
              category: 'legend',
            },
          };
        },
      },
    ],
  },
];
