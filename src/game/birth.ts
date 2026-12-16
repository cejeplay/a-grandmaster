export type BackgroundCategory =
  | 'common'
  | 'trade'
  | 'scholar'
  | 'court'
  | 'martial'
  | 'unorthodox'
  | 'hermit';

export interface ParentBackground {
  id: string;
  maleLabel: string;
  femaleLabel: string;
  weight: number; // 總和為 100，即單方出現百分比
  silverMin: number; // 單方銀兩下限（父母相加，合共 0–5000 兩）
  silverMax: number; // 單方銀兩上限
  category: BackgroundCategory;
}

export interface ParentInfo {
  name: string;
  age: number; // 主角 0 歲時父母嘅年齡
  backgroundId: string;
  backgroundLabel: string;
  category: BackgroundCategory;
}

export type InitialGender = '男' | '女';

export interface StartingCharacter {
  generation: number;
  name: string;
  gender: InitialGender; // 開局為男或女，入遊戲後可隨武學或奇遇改變
  startingSilver: number; // 0-5000，由父母背景暗中計算
  father: ParentInfo;
  mother: ParentInfo;
}

const SURNAMES = [
  '沈', '林', '陳', '陸', '顧', '葉', '蘇', '韓',
  '謝', '周', '宋', '程', '許', '何', '溫', '秦',
  '唐', '傅', '方', '江', '蕭', '薛', '裴', '柳',
];

const MALE_NAMES = [
  // 二字名（單字名，約半數比例，更有武俠古風）
  '山', '河', '川', '岩', '石', '松', '柏', '淵', '舟', '衡',
  '朗', '剛', '毅', '遠', '銘', '忠', '平', '厚', '烈', '野',
  // 三字名（雙字名）
  '長風', '遠山', '青松', '振威', '守正', '阿牛', '鐵柱', '文遠',
  '景明', '寒舟', '斷雲', '平川', '德海', '重陽', '無言', '承志',
  '破虜', '驚鴻', '伯庸', '青山',
];

const FEMALE_NAMES = [
  // 二字名（單字名）
  '蘭', '梅', '竹', '蓮', '雲', '霞', '秋', '月', '寧', '柔',
  '靜', '素', '霜', '荷', '英', '秀', '清', '華', '嵐', '晴',
  // 三字名（雙字名）
  '婉清', '素心', '秀蓮', '秋月', '知微', '若霜', '玉蘭', '翠娥',
  '青羽', '明珠', '如煙', '靜姝', '紅袖', '晚晴', '雲岫', '阿菊',
  '映雪', '凝霜', '清晏', '凌波',
];

const PROTAGONIST_MALE_NAMES = [
  // 二字名
  '舟', '墨', '寒', '川', '離', '野', '朗', '策', '玄', '硯', '燼', '沉',
  // 三字名
  '無咎', '清河', '小凡', '驚蟄', '行雲', '尋真',
  '長安', '子墨', '知白', '問道', '歸鴻', '明遠',
];

const PROTAGONIST_FEMALE_NAMES = [
  // 二字名
  '霜', '箏', '嵐', '青', '寧', '月', '汐', '瑤', '微', '梨', '雪', '晴',
  // 三字名
  '念安', '聽雨', '扶搖', '見微', '初陽', '清歡',
  '若水', '晚星', '青鸞', '知秋', '疏影', '明月',
];

