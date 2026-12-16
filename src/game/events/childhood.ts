import { randInt } from '../eventRunner';
import type { MainEventDef } from '../types';

// 1–10 歲童年「心性抉擇事件」（每世於 1–10 歲期間至少觸發 1–3 次）
// 拒絕「好人 vs 壞人」臉譜化二分：每個選項都有現實代價與內心掙扎，並留下長遠心性印記！
export const CHILDHOOD_MORALITY_EVENTS: MainEventDef[] = [
  {
    id: 'child_moral_injured_fox',
    title: '寒冬白狐',
    weight: 20,
    conditions: {
      minAge: 4,
      maxAge: 10,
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
      minAge: 4,
      maxAge: 10,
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
      minAge: 4,
      maxAge: 10,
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
      minAge: 5,
      maxAge: 10,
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
      minAge: 4,
      maxAge: 10,
      once: true,
    },
    description:
      '一名衣衫襤褸的遊方道人經過村口，笑瞇瞇摸了摸你的頭頂，說要送你一樣見面禮：一卷晦澀古怪的殘缺棋譜，或一顆苦澀乾癟的不知名野果。',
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
      minAge: 4,
      maxAge: 10,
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
      minAge: 5,
      maxAge: 10,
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
    weight: 20,
    conditions: {
      minAge: 4,
      maxAge: 10,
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
    weight: 20,
    conditions: {
      minAge: 5,
      maxAge: 10,
      once: true,
    },
    description:
      '鎮上富家少爺寫不出私塾先生佈置的長篇策論，私下塞來二十兩銀子求你連夜替他代筆——這筆錢能幫家裡還清舊債，但一旦被先生查出兩人皆會受責。',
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
    weight: 20,
    conditions: {
      minAge: 4,
      maxAge: 10,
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
    weight: 20,
    conditions: {
      minAge: 5,
      maxAge: 10,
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
