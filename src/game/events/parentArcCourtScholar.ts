import { getParentByBg, randInt } from '../eventRunner';
import type { GameState, MainEventDef } from '../types';

// 回溯出身對應的生身親人（不論在世或已故皆可自然銜接，已故則以「昔日……」稱之）
function getOriginParent(
  s: GameState,
  bg: string
): { role: string; name: string; alive: boolean; ref: string } | null {
  const fatherMatch = s.character.father.backgroundId === bg;
  const motherMatch = s.character.mother.backgroundId === bg;
  if (fatherMatch && motherMatch) {
    if (s.fatherAlive && !s.motherAlive) {
      const name = s.character.father.name;
      return { role: '父親', name, alive: true, ref: `父親${name}` };
    }
    if (!s.fatherAlive && s.motherAlive) {
      const name = s.character.mother.name;
      return { role: '母親', name, alive: true, ref: `母親${name}` };
    }
    const alive = s.fatherAlive;
    const name = s.character.father.name;
    return {
      role: '父親',
      name,
      alive,
      ref: alive ? `父親${name}` : `昔日父親${name}`,
    };
  }
  if (fatherMatch) {
    const alive = s.fatherAlive;
    const name = s.character.father.name;
    return {
      role: '父親',
      name,
      alive,
      ref: alive ? `父親${name}` : `昔日父親${name}`,
    };
  }
  if (motherMatch) {
    const alive = s.motherAlive;
    const name = s.character.mother.name;
    return {
      role: '母親',
      name,
      alive,
      ref: alive ? `母親${name}` : `昔日母親${name}`,
    };
  }
  return null;
}