// 共 20 種 100% 原創金庸式武俠背景（總權重 = 100，單方 0–2500 兩，父母合計 0–5000 兩）
export const PARENT_BACKGROUNDS: ParentBackground[] = [
  // 市井百姓（34%）
  { id: 'beggar', maleLabel: '流民乞丐', femaleLabel: '流落孤女', weight: 6, silverMin: 0, silverMax: 5, category: 'common' },
  { id: 'peasant', maleLabel: '平凡農夫', femaleLabel: '平凡農婦', weight: 9, silverMin: 0, silverMax: 25, category: 'common' },
  { id: 'vendor', maleLabel: '市井小販', femaleLabel: '市井婦人', weight: 7, silverMin: 15, silverMax: 80, category: 'common' },
  { id: 'artisan', maleLabel: '手藝工匠', femaleLabel: '織布繡娘', weight: 6, silverMin: 30, silverMax: 150, category: 'common' },
  { id: 'innkeeper', maleLabel: '客棧掌櫃', femaleLabel: '客棧老闆娘', weight: 6, silverMin: 150, silverMax: 500, category: 'trade' },

  // 文醫、朝廷與商賈（28%）
  { id: 'scholar', maleLabel: '私塾先生', femaleLabel: '書香門第', weight: 5, silverMin: 50, silverMax: 220, category: 'scholar' },
  { id: 'physician', maleLabel: '遊方郎中', femaleLabel: '採藥醫女', weight: 5, silverMin: 60, silverMax: 280, category: 'scholar' },
  { id: 'constable', maleLabel: '官府捕快', femaleLabel: '衙門女眷', weight: 5, silverMin: 80, silverMax: 320, category: 'court' },
  { id: 'official', maleLabel: '朝廷文官', femaleLabel: '官宦千金', weight: 4, silverMin: 600, silverMax: 1600, category: 'court' },
  { id: 'general', maleLabel: '邊關將領', femaleLabel: '將門之女', weight: 4, silverMin: 500, silverMax: 1400, category: 'court' },
  { id: 'merchant', maleLabel: '行商富賈', femaleLabel: '商賈之女', weight: 5, silverMin: 1400, silverMax: 2500, category: 'trade' },

  // 江湖正道與武林（25%）
  { id: 'escort', maleLabel: '鏢局鏢師', femaleLabel: '鏢局女眷', weight: 6, silverMin: 100, silverMax: 400, category: 'martial' },
  { id: 'instructor', maleLabel: '武館教頭', femaleLabel: '武師傳人', weight: 6, silverMin: 120, silverMax: 480, category: 'martial' },
  { id: 'wanderer', maleLabel: '落魄劍客', femaleLabel: '江湖散人', weight: 5, silverMin: 0, silverMax: 40, category: 'martial' },
  { id: 'noble_sect', maleLabel: '名門傳人', femaleLabel: '世家千金', weight: 4, silverMin: 900, silverMax: 2100, category: 'martial' },
  { id: 'hero', maleLabel: '江湖大俠', femaleLabel: '江湖女俠', weight: 4, silverMin: 50, silverMax: 500, category: 'martial' },

  // 綠林、邪道與隱世（13%）
  { id: 'bandit', maleLabel: '綠林好漢', femaleLabel: '山寨女匪', weight: 4, silverMin: 80, silverMax: 600, category: 'unorthodox' },
  { id: 'poisoner', maleLabel: '用毒奇人', femaleLabel: '苗疆蠱女', weight: 3, silverMin: 40, silverMax: 350, category: 'unorthodox' },
  { id: 'cultist', maleLabel: '魔門中人', femaleLabel: '邪道妖女', weight: 3, silverMin: 100, silverMax: 800, category: 'unorthodox' },
  { id: 'hermit', maleLabel: '隱世高人', femaleLabel: '谷中隱士', weight: 3, silverMin: 0, silverMax: 100, category: 'hermit' },
];

function pickRandom<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function pickWeighted<T extends { weight: number }>(list: T[]): T {
  const total = list.reduce((sum, item) => sum + item.weight, 0);
  let cursor = Math.random() * total;
  for (const item of list) {
    cursor -= item.weight;
    if (cursor <= 0) return item;
  }
  return list[0];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function calculateStartingSilver(
  fatherBg: ParentBackground,
  motherBg: ParentBackground
): number {
  const fatherShare = randomInt(fatherBg.silverMin, fatherBg.silverMax);
  const motherShare = randomInt(motherBg.silverMin, motherBg.silverMax);
  return Math.max(0, Math.min(5000, fatherShare + motherShare));
}

export function generateStartingCharacter(generation: number): StartingCharacter {
  const fatherSurname = pickRandom(SURNAMES);
  const motherSurname = pickRandom(SURNAMES);

  const fatherBg = pickWeighted(PARENT_BACKGROUNDS);
  const motherBg = pickWeighted(PARENT_BACKGROUNDS);

  const father: ParentInfo = {
    name: `${fatherSurname}${pickRandom(MALE_NAMES)}`,
    age: randomInt(22, 44),
    backgroundId: fatherBg.id,
    backgroundLabel: fatherBg.maleLabel,
    category: fatherBg.category,
  };

  const mother: ParentInfo = {
    name: `${motherSurname}${pickRandom(FEMALE_NAMES)}`,
    age: randomInt(20, 40),
    backgroundId: motherBg.id,
    backgroundLabel: motherBg.femaleLabel,
    category: motherBg.category,
  };

  const gender: InitialGender = Math.random() < 0.5 ? '男' : '女';
  const namePool =
    gender === '男' ? PROTAGONIST_MALE_NAMES : PROTAGONIST_FEMALE_NAMES;
  let fullName = `${fatherSurname}${pickRandom(namePool)}`;
  if (fullName === father.name || fullName === mother.name) {
    const fallback = namePool.find(
      (g) => `${fatherSurname}${g}` !== father.name && `${fatherSurname}${g}` !== mother.name
    );
    if (fallback) fullName = `${fatherSurname}${fallback}`;
  }

  return {
    generation,
    name: fullName,
    gender,
    startingSilver: calculateStartingSilver(fatherBg, motherBg),
    father,
    mother,
  };
}
