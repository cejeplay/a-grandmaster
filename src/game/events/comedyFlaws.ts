import { getTotalMartial } from '../attributes';
import { pickFreshText, randInt } from '../eventRunner';
import type { MainEventDef, MinorEventDef } from '../types';

// 10 個奇特缺陷印記之高階江湖成就與成年插曲（完全零劇透、需成年＋實質實力＋網狀歷練累積）
export const COMEDY_FLAW_ENDINGS: MainEventDef[] = [
  // 1. 奇異臭狐 → 生化武神
  {
    id: 'comedy_end_biochem_god',
    title: '運氣催味・十步無人立',
    weight: 38,
    conditions: {
      minAge: 24,
      requiresTags: ['奇異臭狐'],
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.skills.neigong >= 90 || s.skills.qimen >= 90,
    },
    description:
      '你多年苦惱於那股洗不掉的奇異體味，今日卻在魔教圍攻之下急中生智——全力催動九十餘層深厚內息與順風步法，雙袖猛然一展，一股無色無形的驚人氣浪瞬間籠罩方圓十丈！',
    options: [
      {
        id: 'unlock_biochem_god',
        label: '順風展開雙袖，借內力將氣味逼向四方圍敵！',
        hint: '不交一招，以出人意表之法破局',
        isDefault: true,
        resolve: (s) => ({
          text: '三百名魔教精銳連刀都來不及舉起便翻白眼倒地！自此正邪談及你的名字都先憋氣三秒，人稱「生化武神」！',
          fame: 24,
          setEnding: {
            id: 'ending_biochem_god',
            title: '生化武神',
            epitaph: `${s.character.name}身懷奇異臭狐卻於 ${s.age} 歲以絕世內功催發成清場奇技，一招未出熏倒群魔，留名「生化武神」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'buy_perfume',
        label: '太尷尬了！趕緊花五十兩買十斤檀香粉抹滿全身逃離現場',
        hint: '破財掩蓋氣味，默默撤退',
        resolve: (s) => ({
          text: '你紅著臉逃去香粉舖把整缸桂花香粉倒在身上，熏得連自己都打了十個噴嚏。',
          silver: -Math.min(s.silver, 50),
          skills: { neigong: 6 },
        }),
      },
      {
        id: 'seal_odor_pills',
        label: '將這股奇異氣息以藥理封入蠟丸製成「防身熏丸」，日後專治惡徒',
        hint: '化窘境為奇門巧器，大增奇門與悟性',
        resolve: () => ({
          text: '你咬牙閉關七日，將體味精華混入乾草藥壓成數十顆密封防身熏丸；雖然絕口不提配方，關鍵時刻拿來退敵倒比迷煙還靈！',
          skills: { qimen: 8, neigong: 4 },
          comprehension: 5,
        }),
      },
    ],
  },

  // 2. 絕世路癡 → 迷途仙蹤
  {
    id: 'comedy_end_lost_immortal',
    title: '走錯十萬里・誤入秘谷',
    weight: 38,
    conditions: {
      minAge: 24,
      requiresTags: ['絕世路癡'],
      minTracks: { whimsy: 1 },
      once: true,
      custom: (s) => s.skills.qinggong >= 80 || s.fortune >= 85,
    },
    description:
      '你本想去城東買斤醋，結果憑著毫無方向感的雙腳一路狂奔，竟在無人能尋的絕壁雲海後一頭撞進傳說中失落千年的前朝秘谷，而追殺了你十年的仇家至今還在城東醋舖乾等。',
    options: [
      {
        id: 'unlock_lost_immortal',
        label: '乾脆在秘谷安頓下來，偶爾出門買菜再隨緣迷路',
        hint: '順應天性，行蹤再無人可測',
        isDefault: true,
        resolve: (s) => ({
          text: '江湖盛傳你是行蹤莫測、連神算都算不出方位的隱世高人——只有你知道自己單純認錯東南西北而已，史稱「迷途仙蹤」。',
          fame: 22,
          setEnding: {
            id: 'ending_lost_immortal',
            title: '迷途仙蹤',
            epitaph: `${s.character.name}一生極度路癡，卻於 ${s.age} 歲靠次次走錯路誤闖千年秘境、避開無數仇家，成為無人尋得的「迷途仙蹤」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'ask_shepherd_way',
        label: '跟著秘谷裡的山羊找路，無論如何都要摸回城東買到那斤醋',
        hint: '執著到底，沿途或另有收穫',
        resolve: () => ({
          text: '你歷盡千辛萬苦終於買到那斤醋，順手還在迷路途中撿了兩本舊札記。',
          skills: { qinggong: 6 },
          fortune: 8,
        }),
      },
      {
        id: 'loot_valley_map',
        label: '順手揣走秘谷石台上的前朝金餅與步法殘頁，再故意朝「絕非回城」的方向狂奔',
        hint: '反著直覺走，說不定歪打正著滿載回家',
        resolve: () => ({
          text: '你收好前朝金餅後特地選了條自覺「肯定通往荒漠」的山徑疾奔，誰知半個時辰後竟精準撞開自家院門！',
          silver: 380,
          skills: { qinggong: 6 },
          fortune: 6,
        }),
      },
    ],
  },

  // 3. 倒頭大睡 → 睡夢羅漢
  {
    id: 'comedy_end_sleep_arhat',
    title: '擂台秒睡・夢中揮掌',
    weight: 38,
    conditions: {
      minAge: 24,
      requiresTags: ['倒頭大睡'],
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.skills.palm >= 90 || s.skills.neigong >= 90,
    },
    description:
      '武林大會萬眾矚目之際，強敵剛擺出起手式準備與你決一高下——你卻因為台上日頭曬得太暖，當著三千群雄的面直接仰頭打起呼嚕！',
    options: [
      {
        id: 'unlock_sleep_arhat',
        label: '在深沉夢鄉裡嫌蚊子吵，反手一巴掌拍向撲來的身影',
        hint: '憑多年苦修本能應敵',
        isDefault: true,
        resolve: (s) => ({
          text: '你迷迷糊糊揉著眼睛坐起來問「請問開始打沒？」，身前強敵早已昏倒在台下！群雄驚呼你煉成失傳神功「睡夢羅漢」！',
          health: 15,
          fame: 26,
          setEnding: {
            id: 'ending_sleep_arhat',
            title: '睡夢羅漢',
            epitaph: `${s.character.name}嗜睡如命，於 ${s.age} 歲擂台大戰中當場睡著並憑本能一掌制敵，留名武林「睡夢羅漢」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'keep_sleeping',
        label: '翻個身把棉袍蓋過頭繼續補眠，等散場再起身吃晚飯',
        hint: '大補氣血，不管台下喧鬧',
        resolve: () => ({
          text: '對手以為你在擺什麼空城奇計嚇得不戰而退，你安穩睡到日落才起身吃麵。',
          health: 18,
          skills: { neigong: 5 },
        }),
      },
      {
        id: 'sleep_teach_relax',
        label: '睡醒後一本正經宣稱此乃「以靜制動養神訣」，順勢開班授課收學費',
        hint: '將錯就錯，賺束脩銀兼補氣血與名望',
        resolve: () => ({
          text: '台下豪客深信你身懷上古養神心法，紛紛捧著銀子來學「午睡吐納術」；你每堂課靠在竹椅上打盹半個時辰便輕鬆進帳三百兩！',
          silver: 320,
          fame: 14,
          health: 10,
        }),
      },
    ],
  },

  // 4. 烏鴉毒嘴 → 毒奶國師（必須成年＋高悟性／極低機緣＋至少 2 次權謀歷練）
  {
    id: 'comedy_end_jinx_advisor',
    title: '城頭祝禱・一語定局',
    weight: 38,
    conditions: {
      minAge: 26,
      requiresTags: ['烏鴉毒嘴'],
      minTracks: { intrigue: 2 },
      once: true,
      custom: (s) => s.comprehension >= 80 || (s.fortune <= 25 && s.fame >= 30),
    },
    description:
      '邊關敵軍壓境、雙方僵持不下。深知你「越祝福越出事」古怪威力的將領連夜請你登上城頭，只求你對著敵軍大營真心實意地說幾句好聽的祝賀。',
    options: [
      {
        id: 'unlock_jinx_advisor',
        label: '拿起銅喇叭對著敵營高喊：「祝諸位旗開得勝、馬到功成、絕不水土不服！」',
        hint: '放手一試這門奇特口才',
        isDefault: true,
        resolve: (s) => ({
          text: '當夜敵營糧草離奇起火、大軍集體腹痛不戰自潰！朝野震驚，從此奉你為「毒奶國師」！',
          fame: 28,
          setEnding: {
            id: 'ending_jinx_advisor',
            title: '毒奶國師',
            epitaph: `${s.character.name}天生烏鴉毒嘴，於 ${s.age} 歲憑城頭一番誠摯祝賀令敵軍不戰自潰，封號「毒奶國師」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'stay_silent_jinx',
        label: '捂緊嘴巴怕不小心連友軍也波及，默默退下城樓',
        hint: '謹慎自守，免生意外',
        resolve: () => ({
          text: '你生怕說錯一字殃及池魚，全程只點頭不說話，倒保住各方平安。',
          comprehension: 6,
          silver: 180,
        }),
      },
      {
        id: 'jinx_write_letters',
        label: '不登城頭開金口，改為親筆寫十封熱情洋溢的「祝捷賀信」射入敵帥帳中',
        hint: '精準投送不傷友軍，兼得軍功賞銀與名望',
        resolve: () => ({
          text: '敵軍主帥拆閱你字字真誠的祝賀信後連打七個噴嚏，次日營中戰馬集體腹瀉被迫撤兵三十里！邊關守將大喜奉上厚賞！',
          silver: 340,
          morality: 10,
          fame: 16,
          comprehension: 5,
        }),
      },
    ],
  },

  // 5. 極度暈血 → 無血宗師（必須成年＋奇門 ≥ 85＋至少 2 次醫毒奇巧歷練，唔再用童年醫理捷徑！）
  {
    id: 'comedy_end_bloodless_master',
    title: '滴血不沾・隔衣封脈',
    weight: 38,
    conditions: {
      minAge: 25,
      requiresTags: ['極度暈血'],
      minSkills: { qimen: 85 },
      minTracks: { craft: 2 },
      once: true,
    },
    description:
      '因為只要看見一滴血便會昏厥，你這輩子拚命鑽研隔衣點穴、震麻氣脈與溫和制敵法。今日面對嗜血強敵，你甚至連他一根汗毛都沒擦破，便已封住其全身大穴。',
    options: [
      {
        id: 'unlock_bloodless_master',
        label: '長舒一口氣拍拍胸口：「太好了，今日依然沒見半滴血。」',
        hint: '以不傷皮肉之法震懾全場',
        isDefault: true,
        resolve: (s) => ({
          text: '天下武人感動落淚，以為你是悲天憫人、誓不見血的一代仁俠——沒人知道你純粹怕暈倒，從此尊稱「無血宗師」！',
          morality: 20,
          fame: 26,
          setEnding: {
            id: 'ending_bloodless_master',
            title: '無血宗師',
            epitaph: `${s.character.name}極度暈血不敢見紅，卻於 ${s.age} 歲練成滴血不沾的絕世點穴手法，被世人奉為「無血宗師」。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'close_eyes_walk_off',
        label: '轉身快步離去，免得等下對方流鼻血害自己暈倒',
        hint: '深藏不露，精進奇門指法',
        resolve: () => ({
          text: '你連戰利品都沒看便快步離去，點穴手法又精準了幾分。',
          skills: { qimen: 7 },
          health: 6,
        }),
      },
      {
        id: 'bloodless_open_dojo',
        label: '趁勢在鎮上開起「隔衣點穴防身館」，專教文人書生與大家閨秀不見血制敵',
        hint: '揚長避短，賺取束脩兼增仁德與名望',
        resolve: () => ({
          text: '城中讀書人與千金小姐聽聞這門功夫絕不見紅、連衣袖都不沾灰，紛紛重金拜師，武館門庭若市！',
          silver: 300,
          morality: 14,
          fame: 12,
          skills: { qimen: 5 },
        }),
      },
    ],
  },

  // 6. 手汗如泉 → 飛劍怪傑
  {
    id: 'comedy_end_flying_sword',
    title: '脫手長劍・百步挑兵',
    weight: 38,
    conditions: {
      minAge: 24,
      requiresTags: ['手汗如泉'],
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.skills.sword >= 90 || s.skills.qimen >= 85,
    },
    description:
      '你掌心常年濕滑，練劍二十年愣是沒哪一次能穩穩握住劍柄，卻也因此摸透了長劍脫手瞬间的離心弧線。今日比武剛抬手，長劍又「咻」地滑飛出去！',
    options: [
      {
        id: 'unlock_flying_sword',
        label: '順水推舟背手而立，看著脫手長劍繞場挑飛對手兵器',
        hint: '將錯就錯，一試多年手滑心得',
        isDefault: true,
        resolve: (s) => ({
          text: '全場劍客目瞪口呆，誤以為你修成上古隔空御劍術！沒人敢揭穿你只是手汗太滑，尊稱「飛劍怪傑」。',
          fame: 26,
          setEnding: {
            id: 'ending_flying_sword',
            title: '飛劍怪傑',
            epitaph: `${s.character.name}因手汗如泉常年握不住劍，卻於 ${s.age} 歲將脫手甩劍煉成百步奇技，留名「飛劍怪傑」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'wrap_cloth_hilt',
        label: '尷尬撿回長劍，多纏三層吸汗麻布繼續練',
        hint: '踏實修補破綻，增劍法與奇門',
        resolve: () => ({
          text: '你往劍柄纏了厚厚三層粗布，結果剛出招連布帶劍一齊飛得更遠了。',
          skills: { sword: 6, qimen: 5 },
        }),
      },
      {
        id: 'flying_sword_chain',
        label: '乾脆在劍柄尾端繫上一條韌極天蠶細索，甩飛之後還能凌空扯回來！',
        hint: '奇思妙想，化手滑為遠近兼備的獨門奇兵',
        resolve: () => ({
          text: '你把細索繫上劍柄竟無心創出一套「牽絲飛劍」，滑手飛出可挑十步之敵、一抖手腕又能倒飛回鞘，觀戰劍客無不叫絕！',
          skills: { sword: 8, qimen: 7 },
          comprehension: 5,
          fame: 12,
        }),
      },
    ],
  },

  // 7. 五音不全 → 魔音貫耳
  {
    id: 'comedy_end_sonic_terror',
    title: '百年內力・一曲止戈',
    weight: 38,
    conditions: {
      minAge: 26,
      requiresTags: ['五音不全'],
      minSkills: { neigong: 95 },
      minTracks: { martial: 2 },
      once: true,
    },
    description:
      '群雄在山谷混戰殺紅了眼，誰勸都聽不進去。你嘆了口氣，運起九十五層以上深厚內力清了清嗓子，準備以一首江南小調蓋過全場喊殺聲。',
    options: [
      {
        id: 'unlock_sonic_terror',
        label: '運足十成內力放聲高唱《採蓮曲》，聲震十里山谷！',
        hint: '以雄渾內息配奇特歌喉平息亂局',
        isDefault: true,
        resolve: (s) => ({
          text: '不到三句歌詞，正邪兩千名豪客全部抱頭丟下兵器只求你停口！你一曲止戈，威震天下「魔音貫耳」！',
          fame: 26,
          setEnding: {
            id: 'ending_sonic_terror',
            title: '魔音貫耳',
            epitaph: `${s.character.name}五音不全卻於 ${s.age} 歲將歌喉與百年內力結合，一曲清唱震停兩千群雄混戰，名號「魔音貫耳」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'hum_softly_only',
        label: '怕把山崖震塌，只輕輕哼兩句嚇退帶頭鬧事者',
        hint: '點到為止，穩增內力與名望',
        resolve: () => ({
          text: '你只用了兩成內力哼了半句，山谷裡頓時鴉雀無聲，眾人紛紛自願講和。',
          skills: { neigong: 6 },
          fame: 10,
        }),
      },
      {
        id: 'sonic_charge_quiet',
        label: '清嗓威脅「再不停手我就唱完整套十二曲」，逼雙方各交和解茶資息兵',
        hint: '不唱而屈人之兵，收穫厚銀、和平與名望',
        resolve: () => ({
          text: '你才拉開腔調起了一句頭，兩派掌門嚇得搶著掏出銀票握手言和，還恭恭敬敬派轎子把你送出山谷！',
          silver: 360,
          morality: 10,
          fame: 14,
        }),
      },
      {
        id: 'sonic_terror_monk_chant',
        label: '合十運起深厚禪息高誦跑調《金剛經》，聲震山谷卻自帶破魔定心之威！',
        hint: '出家僧人以雄渾禪音化魔音為清音，感化全場群雄',
        isSecret: true,
        available: (s) => s.tags.includes('出家僧人'),
        resolve: () => ({
          text: '你閉目合十放聲高誦《金剛經》，雖句句走音破調，卻因九十餘層佛門內息充盈其間而直擊心魂！兩千豪客聽得戾氣頓消，齊齊棄兵合十懺悔！',
          skills: { neigong: 11 },
          morality: 22,
          fame: 20,
          health: 10,
        }),
      },
    ],
  },

  // 8. 極度怕痛 → 零傷大俠
  {
    id: 'comedy_end_zero_damage',
    title: '滿甲滿閃・未傷毫釐',
    weight: 38,
    conditions: {
      minAge: 24,
      requiresTags: ['極度怕痛'],
      minSkills: { qinggong: 85 },
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => (s.items ?? []).includes('金絲軟甲') || s.skills.neigong >= 85,
    },
    description:
      '為了這輩子絕不再嘗一次皮肉之痛，你把閃避身法與護體內息軟甲疊得密不透風。今日十位頂尖高手聯手圍攻你半個時辰，竟連你一片衣角都沒碰到！',
    options: [
      {
        id: 'unlock_zero_damage',
        label: '拍拍連灰都沒沾上的衣袖鬆口氣：「還好還好，差點破皮。」',
        hint: '以滴水不漏的防守令群雄折服',
        isDefault: true,
        resolve: (s) => ({
          text: '十大高手力竭跪地、你卻毫髮無傷連汗都沒出半滴！江湖嘆服你身法天下無雙，封號「零傷大俠」！',
          health: 20,
          fame: 24,
          setEnding: {
            id: 'ending_zero_damage',
            title: '零傷大俠',
            epitaph: `${s.character.name}因極度怕痛而於 ${s.age} 歲將閃避與護體疊到極致，縱橫江湖未曾挨過一拳，史稱「零傷大俠」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'buy_more_padding',
        label: '還是覺得不夠穩妥，再去裁縫舖多縫兩層厚棉內襯',
        hint: '進一步強身護體與身法',
        resolve: () => ({
          text: '你在裡衣又加縫了兩層蠶絲護墊，整個人踏實許多。',
          health: 12,
          skills: { qinggong: 5 },
        }),
      },
      {
        id: 'zero_damage_armor_shop',
        label: '把多年避險疊甲心得畫成樣衣，與裁縫舖合夥發售「輕便蠶絲護心衣」',
        hint: '怕痛怕出大商機，大賺銀兩兼增氣血輕功',
        resolve: () => ({
          text: '原來江湖上惜命怕疼的武人遠比想像中多！你設計的輕薄護心衣賣到全城斷貨，分紅銀票堆滿了半張床。',
          silver: 400,
          health: 8,
          skills: { qinggong: 4 },
          fame: 10,
        }),
      },
    ],
  },

  // 9. 極度社恐 → 高冷謎尊
  {
    id: 'comedy_end_awkward_master',
    title: '群雄設宴・破窗遁走',
    weight: 38,
    conditions: {
      minAge: 24,
      requiresTags: ['極度社恐'],
      minTracks: { intrigue: 2 },
      once: true,
      custom: (s) => s.fame >= 75 || getTotalMartial(s.skills) >= 220,
    },
    description:
      '三大名門掌門特地擺下盛大宴席想與你攀談結交。你一踏入大堂見幾百雙眼睛齊刷刷盯著自己，瞬間緊張得腦袋一片空白，只硬邦邦擠出一個字「嗯。」便直接施展輕功破窗遁回深山！',
    options: [
      {
        id: 'unlock_awkward_master',
        label: '躲回山屋拉起棉被緩口氣，再也不想見那麼多人',
        hint: '遠離喧囂，任由外人自行猜測',
        isDefault: true,
        resolve: (s) => ({
          text: '三大掌門望著破窗激動落淚，深信那聲「嗯」蘊含無上道韻、你乃不屑應酬的世外高人！江湖從此敬稱「高冷謎尊」。',
          fame: 26,
          setEnding: {
            id: 'ending_awkward_master',
            title: '高冷謎尊',
            epitaph: `${s.character.name}見人便緊張遁走，卻於 ${s.age} 歲因惜字如金、破窗離席被全武林腦補成高深奇人，尊稱「高冷謎尊」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'send_apology_note',
        label: '事後託飛鴿寄張「剛才肚子痛」的字條過去解釋',
        hint: '試圖化解尷尬',
        resolve: () => ({
          text: '三大掌門捧著字條研究三天三夜，硬說「肚子痛」是暗指武林心腹大患，對你更敬佩了！',
          fame: 10,
          comprehension: 4,
        }),
      },
      {
        id: 'awkward_hire_spokesperson',
        label: '花八十兩雇名機靈書童充當傳話人，從此所有江湖應酬全由他代口轉達',
        hint: '花錢買清靜，反令名望、氣血與悟性節節攀升',
        resolve: (s) => ({
          text: '書童把你每句「別來煩我」都潤色成「紅塵俗務難入法眼」，各大名門越發敬畏，連登門拜訪都改為把賀禮悄悄放在山腳！',
          silver: -Math.min(s.silver, 80),
          health: 14,
          fame: 18,
          comprehension: 5,
        }),
      },
    ],
  },

  // 10. 天生倒反 → 反指財神（徹底修復 8 歲秒出 bug！必須 ≥ 25 歲＋真銀兩 ≥ 1600＋商道歷練 ≥ 2）
  {
    id: 'comedy_end_inverse_tycoon',
    title: '商盟夜訪・反向明燈',
    weight: 38,
    conditions: {
      minAge: 25,
      requiresTags: ['天生倒反'],
      minSilver: 1600,
      minTracks: { commerce: 2 },
      once: true,
    },
    description:
      '多年闖蕩商界後，江南十幾家大錢莊掌櫃竟聯手摸清了你的奇異規律——凡是你公開看好的貨品次日必跌。今夜眾掌櫃秘密登門，願每季奉上厚銀，只求你指點明天看好哪一家！',
    options: [
      {
        id: 'unlock_inverse_tycoon',
        label: '端起茶杯淡定開價：「先付諮詢銀，我再告訴你們我明天要買哪家。」',
        hint: '順勢而為，把怪異運道化作生財之道',
        isDefault: true,
        resolve: (s) => ({
          text: '你靠著精準預告「什麼必定會虧」收遍天下商盟諮詢費，不費吹灰之力成為江南首富，商界尊稱「反指財神」！',
          silver: 1200,
          fame: 24,
          setEnding: {
            id: 'ending_inverse_tycoon',
            title: '反指財神',
            epitaph: `${s.character.name}天生買啥賠啥，卻於 ${s.age} 歲反其道而行靠收「反向明燈費」富甲九州，留名商界「反指財神」。`,
            category: 'wealth',
          },
        }),
      },
      {
        id: 'bet_against_self',
        label: '婉拒商盟合作，自己暗中反著買悶聲發財',
        hint: '不露風聲，穩賺一筆現銀',
        resolve: () => ({
          text: '你左手買一兩看多、右手暗中做空，年底對帳輕鬆淨賺五百兩。',
          silver: 500,
          comprehension: 4,
        }),
      },
      {
        id: 'inverse_short_profiteers',
        label: '故意當街盛讚囤糧黑心米商「今歲必賺十倍」，坐等米價大跌救濟百姓',
        hint: '巧借反指怪運懲治奸商，大增仁德、名望與福緣',
        resolve: () => ({
          text: '黑心米商被你誇得飄飄然加倍囤貨，豈料隔月江南風調雨順大豐收，米價瞬間腰斬！奸商血本無歸，全城百姓吃上平價糧，暗中把你當活財神謝恩！',
          morality: 24,
          fame: 18,
          fortune: 6,
          silver: 150,
        }),
      },
    ],
  },
];

// 10 條奇特缺陷印記專屬「次要插曲」（全部設 minAge: 14，杜絕 8 歲細路入賭坊炒地舖！）
export const COMEDY_FLAW_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_flaw_stinky',
    title: '十步清場',
    triggerLabel: '印記：奇異臭狐',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['奇異臭狐'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你剛走進擠滿人的茶樓坐下，三息內周圍五桌客人全數面色鐵青結帳離場，你獨享整層清靜。',
        '黑巷裡有賊人正想背後偷襲你，剛湊近三步就被奇異體味熏得乾嘔逃跑！',
      ]),
      fame: -3,
      skills: s.martialUnlocked ? { neigong: 3 } : undefined,
    }),
  },
  {
    id: 'minor_flaw_lost',
    title: '走反方向',
    triggerLabel: '印記：絕世路癡',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['絕世路癡'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你原本要去隔壁縣辦事，結果看反路牌走了三天兩夜，卻意外在荒野撿到前人遺落的一袋銀子。',
        '趕赴聚會又走錯山道，陰差陽錯避開了一場半路埋伏，腳力還越走越快！',
      ]),
      silver: randInt(25, 70),
      skills: s.martialUnlocked ? { qinggong: 3 } : undefined,
      fortune: 3,
    }),
  },
  {
    id: 'minor_flaw_sleepy',
    title: '原地秒睡',
    triggerLabel: '印記：倒頭大睡',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['倒頭大睡'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '茶會聽高手論劍聽到一半你直接靠著柱子打起呼嚕，雖失了禮數，氣血卻補得滿滿噹噹。',
        '你在客棧房裡一覺睡了兩天兩夜，錯過了門外一場刀光劍影的血拚，醒來精神飽滿。',
      ]),
      health: 9,
      fame: -2,
    }),
  },
  {
    id: 'minor_flaw_jinx',
    title: '讚啥衰啥',
    triggerLabel: '印記：烏鴉毒嘴',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['烏鴉毒嘴'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你出門時隨口讚了一句「今日萬里無雲真是好天氣」，半刻鐘後天降冰雹把街頭惡霸砸得抱頭鼠竄。',
        '城中惡紳炫耀新買的駿馬，你真心誇了句「好馬」，馬匹當場受驚把惡紳掀進泥塘！',
      ]),
      comprehension: 3,
      morality: 2,
      fortune: -2,
    }),
  },
  {
    id: 'minor_flaw_blood_faint',
    title: '見紅腿軟',
    triggerLabel: '印記：極度暈血',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['極度暈血'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '經過肉舖時不小心瞥見案板血跡當場昏倒，好心路人把你抬進藥舖灌了碗薑湯。',
        '為了避免再見血暈倒，你加倍苦練隔空點穴手法，奇門指法越發精準！',
      ]),
      health: -3,
      skills: s.martialUnlocked ? { qimen: 4 } : undefined,
    }),
  },
  {
    id: 'minor_flaw_sweaty',
    title: '滑手飛刃',
    triggerLabel: '印記：手汗如泉',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['手汗如泉'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '吃麵時手滑把筷子甩出去竟準準釘死三丈外一隻大蒼蠅，滿堂茶客以為你在展示暗器絕學！',
        '練劍時又因手汗甩飛佩劍，無意間領悟出幾分刁鑽的脫手劍勁。',
      ]),
      skills: s.martialUnlocked ? { sword: 3, qimen: 3 } : undefined,
      fame: 3,
    }),
  },
  {
    id: 'minor_flaw_tone_deaf',
    title: '魔音清場',
    triggerLabel: '印記：五音不全',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['五音不全'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '深夜失眠哼了兩句小調，整條街的野狗嚇得集體閉嘴，連隔壁客棧吵架的醉漢都安靜了。',
        '你在山谷練氣時忍不住高歌一曲，嗓音震落半樹松果，中氣倒越唱越足！',
      ]),
      skills: s.martialUnlocked ? { neigong: 4 } : undefined,
      fame: -2,
    }),
  },
  {
    id: 'minor_flaw_pain_fear',
    title: '惜命疊甲',
    triggerLabel: '印記：極度怕痛',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['極度怕痛'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '練功不小心被樹枝刮破袖子，你大驚小怪休息了半個月並順手把閃避步法練得更滑溜了。',
        '因為極度怕痛，你每天出門前都反覆檢查護具並練習逃跑路線，輕功暗中猛進！',
      ]),
      health: 5,
      skills: s.martialUnlocked ? { qinggong: 4 } : undefined,
    }),
  },
  {
    id: 'minor_flaw_shy',
    title: '逃跑成風',
    triggerLabel: '印記：極度社恐',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['極度社恐'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '迎面撞見兩名仰慕你的江湖後輩，你緊張得轉身飛簷逃走，兩人卻感動稱讚你淡泊名利！',
        '酒宴上眾人向你敬酒，你一個字都沒講完就遁走，江湖反倒更傳你高冷莫測。',
      ]),
      fame: 5,
      skills: s.martialUnlocked ? { qinggong: 3 } : undefined,
    }),
  },
  {
    id: 'minor_flaw_inverse',
    title: '反向奇蹟',
    triggerLabel: '印記：天生倒反',
    weight: 14,
    conditions: { minAge: 14, requiresTags: ['天生倒反'], cooldown: 6, maxTriggersPerLife: 2 },
    resolve: (s) => ({
      text: pickFreshText(s, [
        '你原本看衰城西冷清小鋪反手押了點小錢，結果官道改線剛好經過門口，小鋪一夜爆紅！',
        '鎮上賭坊老闆塞給你三十兩茶錢，唯一要求是你今年千萬別踏進他家大門指點明燈！',
      ]),
      silver: randInt(40, 110),
      comprehension: 2,
    }),
  },
];
