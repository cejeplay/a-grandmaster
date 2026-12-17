import type { GameState, MartialSkillId, MartialSkills } from './types';

export const MARTIAL_SKILL_LIST: { id: MartialSkillId; label: string }[] = [
  { id: 'neigong', label: '內功' },
  { id: 'palm', label: '拳掌' },
  { id: 'sword', label: '劍法' },
  { id: 'qinggong', label: '輕功' },
  { id: 'qimen', label: '奇門' },
];

export const MARTIAL_SKILL_LABELS: Record<MartialSkillId, string> = {
  neigong: '內功',
  palm: '拳掌',
  sword: '劍法',
  qinggong: '輕功',
  qimen: '奇門',
};

export function createEmptySkills(): MartialSkills {
  return {
    neigong: 0,
    palm: 0,
    sword: 0,
    qinggong: 0,
    qimen: 0,
  };
}

// 武功總值（0–500）
export function getTotalMartial(skills: MartialSkills): number {
  return (
    skills.neigong +
    skills.palm +
    skills.sword +
    skills.qinggong +
    skills.qimen
  );
}

// 武功總值對應江湖境界（五門解除 100 封頂，可破百甚至破二百）
export function getMartialRealm(total: number): string {
  if (total >= 600) return '破界武神';
  if (total >= 450) return '武學神話';
  if (total >= 330) return '一代宗師';
  if (total >= 250) return '絕頂高手';
  if (total >= 170) return '一流高手';
  if (total >= 100) return '二流好手';
  if (total >= 40) return '三流武夫';
  return '初窺門徑';
}

// 心性（-100 ~ +100）：未達 ±15 不顯示
export function getMoralityTitle(
  morality: number
): { label: string; tone: 'good' | 'evil' } | null {
  if (morality >= 80) return { label: '大慈大悲', tone: 'good' };
  if (morality >= 50) return { label: '樂善好施', tone: 'good' };
  if (morality >= 15) return { label: '心懷仁善', tone: 'good' };
  if (morality <= -80) return { label: '一代魔頭', tone: 'evil' };
  if (morality <= -50) return { label: '惡名昭彰', tone: 'evil' };
  if (morality <= -15) return { label: '心狠手辣', tone: 'evil' };
  return null;
}

// 名望（-100 ~ +100）：未達 ±15 不顯示；負名望代表聲名狼藉／天下唾棄
export function getFameTitle(fame: number): string | null {
  if (fame >= 85) return '天下皆知';
  if (fame >= 60) return '名震一方';
  if (fame >= 35) return '頗有盛名';
  if (fame >= 15) return '小有名氣';
  if (fame <= -75) return '遺臭萬年';
  if (fame <= -45) return '天下唾棄';
  if (fame <= -15) return '聲名狼藉';
  return null;
}

export type TagTone =
  | 'legend'
  | 'martial'
  | 'medicine'
  | 'virtue'
  | 'wisdom'
  | 'wealth'
  | 'sect'
  | 'congenital'
  | 'quirk'
  | 'affliction'
  | 'default';

