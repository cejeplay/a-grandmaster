import { randInt } from '../eventRunner';
import type { DualParentAutoEventDef } from './parentPairAutoTypes';

// 6–10 歲雙親組合日常自動事件（7 大出身類別共 28 組無序配對，每組 1 條）
export const PARENT_PAIR_AUTO_MID: DualParentAutoEventDef[] = [
  // 1. common + common
  {
    id: 'ppauto_m_common_common',
    catA: 'common',
    catB: 'common',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `元宵夜市燈火如織，${a.role}${a.name}與${b.role}${b.name}湊齊銅板為你買了一串糖葫蘆，兩人輪流背你穿過喧鬧長街。`,
      health: 3,
      fortune: randInt(5, 8),
      morality: 3,
    }),
  },

  // 2. common + trade
  {
    id: 'ppauto_m_common_trade',
    catA: 'common',
    catB: 'trade',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `趕集買菜時，${a.role}${a.name}照舊跟菜販拉家常抹零頭，${b.role}${b.name}在旁掐指算清行價，順手獎你幾文跑腿錢。`,
      comprehension: randInt(4, 7),
      silver: randInt(12, 26),
    }),
  },

  // 3. common + scholar
  {
    id: 'ppauto_m_common_scholar',
    catA: 'common',
    catB: 'scholar',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${a.role}${a.name}要你先挑完井水再歇，${b.role}${b.name}卻趁空在院石上教你認字，你提著水桶邊走邊背竟一字未漏。`,
      comprehension: randInt(5, 9),
      health: 2,
    }),
  },

  // 4. common + court
  {
    id: 'ppauto_m_common_court',
    catA: 'common',
    catB: 'court',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `晚飯桌上你扒飯太急，${b.role}${b.name}板著臉訓斥失儀，${a.role}${a.name}默默替你夾菜圓場，一頓飯吃得安靜拘謹。`,
      comprehension: randInt(4, 7),
      morality: 4,
      health: -1,
    }),
  },

  // 5. common + martial
  {
    id: 'ppauto_m_common_martial',
    catA: 'common',
    catB: 'martial',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `幫家裡搬運柴米時，${b.role}${b.name}趁機教你穩住下盤借力，${a.role}${a.name}笑道省了半個幫手，多蒸了肉包犒勞。`,
      health: 4,
      fortune: randInt(4, 7),
    }),
  },

  // 6. common + unorthodox
  {
    id: 'ppauto_m_common_unorthodox',
    catA: 'common',
    catB: 'unorthodox',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `鄰童搶走你的木陀螺，${a.role}${a.name}勸你別惹事，${b.role}${b.name}卻笑吟吟教你兩句狠話，次日對方便乖乖送回。`,
      fortune: randInt(5, 8),
      morality: -3,
    }),
  },

  // 7. common + hermit
  {
    id: 'ppauto_m_common_hermit',
    catA: 'common',
    catB: 'hermit',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `春雨漏簷，${a.role}${a.name}忙著搬盆接水唸叨柴米，${b.role}${b.name}卻拉你聽雨滴落瓦的節拍，你忽覺尋常日子也自有清趣。`,
      comprehension: randInt(5, 8),
      fortune: randInt(4, 6),
    }),
  },

  // 8. trade + trade
  {
    id: 'ppauto_m_trade_trade',
    catA: 'trade',
    catB: 'trade',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `月底對帳至深夜，${a.role}${a.name}與${b.role}${b.name}為三文零頭爭執不下，你隨手一撥算珠竟找出錯處，贏得滿堂喝彩。`,
      comprehension: randInt(5, 9),
      silver: randInt(20, 42),
    }),
  },

  // 9. trade + scholar
  {
    id: 'ppauto_m_trade_scholar',
    catA: 'trade',
    catB: 'scholar',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${b.role}${b.name}在書攤挑了半日只買兩卷舊籍，${a.role}${a.name}笑其迂腐，轉頭卻掏銀子為你多添了一方好硯。`,
      comprehension: randInt(5, 9),
      silver: randInt(12, 24),
    }),
  },

  // 10. trade + court
  {
    id: 'ppauto_m_trade_court',
    catA: 'trade',
    catB: 'court',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `商客登門送來節禮，${a.role}${a.name}主張笑納留人情，${b.role}${b.name}卻執意退還以避嫌，你在門縫後初懂世事兩難。`,
      comprehension: randInt(5, 8),
      morality: 5,
    }),
  },

  // 11. trade + martial
  {
    id: 'ppauto_m_trade_martial',
    catA: 'trade',
    catB: 'martial',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `隨家赴鎮辦貨，${a.role}${a.name}忙著與客商議價，${b.role}${b.name}卻教你辨認人群裡的生面孔，回程兩人合買了桂花糕。`,
      fortune: randInt(4, 8),
      silver: randInt(15, 32),
    }),
  },

  // 12. trade + unorthodox
  {
    id: 'ppauto_m_trade_unorthodox',
    catA: 'trade',
    catB: 'unorthodox',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `市集小販缺斤短兩，${a.role}${a.name}一眼看穿秤星動了手腳，${b.role}${b.name}順手調包其籌碼，唬得小販連忙補齊斤兩。`,
      comprehension: randInt(4, 8),
      silver: randInt(14, 28),
      morality: -2,
    }),
  },

  // 13. trade + hermit
  {
    id: 'ppauto_m_trade_hermit',
    catA: 'trade',
    catB: 'hermit',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${a.role}${a.name}整晚盤算來年行市，${b.role}${b.name}只顧獨坐沏茶不語，你悄悄端來兩碟炒花生，兩人這才笑著聊起閒話。`,
      fortune: randInt(5, 8),
      comprehension: randInt(4, 6),
    }),
  },

  // 14. scholar + scholar
  {
    id: 'ppauto_m_scholar_scholar',
    catA: 'scholar',
    catB: 'scholar',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `秋雨敲窗的午後，${a.role}${a.name}與${b.role}${b.name}輪流出對聯和草木謎題考你，答對便賞一顆蜜餞，屋中滿是笑聲。`,
      comprehension: randInt(6, 9),
      health: 2,
    }),
  },

  // 15. scholar + court
  {
    id: 'ppauto_m_scholar_court',
    catA: 'scholar',
    catB: 'court',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${a.role}${a.name}手把手教你運筆臨帖，${b.role}${b.name}在旁盯著坐姿不許歪斜，待你寫完端正大字，兩人相視露出欣慰笑意。`,
      comprehension: randInt(5, 8),
      fame: 2,
      morality: 3,
    }),
  },

  // 16. scholar + martial
  {
    id: 'ppauto_m_scholar_martial',
    catA: 'scholar',
    catB: 'martial',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${a.role}${a.name}才罰你抄完三頁字帖，${b.role}${b.name}便遞來木棍帶你到院中舒筋活骨，說讀書人也不能手無縛雞之力。`,
      comprehension: randInt(4, 7),
      health: 4,
    }),
  },

  // 17. scholar + unorthodox
  {
    id: 'ppauto_m_scholar_unorthodox',
    catA: 'scholar',
    catB: 'unorthodox',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${a.role}${a.name}講古人謙讓典故，${b.role}${b.name}在旁冷哼補上防人訣竅，你聽得發笑，反倒兩邊道理都記牢了。`,
      comprehension: randInt(5, 9),
      morality: -2,
    }),
  },

  // 18. scholar + hermit
  {
    id: 'ppauto_m_scholar_hermit',
    catA: 'scholar',
    catB: 'hermit',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `重陽登高時，${a.role}${a.name}細數沿途草木典故，${b.role}${b.name}則指點山風雲勢，你一路走一路問，竟忘了山路陡峭。`,
      comprehension: randInt(5, 9),
      health: 3,
    }),
  },

  // 19. court + court
  {
    id: 'ppauto_m_court_court',
    catA: 'court',
    catB: 'court',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `家中作息如點卯般嚴苛，${a.role}${a.name}與${b.role}${b.name}罰你早起背完家訓才准用膳，卻悄悄把最暖的熱粥推到你面前。`,
      morality: 5,
      health: 2,
      comprehension: randInt(4, 6),
    }),
  },

  // 20. court + martial
  {
    id: 'ppauto_m_court_martial',
    catA: 'court',
    catB: 'martial',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `見街頭惡少欺人，${b.role}${b.name}讚你敢挺身喝止，${a.role}${a.name}卻嚴詞告誡不可私鬥，兩人在燈下爭了半夜未休。`,
      morality: 4,
      fame: 2,
      health: -1,
    }),
  },

  // 21. court + unorthodox
  {
    id: 'ppauto_m_court_unorthodox',
    catA: 'court',
    catB: 'unorthodox',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `深夜起夜倒水，見${a.role}${a.name}皺眉燒掉一紙密訊，${b.role}${b.name}立在簷影下沉默不語，見你出來才強笑催你回房。`,
      comprehension: randInt(5, 8),
      fortune: randInt(4, 6),
      morality: -2,
    }),
  },

  // 22. court + hermit
  {
    id: 'ppauto_m_court_hermit',
    catA: 'court',
    catB: 'hermit',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${a.role}${a.name}常在燈下摩挲舊腰牌嘆氣，${b.role}${b.name}總靜靜斟上一盞清茶，你雖年幼，也漸懂兩人心境不同。`,
      comprehension: randInt(5, 9),
      morality: 2,
    }),
  },

  // 23. martial + martial
  {
    id: 'ppauto_m_martial_martial',
    catA: 'martial',
    catB: 'martial',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `夏夜納涼時，${a.role}${a.name}與${b.role}${b.name}為逗你各使絕活搶摘樹梢青棗，雙雙險些跌進菜畦，惹得你笑倒在石階上。`,
      health: 4,
      fortune: randInt(5, 8),
    }),
  },

  // 24. martial + unorthodox
  {
    id: 'ppauto_m_martial_unorthodox',
    catA: 'martial',
    catB: 'unorthodox',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `${a.role}${a.name}教你有事要堂堂正正講理，${b.role}${b.name}冷笑說保命要緊暗藏沙土才管用，兩人互不相讓，你夾在中間為難。`,
      comprehension: randInt(4, 7),
      fortune: randInt(4, 7),
      morality: -3,
    }),
  },

  // 25. martial + hermit
  {
    id: 'ppauto_m_martial_hermit',
    catA: 'martial',
    catB: 'hermit',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `晨霧未散，${a.role}${a.name}帶你繞院跑得滿頭大汗，${b.role}${b.name}接著拉你坐於廊下調息喝溫水，動靜相宜竟覺神清氣爽。`,
      health: 5,
      comprehension: randInt(4, 7),
    }),
  },

  // 26. unorthodox + unorthodox
  {
    id: 'ppauto_m_unorthodox_unorthodox',
    catA: 'unorthodox',
    catB: 'unorthodox',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `半夜肚子餓，${a.role}${a.name}與${b.role}${b.name}竟合夥帶你摸進灶房烤紅薯，三人躲在柴堆後分吃，還叮囑你天亮別說漏嘴。`,
      health: 3,
      fortune: randInt(5, 9),
      morality: -3,
    }),
  },

  // 27. unorthodox + hermit
  {
    id: 'ppauto_m_unorthodox_hermit',
    catA: 'unorthodox',
    catB: 'hermit',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `廊下對弈時，${a.role}${a.name}趁機教你悄悄挪子耍滑頭，${b.role}${b.name}闔眼一笑反手圍死大龍，逗得你拍手叫絕。`,
      comprehension: randInt(5, 9),
      fortune: randInt(4, 7),
    }),
  },

  // 28. hermit + hermit
  {
    id: 'ppauto_m_hermit_hermit',
    catA: 'hermit',
    catB: 'hermit',
    minAge: 6,
    maxAge: 10,
    weight: 12,
    resolve: (_s, a, b) => ({
      text: `深秋霜夜，${a.role}${a.name}與${b.role}${b.name}陪你圍坐廊下聽風飲茶，遠村犬吠零落，山居雖清冷，你卻生出幾分定氣。`,
      comprehension: randInt(5, 9),
      fortune: randInt(5, 8),
    }),
  },
];
