import type { ChoiceOptionDef, MainEventDef } from '../types';

// 高壽／破百／奇人高階江湖成就事件（完全零劇透，需成年＋實質實力＋網狀歷練）
export const BREAKTHROUGH_ENDING_EVENTS: MainEventDef[] = [
  // 1. 逆天高壽主軸（86 歲以上觸發，視副軸分叉不同 4 字稱號）
  {
    id: 'end_longevity_apex',
    title: '逆天高壽・歲月神話',
    weight: 42,
    conditions: {
      minAge: 86,
      once: true,
    },
    description: (s) =>
      `尋常人活過花甲已是高壽，你竟硬生生捱到 ${s.age} 歲高齡仍耳聰目明。坐看武林三代豪傑更迭，江湖中早已盛傳你參透了某種天地至理。`,
    options: (s) => {
      const opts: ChoiceOptionDef[] = [];
      if (s.skills.qimen >= 55) {
        opts.push({
          id: 'longevity_qimen',
          label: '將一生推演的百年氣數與機關奧秘刻石傳世',
          hint: '傾盡奇門造詣，留下傳世石刻',
          resolve: () => ({
            text: `你於 ${s.age} 歲留下無字奇門天書，精準道出後世百年江湖興衰後微笑拂袖，史稱「百歲天機」！`,
            setEnding: {
              id: 'ending_longevity_qimen',
              title: '百歲天機',
              epitaph: `${s.character.name}逆天活至 ${s.age} 歲高齡，憑絕世奇門算盡百年氣數，留下一部無人全解的天書奇譚。`,
              category: 'legend' as const,
            },
          }),
        });
      }
      if (s.fortune >= 65) {
        opts.push({
          id: 'longevity_fortune',
          label: '笑看三代風雨，開門設宴與四方百姓共分享長壽福氣',
          hint: '以厚福澤惠鄉里',
          resolve: () => ({
            text: `你一生逢凶化吉、奇緣不斷，活至 ${s.age} 歲依舊紅光滿面，四方百姓皆拜你為人間「百歲福仙」！`,
            setEnding: {
              id: 'ending_longevity_fortune',
              title: '百歲福仙',
              epitaph: `${s.character.name}福澤深厚、吉星高照，逆天高壽至 ${s.age} 歲毫髮無傷，成為萬民祈福的百歲福仙。`,
              category: 'virtue' as const,
            },
          }),
        });
      }
      if (s.skills.neigong >= 75 || (s.items ?? []).includes('千年雪蓮')) {
        opts.push({
          id: 'longevity_neigong',
          label: '閉關三日催動深厚內息與靈珍，嘗試逆轉暮年枯榮',
          hint: '借絕頂內功與靈珍重煥生機',
          resolve: () => ({
            text: `到了 ${s.age} 歲，你臉上皺紋竟漸漸褪去、白髮轉青，猶如少年踏霧走入名山，留下「返老還童」傳說！`,
            setEnding: {
              id: 'ending_longevity_rejuvenate',
              title: '返老還童',
              epitaph: `${s.character.name}於 ${s.age} 歲高齡以深厚內功逆轉枯榮、白髮返黑，化作武林流傳千載的返老還童神話。`,
              category: 'legend' as const,
            },
          }),
        });
      }
      opts.push(
        {
          id: 'longevity_keep_going',
          label: '這條老命還沒活夠，斟碗長壽酒繼續看人間煙火',
          hint: '調養氣血，繼續向百歲邁進',
          isDefault: true,
          resolve: () => ({
            text: '你仰天大笑喝乾一碗長壽酒，決定趁著身子骨還硬朗，再多看十幾年江湖熱鬧！',
            health: 22,
            fame: 10,
          }),
        },
        {
          id: 'longevity_teach_lineage',
          label: '趁耳目尚明，於古槐樹下收留城中孤童口述三代江湖掌故與養生訣',
          hint: '薪火相傳，大增仁德、名望與悟性',
          resolve: () => ({
            text: '你在老槐樹下講學半載，把七十餘年武林興衰與吐納養生之道傾囊相授，這批孩童日後多成正道棟樑，四方皆念你恩德。',
            morality: 18,
            fame: 18,
            comprehension: 6,
            health: 8,
          }),
        },
        {
          id: 'longevity_distribute_wealth',
          label: '捐出半生積蓄修築義倉古道，只拎一隻葫蘆輕裝再遊年少故地',
          hint: '散財積德，大幅提升仁德、機緣與晚年氣血',
          resolve: (st) => ({
            text: '你將積存銀兩盡數捐去修橋建倉，輕裝簡行重訪少時走過的山川酒肆，胸中無牽無掛，筋骨竟愈發健朗！',
            silver: -Math.min(st.silver, 300),
            morality: 24,
            fortune: 12,
            health: 16,
            fame: 14,
          }),
        }
      );
      return opts;
    },
  },

  // 2. 悟性破百（需成年 ≥ 26 ＋ 權謀或醫毒歷練 ≥ 2）
  {
    id: 'end_comp_over_100',
    title: '靈台澄明・一眼洞玄',
    weight: 32,
    conditions: {
      minAge: 26,
      minComprehension: 101,
      once: true,
      custom: (s) =>
        (s.tracks?.intrigue ?? 0) >= 2 ||
        (s.tracks?.craft ?? 0) >= 2 ||
        (s.tracks?.martial ?? 0) >= 2,
    },
    description:
      '你悟性突破常人極限，世間任何高深武學、兵法權謀與人心算計，在你眼中皆如掌上紋路般一眼看穿破綻，再無秘密可言。',
    options: [
      {
        id: 'ending_comp_100',
        label: '於竹林石壁刻下三百字總綱，道破天下萬法根源',
        hint: '著書立說，震動武林百家',
        resolve: (s) => ({
          text: '三百字總綱字字直指武學與世道本源，各大派掌門觀之汗流浹背，共尊你為「萬法通玄」！',
          setEnding: {
            id: 'ending_comp_over_100',
            title: '萬法通玄',
            epitaph: `${s.character.name}於 ${s.age} 歲悟性破百、洞徹萬法破綻，留下震古爍今的三百字總綱，史稱「萬法通玄」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'keep_comp_journey',
        label: '收起鋒芒繼續行走江湖，親眼印證所悟',
        hint: '不事張揚，大幅精進各門武學悟境',
        isDefault: true,
        resolve: () => ({
          text: '你微微一笑合上竹簡，憑著破百神智繼續笑看江湖風雲！',
          skills: { neigong: 6, sword: 6, qimen: 8 },
          fame: 12,
        }),
      },
      {
        id: 'comp_100_debate_hall',
        label: '於城南書院設三日清談席，替天下武人免費拆招解惑',
        hint: '點撥群雄瓶頸，大增仁德、名望與酬謝銀',
        resolve: () => ({
          text: '三日清談下來，數十位困在瓶頸十餘年的門派好手豁然開朗，紛紛奉上重禮與敬意，你的名字傳遍南北。',
          morality: 18,
          fame: 22,
          silver: 320,
          comprehension: 4,
        }),
      },
      {
        id: 'comp_100_ancient_vault',
        label: '展閱前朝武庫錄與神智互證，一夜補齊失傳百年的三十六路殘卷！',
        hint: '前朝武庫錄遇破百靈台，五門武功齊飛猛進',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('前朝武庫錄') || s.tags.includes('武庫傳人'),
        resolve: () => ({
          text: '你翻開《前朝武庫錄》，昔日晦澀殘缺的前朝絕學此刻在你眼中竟脈絡分明！你提筆連夜補全三十六路遺訣，五門武功頃刻融會貫通！',
          skills: { neigong: 10, palm: 8, sword: 8, qinggong: 8, qimen: 10 },
          fame: 26,
          silver: 400,
          addTags: ['武庫傳人'],
        }),
      },
    ],
  },

  // 3. 機緣破百（需成年 ≥ 24 ＋ 至少 2 次歷練）
  {
    id: 'end_fortune_over_100',
    title: '紫氣東來・奇緣自投',
    weight: 32,
    conditions: {
      minAge: 24,
      minFortune: 101,
      once: true,
      custom: (s) =>
        (s.tracks?.commerce ?? 0) + (s.tracks?.martial ?? 0) + (s.tracks?.whimsy ?? 0) >= 2,
    },
    description:
      '你機緣竟突破常人想像——趕路能踢到失傳玉匣、遇險必有巧合化劫、連前朝密藏鑰匙都陰差陽錯落入你懷中，江湖人私下都說你受天地偏愛。',
    options: [
      {
        id: 'ending_fortune_100',
        label: '順應滿身紫氣笑傲紅塵，廣散奇緣福澤四方',
        hint: '乘運而起，名傳九州',
        resolve: (s) => ({
          text: '別人苦修一輩子求不到的秘寶、良緣與氣運全都接踵而至！後世羨煞不已，稱你「天命所歸」！',
          setEnding: {
            id: 'ending_fortune_over_100',
            title: '天命所歸',
            epitaph: `${s.character.name}於 ${s.age} 歲機緣破百、紫氣纏身，一生逢凶化吉、奇寶自來，史稱「天命所歸」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'keep_fortune_journey',
        label: '收好懷裡飛來的靈珍，繼續遊歷四海',
        hint: '獲寶物「千年雪蓮」與銀兩',
        isDefault: true,
        resolve: () => ({
          text: '你笑呵呵把天降奇珍收入行囊，心想有這等好運護體，哪裡不能去走一遭？',
          health: 18,
          silver: 350,
          addItems: ['千年雪蓮'],
        }),
      },
      {
        id: 'fortune_100_share_luck',
        label: '將這批無主奇寶變現賑濟三縣災民，把橫運化作細水長流之福',
        hint: '散財分運，大增仁德、名望、氣血與福緣',
        resolve: () => ({
          text: '你笑道「橫財獨吞反生事端」，將前朝密藏折銀全數分給受災鄉民與寒門學堂；次日出門竟又在溪畔白撿一株百年靈芝！',
          morality: 24,
          fame: 20,
          health: 16,
          fortune: 8,
        }),
      },
    ],
  },

  // 4. 空手盟主（低武功 ＋ 高悟性 ＋ 高名望 ＋ 權謀歷練 ≥ 2）
  {
    id: 'end_conman_leader',
    title: '嵩陽英雄會・群雄誤拜',
    weight: 28,
    conditions: {
      minAge: 28,
      maxMartial: 75,
      minComprehension: 68,
      minFame: 55,
      requiresAnyTags: ['市井油滑', '四海人脈', '深沉城府'],
      minTracks: { intrigue: 2 },
      once: true,
    },
    description:
      '你其實幾乎不會什麼高深武功，偏偏憑著三寸不爛之舌、沉穩氣場與四海人脈，硬生生讓正邪群雄深信你是深藏不露的絕頂高人。今日嵩陽英雄會，各大掌門竟齊齊推舉你坐上盟主寶座！',
    options: [
      {
        id: 'accept_fake_leader',
        label: '面不改色背負雙手接過令旗：「也罷，便勉為其難！」',
        hint: '憑膽識與演技硬接盟主大位',
        isDefault: true,
        resolve: (s) => ({
          text: '你全程沒出過一拳半掌，只靠高深莫測的微笑與制衡手段令正邪乖乖聽話三十年，史稱「空手盟主」！',
          setEnding: {
            id: 'ending_conman_leader',
            title: '空手盟主',
            epitaph: `${s.character.name}於 ${s.age} 歲以幾乎零武功之身，憑驚天口才與氣場令天下群雄深信不疑，坐穩武林盟主數十載，史稱「空手盟主」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'run_with_gifts',
        label: '趁還沒露餡，連夜收齊各派賀禮捲銀遠走高飛！',
        hint: '撈一筆厚銀全身而退',
        resolve: (s) => ({
          text: '你收完各大門派賀禮銀票後連夜留書「本座羽化去也」，帶著滿車白銀逍遙江南，後世說書人戲稱你為「江湖騙聖」！',
          silver: 800,
          setEnding: {
            id: 'ending_conman_escape',
            title: '江湖騙聖',
            epitaph: `${s.character.name}於 ${s.age} 歲將整個武林耍得團團轉，收盡各派賀禮後全身而退，成為傳唱百年的「江湖騙聖」。`,
            category: 'wealth',
          },
        }),
      },
      {
        id: 'conman_play_advisor',
        label: '婉拒盟主虛位，改以「幕後總軍師」身分替各派調停紛爭並收顧問銀',
        hint: '避開正面試探，照樣坐收各派厚銀、悟性與威望',
        resolve: () => ({
          text: '你長嘆「盟主俗務太雜，不如由在下退居幕後替諸位掌門權衡大局」，群雄感動不已，歲歲奉上鉅額諮詢銀而不敢請你動手！',
          silver: 500,
          fame: 18,
          comprehension: 8,
          addTags: ['四海人脈'],
        }),
      },
    ],
  },

  // 5. 千面盜聖（高輕功 × 高奇門 ＋ 奇巧歷練 ≥ 2）
  {
    id: 'end_phantom_thief',
    title: '月夜留香・九重金庫',
    weight: 26,
    conditions: {
      minAge: 24,
      minTracks: { craft: 2 },
      once: true,
      custom: (s) =>
        (s.skills.qinggong >= 65 && s.skills.qimen >= 65) ||
        ((s.items ?? []).includes('千機暗器') &&
          (s.skills.qinggong >= 55 || s.skills.qimen >= 55)),
    },
    description:
      '你身法如鬼魅、奇門開鎖與易容出神入化。這夜皇城大貪官的九重金庫與名門秘庫同時懸賞抓捕神秘夜行客，而你手中正把玩著剛順手摸來的九龍金印。',
    options: [
      {
        id: 'become_phantom_thief',
        label: '在金庫牆上留下一行墨字，從此專劫貪官不義之財！',
        hint: '戲耍權貴、劫富濟貧',
        isDefault: true,
        resolve: (s) => ({
          text: '從京城王府到武林總壇，你來去無蹤、只劫不義之財濟貧，留下一紙墨香戲耍權貴三十年，世稱「千面盜聖」！',
          setEnding: {
            id: 'ending_phantom_thief',
            title: '千面盜聖',
            epitaph: `${s.character.name}於 ${s.age} 歲憑絕世輕功與奇門易容縱橫天下，劫貪官、戲權貴、一世無人得見真容，留名「千面盜聖」。`,
            category: 'legend',
          },
        }),
      },
      {
        id: 'return_seal_keep_gold',
        label: '把金印放回貪官枕頭底下嚇唬他，只分走三百兩不義銀',
        hint: '低調收銀，增輕功與奇門',
        resolve: () => ({
          text: '你把九龍金印塞回貪官枕頭底下嚇破他膽，順手拿走三百兩贓銀分給沿途乞兒，飄然離去。',
          silver: 300,
          skills: { qinggong: 6, qimen: 6 },
          morality: 6,
        }),
      },
      {
        id: 'phantom_expose_corrupt',
        label: '順手摸出貪官私藏暗帳副本，連夜釘在御史台朱門前示眾',
        hint: '借刀除害，大增仁德、名望與奇門身法',
        resolve: () => ({
          text: '翌晨御史台門前擠滿圍觀百姓，貪官賣官鬻爵的鐵證大白於天下、當場抄家下獄；你在街角茶樓啜茶一笑，深藏功與名。',
          morality: 20,
          fame: 18,
          skills: { qimen: 6, qinggong: 4 },
        }),
      },
      {
        id: 'phantom_qianji_heist',
        label: '取出千機暗器精細鎖針反鎖九重金庫，順手拆走御用機關全圖！',
        hint: '千機暗器巧破天鎖，滿載珍寶並大幅精進奇門輕功',
        isSecret: true,
        available: (s) => (s.items ?? []).includes('千機暗器'),
        resolve: () => ({
          text: '你以《千機暗器》藏針倒撥九重天鎖，從容搬空貪官私庫珠寶並拆解整套御用機關圖紙，再把庫門反鎖得嚴絲合縫，守衛三日後才撬開大門！',
          silver: 650,
          skills: { qimen: 12, qinggong: 8 },
          comprehension: 6,
          fame: 16,
          morality: 8,
        }),
      },
    ],
  },
];
