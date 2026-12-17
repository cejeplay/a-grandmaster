import { randInt } from '../eventRunner';
import type { DualParentAutoEventDef } from './parentPairAutoTypes';

// 雙親組合極端／罕見自動奇遇（12 條；除出身配對吻合外，仍須通過獨立低機率門檻 chance < 0.30）
export const PARENT_PAIR_AUTO_RARE: DualParentAutoEventDef[] = [
  // 1. martial + unorthodox
  {
    id: 'ppauto_rare_martial_unorthodox',
    catA: 'martial',
    catB: 'unorthodox',
    minAge: 8,
    maxAge: 15,
    weight: 22,
    chance: 0.24,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `寒夜你突發急症，${a.role}${a.name}與${b.role}${b.name}正邪雙勁同渡救命，你渾身瘀傷卻陰錯陽差百毒難侵，更獲贈一只雙面藥囊。`,
      health: -14,
      unlockMartial: true,
      skills: { neigong: 10, qimen: 8 },
      addItems: s.items.includes('雙面藥囊') ? undefined : ['雙面藥囊'],
      addTags: ['百毒不侵'],
    }),
  },

  // 2. court + unorthodox
  {
    id: 'ppauto_rare_court_unorthodox',
    catA: 'court',
    catB: 'unorthodox',
    minAge: 9,
    maxAge: 15,
    weight: 22,
    chance: 0.24,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `清掃閣樓夾壁時，你撞見${a.role}${a.name}塵封的朝廷密令與${b.role}${b.name}埋藏的綠林財圖，你不聲不響暗吞厚銀並收起密令。`,
      silver: randInt(420, 680),
      morality: -12,
      comprehension: 10,
      addItems: s.items.includes('前朝密令') ? undefined : ['前朝密令'],
      addTags: ['深沉城府'],
    }),
  },

  // 3. scholar + unorthodox
  {
    id: 'ppauto_rare_scholar_unorthodox',
    catA: 'scholar',
    catB: 'unorthodox',
    minAge: 7,
    maxAge: 15,
    weight: 22,
    chance: 0.25,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `${a.role}${a.name}批註的醫經殘卷，竟意外補全了${b.role}${b.name}禁書裡的絕毒缺頁；兩人震驚焚稿前，你搶下這半卷奇典。`,
      comprehension: 12,
      unlockMartial: true,
      skills: { qimen: 10 },
      morality: -6,
      addItems: s.items.includes('青囊醫典') ? undefined : ['青囊醫典'],
      addTags: ['通曉醫理'],
    }),
  },

  // 4. hermit + martial
  {
    id: 'ppauto_rare_hermit_martial',
    catA: 'hermit',
    catB: 'martial',
    minAge: 8,
    maxAge: 15,
    weight: 22,
    chance: 0.26,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `雪崖破曉，${a.role}${a.name}與${b.role}${b.name}難得並肩合演畢生劍氣與吐納絕藝，你於霜風中豁然開悟，並獲賜寒霜劍鞘。`,
      unlockMartial: true,
      skills: { sword: 12, neigong: 12 },
      comprehension: 10,
      addItems: s.items.includes('天山寒霜鞘') ? undefined : ['天山寒霜鞘'],
      addTags: ['天生劍心'],
    }),
  },

  // 5. common + hermit
  {
    id: 'ppauto_rare_common_hermit',
    catA: 'common',
    catB: 'hermit',
    minAge: 6,
    maxAge: 15,
    weight: 22,
    chance: 0.26,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `${a.role}${a.name}翻墾菜畦挖出瑩白異根，${b.role}${b.name}失聲驚呼竟是千年雪蓮！二人煎半株靈髓與你服下，餘珍縫入行囊。`,
      health: 18,
      fortune: 16,
      unlockMartial: true,
      skills: { neigong: 10 },
      addItems: s.items.includes('千年雪蓮') ? undefined : ['千年雪蓮'],
      addTags: ['先天真元'],
    }),
  },

  // 6. trade + court
  {
    id: 'ppauto_rare_trade_court',
    catA: 'trade',
    catB: 'court',
    minAge: 8,
    maxAge: 15,
    weight: 22,
    chance: 0.22,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `朝廷鹽政驟變席捲全州，${a.role}${a.name}與${b.role}${b.name}徹夜孤注一擲暗囤鹽引，家財一夜翻倍，卻也在你心中種下利慾與血帳。`,
      silver: randInt(600, 950),
      morality: -14,
      fame: -8,
      addItems: s.items.includes('染血密帳') ? undefined : ['染血密帳'],
      addTags: ['視財如命'],
    }),
  },

  // 7. martial + court
  {
    id: 'ppauto_rare_martial_court',
    catA: 'martial',
    catB: 'court',
    minAge: 9,
    maxAge: 15,
    weight: 22,
    chance: 0.22,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `舊日邊關老將登門探望${a.role}${a.name}與${b.role}${b.name}，感念舊情特贈前朝武庫金絲軟甲，並親授數招沙場搏殺絕藝。`,
      fame: 14,
      unlockMartial: true,
      skills: { sword: 8, palm: 8 },
      addItems: s.items.includes('金絲軟甲') ? undefined : ['金絲軟甲'],
      addTags: ['俠義肝膽'],
    }),
  },

  // 8. common + unorthodox
  {
    id: 'ppauto_rare_common_unorthodox',
    catA: 'common',
    catB: 'unorthodox',
    minAge: 6,
    maxAge: 15,
    weight: 22,
    chance: 0.24,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `${b.role}${b.name}暗將奪命機簧匣藏入${a.role}${a.name}的粗布針線籃護身，你好奇擺弄險些斷指，卻竟由此參透千機暗括。`,
      health: -10,
      unlockMartial: true,
      skills: { qimen: 12 },
      comprehension: 8,
      addItems: s.items.includes('千機暗器') ? undefined : ['千機暗器'],
      addTags: ['千機巧手'],
    }),
  },

  // 9. scholar + court
  {
    id: 'ppauto_rare_scholar_court',
    catA: 'scholar',
    catB: 'court',
    minAge: 7,
    maxAge: 15,
    weight: 22,
    chance: 0.22,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `致仕太傅來訪${a.role}${a.name}與${b.role}${b.name}，竟自舊家譜夾頁破譯出前朝武庫暗碼，驚歎你靈慧非常，慨然相贈孤本。`,
      comprehension: 16,
      fame: 12,
      fortune: 10,
      addItems: s.items.includes('前朝武庫錄') ? undefined : ['前朝武庫錄'],
      addTags: ['過目不忘'],
    }),
  },

  // 10. trade + unorthodox
  {
    id: 'ppauto_rare_trade_unorthodox',
    catA: 'trade',
    catB: 'unorthodox',
    minAge: 8,
    maxAge: 15,
    weight: 22,
    chance: 0.25,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `${a.role}${a.name}後院黑市突遭劫場，${b.role}${b.name}三息之間雷霆滅口，反手將橫財與一枚溫潤古玉拋入你懷中令你守口如瓶。`,
      silver: randInt(260, 420),
      morality: -14,
      fortune: 12,
      addItems: s.items.includes('無名古玉') ? undefined : ['無名古玉'],
      addTags: ['市井油滑'],
    }),
  },

  // 11. common + common
  {
    id: 'ppauto_rare_common_common',
    catA: 'common',
    catB: 'common',
    minAge: 5,
    maxAge: 14,
    weight: 22,
    chance: 0.2,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `狂雷劈裂茅舍後院老槐樹，${a.role}${a.name}與${b.role}${b.name}冒雨自焦根下掘出前代寒士石匣，你雖遭餘震挫傷卻得秘傳心經。`,
      fortune: 18,
      health: -6,
      unlockMartial: true,
      skills: { neigong: 10, palm: 8 },
      addItems: s.items.includes('家傳心經') ? undefined : ['家傳心經'],
      addTags: ['逆運硬骨'],
    }),
  },

  // 12. martial + martial
  {
    id: 'ppauto_rare_martial_martial',
    catA: 'martial',
    catB: 'martial',
    minAge: 9,
    maxAge: 15,
    weight: 22,
    chance: 0.22,
    isRare: true,
    resolve: (s, a, b) => ({
      text: `宿敵深夜破門踢館，${a.role}${a.name}與${b.role}${b.name}聯手三招雷霆震碎敵刃，你雖被勁風震傷，卻拾起斷劍燃起滿腔戰意。`,
      health: -10,
      fame: 16,
      unlockMartial: true,
      skills: { sword: 12, palm: 10 },
      addItems: s.items.includes('無主斷劍') ? undefined : ['無主斷劍'],
      addTags: ['俠義肝膽'],
    }),
  },
];
