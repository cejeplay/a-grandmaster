import { pickFreshText, randInt } from '../eventRunner';
import { TAG_POOLS } from '../tagPools';
import type { MainEventDef, MinorEventDef } from '../types';

// 五門武功「80+ 化境」與「100 滿級絕巔」專屬里程碑事件
// 每一門達 80+ 皆可選擇正統宗師印記，或「絕學歪用」趣味印記；
// 集齊多枚武學／趣味印記後，會觸發共振插曲與意想不到的搞笑結局路線！
export const SKILL_MILESTONE_MAIN_EVENTS: MainEventDef[] = [
  // ==================== 80+ 門檻（五門化境） ====================
  {
    id: 'ms_neigong_80',
    title: '寒潭坐忘・氣貫丹田',
    weight: 26,
    conditions: {
      minAge: 22,
      minSkills: { neigong: 80 },
      once: true,
    },
    description:
      '你內功已達化境，舉手投足間丹田如爐火常暖。冬日大雪封山，你在冰封寒潭畔打坐，竟見周身白氣蒸騰，連身旁茶壺都被你掌心餘溫煮得滾沸作響。',
    options: [
      {
        id: 'neigong_80_orthodox',
        label: '沉心破冰潛潭，凝鍊「先天真元」',
        hint: '大幅強健體魄、祛除暗傷並獲「先天真元」',
        resolve: () => ({
          text: '你於冰潭水底閉氣吐納半日，丹田真氣由剛轉柔、生生不息，練成罕見的「先天真元」！',
          health: 20,
          skills: { neigong: 6, qinggong: 4 },
          fame: 14,
          removeTags: ['暗傷纏身'],
          addTags: ['先天真元'],
        }),
      },
      {
        id: 'neigong_80_fun',
        label: '順手以內力溫茶烘栗，邀路過獵戶圍爐取暖',
        hint: '輕鬆愜意，或得意外雅號與好人緣',
        isDefault: true,
        resolve: () => ({
          text: '你哈哈一笑，乾脆盤腿用純陽內力替路過雪客隔空溫酒泡茶，茶香竟比炭火慢熬還醇厚！附近鄉民從此戲稱你為「爐火茶仙」。',
          health: 12,
          silver: 80,
          morality: 8,
          addTags: ['爐火茶仙'],
        }),
      },
      {
        id: 'neigong_80_clinic',
        label: '趁雪封山路入村行醫，以純陽內息替凍傷老幼驅寒活血',
        hint: '略耗真氣，換取極高仁德、名望與謝禮',
        resolve: () => ({
          text: '你冒雪挨家替受凍的孤老與孩童推宮過血，掌心暖流所過之處寒毒盡散，全村百姓焚香感念，十里八鄉盛讚你的仁心。',
          health: -4,
          skills: { neigong: 4 },
          morality: 14,
          fame: 14,
          silver: 70,
        }),
      },
      {
        id: 'neigong_80_wine_gourd',
        label: '汲取寒潭冰泉注滿白玉酒壺，以九轉真氣催釀「寒潭仙醪」',
        hint: '白玉酒壺與化境內息相合，冰火交濟洗鍊氣海',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('白玉酒壺'),
        resolve: () => ({
          text: '你將冰潭底層寒泉盛入白玉酒壺，以化境純陽真氣隔空催熟半夜，壺中竟自生奇香！淺酌三口，冰火真元瞬間貫通任督，暗傷盡消、丹田凝成「先天真元」！',
          health: 24,
          skills: { neigong: 9, palm: 4 },
          fortune: 6,
          fame: 16,
          removeTags: ['暗傷纏身'],
          addTags: ['先天真元'],
        }),
      },
    ],
  },
  {
    id: 'ms_palm_80',
    title: '百石震嶽・掌勢圓融',
    weight: 26,
    conditions: {
      minAge: 22,
      minSkills: { palm: 80 },
      once: true,
    },
    description:
      '你拳掌修為已入化境，山洪衝垮官道巨岩擋住去路，幾十名壯漢拿鐵撬都推不動分毫；旁邊麵攤老闆正發愁趕不及揉完百斤壽麵。',
    options: [
      {
        id: 'palm_80_orthodox',
        label: '凝神運勁，連拍九掌震碎萬斤巨岩開通官道',
        hint: '威震四方，獲「開山掌聖」之名',
        resolve: () => ({
          text: '你沉氣蓄勁連出九記排雲重掌，巨岩應聲龜裂崩碎成滿地碎石！過往商旅無不驚呼神人，自此尊你為「開山掌聖」！',
          health: -5,
          skills: { palm: 6, neigong: 4 },
          fame: 20,
          morality: 10,
          addTags: ['開山掌聖'],
        }),
      },
      {
        id: 'palm_80_fun',
        label: '先幫麵攤老闆用剛柔掌勁三息揉好百斤麵糰！',
        hint: '大顯奇技，順便飽餐一頓兼得外快',
        isDefault: true,
        resolve: () => ({
          text: '你將絕世柔掌化作拍打揉推，百斤麵糰眨眼筋道爽滑、香氣撲鼻！老闆大喜拜師學揉麵，十里八鄉從此盛傳你是「神力灶王」。',
          health: 8,
          silver: 140,
          morality: 6,
          addTags: ['神力灶王'],
        }),
      },
      {
        id: 'palm_80_bridge',
        label: '以綿密巧勁挪移巨岩落入溪壑，借山勢架成一座免遭洪沖的石橋',
        hint: '剛中帶巧，兼增悟性、仁德與往來商隊謝銀',
        resolve: () => ({
          text: '你未曾硬震碎石，而是以柔勁託舉推轉，硬生生將萬斤巨岩嵌進溪谷兩岸作橋墩！往來商旅無不稱奇，湊出一袋酬銀相贈。',
          skills: { palm: 5, qimen: 3 },
          comprehension: 5,
          morality: 12,
          silver: 110,
          fame: 12,
        }),
      },
    ],
  },
  {
    id: 'ms_sword_80',
    title: '竹葉飛花・無劍之思',
    weight: 26,
    conditions: {
      minAge: 22,
      minSkills: { sword: 80 },
      once: true,
    },
    description:
      '你劍法已入登堂入室之境，立於秋風竹林間隨手折下一枝枯竹，竟覺萬物皆有破綻可循、處處皆能運劍。',
    options: [
      {
        id: 'sword_80_orthodox',
        label: '棄鐵執竹，靜悟「無劍之心」的至高劍理',
        hint: '劍道更上層樓，獲「無劍之心」印記',
        resolve: () => ({
          text: '你以枯竹對抗滿林秋風，竹葉未傷一片而風勢盡在掌握，終悟萬物為劍的「無劍之心」！',
          skills: { sword: 6, qinggong: 4 },
          comprehension: 5,
          fame: 18,
          addTags: ['無劍之心'],
        }),
      },
      {
        id: 'sword_80_fun',
        label: '興致大起，以劍氣在整片青竹上精雕百鳥朝鳳圖',
        hint: '化殺伐為雅趣，或吸引達官文士爭購',
        isDefault: true,
        resolve: () => ({
          text: '你凌空揮灑劍氣，轉眼將數十根青竹雕成栩栩如生的百鳥圖，引來江南畫商出重金搶購，戲封你為「劍雕奇人」！',
          silver: 260,
          fame: 10,
          comprehension: 3,
          addTags: ['劍雕奇人'],
        }),
      },
      {
        id: 'sword_80_teach_youth',
        label: '喚來林邊採藥少年，以枯竹劃地傳其三式防身護命竹劍',
        hint: '廣結善緣，增仁德、機緣與名望',
        resolve: () => ({
          text: '你見少年資質純善，便削竹示範三式守身劍招。少年磕頭拜謝而去，數年後林間盜匪再不敢欺壓採藥鄉民。',
          skills: { sword: 4 },
          morality: 14,
          fame: 14,
          fortune: 5,
        }),
      },
      {
        id: 'sword_80_black_iron',
        label: '拔出玄鐵名劍於秋風竹海揮舞，以至重神兵駕馭至輕風勢',
        hint: '玄鐵名劍共鳴秋風，重劍輕鋒兩境合參',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('玄鐵名劍') || s.tags.includes('玄鐵名劍'),
        resolve: () => ({
          text: '你單手提著沉雄玄鐵名劍慢刺疾收，數十斤重劍在秋風中竟輕如枯竹、未折一葉而劍鳴響徹山谷！重劍與無劍兩層劍理豁然貫通！',
          skills: { sword: 10, neigong: 5 },
          comprehension: 6,
          fame: 22,
          addTags: ['無劍之心'],
        }),
      },
    ],
  },
  {
    id: 'ms_qinggong_80',
    title: '踏浪渡江・身輕如燕',
    weight: 26,
    conditions: {
      minAge: 20,
      minSkills: { qinggong: 80 },
      once: true,
    },
    description:
      '大江風急渡船停航，對岸卻有急病家書與一籠剛出籠的蟹粉湯包急等過江。你望著三里江面隨浪起伏的浮木，足底真氣隱隱蠢動。',
    options: [
      {
        id: 'qinggong_80_orthodox',
        label: '足點浮木凌波飛渡三里大江，驚動兩岸群雄',
        hint: '輕功名動天下，獲「御風行者」印記',
        resolve: () => ({
          text: '你衣袂飄飄踏浪疾行，腳尖輕點江面漂木如履平地，瞬息渡江三里！兩岸武人瞠目結舌，尊你為「御風行者」！',
          skills: { qinggong: 6, neigong: 4 },
          fame: 20,
          addTags: ['御風行者'],
        }),
      },
      {
        id: 'qinggong_80_fun',
        label: '一手拎急信、一手穩托湯包飛渡過江賺筆跑腿銀！',
        hint: '既救急又發財，創出別開生面的江湖外號',
        isDefault: true,
        resolve: () => ({
          text: '你飛渡大江後交出的湯包竟連一滴湯汁都沒灑、還燙嘴得很！富商狂喜砸下重賞，從此三省急件都指名要找「江湖飛毛腿」！',
          silver: 320,
          fame: 12,
          fortune: 4,
          addTags: ['江湖飛毛腿'],
        }),
      },
      {
        id: 'qinggong_80_rope_ferry',
        label: '腰繫渡口粗麻索踏浪過江，替受困兩岸的鄉民架起救命溜索',
        hint: '略耗氣血，大增仁德與名望',
        resolve: () => ({
          text: '你背負沉重麻索迎浪疾躍，將溜索牢牢栓在對岸巨松上，讓受困三日的醫藥與糧袋順利過江，兩岸百姓齊聲稱頌。',
          health: -5,
          skills: { qinggong: 5, palm: 3 },
          morality: 16,
          fame: 16,
          silver: 60,
        }),
      },
    ],
  },
  {
    id: 'ms_qimen_80',
    title: '墨斗天機・萬象機巧',
    weight: 26,
    conditions: {
      minAge: 20,
      minSkills: { qimen: 80 },
      once: true,
    },
    description:
      '你奇門、暗器與機關造詣已冠絕當世，山谷裡堆滿你收集的精銅齒輪、紫竹與星圖木塊，正適合打造一件驚動世人的傑作。',
    options: [
      {
        id: 'qimen_80_orthodox',
        label: '依八卦星象佈成「九宮迷陣」，連退數幫前來試探的豪強',
        hint: '揚威奇門正道，獲「奇門宗師」印記',
        resolve: () => ({
          text: '幾名自負高明的高手闖入你的石陣轉了三天三夜出不來，只得高喊認輸。從此江湖公認你為當世「奇門宗師」！',
          skills: { qimen: 6 },
          comprehension: 6,
          fame: 20,
          addTags: ['奇門宗師'],
        }),
      },
      {
        id: 'qimen_80_fun',
        label: '造出會自動掃地、扇風兼遞茶水的木人傀儡！',
        hint: '把絕世機關術用來偷懶享福，妙趣橫生',
        isDefault: true,
        resolve: () => ({
          text: '你花了十日造出一對會端茶倒水、拍蚊子兼打節拍唱小曲的巧木傀儡，鄰里小孩天天圍觀喝彩，稱你為「巧木戲師」！',
          health: 10,
          silver: 200,
          comprehension: 4,
          addTags: ['巧木戲師'],
        }),
      },
      {
        id: 'qimen_80_waterwheel',
        label: '將精銅齒輪與紫竹改造成省力水車與織機，贈予山谷農戶',
        hint: '以巧技利民，收穫仁德、名望與商坊酬金',
        resolve: () => ({
          text: '你把原可布陣傷人的機關改造成借溪流自轉的灌溉水車與省力紡機，山谷秋收翻倍，布莊東家亦重金買下圖樣。',
          skills: { qimen: 5 },
          morality: 14,
          silver: 240,
          fame: 14,
        }),
      },
    ],
  },

  // ==================== 100+ 破百封神（可選即刻落幕，或賭命誓衝 200 破界！） ====================
  {
    id: 'ms_neigong_100',
    title: '內功破百・丹田化海',
    weight: 40,
    conditions: {
      minAge: 22,
      minSkills: { neigong: 101 },
      minTracks: { martial: 2 },
      once: true,
    },
    description:
      '你內功衝破百關，百脈歸一化作無窮氣海，吐納之間竟與天地節律共振。前輩皆言百關已是人間絕頂，唯有少數狂人敢繼續問鼎傳說中的二百破界之境。',
    options: [
      {
        id: 'end_neigong_100',
        label: '順勢收功歸元，靜享丹田化海的無上清境',
        hint: '固守百關絕頂，名動武林',
        resolve: (s) => ({
          text: '你丹田化海、百毒不侵、諸疾不生，江湖尊為百年罕見的「先天真仙」！',
          setEnding: {
            id: 'ending_neigong_100',
            title: '先天真仙',
            epitaph: `${s.character.name}於 ${s.age} 歲內功破百、丹田化海，成為武林百年難遇的先天真仙。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'push_neigong_200',
        label: '不甘止步於百！破開桎梏誓衝傳說中的二百極境！',
        hint: '獲「不老氣海」大幅延壽，並大幅加速內功突破',
        isDefault: true,
        resolve: () => ({
          text: '你長嘯一聲打破百關桎梏，煉就「不老氣海」，誓要以凡人之軀踏足傳說中的二百破界！',
          health: 26,
          fame: 18,
          removeTags: ['暗傷纏身', '早產弱質'],
          addTags: ['不老氣海'],
          addFlags: ['pursue_200_neigong'],
        }),
      },
      {
        id: 'share_neigong_100',
        label: '開壇授法三載，分出三成真氣替寒門病弱弟子洗髓伐毛',
        hint: '微損氣血，換取極高仁德、名望與厚謝束脩',
        resolve: () => ({
          text: '你將丹田化海的心法拆解成淺顯吐納訣，親手替數十名身負舊疾的寒門子弟疏通經脈，雖耗去些許元氣，天下醫武兩道無不敬仰。',
          health: -8,
          skills: { neigong: 5 },
          morality: 22,
          fame: 24,
          silver: 300,
          addTags: ['先天真元'],
        }),
      },
    ],
  },
  {
    id: 'ms_palm_100',
    title: '拳掌破百・一拳斷瀑',
    weight: 40,
    conditions: {
      minAge: 22,
      minSkills: { palm: 101 },
      minTracks: { martial: 2 },
      once: true,
    },
    description:
      '你拳掌突破百關，晨起對空谷揮出一記空掌，十丈外瀑布竟被罡風截斷三息！遠處觀戰豪客無不駭然屏息。',
    options: [
      {
        id: 'end_palm_100',
        label: '收拳立勢，接下四海拳家遞來的宗師拜帖',
        hint: '威震拳壇，受萬人共尊',
        resolve: (s) => ({
          text: '一拳斷瀑震驚九州，天下拳腳門派無不拜服，共奉你為古今「破空拳聖」！',
          setEnding: {
            id: 'ending_palm_100',
            title: '破空拳聖',
            epitaph: `${s.character.name}於 ${s.age} 歲拳掌破百、一拳斷瀑，成為天下武林共尊的破空拳聖。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'push_palm_200',
        label: '區區斷瀑算什麼！獨入深山繼續衝擊二百大關！',
        hint: '獲「破空拳神」印記，並大幅加速拳掌精進',
        isDefault: true,
        resolve: () => ({
          text: '你甩開滿堂賀客獨入深山擊石問拳，獲號「破空拳神」，直指傳說中的二百破界之境！',
          health: 10,
          fame: 18,
          addTags: ['破空拳神'],
          addFlags: ['pursue_200_palm'],
        }),
      },
      {
        id: 'carve_palm_100',
        label: '於斷瀑峭壁留下九道掌印圖譜，供天下無門寒士免費參悟',
        hint: '薪火傳世，大增仁德、名望與悟性',
        resolve: () => ({
          text: '你在瀑布青壁上拍出深淺不一的九道掌印，暗藏發力與吐納法門。從此百年間無數無師自通的拳客前來臨摹，皆感念你無私傳藝之德。',
          skills: { palm: 5 },
          comprehension: 6,
          morality: 20,
          fame: 24,
        }),
      },
    ],
  },
  {
    id: 'ms_sword_100',
    title: '劍法破百・一指開雲',
    weight: 40,
    conditions: {
      minAge: 22,
      minSkills: { sword: 101 },
      minTracks: { martial: 2 },
      once: true,
    },
    description:
      '你劍道衝破百關，孤峰並指凌空一劃，雲海竟隨劍意裂開一線天光！天地之間彷彿再無一物不可為劍。',
    options: [
      {
        id: 'end_sword_100',
        label: '棄鐵擲劍入谷，靜立孤峰悟透無劍之理',
        hint: '劍道大成，垂範後世',
        resolve: (s) => ({
          text: '你一指開雲後擲劍入谷，從此天下劍客談及劍道極致，無不仰望「無劍之聖」之名！',
          setEnding: {
            id: 'ending_sword_100',
            title: '無劍之聖',
            epitaph: `${s.character.name}於 ${s.age} 歲劍法破百、一指分雲，成為後世劍客仰望百年的無劍之聖。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'push_sword_200',
        label: '劍道無涯！不封劍、誓要衝破二百極境！',
        hint: '獲「劍道絕巔」印記，並大幅加速劍法突破',
        isDefault: true,
        resolve: () => ({
          text: '你望著漫天星河微哂：「百關不過起點。」自此劍意愈發凌厲，直指二百破界！',
          comprehension: 6,
          fame: 18,
          addTags: ['劍道絕巔'],
          addFlags: ['pursue_200_sword'],
        }),
      },
      {
        id: 'donate_sword_100',
        label: '將平生劍訣手書封入孤峰石匣留贈後學，自己卸劍買酒雲遊',
        hint: '不執勝負，大增氣血、悟性與仁德名望',
        resolve: () => ({
          text: '你於孤峰亭中寫完三卷劍理手札封入石匣，只留一紙「後來者取之」便飄然下山沽酒，心境空明而氣血更充盈。',
          health: 14,
          skills: { sword: 4 },
          comprehension: 8,
          morality: 16,
          fame: 20,
        }),
      },
    ],
  },
  {
    id: 'ms_qinggong_100',
    title: '輕功破百・朝南暮北',
    weight: 40,
    conditions: {
      minAge: 22,
      minSkills: { qinggong: 101 },
      minTracks: { martial: 2 },
      once: true,
    },
    description:
      '你輕功突破百關，清晨尚在江南茶樓飲茶，日落前已現身塞北點烤羊！兩地說書人爭論得面紅耳赤，誰都不信這是凡人腳力。',
    options: [
      {
        id: 'end_qinggong_100',
        label: '一嘯掠過長街，任由江湖人傳頌這段行跡神話',
        hint: '身法天下無雙，無人可追',
        resolve: (s) => ({
          text: '自此無人圍得住你、亦無人追得上你，整個江湖只留下「縮地神行」的飄逸傳說！',
          setEnding: {
            id: 'ending_qinggong_100',
            title: '縮地神行',
            epitaph: `${s.character.name}於 ${s.age} 歲輕功破百、朝南暮北，成就舉世無雙的縮地神行傳說。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'push_qinggong_200',
        label: '尚能更快！誓要練到踏雲凌空的二百破界！',
        hint: '獲「縮地神行」印記，並大幅加速輕功突破',
        isDefault: true,
        resolve: () => ({
          text: '你足尖點風掠過江面，決心向傳說中一步百里的二百破界身法發起衝刺！',
          fortune: 6,
          fame: 16,
          addTags: ['縮地神行'],
          addFlags: ['pursue_200_qinggong'],
        }),
      },
      {
        id: 'courier_qinggong_100',
        label: '與南北藥堂商幫訂下「千里急遞之約」，專送救命奇藥與加急密信',
        hint: '以腳力生財兼濟世，獲豐厚銀兩與機緣',
        resolve: () => ({
          text: '你與南北各大藥坊約定凡遇急症絕藥必千里馳援，順道替商幫遞送高價密函，數月便積下滿囊銀票，沿途更常遇奇人異事。',
          silver: 520,
          fortune: 8,
          skills: { qinggong: 5 },
          morality: 10,
          fame: 14,
        }),
      },
    ],
  },
  {
    id: 'ms_qimen_100',
    title: '奇門破百・萬象成局',
    weight: 40,
    conditions: {
      minAge: 22,
      minSkills: { qimen: 101 },
      minTracks: { craft: 2 },
      once: true,
    },
    description:
      '你奇門、點穴與機關陣數突破百關，眼中山川城郭與人心動向皆如掌中棋盤般條分縷析。',
    options: [
      {
        id: 'end_qimen_100',
        label: '提筆將百家機關陣數與點穴奧義整理成卷傳世',
        hint: '開創奇門一代高峰',
        resolve: (s) => ({
          text: '你留下百卷機關陣數與點穴奇經，世人嘆服你算盡天地之機，尊為「天機算聖」！',
          setEnding: {
            id: 'ending_qimen_100',
            title: '天機算聖',
            epitaph: `${s.character.name}於 ${s.age} 歲奇門破百、萬象成局，被後世奇門百家共尊為天機算聖。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'push_qimen_200',
        label: '再窺天道！繼續推演二百破界鬼神機巧！',
        hint: '獲「天機算盡」印記，並大幅加速奇門突破',
        isDefault: true,
        resolve: () => ({
          text: '你雙目炯炯收起算籌，決意衝擊前無古人的二百奇門破界之境！',
          comprehension: 8,
          silver: 250,
          addTags: ['天機算盡'],
          addFlags: ['pursue_200_qimen'],
        }),
      },
      {
        id: 'teach_qimen_100',
        label: '遍訪市井挑選三名落魄巧匠收徒，將鎖鑰陣數與針灸點穴傾囊相授',
        hint: '奇巧薪傳，增仁德、名望、悟性與束脩銀',
        resolve: () => ({
          text: '你摒棄門戶之見，將三名出身寒微的木匠與藥徒收歸門下細心調教，數年後三人皆成名動一方的機關大家，歲歲奉銀問安。',
          morality: 18,
          fame: 20,
          comprehension: 7,
          silver: 240,
          skills: { qimen: 4 },
        }),
      },
    ],
  },

  // ==================== 200+ 破界神話成就 ====================
  {
    id: 'ms_neigong_200',
    title: '內功破二百・氣御山河',
    weight: 60,
    conditions: {
      minAge: 26,
      minSkills: { neigong: 200 },
      once: true,
    },
    description:
      '你內功竟史無前例地突破二百大關！周身氣機與山河天地融為一體，白髮轉青、連雷雨雲霧皆隨你一呼一吸起伏！',
    options: [
      {
        id: 'end_neigong_200',
        label: '張臂納盡天地靈氣，踏出凡俗生老枷鎖',
        hint: '破界證道，踏入前無古人的氣海極境',
        isDefault: true,
        resolve: (s) => ({
          text: '你踏出凡胎極限，成為武林史上從未有過記載的「長生武神」！',
          setEnding: {
            id: 'ending_neigong_200',
            title: '長生武神',
            epitaph: `${s.character.name}於 ${s.age} 歲內功突破二百破界之境，掙脫凡俗生老枷鎖，史稱長生武神。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'stay_mortal_neigong',
        label: '收斂神光留於人間，繼續看遍紅塵歲月',
        hint: '斂氣歸凡，大補氣血與盛名續走人間',
        resolve: () => ({
          text: '你把翻湧如海的先天真元盡數斂回丹田，笑著繼續留在人間走完這段歲月。',
          health: 40,
          fame: 20,
        }),
      },
      {
        id: 'heal_realm_neigong_200',
        label: '散放先天靈息化作甘露藥霧，替百里疫村蕩除沉痾後再續紅塵',
        hint: '以無上真元澤被蒼生，大增仁德、名望與機緣',
        resolve: () => ({
          text: '你登高吐納一夜，清冽靈息隨山風飄入百里村鎮，纏綿半年的時疫竟奇蹟般盡數平息，萬民焚香拜謝而你已悄悄下山。',
          health: 16,
          morality: 28,
          fame: 28,
          fortune: 10,
        }),
      },
    ],
  },
  {
    id: 'ms_palm_200',
    title: '拳掌破二百・徒手撼嶽',
    weight: 60,
    conditions: {
      minAge: 26,
      minSkills: { palm: 200 },
      once: true,
    },
    description:
      '你拳掌修為突破二百大關！舉手一拳轟向荒嶺絕壁，整座石峰竟轟然塌裂出百丈通途，天下習武之人無不震撼！',
    options: [
      {
        id: 'end_palm_200',
        label: '立於崩裂石峰之前，正式開創千年拳道祖庭',
        hint: '開山立祖，名留武林拳道史冊',
        isDefault: true,
        resolve: (s) => ({
          text: '你一拳開山立祖，從此天下拳掌源流盡出你門下，後世共尊為「碎山拳祖」！',
          setEnding: {
            id: 'ending_palm_200',
            title: '碎山拳祖',
            epitaph: `${s.character.name}於 ${s.age} 歲拳掌破二百、徒手碎山，開創千年拳道祖庭，史稱碎山拳祖。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'stay_mortal_palm',
        label: '收拳一笑，繼續在紅塵尋覓對手',
        hint: '不戀祖庭虛名，補益氣血與威名續行江湖',
        resolve: () => ({
          text: '你拍去指關節石粉，決定趁著餘生再多走幾處天下名山。',
          health: 20,
          fame: 25,
        }),
      },
      {
        id: 'open_pass_palm_200',
        label: '順手震平碎裂山石開鑿百丈官道，造福商旅並留下無名拳碑',
        hint: '一拳開路惠及四方，大增仁德、名望與商旅厚謝銀',
        resolve: () => ({
          text: '你趁興又出十餘記平推暗勁，將險峻亂石推成平坦通衢！南北商幫從此省去百里繞路之苦，集資奉上重謝並立碑銘恩。',
          health: 12,
          morality: 24,
          fame: 26,
          silver: 520,
        }),
      },
    ],
  },
  {
    id: 'ms_sword_200',
    title: '劍法破二百・十里劍鳴',
    weight: 60,
    conditions: {
      minAge: 26,
      minSkills: { sword: 200 },
      once: true,
    },
    description:
      '你劍法竟突破二百破界神境！一念初動，方圓十里武人腰間長劍竟齊齊嗡鳴出鞘、向你所在方向低垂致敬！',
    options: [
      {
        id: 'end_sword_200',
        label: '負手任由十里百劍朝拜，令劍意貫穿九霄',
        hint: '登臨劍道絕巔，萬兵臣服留名千古',
        isDefault: true,
        resolve: (s) => ({
          text: '十里百兵齊鳴朝拜之景載入武林史冊，天下劍道共仰「萬劍朝宗」！',
          setEnding: {
            id: 'ending_sword_200',
            title: '萬劍朝宗',
            epitaph: `${s.character.name}於 ${s.age} 歲劍法突破二百，一念引動十里百劍齊鳴朝拜，成就「萬劍朝宗」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'stay_mortal_sword',
        label: '壓下劍鳴，繼續留於人間逍遙遊歷',
        hint: '收劍入鞘，補血增名續賞紅塵美酒',
        resolve: () => ({
          text: '你輕揮衣袖平息十里劍鳴，笑稱人間美酒尚未飲盡，飄然下山。',
          health: 20,
          fame: 25,
        }),
      },
      {
        id: 'enlighten_swords_200',
        label: '借十里劍鳴餘韻指點山下各派年輕劍客三招，破去眾人多年瓶頸',
        hint: '點撥後學，大增名望、仁德、悟性與謝禮',
        resolve: () => ({
          text: '你於山腳石坪凌空劃出三道劍意弧光，觀摩的百餘名年輕劍客頓如醍醐灌頂，日後皆成各派中流砥柱。',
          comprehension: 10,
          morality: 22,
          fame: 30,
          silver: 320,
        }),
      },
    ],
  },
  {
    id: 'ms_qinggong_200',
    title: '輕功破二百・東海踏雲',
    weight: 60,
    conditions: {
      minAge: 26,
      minSkills: { qinggong: 200 },
      once: true,
    },
    description:
      '你輕功突破二百極境！立於東海之濱一步踏出，竟真如古籍傳說般足踏白雲、御風凌空十餘丈而不墜！',
    options: [
      {
        id: 'end_qinggong_200',
        label: '乘風踏雲直上九天雲海，俯瞰九州山河',
        hint: '御風而行，化作武林傳頌千載的奇譚',
        isDefault: true,
        resolve: (s) => ({
          text: '你在萬眾仰望中足踏清風掠過東海雲海，從此化作武林奇譚「踏雲飛仙」！',
          setEnding: {
            id: 'ending_qinggong_200',
            title: '踏雲飛仙',
            epitaph: `${s.character.name}於 ${s.age} 歲輕功破二百，東海踏雲凌空而去，留下武林史上最神奇的「踏雲飛仙」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'stay_mortal_qinggong',
        label: '飄然落回岸邊，先逛完人間再說',
        hint: '逍遙落凡，增進氣血與福緣再遊四海',
        resolve: () => ({
          text: '你輕飄飄落回漁村碼頭買了碗魚湯喝，把萬眾驚呼全當耳邊風。',
          health: 20,
          fortune: 10,
        }),
      },
      {
        id: 'chart_seas_qinggong_200',
        label: '踏雲掠過東海三座暗礁荒島，繪下航圖贈予漁民並順手採回海珍',
        hint: '澤惠漁鄉，兼獲銀兩、仁德、機緣與悟性',
        resolve: () => ({
          text: '你半日之內踏雲踏遍東海百里礁群，將暗流航道細細畫給沿海船戶，順手從無人珊瑚島採回幾顆碩大東珠，賣得一筆厚銀。',
          morality: 20,
          silver: 480,
          fortune: 12,
          comprehension: 6,
        }),
      },
    ],
  },
  {
    id: 'ms_qimen_200',
    title: '奇門破二百・天地為局',
    weight: 60,
    conditions: {
      minAge: 26,
      minSkills: { qimen: 200 },
      once: true,
    },
    description:
      '你奇門造詣突破二百破界之境！隨手堆石成迷城、折枝化連弩、一眼算盡百年氣數，天下奇人異士無不屏息敬畏。',
    options: [
      {
        id: 'end_qimen_200',
        label: '以九州山川為棋盤，佈下守護百年的天地奇陣',
        hint: '以山河入局，留下百年奇門傳說',
        isDefault: true,
        resolve: (s) => ({
          text: '你佈下一座守護九州百年的奇門大陣後悄然拂袖，後世尊為「造化鬼神」！',
          setEnding: {
            id: 'ending_qimen_200',
            title: '造化鬼神',
            epitaph: `${s.character.name}於 ${s.age} 歲奇門破二百，點石成機、算透百年氣運，被世人敬為「造化鬼神」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'stay_mortal_qimen',
        label: '收起奇陣，繼續留於人間遊戲紅塵',
        hint: '留幾分未知之趣，增悟性與銀兩續遊人間',
        resolve: () => ({
          text: '你笑著踢散腳邊石陣，覺得算得太準反倒沒意思，留些未知慢慢玩。',
          comprehension: 10,
          silver: 400,
        }),
      },
      {
        id: 'seal_vault_qimen_200',
        label: '焚毀最險惡的殺陣機關圖，只將便民巧械分贈工匠行會造福四海',
        hint: '止殺留仁，大增仁德、名望與商行分紅',
        resolve: () => ({
          text: '你親手燒去足以毀城的絕命陣圖，只把農具、橋梁與醫針巧技傳予九州百工，工匠行會年年奉上厚銀分紅。',
          morality: 26,
          fame: 24,
          silver: 600,
          health: 10,
        }),
      },
    ],
  },

  // ==================== 搞笑／反轉武學印記共振結局鏈 ====================
  // 觸發條件：集齊 2 個以上趣味印記（MARTIAL_FUN），或集齊 2 個以上武學印記（MARTIAL_PEAK）且非苦大仇深魔頭！
  {
    id: 'end_fun_martial_act1',
    title: '絕學妙用・市井奇談',
    weight: 22,
    conditions: {
      minAge: 28,
      maxAge: 62,
      minMartial: 160,
      minMorality: -30,
      once: true,
      custom: (s) => {
        const funCount = TAG_POOLS.MARTIAL_FUN.filter((t) => s.tags.includes(t)).length;
        const peakCount = TAG_POOLS.MARTIAL_PEAK.filter((t) => s.tags.includes(t)).length;
        return funCount >= 2 || (funCount >= 1 && peakCount >= 1) || peakCount >= 3;
      },
    },
    description:
      '你身懷多項驚世武學絕技，卻不知怎的近來越來越愛拿它們解決日常瑣事——用內力蒸魚、以劍法雕蘿蔔花、拿輕功搶早市頭批鮮蝦，竟在坊間惹出一場轟動！',
    options: [
      {
        id: 'embrace_fun_way',
        label: '乾脆放開手腳，把絕世神功全拿來鑽研吃喝玩樂！',
        hint: '心情大快，或開闢一條前無古人的另類江湖路',
        resolve: () => ({
          text: '你大笑道「練武本為快活，整日打打殺殺作甚」，從此以宗師火候煮茶做菜、飛簷送信，全城百姓天天排長龍看你大顯身手！',
          health: 10,
          silver: 260,
          fame: 10,
          addFlags: ['chain_fun_martial_1'],
        }),
      },
      {
        id: 'open_charity_kitchen',
        label: '只將絕學奇技用於義診施粥，替街坊老弱解難而不收分文',
        hint: '化戲耍為仁舉，大增仁德、名望與氣血',
        isDefault: true,
        resolve: () => ({
          text: '你收斂胡鬧心思，只在寒冬街口支起大鍋以內力文火熬粥、飛身替孤老取藥，滿城百姓讚不絕口，正派掌門聞之亦肅然起敬。',
          morality: 14,
          fame: 12,
          health: 8,
        }),
      },
      {
        id: 'sell_secret_recipes',
        label: '將這些「宗師理家妙法」編成趣味圖冊賣斷給京城說書茶樓',
        hint: '趁熱撈一筆版稅銀，兼增悟性與茶樓名聲',
        resolve: () => ({
          text: '你提筆寫就《宗師下廚錄》，詳細記下三成內力蒸魚與劍氣片鴨心得，茶樓東家捧著銀票搶購版權，你數錢數到手軟。',
          silver: 340,
          comprehension: 5,
          fame: 8,
        }),
      },
    ],
  },
  {
    id: 'end_fun_martial_act2',
    title: '奇館轟動・御駕親臨',
    weight: 30,
    conditions: {
      requiresFlags: ['chain_fun_martial_1'],
      minFlagAgeGap: { flag: 'chain_fun_martial_1', years: 4 },
      once: true,
    },
    description:
      '你把絕學玩出花樣的名聲竟驚動了武林各大掌門與微服出巡的皇親貴冑！各路大人物紛紛登門，原以為要見一場驚天動地的武林切磋，結果卻被你端出的「內力文火茶」與「掌風手打麵」香得走不動道。',
    options: [
      {
        id: 'ending_martial_gourmet',
        label: '掛起「天下第一奇館」招牌，以宗師武學專心做吃喝茶樓！',
        hint: '從此笑傲市井煙火，成就另類傳奇',
        isDefault: true,
        resolve: (s) => ({
          text: '你把百年難遇的絕世武學全砸進了茶壺與鐵鍋裡——掌門排隊吃你一掌拍出的手打麵，微服天子親題「天下第一奇館」。沒人打得過掌櫃，所以也沒人敢吃霸王餐！',
          setEnding: {
            id: 'ending_fun_martial_gourmet',
            title: '絕學食神',
            epitaph: `${s.character.name}身負驚世武學卻偏愛人間煙火，於 ${s.age} 歲開起「天下第一奇館」，以絕頂功力煮茶揉麵，正邪群雄皆為一碗熱湯放下刀劍，成為武林史上最令人捧腹又嚮往的傳奇食神。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'ending_martial_trickster',
        label: '關掉鋪子浪跡九州，專做劫富濟貧兼送急件的「天下頭號怪客」！',
        hint: '神龍見首不見尾，把整個江湖當遊樂場',
        resolve: (s) => ({
          text: '你留下一封戲謔書信飄然離去，從此以神乎其技的身法與機關遊走四海——今夜偷換貪官的夜壺，明朝替老農百里送藥，氣得各大派追了二十年連你衣角都摸不著！',
          setEnding: {
            id: 'ending_fun_martial_trickster',
            title: '江湖活寶',
            epitaph: `${s.character.name}於 ${s.age} 歲憑滿身絕學與巧思化作江湖最難捉摸的頭號怪客，一生遊戲人間、戲耍權貴、暗助黎民，留下的段子比武功秘笈傳唱得還要久遠。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'host_grand_banquet_continue',
        label: '大擺三天流水奇宴請諸位掌門與貴客痛飲，隨後婉拒封號繼續雲遊',
        hint: '收盡各地賀禮與人情，繼續走遍四海尋味',
        resolve: () => ({
          text: '你以絕學做滿三日流水奇席，各派掌門與微服皇親吃得賓主盡歡、奉上滿箱謝銀與名帖；你背起包袱笑言天下還有百種山珍未嘗，瀟灑啟程！',
          silver: 480,
          health: 15,
          fame: 18,
          morality: 10,
        }),
      },
    ],
  },
];

// 武學里程碑印記共振插曲（清楚標示由印記共振觸發）
export const SKILL_MILESTONE_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_martial_marks_synergy',
    title: '武學印證',
    triggerLabel: '武學印記共振 (≥2)',
    weight: 16,
    conditions: {
      minTagsFrom: { pool: TAG_POOLS.MARTIAL_PEAK, count: 2 },
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你將體內已臻化境的多門絕學相互印證，舉重若輕間竟又補全了幾處細微破綻。',
        '月下獨演平生絕技，數門功夫融匯成勢，連院中落葉都隨氣機盤旋不落。',
      ]),
      skills: { neigong: 3, qinggong: 3 },
      fame: 6,
      health: 4,
    }),
  },
  {
    id: 'minor_playful_martial_life',
    title: '絕技戲市井',
    triggerLabel: '趣味武學印記',
    weight: 16,
    conditions: {
      minTagsFrom: { pool: TAG_POOLS.MARTIAL_FUN, count: 1 },
      cooldown: 7,
      maxTriggersPerLife: 2,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你在市集隨手露了一手「絕學幹雜活」，把整條街的茶客逗得前仰後合，順手賺了不少打賞銀。',
        '鄰家孩童纏著你表演奇技，你笑呵呵露了兩手，換來滿院歡聲笑語與兩籃新鮮果子。',
      ]),
      silver: randInt(40, 120),
      health: 5,
      morality: 4,
    }),
  },
];
