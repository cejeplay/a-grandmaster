import { getTotalMartial } from '../attributes';
import type { MainEventDef } from '../types';

// 11 個先天印記／寶物 × 特定路線之高階江湖成就（零劇透、需成年＋實質實力＋網狀歷練）
export const BUILD_SPECIAL_ENDINGS: MainEventDef[] = [
  // 0. 一拳超人（天生獨臂 ＋ 拳掌破百 ＋ 成年 ＋ 武道歷練）
  {
    id: 'build_one_punch_man',
    title: '獨臂神拳・平平無奇的一拳',
    weight: 42,
    conditions: {
      minAge: 24,
      requiresTags: ['天生獨臂'],
      minSkills: { palm: 100 },
      minTracks: { martial: 2 },
      once: true,
    },
    description: (s) =>
      s.tags.includes('出家僧人')
        ? '你生來斷了一臂，後來還落髮剃了個鋥亮光頭，江湖人原以為你只能吃齋念佛。怎料你把畢生真氣全逼進僅存的那隻拳頭——今日強敵大舉犯境，你披著舊袈裟慢悠悠走上前，只出了平平無奇的一拳！'
        : '自幼斷了一臂，人人笑你練不成雙拳套路；你卻把畢生內勁與苦功全砸進僅存的那一隻拳頭裡。今日絕世強敵上門叫陣，你面無表情走上前，只揮出了平平無奇的一拳！',
    options: [
      {
        id: 'unlock_one_punch',
        label: '全力揮出這平平無奇的一拳，看對方接不接得住',
        hint: '單拳迎戰，不留餘地',
        isDefault: true,
        resolve: (s) => ({
          text: s.tags.includes('出家僧人')
            ? '光頭獨臂一拳出，氣浪竟把十丈外山頭削平半截！自此全天下再沒人捱得過你平平無奇的一拳——江湖尊號「一拳超人」！'
            : '只此一拳，罡風貫穿三里松林，不可一世的強敵當場飛出百丈外！從此武林再沒人敢問你為何不用雙手，共尊「一拳超人」！',
          fame: 30,
          setEnding: {
            id: 'ending_one_punch_man',
            title: '一拳超人',
            epitaph: `${s.character.name}生來僅存一臂卻於 ${s.age} 歲將單拳修至極境，無論何等強敵皆捱不過其平平無奇的一拳，史稱「一拳超人」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'hold_back_punch',
        label: '收住八成力只把對方震飛三丈，留些餘興日後再打',
        hint: '點到即止，續磨拳意',
        resolve: () => ({
          text: '你生怕一拳打完太無趣，硬生生收住八成勁力，只把對方嚇得魂飛魄散逃下山去。',
          skills: { palm: 8, neigong: 6 },
          fame: 15,
        }),
      },
      {
        id: 'teach_single_fist',
        label: '暫緩出拳，先口頭點破對方雙拳套路七處破綻，反收其為記名門生',
        hint: '不戰屈敵，大增悟性、仁德與厚禮束脩',
        resolve: () => ({
          text: '你單拳垂側、三言兩語道破強敵苦練三十年的發力缺漏。對方額頭冒汗當場納頭拜服，奉上厚銀求教單拳歸一之理。',
          comprehension: 8,
          morality: 12,
          silver: 260,
          skills: { palm: 6 },
          fame: 16,
        }),
      },
      {
        id: 'one_punch_monk_zen',
        label: '披舊袈裟低宣佛號，以慈悲單拳罡風震碎敵兵而不傷其筋骨',
        hint: '出家僧人修成佛門金剛心境，以拳弘法度化強敵',
        isSecret: true,
        available: (s) => s.tags.includes('出家僧人'),
        resolve: () => ({
          text: '你單掌豎胸輕誦一聲「阿彌陀佛」，平平無奇的一拳竟只將強敵重兵震成漫天鐵粉而未傷其分毫皮肉！對方震服落淚，當場折劍皈依！',
          skills: { palm: 10, neigong: 10 },
          morality: 24,
          fame: 24,
          health: 14,
        }),
      },
    ],
  },

  // 1. 盲眼狙神（雙目失明 ＋ 奇門高 ＋ 成年 ＋ 奇巧歷練）
  {
    id: 'build_blind_sniper',
    title: '聽風百步・暗夜十二針',
    weight: 42,
    conditions: {
      minAge: 24,
      requiresTags: ['雙目失明'],
      minTracks: { craft: 2 },
      once: true,
      custom: (s) =>
        s.skills.qimen >= 100 ||
        (s.skills.qimen >= 80 &&
          ((s.items ?? []).includes('千機暗器') || s.tags.includes('千機巧手'))),
    },
    description:
      '黑夜密林裡十二名頂尖殺手屏息埋伏在百步之外，你雙目雖盲卻連沒回頭，光聽他們心跳與衣袖摩擦風聲，袖中已扣緊十二枚細針。',
    options: [
      {
        id: 'unlock_blind_sniper',
        label: '聽聲辨位十二針齊發，百步之外同時釘住十二名殺手衣領',
        hint: '憑聽覺與奇門暗器一舉制敵',
        isDefault: true,
        resolve: (s) => ({
          text: '黑夜中連點燈都不用，十二名殺手連你模樣都未看清便已被暗針封穴倒地！全武林震駭，尊稱「盲眼狙神」！',
          fame: 26,
          setEnding: {
            id: 'ending_blind_sniper',
            title: '盲眼狙神',
            epitaph: `${s.character.name}雙目失明卻於 ${s.age} 歲憑聽風辨位把暗器練至出神入化，百步彈無虛發，史稱「盲眼狙神」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'warn_assassins',
        label: '只射落領頭殺手頭頂髮簪示警，留他們一條生路',
        hint: '手下留情，增奇門與心性',
        resolve: () => ({
          text: '一枚銀針擦著殺手頭皮削斷髮簪，十二人嚇得連滾帶爬逃命，你奇門手感更上一層。',
          skills: { qimen: 8 },
          morality: 8,
          fame: 12,
        }),
      },
      {
        id: 'interrogate_employer',
        label: '先封住兩名殿後殺手膝穴，憑聽聲辨謊逼問出幕後主使並繳獲賞金',
        hint: '順藤摸瓜除後患，兼得銀兩與悟性',
        resolve: () => ({
          text: '你靠著對方急促心跳輕鬆識破每句謊話，連夜順藤摸瓜端了買兇窩點，反收一筆厚銀與密帳。',
          silver: 340,
          comprehension: 6,
          skills: { qimen: 6 },
          fame: 14,
        }),
      },
      {
        id: 'blind_sniper_qianji',
        label: '暗扣千機暗器總簧，令三十六枚子母細針於暗夜織成無死角聽風天網！',
        hint: '千機暗器與聽風神技合一，鬼神莫測',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('千機暗器'),
        resolve: () => ({
          text: '黑夜密林只聞一聲輕微機簧彈響，三十六枚子母細針隨風拐彎穿葉而過，將十二名殺手衣角全數釘在樹幹上，連半片樹葉都未誤傷！',
          skills: { qimen: 12, qinggong: 6 },
          comprehension: 6,
          fame: 22,
          health: 8,
        }),
      },
    ],
  },

  // 2. 輪椅戰神（天生跛足 ＋ 內功或奇門破百 ＋ 成年 ＋ 武道歷練）
  {
    id: 'build_wheelchair_god',
    title: '玄鐵機關車・坐鎮江湖',
    weight: 42,
    conditions: {
      minAge: 24,
      requiresTags: ['天生跛足'],
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.skills.neigong >= 100 || s.skills.qimen >= 100,
    },
    description:
      '雙腿不便從未困住你的武道——你請巧匠打造了一架暗藏機簧的玄鐵輪椅。今日七名自恃輕功絕頂的狂客圍上門出言輕侮，你卻連輪子都懶得轉一下。',
    options: [
      {
        id: 'unlock_wheelchair_god',
        label: '穩坐玄鐵輪椅一動不動，抬手迎戰七大高手',
        hint: '以深厚內功與機關威懾群雄',
        isDefault: true,
        resolve: (s) => ({
          text: '你連身子都沒起，單憑滔天內息與奇門機關三息間震飛七名高手！從此江湖無人敢提「跛足」二字，只敬畏稱你「輪椅戰神」！',
          fame: 28,
          setEnding: {
            id: 'ending_wheelchair_god',
            title: '輪椅戰神',
            epitaph: `${s.character.name}雙足生來不便，卻於 ${s.age} 歲憑玄鐵輪椅與絕頂修為不離半步橫掃群雄，威名「輪椅戰神」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'upgrade_wheelchair',
        label: '順手在輪椅扶手再加兩排機關箭匣，笑迎八方來客',
        hint: '精進機關與內息',
        resolve: () => ({
          text: '你哈哈大笑改裝了玄鐵輪椅，坐著出遊比常人騎馬還威風。',
          skills: { qimen: 6, neigong: 6 },
          health: 8,
        }),
      },
      {
        id: 'wheelchair_craft_guild',
        label: '震退七名狂客後公開省力輪椅圖紙，免費贈予天下傷殘老兵與武人',
        hint: '化己身不便為萬人福祉，大增仁德、名望與奇門',
        resolve: () => ({
          text: '你將玄鐵輪椅的省力輪軸與護身機簧繪成詳圖發往九州鐵匠舖，無數傷殘老兵得以重新行走市井，江湖無不肅然起敬。',
          morality: 22,
          fame: 22,
          comprehension: 5,
          skills: { qimen: 5 },
        }),
      },
    ],
  },

  // 3. 功夫熊貓（巨碩之軀 ＋ 拳掌破百 ＋ 仁善 ＋ 武道歷練）
  {
    id: 'build_kungfu_panda',
    title: '滾圓神拳・肚皮彈掌門',
    weight: 42,
    conditions: {
      minAge: 24,
      requiresTags: ['巨碩之軀'],
      minSkills: { palm: 100 },
      minTracks: { martial: 2 },
      once: true,
      custom: (s) =>
        s.morality >= 35 || s.tags.includes('神力灶王') || s.tags.includes('赤子仁心'),
    },
    description:
      '你身形魁梧圓潤、平日最愛啃大肉包喝甜湯，來踢館的兇狠掌門以為你是個好欺負的大胖子，全力一掌印在你肚皮上——結果像打在萬年彈簧棉上直接被彈飛出院牆！',
    options: [
      {
        id: 'unlock_kungfu_panda',
        label: '咬著半個肉包擺起圓融神拳架勢：「吃飽才有力氣打呀！」',
        hint: '剛柔並濟，迎戰踢館群豪',
        isDefault: true,
        resolve: (s) => ({
          text: '你以圓融卸力神功與排山倒海的掌勁笑傲武林，既能吃垮三家酒樓又能一肚皮彈飛強敵，江湖親切尊你為「功夫熊貓」！',
          health: 15,
          fame: 26,
          setEnding: {
            id: 'ending_kungfu_panda',
            title: '功夫熊貓',
            epitaph: `${s.character.name}身形巨碩憨厚卻於 ${s.age} 歲練成剛柔並濟的絕世神拳，愛美食更護弱小，留名「功夫熊貓」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'eat_more_buns',
        label: '先把眼前兩籠鮮肉包吃完再跟踢館的人講道理',
        hint: '大補氣血，慢慢再說',
        resolve: () => ({
          text: '你慢悠悠吃完兩籠肉包，踢館掌門已經在牆外爬起來灰溜溜跑了。',
          health: 12,
          skills: { palm: 6 },
        }),
      },
      {
        id: 'panda_invite_feast',
        label: '拉起摔懵的掌門進屋同吃紅燒蹄膀，邊大快朵頤邊切磋卸力心法',
        hint: '以食會友化敵為友，兼增氣血、仁德與拳掌',
        resolve: () => ({
          text: '踢館掌門原以為要挨一頓痛打，卻被你硬塞了一隻油亮滷蹄膀，吃著聊著竟與你結成忘年交，還拜託你傳授兩招卸力功夫！',
          health: 16,
          morality: 14,
          fame: 14,
          skills: { palm: 5, neigong: 4 },
        }),
      },
    ],
  },

  // 4. 物理超渡（出家僧人 ＋ 猛僧印記 ＋ 高拳掌或高武功 ＋ 武道歷練）
  {
    id: 'build_physical_salvation',
    title: '貧僧略懂拳腳・寺門退匪',
    weight: 40,
    conditions: {
      minAge: 24,
      requiresTags: ['出家僧人'],
      requiresAnyTags: ['好勇鬥狠', '天生蠻力', '鐵掌開碑', '開山掌聖'],
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.skills.palm >= 90 || getTotalMartial(s.skills) >= 240,
    },
    description:
      '一群打家劫舍的綠林惡匪衝進古剎搶香油錢，見你一身僧袍還笑罵「只會念經」。你緩緩放下木魚、捲起僧袖，指節捏得咯吱作響，臉上卻依舊掛著慈悲微笑。',
    options: [
      {
        id: 'unlock_physical_salvation',
        label: '合十低宣佛號：「施主既聽不懂佛法，便讓貧僧用拳頭渡化吧！」',
        hint: '以雷霆手段教訓來犯惡匪',
        isDefault: true,
        resolve: (s) => ({
          text: '一番驚天動地的「佛門講道理」過後，滿山惡匪鼻青臉腫跪地皈依！自此黑道聽見你的法號便腿軟，人稱「物理超渡」！',
          fame: 24,
          setEnding: {
            id: 'ending_physical_salvation',
            title: '物理超渡',
            epitaph: `${s.character.name}身披僧袍卻於 ${s.age} 歲以雷霆拳腳行慈悲之道，凡不聽講理之惡徒皆一拳渡化，留名「物理超渡」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'chant_instead',
        label: '還是先用洪亮獅吼功把他們震暈，再念三卷金剛經',
        hint: '兼修內功與慈悲心性',
        resolve: () => ({
          text: '你一聲獅吼震落大殿灰塵，惡匪們捂著耳朵抱頭鼠竄。',
          skills: { neigong: 6, palm: 5 },
          morality: 6,
        }),
      },
      {
        id: 'monk_labor_rehab',
        label: '封穴擒住這群惡匪，罰他們留寺挑水劈柴三個月還清香油債',
        hint: '懲戒與感化並重，收穫仁德、名望與修寺銀兩',
        resolve: () => ({
          text: '三個月晨鐘暮鼓配千擔山泉挑下來，昔日兇徒個個改過自新，離寺前還主動奉出贓銀修繕古剎屋瓦。',
          morality: 16,
          silver: 240,
          fame: 12,
          skills: { palm: 4 },
        }),
      },
    ],
  },

  // 5. 無聲死神（天生瘖啞 ＋ 劍法破百或輕功 95+ ＋ 武道歷練）
  {
    id: 'build_silent_reaper',
    title: '未及報號・寒星出鞘',
    weight: 42,
    conditions: {
      minAge: 24,
      requiresTags: ['天生瘖啞'],
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.skills.sword >= 100 || s.skills.qinggong >= 95,
    },
    description:
      '江湖梟雄最愛決戰前報上三代家門、痛斥半個時辰恩怨。偏偏你天生瘖啞一句話都懶得回——對方才剛開口說完「本座乃幽州……」，你腰間長劍已如寒星出鞘。',
    options: [
      {
        id: 'unlock_silent_reaper',
        label: '不等對方唸完開場白，一劍收工轉身離去',
        hint: '快劍無聲，震懾江湖',
        isDefault: true,
        resolve: (s) => ({
          text: '自此全武林流傳一條鐵律：遇見不說話的劍客千萬別擺架勢報家門，江湖震顫，號稱「無聲死神」！',
          fame: 26,
          setEnding: {
            id: 'ending_silent_reaper',
            title: '無聲死神',
            epitaph: `${s.character.name}天生瘖啞、一生不曾多言半字，於 ${s.age} 歲憑極快一劍震懾武林，世稱「無聲死神」。`,
            category: 'dark',
          },
        }),
      },
      {
        id: 'write_on_ground',
        label: '只用劍尖在地上寫個「滾」字便收劍回鞘',
        hint: '以劍氣立威，點到為止',
        resolve: () => ({
          text: '你劍尖三劃刻入青石三分，對方盯著那個「滾」字冷汗直冒，拱手退去。',
          skills: { sword: 7 },
          fame: 10,
        }),
      },
      {
        id: 'silent_disarm_coin',
        label: '反手以劍鞘挑斷對方腰帶玉佩，彈出一枚銅錢作賠禮便掠空而去',
        hint: '劍意與身法並顯，瀟灑脫身',
        resolve: () => ({
          text: '對方名號才喊到一半便覺腰間一鬆、懷裡多了枚冰涼銅錢，抬頭時你早已踏簷消失在街尾霧色之中。',
          skills: { sword: 5, qinggong: 6 },
          fame: 14,
          fortune: 4,
        }),
      },
    ],
  },

  // 6. 鈔能力俠（銀兩 ≥ 2500 ＋ 持有 ≥ 3 件寶物 ＋ 低悟性 ＋ 商道歷練）
  {
    id: 'build_money_superpower',
    title: '滿身神裝・銀票壓群雄',
    weight: 42,
    conditions: {
      minAge: 24,
      minSilver: 2500,
      maxComprehension: 50,
      minTracks: { commerce: 2 },
      once: true,
      custom: (s) => (s.items ?? []).length >= 3,
    },
    description:
      '你悟性平平、從不指望什麼頓悟奇才，但你全身上下從裡到外全是天價神兵、護甲與孤本！幾位苦修數十年的武學天才看著你一身閃耀的頂級寶物，氣得臉色發青。',
    options: [
      {
        id: 'unlock_money_power',
        label: '啪地打開一疊銀票淡然一笑：「天賦？那是銀子不夠多才要練的東西！」',
        hint: '以滿身重寶與萬貫財力壓服群雄',
        isDefault: true,
        resolve: (s) => ({
          text: '你以滿身絕世神裝與花不完的白銀碾壓一眾苦修天才，開創武林全新流派——人稱「鈔能力俠」！',
          fame: 26,
          setEnding: {
            id: 'ending_money_superpower',
            title: '鈔能力俠',
            epitaph: `${s.character.name}天資平平卻於 ${s.age} 歲憑滿身絕世寶物與萬貫銀票碾壓群雄，留名「鈔能力俠」。`,
            category: 'wealth',
          },
        }),
      },
      {
        id: 'buy_another_estate',
        label: '懶得爭辯，順手買下整條街的茶樓慢慢收租',
        hint: '繼續壯大家底',
        resolve: () => ({
          text: '你笑呵呵簽下整條街的地契，銀庫又厚了幾分。',
          silver: 400,
          health: 6,
        }),
      },
      {
        id: 'hire_masters_spar',
        label: '當場拍出五百兩現銀聘請這幾位武學天才做陪練，花錢買實戰心得！',
        hint: '以重金換真功，全面補齊多門武藝根基',
        resolve: (s) => ({
          text: '幾位高傲天才嘴上嫌棄銅臭，手卻誠實地收下銀票替你餵招三個月——你雖依舊沒頓悟，但實戰套路卻硬是被重金砸得滴水不漏！',
          silver: -Math.min(s.silver, 500),
          skills: { neigong: 6, palm: 6, sword: 6, qinggong: 6 },
          fame: 12,
        }),
      },
    ],
  },

  // 7. 千杯不倒（白玉酒壺 ＋ 輕功或拳掌 ≥ 80 ＋ 機緣 ≥ 65 ＋ 成年）
  {
    id: 'build_drunken_immortal',
    title: '醉裡乾坤・壺中日月',
    weight: 40,
    conditions: {
      minAge: 24,
      requiresItems: ['白玉酒壺'],
      minFortune: 65,
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.skills.qinggong >= 80 || s.skills.palm >= 80,
    },
    description:
      '你腰間白玉酒壺常年酒香撲鼻，清醒時走路像打瞌睡，一旦灌下三壺燒刀子卻步履玄妙、東倒西歪間恰好閃過所有殺招，連當代宗師都摸不清你下一秒要跌向哪裡。',
    options: [
      {
        id: 'unlock_drunken_immortal',
        label: '舉起白玉酒壺仰頭狂飲，半夢半醒間迎戰群雄',
        hint: '醉中悟道，以奇步制勝',
        isDefault: true,
        resolve: (s) => ({
          text: '沒人見過你完全清醒的模樣，卻也沒人能在酒桌上或擂台下贏過你半招，江湖從此留下醉仙之名「千杯不倒」！',
          fame: 24,
          setEnding: {
            id: 'ending_drunken_immortal',
            title: '千杯不倒',
            epitaph: `${s.character.name}手提白玉酒壺於 ${s.age} 歲醉傲武林，一生半醒半醉卻未嘗一敗，留名「千杯不倒」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'refill_wine',
        label: '先找掌櫃再打兩壺女兒紅，醒著再說',
        hint: '慢飲養神，順增輕功拳掌',
        resolve: () => ({
          text: '你晃悠悠去酒窖又灌滿了白玉酒壺，順手悟出兩式歪斜醉步。',
          skills: { qinggong: 5, palm: 5 },
          health: 4,
        }),
      },
      {
        id: 'brew_martial_wine',
        label: '趁著三分酒興開辦「品酒論拳會」，誰贏你半招便贈十壇陳年老釀',
        hint: '以酒招賢切磋，大賺報名茶資兼磨醉拳',
        resolve: () => ({
          text: '滿城酒鬼與武林好手聞風而至，交了茶資輪番上台卻沒一人碰得到你衣角，你抱著滿箱銀票喝得不亦樂乎！',
          silver: 360,
          fame: 14,
          skills: { palm: 5, qinggong: 4 },
        }),
      },
    ],
  },

  // 8. 鬼面劍魔（覆面赤斑 ＋ 劍法 ≥ 95 ＋ 成年 ＋ 武道歷練）
  {
    id: 'build_masked_sword',
    title: '玄鐵半面・月下孤影',
    weight: 40,
    conditions: {
      minAge: 24,
      requiresTags: ['覆面赤斑'],
      minSkills: { sword: 95 },
      minTracks: { martial: 2 },
      once: true,
      custom: (s) => s.tags.includes('孤僻執念') || s.fame >= 65,
    },
    description:
      '兒時因半臉赤斑受盡冷眼，你長大後索性鍛造了一張冷峻玄鐵半面具仗劍天涯。誰料越是神秘高冷、一劍驚鴻，越引得整個江湖為你的身影猜測不休。',
    options: [
      {
        id: 'unlock_masked_sword',
        label: '戴緊玄鐵半面，於月下以一襲孤影劍氣震懾群雄',
        hint: '不露真容，唯以劍意留名',
        isDefault: true,
        resolve: (s) => ({
          text: '世人從未見過面具下的真容，只記得月光下那道冷冽無雙的劍影，敬畏尊稱「鬼面劍魔」！',
          fame: 28,
          setEnding: {
            id: 'ending_masked_sword',
            title: '鬼面劍魔',
            epitaph: `${s.character.name}以玄鐵半面遮赤斑、於 ${s.age} 歲劍絕當世，一生孤高無人見其真容，史稱「鬼面劍魔」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'remove_mask_smile',
        label: '淡然摘下面具迎向清風，早已不在意世人眼光',
        hint: '心境豁達，劍意更通透',
        resolve: () => ({
          text: '你親手摘下戴了半生的面具，心境豁然開朗，劍意更添幾分通透。',
          morality: 12,
          skills: { sword: 7 },
        }),
      },
      {
        id: 'mask_protect_outcasts',
        label: '趁夜戴面具暗護幾名因容貌受辱的少年脫險，不留姓名只留一道劍光',
        hint: '以冷峻孤影行俠仗義，大增仁德、名望與劍法',
        resolve: () => ({
          text: '月下寒芒一閃削斷惡霸長鞭，你未言半字便踏林遠去。幾名受助少年從此立志習武，把玄鐵半面俠客的故事傳遍三省。',
          morality: 18,
          fame: 16,
          skills: { sword: 6, qinggong: 4 },
        }),
      },
    ],
  },

  // 9. 不死藥罐（早產弱質或藥罐奇人 ＋ 百毒不侵 ＋ 活過 65 歲）
  {
    id: 'build_immortal_medicine_pot',
    title: '熬走名醫・老藥罐傳奇',
    weight: 44,
    conditions: {
      minAge: 65,
      requiresAnyTags: ['早產弱質', '藥罐奇人'],
      requiresTags: ['百毒不侵'],
      once: true,
    },
    description:
      '你幼年體弱多病，城裡三個老名醫都曾斷言你活不過十歲。結果你日日喝苦藥當喝茶、吞毒草當進補，如今竟活過六十五歲高齡——當年斷言你早夭的大夫與仇家，竟已被你一個個熬走！',
    options: [
      {
        id: 'unlock_immortal_pot',
        label: '端著黑漆漆的藥碗對著夕陽大笑：「老天收不走我這條藥罐命！」',
        hint: '以頑強病軀熬出一段江湖異聞',
        isDefault: true,
        resolve: (s) => ({
          text: '你靠著喝藥喝成百毒不侵的奇異體質熬走了一代又一代強敵，江湖醫界驚嘆不已，稱你「不死藥罐」！',
          health: 20,
          fame: 22,
          setEnding: {
            id: 'ending_immortal_medicine_pot',
            title: '不死藥罐',
            epitaph: `${s.character.name}生來體弱被斷言早夭，卻靠藥石百毒活過 ${s.age} 歲熬走無數強敵與名醫，留名「不死藥罐」。`,
            category: 'virtue',
          },
        }),
      },
      {
        id: 'brew_new_soup',
        label: '再多加兩味千年補藥，看自己能不能繼續熬到百歲',
        hint: '大補氣血，續寫高壽',
        resolve: () => ({
          text: '你哼著小曲又熬了一大鍋苦得嚇人的續命藥湯一飲而盡，精神抖擻！',
          health: 24,
        }),
      },
      {
        id: 'write_bitter_compendium',
        label: '把喝了六十年苦藥的親身心得寫成《試毒保命錄》，贈予各地醫館',
        hint: '久病成良醫，大增仁德、悟性、名望與酬銀',
        resolve: () => ({
          text: '你將畢生吞過的百餘種毒草藥性與解救偏方細細成書，竟補齊當世醫典十餘處缺頁，各地藥堂重金刻板奉為圭臬！',
          morality: 18,
          comprehension: 8,
          fame: 16,
          silver: 220,
        }),
      },
      {
        id: 'immortal_pot_snow_lotus',
        label: '將珍藏的千年雪蓮整朵投進黑藥罐同熬，一飲「萬毒返春湯」！',
        hint: '千年雪蓮與百毒之軀相激，徹底洗筋伐髓',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('千年雪蓮'),
        resolve: () => ({
          text: '千年雪蓮落入滾沸黑藥罐的剎那，滿屋苦澀毒霧頓化清冽冷香！你一仰脖飲盡，纏綿一生的弱質暗傷徹底根除，內息與奇門醫毒竟雙雙暴漲！',
          health: 36,
          skills: { neigong: 12, qimen: 8 },
          fame: 18,
          removeTags: ['早產弱質', '暗傷纏身'],
        }),
      },
    ],
  },

  // 10. 天煞剋星（天煞孤星 ＋ 低機緣 ＋ 逆運硬骨 ＋ 50 歲＋）
  {
    id: 'build_jinx_nemesis',
    title: '厄運逆轉・天雷破圍',
    weight: 44,
    conditions: {
      minAge: 50,
      requiresTags: ['天煞孤星', '逆運硬骨'],
      maxFortune: 30,
      minTracks: { karma: 1 },
      once: true,
    },
    description:
      '你這輩子倒霉透頂，卻在半百之年忽然察覺一個古怪規律——凡是存心害你的人，下場全都比你倒霉十倍。今日三大高手剛擺陣要圍殺你，頭頂烏雲竟然轟隆劈下三道精準落雷！',
    options: [
      {
        id: 'unlock_jinx_nemesis',
        label: '淡定拍拍衣袖步出焦煙：「我都說了，千萬別跟我作對。」',
        hint: '順勢震懾所有覬覦你的仇敵',
        isDefault: true,
        resolve: (s) => ({
          text: '仇敵不是踩石墜崖就是吃飯噎著，全武林從此見你便繞道走，私下尊稱你為「天煞剋星」！',
          fame: 24,
          setEnding: {
            id: 'ending_jinx_nemesis',
            title: '天煞剋星',
            epitaph: `${s.character.name}命帶天煞、一生極度背運卻於 ${s.age} 歲反手剋倒所有來犯仇敵，號稱「天煞剋星」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'walk_away_quickly',
        label: '趁雷還沒劈到自己頭上，趕緊先溜去茶樓壓壓驚',
        hint: '保命要緊，順便養神',
        resolve: () => ({
          text: '你頭也不回快步走進茶樓喝了三碗熱茶，只留身後江湖人目瞪口呆。',
          health: 8,
          comprehension: 4,
        }),
      },
      {
        id: 'jinx_sell_protection',
        label: '轉身向受山匪滋擾的商隊自薦押鏢：「雇我隨行，誰劫鏢誰倒霉！」',
        hint: '巧用天煞反噬護商，賺取厚銀與仁德名聲',
        resolve: () => ({
          text: '商隊半信半疑雇你壓陣，結果沿途三撥綠林強盜剛攔路就接連踩空滾溝、馬驚撞樹！你一兵未動躺賺雙倍厚鏢銀！',
          silver: 420,
          morality: 10,
          fame: 14,
        }),
      },
    ],
  },
];