const TAG_TONE_MAP: Record<string, TagTone> = {
  // 江湖禁忌大人物傳承印記（瑰金傳奇色）
  針魄入微: 'legend',
  七影佛心: 'legend',
  九步劍意: 'legend',
  毒饕奇脈: 'legend',
  剪紙移脈: 'legend',

  // 門派／地位（古銅金）
  竹杖幫弟子: 'sect',
  竹杖幫幫主: 'sect',
  般若寺弟子: 'sect',
  般若寺高僧: 'sect',
  清淨庵弟子: 'sect',
  清淨庵禪師: 'sect',
  武林盟主: 'sect',

  // 武道境界／神兵／武學天賦（烈焰琥珀橙）
  天生蠻力: 'martial',
  軍旅鐵骨: 'martial',
  天生劍心: 'martial',
  玄鐵名劍: 'martial',
  千機暗器: 'martial',
  武庫傳人: 'martial',
  真氣小成: 'martial',
  鐵掌開碑: 'martial',
  踏雪無痕: 'martial',
  千機巧手: 'martial',
  先天真元: 'martial',
  開山掌聖: 'martial',
  無劍之心: 'martial',
  御風行者: 'martial',
  奇門宗師: 'martial',
  不老氣海: 'martial',
  破空拳神: 'martial',
  劍道絕巔: 'martial',
  縮地神行: 'martial',
  天機算盡: 'martial',

  // 醫道／毒抗／養生（青碧翡翠綠）
  通曉醫理: 'medicine',
  百毒不侵: 'medicine',
  藥罐奇人: 'medicine',

  // 仁善／佛緣／清修（清澈天青藍）
  赤子仁心: 'virtue',
  俠義肝膽: 'virtue',
  清心寡慾: 'virtue',
  佛緣深厚: 'virtue',
  出家僧人: 'virtue',

  // 悟性／奇才／靈覺（澄明靛藍）
  過目不忘: 'wisdom',
  心靈手巧: 'wisdom',
  山野靈覺: 'wisdom',
  晴空驚雷: 'wisdom',
  無相之體: 'wisdom',
  大智若愚: 'wisdom',
  逆運硬骨: 'wisdom',

  // 財富／人脈／市井（暖琉璃金黃）
  財緣亨通: 'wealth',
  四海人脈: 'wealth',
  散盡家財: 'wealth',
  市井油滑: 'wealth',
  無名閒人: 'wealth',
  乞兒: 'wealth',

  // 先天殘缺／異相（玄鐵銀灰青）
  雙目失明: 'congenital',
  天生跛足: 'congenital',
  天生獨臂: 'congenital',
  天生瘖啞: 'congenital',
  覆面赤斑: 'congenital',
  巨碩之軀: 'congenital',
  憨直愚鈍: 'congenital',
  天生大胃: 'congenital',
  天生白髮: 'congenital',
  痛覺遲鈍: 'congenital',
  不眠夜貓: 'congenital',
  靈敏嗅覺: 'congenital',
  逆手怪才: 'congenital',
  百獸親和: 'congenital',
  天生笑面: 'congenital',
  藥草親體: 'medicine',
  招財小手: 'wealth',

  // 奇葩怪癖／絕學歪用（梅紫羅蘭）
  爐火茶仙: 'quirk',
  神力灶王: 'quirk',
  劍雕奇人: 'quirk',
  江湖飛毛腿: 'quirk',
  巧木戲師: 'quirk',
  奇異臭狐: 'quirk',
  絕世路癡: 'quirk',
  倒頭大睡: 'quirk',
  烏鴉毒嘴: 'quirk',
  極度暈血: 'quirk',
  手汗如泉: 'quirk',
  五音不全: 'quirk',
  極度怕痛: 'quirk',
  極度社恐: 'quirk',
  天生倒反: 'quirk',

  // 負面傷病／血仇／執念／惡名（絳紅）
  暗傷纏身: 'affliction',
  背負血仇: 'affliction',
  餓殍餘生: 'affliction',
  魔氣入體: 'affliction',
  早產弱質: 'affliction',
  玄陰寒脈: 'affliction',
  天煞孤星: 'affliction',
  睚眥必報: 'affliction',
  孤僻執念: 'affliction',
  視財如命: 'affliction',
  好勇鬥狠: 'affliction',
  深沉城府: 'affliction',
  門派棄徒: 'affliction',
};

export function getTagTone(tag: string): TagTone {
  return TAG_TONE_MAP[tag] ?? 'default';
}