// 文醫與朝廷五門出身三幕長線（私塾書香／醫家／捕快／文官／邊將，共 15 事件）
export const PARENT_ARC_COURT_SCHOLAR: MainEventDef[] = [
  // =========================================================================
  // 一、寒門孤卷（scholar：私塾先生 / 書香門第）
  // =========================================================================
  {
    id: 'pstory_scholar_1',
    title: '寒門孤卷・焚稿記心',
    weight: 13,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['scholar'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['scholar']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `寒夜掩門，${who}取出未刊行的朝律駁議孤卷，神色凝重道怕招文字禍，要你趁火盆未熾前默記於心再焚毀。`;
    },
    options: [
      {
        id: 'scholar_1_memorize_faithfully',
        label: '秉燭通宵默背全卷，再陪親人焚去手稿',
        hint: '苦讀成誦，增悟性與仁心',
        resolve: () => ({
          text: '你挑燈逐字背熟滿卷諍言，天明前親手將孤本化灰，胸中從此多了一卷燒不盡的書。',
          comprehension: 10,
          morality: 12,
          fame: 4,
          addTags: ['過目不忘'],
          addTracks: { karma: 1, intrigue: 1 },
          addFlags: ['pstory_scholar_1'],
        }),
      },
      {
        id: 'scholar_1_burn_for_peace',
        label: '勸親人即刻焚稿避禍，安心研讀正典',
        hint: '保家安穩，增悟性與清氣',
        isDefault: true,
        resolve: () => ({
          text: '你按住親人顫抖的手把書稿投進炭盆，只求一家平安。往後專攻經史，心境愈發澄澈。',
          comprehension: 8,
          health: 6,
          silver: randInt(40, 75),
          morality: 6,
          addTags: ['清心寡慾'],
          addTracks: { karma: 1 },
        }),
      },
      {
        id: 'scholar_1_copy_hidden_clauses',
        label: '佯裝盡焚，暗將最鋒利條文抄入衣襟',
        hint: '暗留鐵卷，增悟性與城府',
        resolve: () => ({
          text: '你背下全篇之餘，更暗用細墨將關鍵駁論抄在素絹藏好，深知亂世唯有留底牌方能立身。',
          comprehension: 10,
          fortune: 4,
          morality: -8,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
          addFlags: ['pstory_scholar_1'],
        }),
      },
    ],
  },
  {
    id: 'pstory_scholar_2',
    title: '省垣論道・竊文高陞',
    weight: 75,
    focusTags: ['jianghu', 'cultivate'],
    conditions: {
      requiresFlags: ['pstory_scholar_1'],
      minFlagAgeGap: { flag: 'pstory_scholar_1', years: 6 },
      minComprehension: 45,
      minFame: 10,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'scholar');
      const who = p ? p.ref : '昔日長輩';
      return `省垣文會高朋滿座，新任言官登壇高談律法革弊，字句竟全剽竊自${who}當年焚毀的孤卷，以此邀功高陞！`;
    },
    options: [
      {
        id: 'scholar_2_take_hush_silver',
        label: '忍氣收下言官暗遞的潤筆厚銀，息事寧人',
        hint: '吞聲取銀，損心性增圓滑',
        isDefault: true,
        resolve: () => ({
          text: '言官見你神色有異，散會後託人奉上重銀。你合扇收禮未發一言，心頭卻冷了三分。',
          silver: randInt(260, 380),
          comprehension: 6,
          morality: -16,
          fame: -6,
          addTags: ['市井油滑'],
          addTracks: { commerce: 2, intrigue: 1 },
        }),
      },
      {
        id: 'scholar_2_challenge_publicly',
        label: '起身背出被刪去的末章駁議，邀秋試再辯',
        hint: '直斥剽竊，大漲名望悟性',
        resolve: () => ({
          text: '你朗聲誦出其不敢言的末章結語，滿座士子嘩然！言官面如土色，被迫應下大辯之約。',
          fame: 16,
          comprehension: 12,
          morality: 14,
          addTags: ['過目不忘'],
          addTracks: { karma: 2, intrigue: 1 },
          addFlags: ['pstory_scholar_2'],
        }),
      },
      {
        id: 'scholar_2_gather_clerks_proof',
        label: '暫不聲張，散場買通抄手搜其篡改原稿',
        hint: '暗佈羅網，耗銀增悟城府',
        resolve: (s) => ({
          text: '你按捺怒火，花銀結交書吏抄手，竟尋得當年失竊殘頁與人證，只待天下文會一擊定音。',
          silver: -Math.min(s.silver, 120),
          comprehension: 14,
          morality: -6,
          fortune: 6,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 3 },
          addFlags: ['pstory_scholar_2'],
        }),
      },
    ],
  },
  {
    id: 'pstory_scholar_3',
    title: '天下文會・孤卷雪名',
    weight: 105,
    focusTags: ['jianghu', 'cultivate'],
    conditions: {
      requiresFlags: ['pstory_scholar_2'],
      minFlagAgeGap: { flag: 'pstory_scholar_2', years: 6 },
      minComprehension: 65,
      minFame: 25,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'scholar');
      const who = p ? p.ref : '昔日長輩';
      return `白鹿講堂群儒雲集，竊文言官正欲憑${who}的遺論刊印傳世，萬目睽睽下邀你登台對辯，一決清濁。`;
    },
    options: [
      {
        id: 'scholar_3_expose_fraud',
        label: '登台逐條對質揭穿竊文，替家門討回清名',
        hint: '揚名天下，大增悟性正氣',
        resolve: (s) => {
          const p = getOriginParent(s, 'scholar');
          const who = p ? p.ref : '家門先人';
          return {
            text: `你援經據典句句誅心，當眾撕下言官假面！滿堂儒生起立致敬，${who}之名從此清光長存。`,
            fame: 28,
            comprehension: 18,
            morality: 18,
            addTags: ['俠義肝膽'],
            addTracks: { karma: 3, intrigue: 2 },
          };
        },
      },
      {
        id: 'scholar_3_cynical_deal',
        label: '幕後以證據相脅，迫其奉上巨銀與舊手稿',
        hint: '得巨銀舊稿，大損心性名望',
        resolve: (s) => ({
          text: '言官驚懼之下奉出七百五十兩封口銀與珍藏「盜名舊手稿」，你袖手退場，名利皆入彀中。',
          silver: 750,
          comprehension: 8,
          morality: -20,
          fame: -10,
          addItems: s.items.includes('盜名舊手稿') ? undefined : ['盜名舊手稿'],
          addTags: ['深沉城府'],
          addTracks: { commerce: 3, intrigue: 3 },
        }),
      },
      {
        id: 'scholar_3_publish_anonymously',
        label: '不爭口舌之勝，匿名刻板將真卷公諸天下',
        hint: '淡泊傳世，暴漲悟性仁心',
        isDefault: true,
        resolve: () => ({
          text: '你悄然將完整孤卷匿名雕版贈予四方書院，偽作不攻自破。功名如雲，唯真知長留人間。',
          comprehension: 22,
          morality: 22,
          fame: 10,
          fortune: 10,
          addTags: ['清心寡慾'],
          addTracks: { karma: 3, craft: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // 二、未竟藥案（physician：遊方郎中 / 採藥醫女）
  // =========================================================================
  {
    id: 'pstory_physician_1',
    title: '未竟藥案・殘脈遺憾',
    weight: 13,
    focusTags: ['cultivate'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['physician'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['physician']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `藥香氤氳的雨夜，${who}取出泛黃脈案低聲懺悔：早年曾有奇熱病患死於無藥可救，盼你莫再重蹈此憾。`;
    },
    options: [
      {
        id: 'physician_1_shelve_old_case',
        label: '勸親人封起舊案勿再自責，專賣平日常藥',
        hint: '寬慰親心，得銀兩養體魄',
        resolve: () => ({
          text: '你輕聲勸親人莫背死人舊債，專心幫著搓丸售賣常備散劑，家計漸寬卻也少了幾分執念。',
          silver: randInt(55, 95),
          health: 8,
          comprehension: 5,
          morality: -6,
          addTags: ['財緣亨通'],
          addTracks: { commerce: 1 },
        }),
      },
      {
        id: 'physician_1_study_pulse_notes',
        label: '接過脈案夜夜研讀，遍嚐苦草補全藥性',
        hint: '潛心試藥，得醫理與奇門',
        isDefault: true,
        resolve: () => ({
          text: '你逐行拆解脈象與君臣佐使，連試數十味寒涼異草，雖嚐得舌尖發苦，醫道根基已深植。',
          comprehension: 8,
          skills: { qimen: 6 },
          unlockMartial: true,
          morality: 10,
          addTags: ['通曉醫理'],
          addTracks: { craft: 2 },
          addFlags: ['pstory_physician_1'],
        }),
      },
      {
        id: 'physician_1_vow_at_grave',
        label: '隨親人赴荒塚焚香立誓，今生必解此症',
        hint: '銘記醫誓，大增仁心與名望',
        resolve: () => ({
          text: '你在無名荒塚前叩首立誓，從此義診寒門不計診金，將那頁未竟脈案貼身收於藥囊深處。',
          comprehension: 7,
          morality: 16,
          fame: 6,
          addTags: ['赤子仁心'],
          addTracks: { karma: 2, craft: 1 },
          addFlags: ['pstory_physician_1'],
        }),
      },
    ],
  },
  {
    id: 'pstory_physician_2',
    title: '山門奇熱・故人後嗣',
    weight: 75,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_physician_1'],
      minFlagAgeGap: { flag: 'pstory_physician_1', years: 6 },
      minComprehension: 35,
      custom: (s) =>
        s.tags.includes('通曉醫理') ||
        s.tags.includes('百毒不侵') ||
        s.skills.qimen >= 20,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'physician');
      const who = p ? p.ref : '昔日長輩';
      return `青松門突爆無名高熱，脈象竟與${who}舊案分毫不差！更巧的是，現任門主正是當年病逝者的含恨孤子。`;
    },
    options: [
      {
        id: 'physician_2_confess_and_stay',
        label: '坦承親人舊日未能救其父之憾，留駐試方',
        hint: '直面宿怨，損體增醫名仁心',
        resolve: () => ({
          text: '門主怒拔長劍卻被你一句「願以命補過」止住。你晝夜留守病坊試藥，終穩住半數門徒。',
          health: -10,
          comprehension: 10,
          skills: { qimen: 10 },
          unlockMartial: true,
          morality: 16,
          fame: 12,
          addTags: ['赤子仁心'],
          addTracks: { craft: 2, karma: 2 },
          addFlags: ['pstory_physician_2'],
        }),
      },
      {
        id: 'physician_2_treat_incognito',
        label: '暫隱家世，按舊脈案替門徒針砭查藥源',
        hint: '沉著診疫，大漲奇門悟性',
        isDefault: true,
        resolve: () => ({
          text: '你斂起姓氏細察病患舌苔脈息，終於在後山寒潭畔發現熱毒根源，離成方只差臨門一腳。',
          comprehension: 12,
          skills: { qimen: 12 },
          unlockMartial: true,
          morality: 6,
          fortune: 6,
          addTags: ['通曉醫理'],
          addTracks: { craft: 3 },
          addFlags: ['pstory_physician_2'],
        }),
      },
      {
        id: 'physician_2_leave_decoction',
        label: '留下退熱清心湯方後連夜下山，免惹遷怒',
        hint: '明哲保身，收診金增名望',
        resolve: () => ({
          text: '你留下一張緩症良方收了謝銀便悄然離山，雖救下幾條人命，卻終究不敢直面門主眼神。',
          silver: randInt(180, 280),
          health: 8,
          morality: -10,
          fame: 6,
          addTracks: { commerce: 1, craft: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_physician_3',
    title: '大疫破方・百草回春',
    weight: 105,
    focusTags: ['cultivate', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_physician_2'],
      minFlagAgeGap: { flag: 'pstory_physician_2', years: 6 },
      minComprehension: 50,
      custom: (s) =>
        s.tags.includes('通曉醫理') ||
        s.tags.includes('百毒不侵') ||
        s.skills.qimen >= 40,
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'physician');
      const who = p ? p.ref : '昔日長輩';
      return `奇熱蔓延成疫，城坊哀鴻遍野。你按${who}遺留脈案反覆配伍，今夜終於熬成能根治此症的最後一味奇方！`;
    },
    options: [
      {
        id: 'physician_3_free_cure_for_all',
        label: '親身試藥定下末味君藥，將奇方無償公佈',
        hint: '折損氣血，成醫聖獲醫典',
        isDefault: true,
        resolve: (s) => ({
          text: '你以身試毒定下劑量，立時將解方張貼十里長街！大疫遂平，百毒難侵之體與仁名傳遍九州。',
          health: -14,
          skills: { qimen: 20 },
          unlockMartial: true,
          comprehension: 18,
          fame: 22,
          morality: 26,
          addTags: ['百毒不侵'],
          addItems: s.items.includes('青囊醫典') ? undefined : ['青囊醫典'],
          addTracks: { craft: 4, karma: 3 },
        }),
      },
      {
        id: 'physician_3_monopolize_cure',
        label: '秘鎖奇方奇貨可居，唯收天價診金方出手',
        hint: '獲巨銀醫典，大墜心性名望',
        resolve: (s) => ({
          text: '你以獨門靈散換盡豪紳金山，雖解了半城之危並悟透藥理，百姓背後卻皆喚你冷血毒醫。',
          silver: 820,
          skills: { qimen: 20 },
          unlockMartial: true,
          comprehension: 18,
          morality: -26,
          fame: -12,
          addTags: ['百毒不侵', '視財如命'],
          addItems: s.items.includes('青囊醫典') ? undefined : ['青囊醫典'],
          addTracks: { commerce: 3, craft: 3 },
        }),
      },
      {
        id: 'physician_3_reconcile_with_leader',
        label: '邀門主共署雙方先人名諱刻方，化解宿怨',
        hint: '功成釋怨，獲醫典奇門盛名',
        resolve: (s) => {
          const p = getOriginParent(s, 'physician');
          const who = p ? p.ref : '家中先人';
          return {
            text: `門主看著方箋上並列的父名與${who}，跪地痛哭釋懷！二人合力平疫，醫典與德望皆歸你手。`,
            skills: { qimen: 20 },
            unlockMartial: true,
            comprehension: 18,
            fame: 22,
            morality: 22,
            health: 8,
            addTags: ['百毒不侵', '赤子仁心'],
            addItems: s.items.includes('青囊醫典') ? undefined : ['青囊醫典'],
            addTracks: { karma: 4, craft: 3 },
          };
        },
      },
    ],
  },

  // =========================================================================
  // 三、懸案舊疤（constable：官府捕快 / 衙門女眷）
  // =========================================================================
  {
    id: 'pstory_constable_1',
    title: '懸案舊疤・月牙刀痕',
    weight: 13,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['constable'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['constable']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `陰雨作痛，${who}挽袖露出腕間淡白月牙舊疤，沉聲說十年前那名悍匪正是掙脫鐵鐐劃下此痕後遁走。`;
    },
    options: [
      {
        id: 'constable_1_swear_justice',
        label: '撫疤立誓必緝兇歸案，日夜苦練擒拿身法',
        hint: '立志緝兇，得拳掌輕功俠氣',
        isDefault: true,
        resolve: () => ({
          text: '你接過舊木鎖苦練分筋錯骨與追步身法，誓言他日若遇月牙刃兇徒，定叫其伏法認罪！',
          skills: { palm: 6, qinggong: 4 },
          unlockMartial: true,
          morality: 14,
          fame: 4,
          addTags: ['俠義肝膽'],
          addTracks: { martial: 2, karma: 1 },
          addFlags: ['pstory_constable_1'],
        }),
      },
      {
        id: 'constable_1_memorize_dossier',
        label: '默背卷宗裡兇徒握刃癖好，咬牙苦煉筋骨',
        hint: '暗記案情，增拳內與硬骨',
        resolve: () => ({
          text: '你將兇徒臨敵前左手轉刃三圈的癖好死記在心，寒暑不輟苦磨狠勁，眼神日漸冷峻沉毅。',
          skills: { palm: 6, neigong: 4 },
          unlockMartial: true,
          comprehension: 6,
          morality: -6,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 2, intrigue: 1 },
          addFlags: ['pstory_constable_1'],
        }),
      },
      {
        id: 'constable_1_urge_retirement',
        label: '勸親人放下十年懸案安身，自己練拳護家',
        hint: '珍重眼前，增體魄與拳腳',
        resolve: () => ({
          text: '你端來熱酒勸親人莫再為舊疤傷神，只管安穩度日。親人欣慰點頭，傳你幾路防身硬拳。',
          health: 10,
          skills: { palm: 5 },
          unlockMartial: true,
          silver: randInt(40, 80),
          morality: 8,
          addTracks: { karma: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_constable_2',
    title: '善堂壽宴・轉刃露蹤',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_constable_1'],
      minFlagAgeGap: { flag: 'pstory_constable_1', years: 6 },
      martialUnlocked: true,
      minMartial: 50,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'constable');
      const who = p ? p.ref : '昔日長輩';
      return `遠遊投宿江南，善堂大善人持匕切果時左手竟下意識轉刃三圈——那分明是${who}案卷裡逃犯的獨門癖好！`;
    },
    options: [
      {
        id: 'constable_2_tail_in_alley',
        label: '暗夜尾隨其馬車入巷，比對舊刃鎖定巢穴',
        hint: '沉著暗查，增輕功悟性正氣',
        isDefault: true,
        resolve: () => ({
          text: '你踏瓦潛蹤三夜，親眼見他摩挲藏於佛龕後的月牙短匕！鐵證如山，只待雷雨夜收網。',
          skills: { qinggong: 10, palm: 6 },
          unlockMartial: true,
          comprehension: 8,
          morality: 10,
          addTags: ['踏雪無痕'],
          addTracks: { martial: 2, intrigue: 2 },
          addFlags: ['pstory_constable_2'],
        }),
      },
      {
        id: 'constable_2_anonymous_tip',
        label: '匿名飛書通報府衙領賞後遠行，免惹血禍',
        hint: '領賞抽身，得銀兩微損心性',
        resolve: () => ({
          text: '你留下線報取走暗賞便遠離江南。事後聽聞那善人早聞風遠遁，心底難免留下一絲缺憾。',
          silver: randInt(240, 360),
          fame: 8,
          morality: -10,
          comprehension: 6,
          addTracks: { commerce: 2 },
        }),
      },
      {
        id: 'constable_2_provoke_at_banquet',
        label: '席間故意摔盞試探其反手勁，當場驚動對方',
        hint: '打草驚蛇，微傷大漲拳掌名望',
        resolve: () => ({
          text: '瓷片飛濺間他本能反手格擋，袖底寒光畢露！雖被其護衛劃傷一劍，你已逼得他露出馬腳。',
          health: -10,
          skills: { palm: 12, qinggong: 6 },
          unlockMartial: true,
          fame: 14,
          morality: 8,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 3 },
          addFlags: ['pstory_constable_2'],
        }),
      },
    ],
  },
  {
    id: 'pstory_constable_3',
    title: '暴雨舊巷・懸案歸塵',
    weight: 105,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_constable_2'],
      minFlagAgeGap: { flag: 'pstory_constable_2', years: 6 },
      minMartial: 105,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'constable');
      const who = p ? p.ref : '昔日長輩';
      return `暴雨傾盆的死巷盡頭，那月牙匕兇徒無路可逃，冷笑抽出雙刃問你：為${who}一條舊疤拼命，值得嗎？`;
    },
    options: [
      {
        id: 'constable_3_arrest_alive',
        label: '暴雨搏殺生擒兇徒鎖回公堂，昭雪十年舊案',
        hint: '負傷破案，獲捕牌盛名拳輕',
        resolve: (s) => ({
          text: '你冒雨連拆其奪命月牙刃，反手鎖住琵琶骨押入大堂！懸案告破，府衙更賜「血鏽捕快牌」。',
          health: -14,
          fame: 26,
          morality: 22,
          skills: { palm: 12, qinggong: 8 },
          unlockMartial: true,
          addItems: s.items.includes('血鏽捕快牌') ? undefined : ['血鏽捕快牌'],
          addTags: ['俠義肝膽'],
          addTracks: { martial: 3, karma: 3 },
        }),
      },
      {
        id: 'constable_3_take_hush_money',
        label: '暗巷收下其獻上的九百兩封口銀，放他遠走',
        hint: '獲九百巨銀，心性名望驟墜',
        resolve: () => ({
          text: '兇徒拋下九百兩銀票遁入雨夜。你攥緊浸濕的銀票轉身離去，從此再不願提起那道月牙舊疤。',
          silver: 900,
          morality: -24,
          fame: -14,
          skills: { qinggong: 8 },
          unlockMartial: true,
          addTags: ['視財如命'],
          addTracks: { commerce: 3, intrigue: 2 },
        }),
      },
      {
        id: 'constable_3_vigilante_execution',
        label: '不信官場拖延，暴雨中親手格殺以血還血',
        hint: '負傷行私刑，武學暴漲微損德',
        isDefault: true,
        resolve: () => ({
          text: '你怒喝一聲以快打快，硬受一劃將兇徒斃於雨巷！雖越法度惹議，生死搏殺令你武藝大成。',
          health: -16,
          skills: { palm: 12, sword: 10 },
          unlockMartial: true,
          morality: -10,
          fame: 14,
          addTags: ['逆運硬骨'],
          addTracks: { martial: 4, karma: 1 },
        }),
      },
    ],
  },

  // =========================================================================
  // 四、朝堂舊怨（official：朝廷文官 / 官宦千金）
  // =========================================================================
  {
    id: 'pstory_official_1',
    title: '朝堂舊怨・尺牘藏鋒',
    weight: 13,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['official'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['official']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `同僚一夜抄家失蹤，${who}閉門燒燭，取來幾封措辭溫雅的官場來信，教你細辨字裡行間的殺機暗箭。`;
    },
    options: [
      {
        id: 'official_1_refuse_intrigue',
        label: '婉拒研讀官場機心，寧作逍遙書生保平安',
        hint: '遠離漩渦，增體魄悟性仁心',
        resolve: () => ({
          text: '你闔上書信直言不願困於傾軋，親人默然許久終是長嘆點頭，許你自在遊學修心養性。',
          health: 8,
          comprehension: 8,
          morality: 12,
          fortune: 6,
          addTags: ['清心寡慾'],
          addTracks: { karma: 1 },
        }),
      },
      {
        id: 'official_1_master_letters',
        label: '燈下逐字拆解奏章暗語，記熟朝堂傾軋術',
        hint: '洞悉權謀，大增悟性與城府',
        resolve: () => ({
          text: '你一夜讀懂客套話背後的構陷伏機，心智驟然老辣，待人接物再也不露半分真心。',
          comprehension: 12,
          morality: -10,
          silver: randInt(60, 110),
          addTags: ['深沉城府'],
          addTracks: { intrigue: 2 },
          addFlags: ['pstory_official_1'],
        }),
      },
      {
        id: 'official_1_shelter_colleague_kin',
        label: '暗中遣人照應失蹤同僚家眷，結患難舊誼',
        hint: '散銀施援，得人脈與仁義',
        isDefault: true,
        resolve: (s) => ({
          text: '你學懂避禍分寸後，悄悄託舊僕送銀安頓落難孤寡。這份暗恩，日後化作你四方耳目。',
          silver: -Math.min(s.silver, 80),
          comprehension: 7,
          morality: 14,
          fame: 8,
          addTags: ['四海人脈'],
          addTracks: { karma: 2, intrigue: 1 },
          addFlags: ['pstory_official_1'],
        }),
      },
    ],
  },
  {
    id: 'pstory_official_2',
    title: '漕銀構陷・舊派反撲',
    weight: 75,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      requiresFlags: ['pstory_official_1'],
      minFlagAgeGap: { flag: 'pstory_official_1', years: 6 },
      minComprehension: 45,
      minFame: 15,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'official');
      const who = p ? p.ref : '昔日長輩';
      return `運河漕銀虧空案發，當年傾軋${who}的同一黨羽再度發難，竟偽造簽押欲將你家舊交滿門定罪！`;
    },
    options: [
      {
        id: 'official_2_audit_canal_ledgers',
        label: '攜故舊核對三年漕運底冊，逐筆尋嫁禍破綻',
        hint: '查明冤帳，大增悟性與名望',
        resolve: () => ({
          text: '你憑昔日所學細辨印泥與船號錯漏，三日內理出確鑿鐵證，令對頭構陷之計大亂陣腳！',
          comprehension: 12,
          fame: 14,
          morality: 14,
          addTags: ['四海人脈'],
          addTracks: { intrigue: 2, karma: 2 },
          addFlags: ['pstory_official_2'],
        }),
      },
      {
        id: 'official_2_cut_ties_for_safety',
        label: '備厚禮登門向權貴撇清干係，自保家門無虞',
        hint: '割席保身，得財運大損心性',
        resolve: () => ({
          text: '你親手遞上絕交書換得敵派一笑免禍，還分得幾分鹽漕餘利，只是故舊從此視你如陌路。',
          silver: randInt(240, 360),
          morality: -18,
          fame: -8,
          addTags: ['市井油滑'],
          addTracks: { commerce: 2 },
        }),
      },
      {
        id: 'official_2_steal_counter_ledger',
        label: '佯裝投誠套近敵派幕僚，趁醉拓下私吞密帳',
        hint: '深入虎穴，大增城府與悟性',
        isDefault: true,
        resolve: () => ({
          text: '你笑臉陪飲套出幕僚口風，趁夜拓下對方真帳原稿。此番進退自如，攻守之勢已然易手！',
          comprehension: 14,
          morality: -8,
          fortune: 8,
          addTags: ['深沉城府'],
          addTracks: { intrigue: 3 },
          addFlags: ['pstory_official_2'],
        }),
      },
    ],
  },
  {
    id: 'pstory_official_3',
    title: '行省公堂・舊怨了斷',
    weight: 105,
    focusTags: ['jianghu', 'wealth'],
    conditions: {
      requiresFlags: ['pstory_official_2'],
      minFlagAgeGap: { flag: 'pstory_official_2', years: 6 },
      minComprehension: 65,
      minFame: 25,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'official');
      const who = p ? p.ref : '昔日長輩';
      return `行省大堂三司會審，欽差端坐堂上。當年逼迫${who}的權臣與你隔堂相望，勝負與冤債盡在此刻定奪。`;
    },
    options: [
      {
        id: 'official_3_submit_clean_proof',
        label: '公堂呈上清白鐵證力折權臣，替故舊洗冤',
        hint: '聲震朝野，暴漲名望與仁心',
        isDefault: true,
        resolve: () => ({
          text: '你朗聲陳詞遞上漕運原冊，欽差拍案拿下奸黨！數年冤案一朝昭雪，士林百姓無不讚頌。',
          fame: 28,
          morality: 20,
          comprehension: 14,
          addTags: ['四海人脈'],
          addTracks: { karma: 3, intrigue: 3 },
        }),
      },
      {
        id: 'official_3_blackmail_rival',
        label: '執暗帳私下勒索敵派巨銀，反手玩弄股掌',
        hint: '得密帳巨銀，心性大墜城府深',
        resolve: (s) => ({
          text: '開審前夜你亮出把柄，權臣乖乖奉上八百五十兩重銀求和。你留「染血密帳」在手，權術爐火純青。',
          silver: 850,
          morality: -18,
          comprehension: 10,
          fame: -8,
          addItems: s.items.includes('染血密帳') ? undefined : ['染血密帳'],
          addTags: ['深沉城府'],
          addTracks: { intrigue: 4, commerce: 3 },
        }),
      },
      {
        id: 'official_3_resign_cleanly',
        label: '案卷呈畢即掛冠歸去，從此遠離官場波詭',
        hint: '抽身明志，大增健康與機緣',
        resolve: () => ({
          text: '你將證物擱在欽差案頭便拂袖辭官，不邀半分功賞。遠離是非後神清氣爽，反得無窮清福。',
          health: 18,
          fortune: 16,
          comprehension: 12,
          morality: 16,
          fame: 12,
          addTags: ['清心寡慾'],
          addTracks: { karma: 3 },
        }),
      },
    ],
  },

  // =========================================================================
  // 五、邊關袍澤（general：邊關將領 / 將門之女）
  // =========================================================================
  {
    id: 'pstory_general_1',
    title: '邊關袍澤・雪地酹酒',
    weight: 13,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      minAge: 10,
      maxAge: 20,
      requiresParentBg: ['general'],
      once: true,
    },
    description: (s) => {
      const p = getParentByBg(s, ['general']);
      const who = p ? `${p.role}${p.info.name}` : '家中長輩';
      return `朔風捲雪，${who}拎壺烈酒向北地連灑三碗，哽咽道黑石關一役三位生死袍澤遭內鬼斷箭出賣，屍骨無歸。`;
    },
    options: [
      {
        id: 'general_1_drink_and_vow_honor',
        label: '接過烈酒同祭忠魂，誓替英靈討回公道',
        hint: '承繼將志，增劍內與俠義',
        resolve: () => ({
          text: '你迎風滿飲烈酒，接過舊劍隨親人苦練軍中殺招，誓叫黑石關三傑的清名重見天日！',
          skills: { sword: 6, neigong: 4 },
          unlockMartial: true,
          morality: 14,
          fame: 6,
          addTags: ['俠義肝膽'],
          addTracks: { martial: 2, karma: 1 },
          addFlags: ['pstory_general_1'],
        }),
      },
      {
        id: 'general_1_carve_blood_oath',
        label: '問清當年軍需官徽記，刻木為誓必索血債',
        hint: '銘刻血誓，增劍法與血仇',
        resolve: () => ({
          text: '你一刀刀將疑犯徽紋刻入木牌貼身佩帶，自此練劍只求一擊致命，胸中煞氣如北地寒鐵。',
          skills: { sword: 7, neigong: 3 },
          unlockMartial: true,
          morality: -10,
          addTags: ['背負血仇'],
          addTracks: { martial: 2, intrigue: 1 },
          addFlags: ['pstory_general_1'],
        }),
      },
      {
        id: 'general_1_comfort_parent',
        label: '攙起親人避雪歸屋，勸其珍重身子歇舊怨',
        hint: '孝順護親，增氣血與軍骨',
        isDefault: true,
        resolve: () => ({
          text: '你替親人披上大氅攙回炭火旁，柔聲勸其莫再為往事傷肺。親人釋懷一笑，傳你吐納硬功。',
          health: 10,
          skills: { neigong: 6 },
          unlockMartial: true,
          morality: 8,
          addTags: ['軍旅鐵骨'],
          addTracks: { karma: 1 },
        }),
      },
    ],
  },
  {
    id: 'pstory_general_2',
    title: '邊城軍倉・斷箭鐵證',
    weight: 75,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_general_1'],
      minFlagAgeGap: { flag: 'pstory_general_1', years: 6 },
      martialUnlocked: true,
      minMartial: 55,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'general');
      const who = p ? p.ref : '昔日長輩';
      return `行腳北疆軍鎮，你竟查出當年在黑石關前私售箭矢予敵、害死${who}三位袍澤的內鬼，正是現任軍需主事！`;
    },
    options: [
      {
        id: 'general_2_raid_secret_depot',
        label: '夜闖私倉奪回敵軍箭符，順勢封死其退路',
        hint: '輕傷破倉，大增劍法輕功',
        resolve: () => ({
          text: '你孤身潛入軍倉劈開暗鎖，奪下通敵箭符殺出親兵圍堵！叛徒聞訊大駭，急率死士退守城垣。',
          health: -10,
          skills: { sword: 10, qinggong: 8 },
          unlockMartial: true,
          morality: 12,
          fame: 10,
          addTracks: { martial: 2, intrigue: 2 },
          addFlags: ['pstory_general_2'],
        }),
      },
      {
        id: 'general_2_accept_border_bribe',
        label: '默收主事驚惶奉上的邊銀，焚毀舊冊息事',
        hint: '取銀焚證，心性大墜染貪氣',
        isDefault: true,
        resolve: () => ({
          text: '主事跪地奉出三百兩邊餉求饒，你親手燒了箭籍離鎮。沉甸銀袋入手，耳畔卻似風雪哀鳴。',
          silver: randInt(280, 380),
          morality: -18,
          fame: -10,
          addTags: ['視財如命'],
          addTracks: { commerce: 2 },
        }),
      },
      {
        id: 'general_2_rally_veterans',
        label: '將偽造領箭憑條公諸老卒，逼叛徒退城垣',
        hint: '激起軍憤，增內功名望正氣',
        resolve: () => ({
          text: '昔年倖存老卒見憑條個個目眥欲裂！滿營怒火難平，主事無處躲藏，只得倉皇逃向北門城樓。',
          skills: { neigong: 10, sword: 6 },
          unlockMartial: true,
          morality: 14,
          fame: 14,
          addTags: ['軍旅鐵骨'],
          addTracks: { karma: 2, martial: 2 },
          addFlags: ['pstory_general_2'],
        }),
      },
    ],
  },
  {
    id: 'pstory_general_3',
    title: '風雪城垣・黑石雪債',
    weight: 105,
    focusTags: ['martial', 'jianghu'],
    conditions: {
      requiresFlags: ['pstory_general_2'],
      minFlagAgeGap: { flag: 'pstory_general_2', years: 6 },
      minMartial: 115,
      minFame: 20,
      forbidsTags: ['出家僧人'],
      once: true,
    },
    description: (s) => {
      const p = getOriginParent(s, 'general');
      const who = p ? p.ref : '昔日長輩';
      return `狂風呼嘯的北門城垣上，通敵主事身後列滿重甲親衛，腳邊擺著私藏軍資箱，獰笑問你打算如何告慰${who}。`;
    },
    options: [
      {
        id: 'general_3_duel_elite_guards',
        label: '迎風雪獨戰重甲親衛，陣斬首惡以祭英靈',
        hint: '重創揚威，獲軟甲暴漲劍內',
        resolve: (s) => ({
          text: '你浴血力破十餘重甲衛，一劍斷其喉骨！脫下敵首「金絲軟甲」迎風長嘯，北疆盡傳你的威名。',
          health: -22,
          skills: { sword: 14, neigong: 10 },
          unlockMartial: true,
          fame: 28,
          morality: 16,
          addItems: s.items.includes('金絲軟甲') ? undefined : ['金絲軟甲'],
          addTags: ['軍旅鐵骨'],
          addTracks: { martial: 4, karma: 2 },
        }),
      },
      {
        id: 'general_3_deliver_military_court',
        label: '擒賊奪符押赴軍法司，讓全軍見證其伏法',
        hint: '負傷明法，獲軍符大增仁義',
        isDefault: true,
        resolve: (s) => ({
          text: '你挑飛其兵器生擒押赴帥帳，繳獲私鑄「克扣軍符」公審定罪！黑石關三傑終於冤雪魂安。',
          health: -10,
          skills: { sword: 10, neigong: 6 },
          unlockMartial: true,
          morality: 20,
          fame: 20,
          addItems: s.items.includes('克扣軍符') ? undefined : ['克扣軍符'],
          addTags: ['俠義肝膽'],
          addTracks: { karma: 3, intrigue: 2 },
        }),
      },
      {
        id: 'general_3_extort_war_chest',
        label: '抄空城樓暗藏的九百五軍資銀，任其遁逃',
        hint: '掠九百五銀，心性名望大損',
        resolve: () => ({
          text: '你逼退親衛搜空九百五十兩軍資銀箱，默許主事跳城逃生。滿載金銀下城時，風雪格外刺骨。',
          silver: 950,
          morality: -22,
          fame: -16,
          skills: { neigong: 10 },
          unlockMartial: true,
          addTags: ['視財如命'],
          addTracks: { commerce: 4, intrigue: 2 },
        }),
      },
    ],
  },
];
