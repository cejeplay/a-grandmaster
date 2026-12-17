import { getParentByBg, randInt } from '../eventRunner';
import type { MainEventDef } from '../types';

// 4–10 歲童年「情感與心性抉擇事件」（貼近孩童真實年齡與家庭處境，牽動情緒並塑造一生心性！）
// 拒絕成人化浮誇劇情，也拒絕臉譜化好壞二分：每個選項皆帶真實心性觸動與印記！
export const CHILDHOOD_MORALITY_EVENTS: MainEventDef[] = [
  // ===== 4–9 歲完全貼合真實幼童生活嘅心性抉擇（杜絕 4 歲上崖救鷹、議價賣狐等超齡荒謬！） =====
  {
    id: 'child_moral_stolen_sweet',
    title: '灶邊桂花糕',
    weight: 22,
    conditions: {
      minAge: 4,
      maxAge: 8,
      once: true,
    },
    description: (s) => {
      const p = s.motherAlive
        ? `母親${s.character.mother.name}`
        : s.fatherAlive
          ? `父親${s.character.father.name}`
          : '家中長輩';
      return `剛蒸好的桂花糕香得讓人流口水，你忍不住偷偷掰了一大塊塞進嘴裡。轉眼${p}端盤進屋，輕聲嘀咕：「咦，留給隔壁生病婆婆的那塊糕怎麼少了一角？」`;
    },
    options: [
      {
        id: 'admit_ate_cake',
        label: '拍拍衣襟上的糕屑，低頭承認是自己嘴饞偷吃了',
        hint: '會挨兩句輕責，但心裡坦蕩踏實',
        resolve: () => ({
          text: '親人輕點了點你鼻尖說下不為例，又笑著把剩下半塊分給你吃。你記住了：嘴饞不可恥，撒謊才難受。',
          morality: 12,
          health: 2,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'blame_alley_cat',
        label: '趕緊擦淨嘴角，指著窗台說是野貓溜進來叼走的',
        hint: '順利脫身，卻早早嚐到說謊遮掩的甜頭',
        isDefault: true,
        resolve: () => ({
          text: '親人果然信了，忙著去關窗趕貓。你攥著拳頭躲過一頓罵，心底卻偷偷記住了「圓謊真管用」。',
          comprehension: 5,
          morality: -8,
          addTags: ['市井油滑'],
        }),
      },
      {
        id: 'give_own_share_to_neighbor',
        label: '不聲張，轉頭把晚飯分給自己的甜餅悄悄拿去送給婆婆',
        hint: '自己少吃一口，暗暗把愧疚補回來',
        resolve: () => ({
          text: '你餓著肚子把自己的甜餅遞給隔壁婆婆，婆婆笑著摸了摸你腦袋。沒人發現秘密，你心裡卻鬆了口氣。',
          health: -2,
          morality: 10,
          comprehension: 4,
          addTags: ['深沉城府'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_fair_lost',
    title: '燈會走散',
    weight: 22,
    conditions: {
      minAge: 4,
      maxAge: 8,
      once: true,
      custom: (s) => s.fatherAlive || s.motherAlive,
    },
    description: (s) => {
      const p = s.fatherAlive
        ? `父親${s.character.father.name}`
        : `母親${s.character.mother.name}`;
      return `元宵燈會人潮湧動，你一鬆手竟與${p}走散了！正慌得眼眶發熱，旁邊賣麥芽糖的陌生漢子笑瞇瞇湊過來，說要帶你去巷尾找親人。`;
    },
    options: (s) => [
      {
        id: 'stay_under_big_lantern',
        label: '牢記家裡叮囑不跟陌生人走，死死站在大燈籠下原地等',
        hint: '冷靜克制，平平安安等到親人找來',
        isDefault: true,
        resolve: () => ({
          text: '你咬緊嘴唇沒哭也沒亂跑，半炷香後親人果然滿頭大汗衝回燈籠下抱緊你，直誇你小小年紀極有定力。',
          comprehension: 6,
          morality: 8,
          addTags: ['清心寡慾'],
        }),
      },
      {
        id: 'pull_shopkeeper_sleeve',
        label: '退後兩步避開陌生漢子，拉住旁邊大茶樓掌櫃衣角求助',
        hint: '機靈懂得借力，早早顯露察人眼色',
        resolve: () => ({
          text: '那陌生漢子見你靠向茶樓掌櫃立刻扭頭溜走！掌櫃端來熱茶幫你尋回親人，事後全家驚出了一身冷汗。',
          comprehension: 8,
          fortune: 5,
          morality: 6,
          addTags: ['心靈手巧'],
        }),
      },
      {
        id: 'cry_loudly_gather_crowd',
        label: s.tags.includes('天生瘖啞')
          ? '抓起攤邊銅鑼拚命敲響引來路人圍觀，陌生漢子慌忙抽身'
          : '嚇得原地大哭引來一圈路人圍觀，陌生漢子慌忙抽身',
        hint: '虛驚一場，反倒練出幾分警覺與戒心',
        resolve: () => ({
          text: '滿街路人圍上來幫你尋人，很快找回親人。經歷這場虛驚後，你對陌生人的笑臉從此多了三分防備。',
          fortune: 6,
          morality: -4,
          addTags: ['逆運硬骨'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_toy_grab',
    title: '搶走的木馬',
    weight: 20,
    conditions: {
      minAge: 4,
      maxAge: 8,
      once: true,
    },
    description:
      '親戚帶著比你小兩歲的堂弟來串門，對方一把搶過你最心愛的小木馬抱著不放，稍微一拉就張嘴大哭。大人在旁打圓場，笑著要你「大孩子讓一讓弟弟」。',
    options: [
      {
        id: 'share_wooden_horse',
        label: '忍著不捨把木馬遞過去，陪著小堂弟在院裡輪流玩',
        hint: '委屈自己片刻，贏得溫潤寬厚的氣度',
        isDefault: true,
        resolve: () => ({
          text: '小堂弟破涕為笑拉著你玩了一下午，臨走還悄悄把兜裡兩顆芝麻糖全塞給你，你覺得退一步也沒那麼糟。',
          morality: 12,
          fortune: 5,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'yank_horse_back',
        label: '一把搶回木馬抱在懷裡大喊「這是我的，誰也不給！」',
        hint: '護緊自己心愛之物，性子倔強剛硬',
        resolve: () => ({
          text: '大人臉上掛不住唸叨了你幾句，但木馬終究穩穩留在你手裡。你從小就懂：自己不爭，沒人替你護著。',
          morality: -8,
          health: 3,
          addTags: ['好勇鬥狠'],
        }),
      },
      {
        id: 'trade_old_top_for_horse',
        label: '拿出一隻花花綠綠的舊陀螺逗他交換，哄著換回木馬',
        hint: '不吵不鬧憑巧思取勝，早早懂得以物換物',
        resolve: () => ({
          text: '小堂弟果然被轉動的陀螺吸引丟下木馬，大人在旁看得直笑。你沒吃虧也沒鬧僵，小小年紀極懂變通。',
          comprehension: 8,
          morality: -2,
          addTags: ['市井油滑'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_new_year_coins',
    title: '壓歲紅紙包',
    weight: 22,
    conditions: {
      minAge: 5,
      maxAge: 9,
      once: true,
    },
    description: (s) =>
      s.silver >= 500
        ? '大年初一拜完年，長輩們塞給你一隻沉甸甸的壓歲紅紙包，裡頭是十幾枚鋥亮的小銀錁子。親人笑著問你打算怎麼處置這筆私房錢。'
        : '大年初一拜完年，長輩們湊了一隻紅紙包塞進你手心，裡頭是幾十枚磨得發亮的銅錢。親人笑著問你打算怎麼花這筆壓歲錢。',
    options: [
      {
        id: 'give_coins_to_parent',
        label: '雙手把紅紙包交回親人保管，說留著貼補家裡買年菜',
        hint: '懂事顧家，深得長輩疼愛與仁心',
        isDefault: true,
        resolve: () => ({
          text: '親人笑得合不攏嘴，只抽了幾枚留給你買零食，其餘替你妥善存著。一家人圍著炭火吃餃子，格外溫馨。',
          morality: 12,
          health: 4,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'hide_coins_in_shoe',
        label: '嘴上答應存起來，轉身悄悄藏進床底小木盒攢起私房錢',
        hint: '從小精打細算，早早嘗到攥錢的踏實感',
        resolve: (s) => ({
          text: '每晚睡前你都偷偷摸摸數一遍木盒裡的銀錢，聽著叮噹輕響只覺得心安，從此對銀錢格外上心。',
          silver: s.silver >= 500 ? 40 : 12,
          morality: -8,
          comprehension: 4,
          addTags: ['視財如命'],
        }),
      },
      {
        id: 'treat_lane_kids_candy',
        label: '跑去街口買了一大包芝麻糖，分給巷子裡所有小夥伴一起吃',
        hint: '出手大方人緣極好，早早結下街坊情分',
        resolve: () => ({
          text: '滿巷孩童圍著你喊大哥大姐，連平日愛捉弄人的大孩子都對你服服帖帖。你第一次明白散財聚人的痛快！',
          morality: 8,
          fame: 6,
          fortune: 5,
          addTags: ['四海人脈'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_thunder_night',
    title: '雷雨夜半',
    weight: 20,
    conditions: {
      minAge: 4,
      maxAge: 8,
      once: true,
    },
    description:
      '夏夜狂風驟起，震耳欲聾的驚雷劈得窗紙啪啪作響。屋裡黑漆漆一片，你抱著薄被從夢裡驚醒，心臟撲通直跳。',
    options: [
      {
        id: 'run_to_parent_bed',
        label: '光著腳丫跑去敲開親人房門，鑽進大人懷裡躲雨',
        hint: '安穩踏實睡到天明，滋養身心與溫情',
        isDefault: true,
        resolve: () => ({
          text: '親人迷迷糊糊把你摟進暖和被窩，輕拍著你後背直到雷聲遠去。那一夜你睡得比什麼時候都沉。',
          health: 6,
          morality: 8,
          fortune: 4,
          addTags: ['清心寡慾'],
        }),
      },
      {
        id: 'clench_teeth_alone',
        label: '把頭埋進被窩死咬嘴唇忍住不哭，逼自己一個人扛過去',
        hint: '練出超乎年齡的孤倔硬氣，卻漸漸不愛依賴人',
        resolve: () => ({
          text: '你在漆黑被窩裡硬生生數了一百道雷聲直到天亮，沒喊一聲爹娘。從那夜起，你的性子變得格外獨立倔強。',
          morality: -4,
          comprehension: 6,
          addTags: ['孤僻執念'],
        }),
      },
      {
        id: 'watch_storm_by_window',
        label: '壯著膽子趴到窗台邊，細聽雨點敲打瓦片與雷聲節奏',
        hint: '不懼風雨天象，反倒激出幾分靈動悟性',
        resolve: () => ({
          text: '狂風暴雨竟沒再讓你害怕，反而覺得電光與雨聲暗藏某種奇妙韻律，靜靜聽到天邊泛白方才睡去。',
          comprehension: 7,
          fortune: 6,
          morality: 4,
          addTags: ['山野靈覺'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_broken_pot',
    title: '打翻的蘭花盆',
    weight: 20,
    conditions: {
      minAge: 5,
      maxAge: 9,
      once: true,
    },
    description:
      '你和鄰家玩伴追著蜻蜓跑進巷尾，一腳絆倒了脾氣最古怪的張老伯心愛的蘭花盆，青陶花盆裂成幾瓣，泥土撒了一地！玩伴嚇得拉你袖子喊快逃。',
    options: [
      {
        id: 'stay_apologize_pot',
        label: '拉住玩伴留在原地，等張老伯開門低頭認錯幫著掃地',
        hint: '老實承擔闖禍代價，反倒贏得長輩刮目相看',
        resolve: () => ({
          text: '張老伯起初氣得吹鬍子瞪眼，見你紅著眼眶仍沒逃跑還認真掃碎陶，嘆口氣反倒抓了一把蜜餞塞給你們。',
          morality: 14,
          fame: 5,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'run_away_fast_pot',
        label: '趁門還沒開撒腿狂奔回家，約好死也不提這件事',
        hint: '腳底抹油躲過一劫，但也埋下逃避與機警習慣',
        isDefault: true,
        resolve: () => ({
          text: '你們一口氣跑出兩條街躲過責罵，可之後一個月路過張老伯門口都心虛繞道，跑腿腳程倒練快了不少。',
          morality: -8,
          fortune: 4,
          addTags: ['市井油滑'],
        }),
      },
      {
        id: 'replant_orchid_carefully',
        label: '手忙腳亂拿破瓦片圍住泥土，小心把蘭花根重新培好才敲門',
        hint: '笨拙卻用心補救，顯露雙手巧勁與誠意',
        resolve: () => ({
          text: '你滿手黑泥把蘭花苗護得完好無損，張老伯見你真心惜花沒捨得責罵，還笑著教你怎麼修枝培土。',
          morality: 10,
          comprehension: 6,
          addTags: ['心靈手巧'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_teased_kid',
    title: '被笑的小結巴',
    weight: 20,
    conditions: {
      minAge: 5,
      maxAge: 9,
      once: true,
    },
    description:
      '巷口空地上，幾個大孩子把一個說話結巴的矮小男孩圍在中間學他口吃取笑，男孩急得漲紅了臉、眼淚在眼眶打轉卻說不出一句完整話。',
    options: [
      {
        id: 'step_in_for_stutter_kid',
        label: '挺起小胸膛擠進去擋在他身前，瞪著那幾個大孩子不許欺負人',
        hint: '可能被推倒吃點虧，卻守住堂堂正氣',
        resolve: () => ({
          text: '你雖被大孩子推了個屁股蹲，卻死死擋著不肯讓開，直到路過大人把頑童喝散。那小男孩從此總默默跟在你身後。',
          health: -3,
          morality: 14,
          fame: 5,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'pull_stutter_kid_away',
        label: '不跟大孩子硬吵，趁他們嬉笑時悄悄拉起男孩袖子從側巷帶走',
        hint: '冷靜審時度勢，不動手便救下同伴',
        isDefault: true,
        resolve: () => ({
          text: '你拉著男孩鑽進窄巷甩開頑童，還遞給他一塊乾淨帕子擦臉。你明白護人不一定要硬碰硬，動腦子更管用。',
          comprehension: 7,
          morality: 10,
          addTags: ['深沉城府'],
        }),
      },
      {
        id: 'laugh_along_nervously',
        label: '怕下一個被欺負的就是自己，尷尬地跟著乾笑兩聲趕緊走開',
        hint: '明哲保身免惹麻煩，心裡卻一陣發酸',
        resolve: () => ({
          text: '大孩子果然沒找你碴，可回頭望見男孩孤零零站在巷口，你心底像吞了顆酸果子，從此更懂世態涼薄。',
          morality: -10,
          comprehension: 4,
          addTags: ['孤僻執念'],
        }),
      },
    ],
  },
  // ===== 4–10 歲真實走心童年日常（通用 3 條 ＋ 按父母出身分流 3 條） =====
  {
    id: 'child_moral_candied_haw',
    title: '半串糖葫蘆',
    weight: 22,
    conditions: {
      minAge: 4,
      maxAge: 9,
      once: true,
    },
    description: (s) => {
      const p = s.fatherAlive
        ? `父親${s.character.father.name}`
        : s.motherAlive
          ? `母親${s.character.mother.name}`
          : '家中長輩';
      return s.silver >= 800
        ? `廟會人聲鼎沸，${p}替你買下攤上最後一串糖葫蘆。剛咬第一口，巷角一個光腳發抖的小乞兒便直勾勾盯著你手裡的紅果吞口水。`
        : `廟會上，${p}省吃儉用只買了一串糖葫蘆給你。剛咬第一口，巷角一個光腳發抖的小乞兒便直勾勾盯著你手裡的紅果吞口水。`;
    },
    options: [
      {
        id: 'share_haw_half',
        label: '掰下大半串遞給他，自己少吃幾顆也沒關係',
        hint: '少享一口甜，心底卻暖烘烘的',
        resolve: () => ({
          text: '小乞兒捧著糖葫蘆眼眶通紅、深深鞠了一躬跑進巷子。你舔舔嘴角殘餘的糖渣，心頭莫名踏實。',
          morality: 14,
          fortune: 6,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'eat_all_self',
        label: '背過身一口氣全塞進嘴裡，好不容易才吃上一回',
        hint: '護住屬於自己的東西，心漸現實',
        resolve: () => ({
          text: '你把整串糖葫蘆全嚥進肚子，轉頭時巷角已空無一人。嘴裡很甜，心底卻隱隱發澀，從此格外護緊手頭之物。',
          health: 3,
          morality: -10,
          addTags: ['視財如命'],
        }),
      },
      {
        id: 'bring_home_soup',
        label: '拉著他跑回家門前，央求親人再給他盛碗熱米湯',
        hint: '兼顧本心與分寸，初顯擔當',
        isDefault: true,
        resolve: () => ({
          text: '親人見你小小年紀便懂得拉弱小一把，笑著多盛了一大碗熱粥；那小乞兒喝得滿頭大汗，連聲喚你恩人。',
          morality: 10,
          comprehension: 5,
          fame: 4,
          addTags: ['俠義肝膽'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_broken_comb',
    title: '摔斷的舊木梳',
    weight: 22,
    conditions: {
      minAge: 4,
      maxAge: 9,
      once: true,
      custom: (s) => s.fatherAlive || s.motherAlive,
    },
    description: (s) => {
      const p = s.motherAlive
        ? `母親${s.character.mother.name}`
        : `父親${s.character.father.name}`;
      return `你貪玩爬上矮凳，不小心打翻了${p}珍藏多年、從不離身的舊木梳，木梳應聲摔成兩截。眼看天色將晚、親人就要回家，你捧著斷口心跳如鼓。`;
    },
    options: [
      {
        id: 'confess_broken_comb',
        label: '低著頭把兩截斷梳雙手捧上，老實認錯甘願受罰',
        hint: '雖免不了責罵，但問心無愧',
        resolve: () => ({
          text: '親人看著斷梳嘆了口長氣，輕打了你兩下手心便抱住你安慰。那一晚你記住了：犯了錯要挺直腰桿認。',
          health: -2,
          morality: 14,
          comprehension: 4,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'bury_broken_comb',
        label: '趁沒人看見把斷梳埋進後院樹底，裝作什麼都不知道',
        hint: '躲過責罰，但心頭埋下秘密',
        isDefault: true,
        resolve: () => ({
          text: '親人翻箱倒櫃找了整晚，你低頭扒飯一聲不吭。逃過了一頓打，卻整夜輾轉難眠，從此學會把心事藏得很深。',
          comprehension: 7,
          morality: -10,
          addTags: ['深沉城府'],
        }),
      },
      {
        id: 'blame_neighbor_kid',
        label: '紅著眼眶撒謊，把錯推給下午來串門的鄰家小孩',
        hint: '脫身最快，卻傷了無辜玩伴',
        resolve: () => ({
          text: '鄰家小孩百口莫辯挨了一頓罵，從此見你就繞道走。你雖毫髮無傷，心腸卻比同齡人早冷了幾分。',
          comprehension: 5,
          morality: -14,
          addTags: ['市井油滑'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_rain_puppy',
    title: '雨夜瘸腿小狗',
    weight: 22,
    conditions: {
      minAge: 5,
      maxAge: 10,
      once: true,
    },
    description: (s) =>
      s.silver >= 800
        ? '暴雨傾盆，一隻滿身泥濘的瘸腿小黃狗縮在你家屋簷下嗚嗚發抖。家中長輩嫌野狗太髒太晦氣，嚴令絕不准牠踏進院門半步。'
        : '暴雨傾盆，一隻渾身濕透的瘸腿小黃狗縮在你家屋簷下嗚嗚發抖。家中長輩皺眉嘆氣，說自家吃飯都緊巴，絕不准再多養一張嘴。',
    options: [
      {
        id: 'hide_feed_puppy',
        label: '往後每頓從自己碗裡省出半口飯，躲在柴房偷偷養活牠',
        hint: '餓著自己微耗體力，換來一條鮮活生命',
        resolve: () => ({
          text: '你瘦了一小圈，柴房裡的小黃狗卻漸漸活潑起來，每晚聽見你腳步聲就搖著尾巴撲過來舔你手背。',
          health: -4,
          morality: 14,
          fortune: 8,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'chase_puppy_away',
        label: '狠下心拿掃帚把牠趕進大雨——養不活不如早斷念想',
        hint: '冷硬務實，心裡卻像壓了塊石頭',
        resolve: () => ({
          text: '小黃狗回頭望了你兩眼，一瘸一拐沒入雨幕。你關緊木門沒有哭，只覺世道艱難，心軟活不長久。',
          health: 3,
          morality: -10,
          addTags: ['孤僻執念'],
        }),
      },
      {
        id: 'find_home_puppy',
        label: '冒雨抱著小狗挨家敲門，苦求鎮上好心老伯收留牠',
        hint: '四處碰壁終成其事，磨出韌性與仁心',
        isDefault: true,
        resolve: () => ({
          text: '被三戶人家轟出來後，看門老伯終於被你的執著打動，笑著收下了小黃狗。你渾身濕透，心裡卻亮堂極了。',
          health: -2,
          morality: 10,
          comprehension: 6,
          addTags: ['心靈手巧'],
        }),
      },
    ],
  },
  // 寒門／市井父母專屬童年走心事件
  {
    id: 'child_moral_midnight_sigh',
    title: '門縫裡的嘆息',
    weight: 24,
    conditions: {
      minAge: 5,
      maxAge: 10,
      maxSilver: 700,
      requiresParentBg: [
        'beggar',
        'peasant',
        'vendor',
        'artisan',
        'innkeeper',
        'physician',
        'wanderer',
      ],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, [
        'beggar',
        'peasant',
        'vendor',
        'artisan',
        'innkeeper',
        'physician',
        'wanderer',
      ]);
      const who = p ? `${p.role}${p.info.name}` : '親人';
      return `半夜口渴起身，你透過門縫看見${who}在油燈下反覆數著幾枚銅板嘆氣——原來為了替你抓藥與置辦冬衣，家裡已偷偷當掉了最後一件體面棉襖。`;
    },
    options: [
      {
        id: 'secretly_help_chores',
        label: '沒出聲驚動，翌日起天沒亮就偷偷幫忙掃院挑水',
        hint: '累瘦了些，早早懂事體貼',
        resolve: () => ({
          text: '親人推門看見滿缸清水與掃得乾乾淨淨的院子，紅著眼眶緊緊摟住你。你小小年紀已懂得心疼身邊人。',
          health: -3,
          morality: 16,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'vow_never_be_poor',
        label: '咬緊牙關退回被窩發誓：將來不擇手段，絕不再受這份窮氣！',
        hint: '執念極深，生財算計早早覺醒',
        resolve: () => ({
          text: '油燈下親人佝僂的背影深深烙在你心裡。那一夜你發誓此生一定要把銀子死死攥在自己手心裡！',
          comprehension: 8,
          silver: 15,
          morality: -12,
          addTags: ['視財如命'],
        }),
      },
      {
        id: 'hug_parent_cry',
        label: '推開門撲進親人懷裡放聲大哭，說自己以後再也不亂要東西了',
        hint: '一家相擁取暖，心境格外平和堅韌',
        isDefault: true,
        resolve: () => ({
          text: '親人笑著替你擦乾眼淚，一家人在微弱燈火下說了半宿貼心話，雖仍清貧，胸口卻像燃起一團火。',
          health: 5,
          morality: 12,
          fortune: 5,
          addTags: ['清心寡慾'],
        }),
      },
    ],
  },
  // 富貴／官宦／名門父母專屬童年走心事件
  {
    id: 'child_moral_beaten_servant',
    title: '捱打的小書僮',
    weight: 24,
    conditions: {
      minAge: 5,
      maxAge: 10,
      minSilver: 500,
      requiresParentBg: [
        'merchant',
        'official',
        'general',
        'noble_sect',
        'scholar',
        'constable',
      ],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, [
        'merchant',
        'official',
        'general',
        'noble_sect',
        'scholar',
        'constable',
      ]);
      const who = p ? `${p.role}${p.info.name}` : '家中';
      return `後院裡，與你同歲的小書僮不慎打碎了${who}最心愛的青瓷茶盞，被管家按在長凳上準備動家法；他咬緊嘴唇不敢哭，只悄悄望向廊下的你。`;
    },
    options: [
      {
        id: 'take_blame_for_servant',
        label: '衝上前說是自己推了他才摔碎茶盞，硬生生替他擋下家法',
        hint: '替人受過，贏得一份生死忠義',
        resolve: () => ({
          text: '管家投鼠忌器只敢輕責了事。小書僮含淚磕頭謝恩，你第一次體會到替弱者撐腰的滋味。',
          health: -2,
          morality: 15,
          fame: 4,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'secret_salve_after',
        label: '不當眾頂撞長輩規矩，夜裡偷偷把金創藥與點心塞給他',
        hint: '兼顧禮數與善意，心思細膩周全',
        isDefault: true,
        resolve: () => ({
          text: '你沒讓長輩下不來台，卻在月下替他輕敷傷藥。你既懂了大戶人家的規矩，也沒丟掉心底那份溫軟。',
          comprehension: 7,
          morality: 8,
          addTags: ['心靈手巧'],
        }),
      },
      {
        id: 'watch_coldly_rule',
        label: '站在廊下冷眼旁觀——下人犯錯本就該罰，無須心軟',
        hint: '早早學會居高臨下的冷峻心腸',
        resolve: () => ({
          text: '板子聲落盡時你面不改色轉身回屋練字。府中下人從此見你皆屏息低頭，你早早嚐到了威勢的冷意。',
          comprehension: 6,
          morality: -12,
          addTags: ['深沉城府'],
        }),
      },
    ],
  },
  // 江湖／武林／魔教／隱士父母專屬童年走心事件
  {
    id: 'child_moral_bloody_sleeve',
    title: '深夜的血衣',
    weight: 24,
    conditions: {
      minAge: 5,
      maxAge: 10,
      requiresParentBg: [
        'hero',
        'escort',
        'instructor',
        'bandit',
        'poisoner',
        'cultist',
        'hermit',
      ],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, [
        'hero',
        'escort',
        'instructor',
        'bandit',
        'poisoner',
        'cultist',
        'hermit',
      ]);
      const who = p ? `${p.role}${p.info.name}` : '親人';
      return `三更風雨大作，${who}捂著滲血的肩頭推門而入，低聲叮囑你「別怕、千萬別點燈出聲」，話音未落便靠在門邊大口喘息。`;
    },
    options: [
      {
        id: 'calmly_fetch_cloth',
        label: '忍住眼淚摸黑端來溫水與乾淨布條，幫親人壓住傷口',
        hint: '臨危不亂，心懷牽掛亦通醫護',
        resolve: () => ({
          text: '你小手發抖卻始終沒哭出聲，穩穩替親人綁緊傷處。那一夜起，你知道自己要快點長大保護這個家。',
          morality: 14,
          comprehension: 5,
          addTags: ['通曉醫理'],
        }),
      },
      {
        id: 'pick_broken_blade_vow',
        label: '默默撿起親人腳邊那截染血斷刃，死死記住仇家的刀痕',
        hint: '心底種下狠厲執念，練武更添殺氣',
        resolve: () => ({
          text: '你緊握冰冷的斷刃直到掌心滲出血印，暗暗發誓有朝一日定要讓傷及家人者百倍償還！',
          morality: -12,
          skills: { sword: 4 },
          unlockMartial: true,
          addTags: ['睚眥必報'],
        }),
      },
      {
        id: 'hide_under_blanket',
        label: '被血腥氣嚇得渾身冰冷，抱緊被子縮在床角祈求再無刀兵',
        hint: '厭倦江湖血雨，嚮往清靜安穩',
        isDefault: true,
        resolve: () => ({
          text: '整夜血味令你久久難忘，你打從心底厭惡無休止的打打殺殺，只盼此生能遠離江湖是非。',
          morality: 8,
          fortune: 6,
          addTags: ['清心寡慾'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_injured_fox',
    title: '寒冬白狐',
    weight: 20,
    conditions: {
      minAge: 9,
      maxAge: 14,
      maxSilver: 500,
      once: true,
    },
    description:
      '嚴冬將至，家裡買炭買米的銀錢吃緊。你在村外竹林發現一隻中了捕獸夾、瑟瑟發抖的小白狐；路過的皮貨商一眼看中，願出三十兩現銀買下——這筆錢足夠一家人暖暖和和過整個冬天。',
    options: [
      {
        id: 'save_fox',
        label: '忍痛放棄銀錢，冒著凍傷手指替白狐解夾放生',
        hint: '守住不忍之心，但家裡少了一筆過冬銀',
        resolve: () => ({
          text: '你凍紅雙手掰開鐵夾放走小狐，白狐回頭深深望了你一眼便躍入深林。這個冬天冷了些，心裡卻莫名踏實。',
          health: -2,
          morality: 14,
          fortune: 8,
          addTags: ['赤子仁心'],
          addFlags: ['saved_fox'],
        }),
      },
      {
        id: 'sell_fox',
        label: '一家人先活下去要緊，把白狐賣給貨郎換三十兩過冬',
        hint: '保住一家溫飽，但從小更看重現實與銀錢',
        resolve: () => ({
          text: '你緊緊攥住三十兩碎銀替家裡買齊炭火與米糧，也第一次明白這世道沒錢寸步難行。',
          silver: 30,
          health: 4,
          morality: -10,
          addTags: ['視財如命'],
        }),
      },
      {
        id: 'ask_hunter_help',
        label: '不賣給皮貨商，找村中老獵戶幫忙拆夾、自己只收幾吊跑腿錢',
        hint: '折衷務實，既不害命亦不空手而歸',
        isDefault: true,
        resolve: () => ({
          text: '老獵戶收走鐵夾放生了白狐，順手賞你幾吊錢與一塊風乾兔肉，你早早悟出市井處事的圓融之道。',
          silver: 8,
          comprehension: 6,
          addTags: ['市井油滑'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_dirty_pickpocket',
    title: '破衣小手',
    weight: 20,
    conditions: {
      minAge: 9,
      maxAge: 14,
      minSilver: 15,
      once: true,
    },
    description:
      '集市人潮擠擁，你忽覺懷裡荷包一輕——轉身一把抓住一隻瘦得只剩皮包骨、全身污糟邋遢的小手。那是個年紀比你還小的流浪孩童，眼眶深陷，顯然已餓了好幾天，手裡正緊攥著你的十五兩碎銀。',
    options: [
      {
        id: 'pretend_unaware',
        label: '假裝沒發覺，悄悄鬆開手由得他把銀兩拿走',
        hint: '白白損失銀兩，但或許救了對方一條命',
        resolve: (s) => ({
          text: '你望著那雙驚恐又飢餓的眼睛，輕輕鬆開手轉過頭去。街角很快沒了腳步聲，荷包空了些，胸口卻靜靜熱了一下。',
          silver: -Math.min(s.silver, 15),
          morality: 14,
          fortune: 4,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'take_back_give_bun',
        label: '拿回自己的銀兩，卻掏幾枚銅錢買兩個熱饅頭塞給他',
        hint: '守住自身底線，亦留給對方一線生機',
        isDefault: true,
        resolve: (s) => ({
          text: '你拉住他的手取回銀袋，沒喊打喊殺，只轉身買了兩個熱騰騰的白麵饅頭塞進他懷裡——規矩要守，人命也要顧。',
          silver: -Math.min(s.silver, 3),
          comprehension: 5,
          morality: 10,
          fame: 4,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'report_constable',
        label: '當街大喊抓賊，把他扭送巡街官差按律處置',
        hint: '保住財物並立威守法，但內心漸趨冷峻現實',
        resolve: () => ({
          text: '官差聞聲趕來將小賊押走，街坊誇你機靈守法；唯有望著他被拖走時的眼神，令你學會了把同情藏在理智之後。',
          comprehension: 6,
          fame: 8,
          morality: -10,
          addTags: ['深沉城府'],
        }),
      },
      {
        id: 'trip_and_cry_pain',
        label: '追趕時擦破一點手指油皮便疼得哇哇大叫，立誓練成絕不被碰到的身法！',
        hint: '極度怕痛，反而激出驚人閃避輕功天賦',
        resolve: () => ({
          text: '不過擦破半點油皮你卻哭天搶地喊了半條街，連小賊都嚇傻把銀子丟回來跑了——自此你「極度怕痛」，天天苦練躲閃身法！',
          skills: { qinggong: 8 },
          unlockMartial: true,
          addTags: ['極度怕痛'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_bully',
    title: '巷口欺凌',
    weight: 20,
    conditions: {
      minAge: 7,
      maxAge: 12,
      once: true,
    },
    description:
      '幾個高壯的鎮上惡少把你推倒在泥水裡，搶走了你剛替家裡買回來的糖餅，領頭的還笑著說「有本事去告狀，看大人信誰」。',
    options: [
      {
        id: 'fight_back',
        label: '明知打不過仍撲上去撕打，哪怕掛彩也要咬對方一口',
        hint: '略傷身子，卻養出絕不低頭的血性',
        resolve: () => ({
          text: '你滿臉泥血跟惡少拼命扭打，雖掛了彩卻把對方嚇破膽，從此深信退讓只會換來變本加厲。',
          health: -7,
          morality: -8,
          skills: { palm: 4 },
          unlockMartial: true,
          addTags: ['好勇鬥狠'],
        }),
      },
      {
        id: 'secret_revenge',
        label: '當場忍氣吞聲，半夜悄悄往他們家鞋裡塞滿山間刺毛草',
        hint: '免受皮肉苦，卻也養成不動聲色的記仇性子',
        resolve: () => ({
          text: '你一聲不吭擦乾泥巴，三日後幾個惡少滿腳奇癢跳腳卻查不出是誰幹的——你領悟到硬拼不如暗算。',
          comprehension: 8,
          morality: -12,
          addTags: ['睚眥必報'],
        }),
      },
      {
        id: 'forgive_calm',
        label: '拍拍泥土笑著認栽，懶得跟爛人耗費半點心神',
        hint: '受了點委屈，但心境遠比同齡人平靜寬廣',
        isDefault: true,
        resolve: () => ({
          text: '你看著幾個惡少得意洋洋的嘴臉，只覺他們可笑又可悲，拍淨衣衫回家讀書，心境愈發沉靜。',
          health: 4,
          morality: 12,
          addTags: ['清心寡慾'],
        }),
      },
      {
        id: 'curse_good_luck',
        label: '叉腰笑著高喊「祝幾位大哥出門一帆風順、平步青雲！」',
        hint: '怪異口才，似乎隱隱帶著某種反效果……',
        available: (s) => !s.tags.includes('天生瘖啞'),
        resolve: () => ({
          text: '你才剛唸完祝福，領頭惡少三秒後竟左腳絆右腳一頭栽進臭水溝，滿嘴泥漿哭著跑了！你驚覺自己竟然天生「烏鴉毒嘴」！',
          comprehension: 6,
          fortune: -3,
          addTags: ['烏鴉毒嘴'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_betrayed_friend',
    title: '童伴推責',
    weight: 20,
    conditions: {
      minAge: 7,
      maxAge: 12,
      once: true,
    },
    description:
      '你最要好的玩伴不慎打碎了祠堂香爐，他家教極嚴，若認了必會被醉酒父親往死裡毒打；大人盤問時，他紅著眼眶顫聲指著你說是你不小心撞倒的。',
    options: [
      {
        id: 'close_heart',
        label: '冷冷看著他不辯一句，挨完板子後從此絕交閉心',
        hint: '體會人心涼薄，性情轉為孤僻專注',
        resolve: () => ({
          text: '你一聲不吭受了責罰，從此不再輕信任何人，把所有心力都收回到自己身上。',
          health: -5,
          comprehension: 6,
          morality: -8,
          addTags: ['孤僻執念'],
        }),
      },
      {
        id: 'expose_calmly',
        label: '亮出他衣袖香灰洗清冤屈，卻又拉住大人衣角替他求情免打',
        hint: '明辨是非亦念舊情，增長悟性與氣度',
        isDefault: true,
        resolve: () => ({
          text: '你既不願替人背鍋，也不忍看他受毒打；一番條理分明的話說得長輩點頭稱讚，玩伴亦羞愧落淚。',
          comprehension: randInt(8, 12),
          morality: 12,
          fame: 6,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'take_blame_condition',
        label: '替他扛下這頓打，但要他日後永遠欠你一個人情',
        hint: '吃眼前虧換長遠人情，心思早熟深沉',
        resolve: () => ({
          text: '你咬牙替他挨了十記戒尺，對方涕淚橫流發誓一輩子聽你差遣——你早早懂了什麼叫「施恩買心」。',
          health: -6,
          comprehension: 6,
          fortune: 4,
          morality: -6,
          addTags: ['深沉城府'],
        }),
      },
      {
        id: 'social_panic_flee',
        label: '見全祠堂大人齊刷刷盯著你，緊張得臉紅結巴、當場翻牆逃跑！',
        hint: '社恐發作，跑得比誰都快',
        resolve: () => ({
          text: '眾目睽睽下你一個字都憋不出來，乾脆使出吃奶力氣翻過高牆躲到天黑——自此「極度社恐」，輕功倒被逃跑練出來了！',
          skills: { qinggong: 6 },
          unlockMartial: true,
          comprehension: 5,
          addTags: ['極度社恐'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_taoist_riddle',
    title: '遊方奇人',
    weight: 20,
    conditions: {
      minAge: 7,
      maxAge: 12,
      once: true,
    },
    description: (s) =>
      `一名衣衫襤褸的遊方道人經過${s.silver >= 300 ? '街口' : '村口'}，笑瞇瞇摸了摸你的頭頂，說要送你一樣見面禮：一卷晦澀古怪的殘缺棋譜，或一顆苦澀乾癟的不知名野果。`,
    options: [
      {
        id: 'take_manual',
        label: '收下古怪棋譜，日夜獨自琢磨推演',
        hint: '大幅提升悟性與記誦奇稟',
        resolve: () => ({
          text: '你抱著棋譜啃了大半年，雖未全懂，腦中卻彷彿開了一扇窗，記憶力與思緒遠超同齡孩童。',
          comprehension: randInt(12, 18),
          addTags: ['過目不忘'],
        }),
      },
      {
        id: 'eat_fruit',
        label: '不怕苦澀，一口吞下乾癟野果',
        hint: '大幅提升機緣與山野感應',
        resolve: () => ({
          text: '野果入口先苦後甘，一股暖流直透丹田，道人仰天大笑三聲揚長而去，你自此對吉凶頗有靈覺。',
          fortune: randInt(12, 18),
          health: 6,
          addTags: ['山野靈覺'],
        }),
      },
      {
        id: 'decline_gift',
        label: '婉謝陌路奇物，只請道人講一段外頭江湖見聞',
        hint: '不貪奇物，心境淡然兼長見識',
        isDefault: true,
        resolve: () => ({
          text: '道人哈哈大笑，坐在石墩上陪你聊了半日九州山河，令你心境開闊淡然。',
          comprehension: 5,
          fortune: 5,
          addTags: ['清心寡慾'],
        }),
      },
      {
        id: 'drink_stinky_gourd',
        label: '趁道人打盹偷喝一口他腰間發酵十年的「奇臭草藥酒」',
        hint: '內力大漲，但身上從此飄出難以言喻的濃郁異味……',
        resolve: () => ({
          text: '那口怪藥酒險些把你嗆暈，丹田卻湧起一股渾厚真氣——唯一代價是腋下與毛孔自此散發出方圓三丈聞風喪膽的「奇異臭狐」！',
          skills: { neigong: 8 },
          unlockMartial: true,
          health: 4,
          fame: -4,
          addTags: ['奇異臭狐'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_starving_dog',
    title: '半碗熱粥',
    weight: 20,
    conditions: {
      minAge: 7,
      maxAge: 12,
      maxSilver: 350,
      once: true,
    },
    description:
      '寒雨夜裡你正發著低燒，手裡端著家中僅剩的半碗薑絲熱粥；門外屋簷下卻蜷縮著一個凍得嘴唇發紫的流浪幼童，眼巴巴望著你手裡的碗。',
    options: [
      {
        id: 'share_porridge',
        label: '忍著自身發熱，把熱粥分出一半給門外幼童',
        hint: '自己可能病重幾分，但救人一命問心無愧',
        resolve: () => ({
          text: '你把溫熱的半碗粥遞出去，自己多病了兩天，卻記得對方眼裡重新亮起的光。',
          health: -5,
          morality: 14,
          addTags: ['赤子仁心'],
        }),
      },
      {
        id: 'guard_porridge',
        label: '先顧好自己這條病體，重重閂上木門喝完熱粥',
        hint: '保住自身元氣，深知亂世先自保才談其他',
        resolve: () => ({
          text: '你關上門喝下熱粥發了一身汗退了燒，耳邊聽著門外雨聲，從此變得格外冷靜自守。',
          health: 5,
          morality: -8,
          addTags: ['孤僻執念'],
        }),
      },
      {
        id: 'give_dry_ration',
        label: '自己喝熱粥退燒，翻出灶底兩塊冷乾糧與舊棉衣從門縫遞出',
        hint: '量力而為，既保己身又盡一分力',
        isDefault: true,
        resolve: () => ({
          text: '你沒有逞強硬分病中熱粥，而是把冷餅和舊棉襖塞給對方，既護住自己亦救了人，顯得心細靈巧。',
          health: 1,
          comprehension: 5,
          morality: 8,
          addTags: ['心靈手巧'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_shrine_vow',
    title: '山神廟許願',
    weight: 20,
    conditions: {
      minAge: 8,
      maxAge: 13,
      once: true,
    },
    description:
      '隨長輩到古舊山神廟上香，香煙裊裊之間，你望著斑駁神像，想起平日所見世態炎涼，心中暗暗種下一個執念——長大後，你最想要什麼？',
    options: [
      {
        id: 'vow_knight',
        label: '練就一身本事，護住身邊人、不再看強權欺壓弱小',
        hint: '胸懷俠氣，敢為人先',
        resolve: () => ({
          text: '你在神像前暗暗攥緊拳頭，立誓將來絕不做袖手旁觀的懦夫。',
          morality: 12,
          fame: 4,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'vow_wealth',
        label: '掙足一輩子花不完的銀子，叫家人再也不用低聲下氣',
        hint: '現實清醒，一生格外精於聚財',
        resolve: () => ({
          text: '你見過沒錢時求人看臉色的滋味，暗下決心此生定要腰纏萬貫、堂堂正正抬起頭。',
          silver: 20,
          morality: -6,
          addTags: ['視財如命'],
        }),
      },
      {
        id: 'vow_free',
        label: '不求大富大貴，只願一家平安、自在看遍山河',
        hint: '淡泊知足，滋養氣血與清淨本心',
        isDefault: true,
        resolve: () => ({
          text: '你輕輕磕了三個頭，只求此生少些刀兵紛爭，守住內心一方清淨。',
          health: 4,
          morality: 8,
          addTags: ['清心寡慾'],
        }),
      },
      {
        id: 'bet_wrong_rooster',
        label: '拜完神順手在廟口幫大叔挑了隻最看好的大紅鬥雞',
        hint: '似乎能意外發現自己某種神祕的反向天賦',
        resolve: () => ({
          text: '那隻雄赳赳的大紅公雞上場三息就被對手啄禿了毛——從此全村都知道你看好啥就一定輸，獲封「天生倒反」！',
          comprehension: 6,
          fortune: -4,
          addTags: ['天生倒反'],
        }),
      },
    ],
  },
  // ===== 新增 4 條童年灰色兩難抉擇（共 11 條，確保 1–10 歲必出 3 次且至少 3 枚印記！） =====
  {
    id: 'child_moral_broken_eagle',
    title: '斷箭孤鷹',
    weight: 18,
    conditions: {
      minAge: 11,
      maxAge: 16,
      once: true,
    },
    description:
      '後山石崖上，一隻中箭的蒼鷹正拚命護著窩裡兩隻幼鷹；山下卻傳來獵戶與村農喊聲——這隻鷹近日已叼走村裡十幾隻雞鴨，害得窮苦鄉親怨聲載道。',
    options: [
      {
        id: 'misdirect_hunters',
        label: '替蒼鷹拔去斷箭，故意將獵戶引向另一座山頭',
        hint: '保住一窩幼鷹，但村裡雞鴨恐再遭殃',
        resolve: () => ({
          text: '蒼鷹發出清越長鳴掠空盤旋三圈方才離去；你常年與山林飛鳥為伴，竟養出敏銳的「山野靈覺」。',
          fortune: 8,
          morality: 4,
          addTags: ['山野靈覺'],
        }),
      },
      {
        id: 'help_villagers_eagle',
        label: '幫鄉親驅走蒼鷹保住雞鴨，只勸獵戶放過兩隻幼雛',
        hint: '顧全生計又留餘地，煉出果敢筋骨',
        isDefault: true,
        resolve: () => ({
          text: '你在亂石間敏捷攀爬配合獵戶趕走猛禽，又替幼雛尋了安身處，鄉親讚你小小年紀膽識過人。',
          health: 4,
          fame: 6,
          addTags: ['軍旅鐵骨'],
        }),
      },
      {
        id: 'pick_ginseng_nest',
        label: '不插手人鳥恩怨，悄悄採走鷹巢旁那株老山參賣錢',
        hint: '趁機獲利，顯露天生財氣',
        resolve: () => ({
          text: '你眼光毒辣一眼認出石縫裡的老山參，轉手賣給藥舖淨賺五十兩，掌櫃都說你天生「財緣亨通」！',
          silver: 50,
          fortune: 5,
          addTags: ['財緣亨通'],
        }),
      },
      {
        id: 'get_lost_find_valley',
        label: '想抄近路下山喊救兵，結果在山林兜了三大圈徹底迷路！',
        hint: '方向感堪憂，卻可能撞上意想不到的去處',
        resolve: () => ({
          text: '你明明照著太陽走卻繞進從沒人踏足的隱密野果谷，吃撐才順溪摸回家——自此坐實「絕世路癡」之名！',
          fortune: 10,
          health: 6,
          addTags: ['絕世路癡'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_cheat_exam',
    title: '私塾代筆',
    weight: 18,
    conditions: {
      minAge: 10,
      maxAge: 15,
      maxSilver: 600,
      forbidsTags: ['憨直愚鈍'],
      once: true,
    },
    description: (s) =>
      s.silver >= 800
        ? '鎮上富家少爺寫不出私塾先生佈置的長篇策論，私下塞來二十兩銀子求你連夜替他代筆——這筆私房錢夠買不少好玩的物件，但一旦被先生查出兩人皆會受責。'
        : '鎮上富家少爺寫不出私塾先生佈置的長篇策論，私下塞來二十兩銀子求你連夜替他代筆——這筆錢能幫家裡還清舊債，但一旦被先生查出兩人皆會受責。',
    options: [
      {
        id: 'refuse_and_study',
        label: '原封不動退回銀子，埋首苦讀憑自己本事考第一',
        hint: '守住傲骨，大幅提升悟性與記誦力',
        resolve: () => ({
          text: '你沒收半分昧心銀，反倒激出滿腔好勝心將整冊典籍背得滾瓜爛熟，覺醒「過目不忘」！',
          comprehension: 10,
          morality: 8,
          addTags: ['過目不忘'],
        }),
      },
      {
        id: 'ghostwrite_cleverly',
        label: '收下銀子替他代寫，卻故意多寫幾個錯別字免得被先生識破',
        hint: '賺到銀兩兼保周全，機變圓滑',
        isDefault: true,
        resolve: () => ({
          text: '富家少爺順順當當過了關、先生竟毫無察覺！你拿著二十兩銀子暗自發笑，練出一副「市井油滑」本領。',
          silver: 25,
          comprehension: 6,
          morality: -4,
          addTags: ['市井油滑'],
        }),
      },
      {
        id: 'teach_him_for_fee',
        label: '拒絕代寫，但按時辰收他十兩銀當小先生手把手教他寫完',
        hint: '光明正大賺銀兩，兼得財緣名聲',
        resolve: () => ({
          text: '你一筆一劃把笨少爺教到寫完文章，正大光明賺了十兩潤筆費，連富家老爺都誇你有生財頭腦！',
          silver: 15,
          comprehension: 5,
          fame: 5,
          addTags: ['財緣亨通'],
        }),
      },
      {
        id: 'fall_asleep_class',
        label: '聽他唸策論太催眠，直接趴在課桌上秒睡打呼嚕！',
        hint: '嗜睡成癮，卻好像在夢裡練出了奇異拳意',
        resolve: () => ({
          text: '你一秒進入深度夢鄉，夢裡還胡亂揮掌打飛了書架上的戒尺！先生嘆氣說你「倒頭大睡」無人能治，氣血倒是極旺。',
          health: 8,
          skills: { palm: 5 },
          unlockMartial: true,
          addTags: ['倒頭大睡'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_wrong_herb',
    title: '藥鋪錯方',
    weight: 18,
    conditions: {
      minAge: 10,
      maxAge: 15,
      once: true,
    },
    description:
      '你在藥鋪門前無意瞥見粗心的小學徒把一味虎狼猛藥錯包給了素來刻薄小氣的鄰居。若當眾揭穿，小學徒定會被掌櫃打斷腿趕出門；若不說，鄰居服下恐傷肺腑。',
    options: [
      {
        id: 'quietly_swap_herb',
        label: '偷偷拉住小學徒提醒他悄悄調回正藥，誰也不聲張',
        hint: '兩邊俱救，自此細研百草藥理',
        isDefault: true,
        resolve: () => ({
          text: '小學徒嚇得滿頭冷汗趕緊換回藥包，事後偷偷送你一本基礎藥性抄本，你竟從此「通曉醫理」！',
          comprehension: 6,
          morality: 10,
          addTags: ['通曉醫理'],
        }),
      },
      {
        id: 'expose_for_reward',
        label: '等鄰居付完錢走出門再攔下揭穿，逼掌櫃私下奉銀息事寧人',
        hint: '救了人又抓準把柄，心思老辣深沉',
        resolve: () => ({
          text: '掌櫃生怕名聲掃地連忙塞給你四十兩封口銀並重配良藥，你小小年紀已顯露「深沉城府」。',
          silver: 40,
          comprehension: 6,
          morality: -8,
          addTags: ['深沉城府'],
        }),
      },
      {
        id: 'tell_neighbor_directly',
        label: '不理學徒死活，當場大聲喝止鄰居別吃那包毒藥',
        hint: '直腸直肚，贏得街坊信賴',
        resolve: () => ({
          text: '鄰居驚出一身冷汗連聲道謝，雖令學徒遭掌櫃嚴責，眾街坊皆佩服你敢講真話！',
          fame: 8,
          morality: 6,
          addTags: ['俠義肝膽'],
        }),
      },
      {
        id: 'faint_at_blood',
        label: '瞥見後院殺雞取血配藥，當場兩眼一翻暈倒在地！',
        hint: '極度暈血，從此專研滴血不見的點穴醫道',
        resolve: () => ({
          text: '你一見血就腿軟昏迷，醒來後痛定思痛只學不見血的隔衣點穴與溫和藥理，竟同時得了「極度暈血」與「通曉醫理」！',
          skills: { qimen: 6 },
          unlockMartial: true,
          addTags: ['極度暈血', '通曉醫理'],
        }),
      },
    ],
  },
  {
    id: 'child_moral_woodshop_fire',
    title: '木坊暗火',
    weight: 18,
    conditions: {
      minAge: 12,
      maxAge: 16,
      once: true,
    },
    description:
      '深夜鎮上老木匠坊失火，濃煙滾滾！老木匠被倒塌木架壓住腳踝動彈不得，旁邊卻正是他耗盡半生心血雕成、價值百兩的紫檀機關盒。',
    options: [
      {
        id: 'lift_beam_force',
        label: '咬牙衝進火場拼盡全身力氣硬扛起沉重木樑拖出老人！',
        hint: '極耗氣力，激發出驚人筋骨潛力',
        resolve: () => ({
          text: '你在濃煙裡爆發出連大人都驚呆的氣力扛開橫樑救出老木匠，自此練出一身「天生蠻力」！',
          health: -5,
          morality: 10,
          fame: 8,
          addTags: ['天生蠻力'],
        }),
      },
      {
        id: 'pry_with_lever',
        label: '冷靜用長木棍借槓桿撬開木架，順手連機關盒一併救出！',
        hint: '急智巧力兼備，獲老木匠傾囊相授',
        isDefault: true,
        resolve: () => ({
          text: '你三兩下用巧勁撬起木架保住老人與紫檀機關盒！老木匠大喜收你學藝半年，令你「心靈手巧」！',
          comprehension: 6,
          skills: { qimen: 5 },
          unlockMartial: true,
          addTags: ['心靈手巧'],
        }),
      },
      {
        id: 'grab_box_call_help',
        label: '先敲鑼喊醒整條街壯漢救人，自己衝進去把紫檀機關盒搶出來',
        hint: '分工務實，既救人亦保住奇寶線索',
        resolve: () => ({
          text: '街坊聞鑼迅速救出老木匠，老人見心血未毀感動落淚，贈你三十兩酬金與機關巧鎖圖紙。',
          silver: 30,
          fortune: 6,
          addTags: ['財緣亨通'],
        }),
      },
      {
        id: 'sweaty_palm_axe',
        label: '抓起消防斧劈鎖時緊張到掌心狂冒冷汗，斧頭竟脫手飛出去！',
        hint: '手滑到離譜，卻歪打正著飛刃破鎖',
        resolve: () => ({
          text: '斧頭從你濕透的掌心一滑竟化作旋風飛斧精準劈開大鎖救出老人！大家驚為天人，只有你知道自己其實是「手汗如泉」！',
          skills: { sword: 6, qimen: 5 },
          unlockMartial: true,
          addTags: ['手汗如泉'],
        }),
      },
    ],
  },
];