export const ITEM_DESCRIPTIONS: Record<string, string> = {
  玄鐵名劍: '天外玄鐵鍛造的沉雄長劍，劍氣凜然，可引動劍道奇遇與劍神路線',
  千機暗器: '藏於袖底的精巧機簧暗器匣，防身偷襲皆絕佳，可引動奇門與盜聖奇遇',
  前朝武庫錄: '匯聚百家失傳絕學的前朝內廷孤本，大幅助益五門突破與高階結局',
  金絲軟甲: '刀槍難入的貼身護甲，行走江湖屢屢替你擋下致命暗算',
  青囊醫典: '歷代神醫秘傳的藥石針灸全錄，可引動醫毒奇遇與鬼醫結局',
  無名古玉: '來歷神秘的溫潤古玉佩，暗藏前朝密藏線索與高機緣奇遇',
  千年雪蓮: '長白極寒絕巔靈珍，隨身溫養可顯著延緩花甲衰老、續命延年',
  白玉酒壺: '江湖奇人留下的異香酒壺，以酒會友常引來奇俠切磋',
  前朝密令: '能調動九州暗閣耳目的玄鐵密令，可開啟朝堂權謀與國師路線',
  家傳心經: '泛黃的家傳古卷心經，閒時默誦可靜氣養神、漸長悟性與內息',
  慈親玉墜: '父母親手託付或遺留的溫潤玉墜，攜之在身如親人在側、暗護心神',
  祖傳短刃: '吹毛斷髮的家傳防身短匕，危機關頭每每能出奇制勝',
  半錢金針匣: '天降金針・蘇半錢秘製的赤金微針匣，可救死扶傷亦可千里奪魂',
  七疤烏木珠: '七手神尼・靜殺親手盤磨的烏木佛珠，鎮壓殺氣並催出七道殘影快勁',
  九步鐵棺尺: '背棺書生・陳九步黑棺內藏的玄鐵重尺，九步之內劍步合一、無堅不摧',
  玄竹雙箸: '封喉魔・胡不飽隨身發黑玄竹筷，遇毒冒煙、夾兵封喉無往不利',
  玄鐵剪紙刀: '紙換命・左半臉用來剪紙移脈的玄鐵奇剪，能撥順死脈、窺測生死氣數',
  // 父母陰暗面與家門秘辛物品
  染血密帳: '記滿官商勾結與貪墨人命的暗紅帳冊，握之可左右權貴卻日夜沾染血腥',
  雙面藥囊: '一半裝救命靈散、一半藏見血封喉劇毒的舊藥囊，醫毒一念之間',
  血鏽捕快牌: '曾定下無辜死獄的發黑鐵腰牌，官場黑道見之皆忌憚三分',
  克扣軍符: '邊關私鑄的半枚銅虎符，暗藏軍中私利與見不得光的往事',
  暗記黑鏢旗: '繡著綠林暗紋的舊鏢旗，行經黑道山頭往往暢行無阻',
  無主斷劍: '沾染背信鮮血的無名斷劍，劍氣森寒卻總令持劍者午夜夢迴',
  噬魂蠱盅: '以黑陶封存的苗疆奇毒蠱盅，催動奇門暗術威力驚人卻傷天和',
  黑心鬼秤: '暗藏玄機的玄鐵商秤，提醒持者世間市井利慾最是無情',
  盜名舊手稿: '字跡泛黃的寒門故友遺稿，滿紙真知灼見亦滿紙難以啟齒的愧疚',
  血書殘頁: '受害者以指血寫就的殘缺手卷，既藏險招破綻也載著未雪之冤',
  // 門派與師門傳承信物
  天山寒霜鞘: '天山劍派秘鑄的寒鐵劍鞘，常年溫養佩劍可令劍氣愈見凜冽',
  九節青竹杖: '竹杖幫歷代執法長老所傳翠竹短杖，剛柔並濟、群丐見之皆服',
  鎮寺沉香尺: '古剎百年沉香木戒尺，持之打坐可鎮心魔、平順內息',
  玄陰白骨令: '玄陰教暗堂血令，威懾黑道群魔卻極易引來正道敵視',
  青雲鐵臂環: '精鋼鍛造的武館秘傳護臂，戴之練拳出掌勁力倍增',
};

export function getItemTooltip(item: string): string | undefined {
  return ITEM_DESCRIPTIONS[item];
}

// 5 個極簡 4 字普通保底收尾（專屬傳奇則由各 4–5 字主軸結局鏈觸發！）
export function getLifeVerdict(state: GameState): string {
  if (state.age < 18) return '早夭紅塵';
  if (state.silver <= 10 && !state.tags.includes('出家僧人') && state.age < 55) {
    return '飢寒客死';
  }
  if (state.age < 55) return '客死江湖';
  const total = getTotalMartial(state.skills);
  if ((state.martialUnlocked && total >= 160) || state.fame >= 65) {
    return '一方名俠';
  }
  return '凡塵終老';
}
