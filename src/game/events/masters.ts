import { getTotalMartial } from '../attributes';
import { pickFreshText, randInt } from '../eventRunner';
import type {
  EventEffect,
  GameState,
  MainEventDef,
  MasterBackgroundId,
  MasterInfo,
  MinorEventDef,
} from '../types';

export const MASTER_BACKGROUNDS: Record<
  MasterBackgroundId,
  { label: string; names: string[]; minAge: number; maxAge: number }
> = {
  orthodox_elder: {
    label: '名門長老',
    names: ['沈默', '陸衡', '岳清風', '凌霄子', '白雲真人', '沈蒼柏'],
    minAge: 40,
    maxAge: 56,
  },
  wandering_drunk: {
    label: '醉酒怪俠',
    names: ['蘇白', '胡七', '酒狂老呂', '曲三叔', '花不留'],
    minAge: 36,
    maxAge: 54,
  },
  sword_maniac: {
    label: '隱世劍癡',
    names: ['謝塵', '燕離', '莫問天', '冷霜客', '斷水先生', '柳殘陽'],
    minAge: 38,
    maxAge: 55,
  },
  beggar_elder: {
    label: '群丐長老',
    names: ['錢三', '魯大碗', '竹杖老周', '陳九翁', '笑面乞翁'],
    minAge: 42,
    maxAge: 58,
  },
  zen_abbot: {
    label: '古剎高僧',
    names: ['慧明', '無垢', '澄心方丈', '無塵禪師', '清淨法師'],
    minAge: 44,
    maxAge: 60,
  },
  poison_hermit: {
    label: '毒醫鬼手',
    names: ['溫老', '青蛇姥姥', '百草怪醫', '幽谷婆婆', '銀針雪娘'],
    minAge: 38,
    maxAge: 55,
  },
  demon_lord: {
    label: '魔門護法',
    names: ['厲天', '韓烈', '玄陰右使', '紅蓮聖姑', '赤焰老魔'],
    minAge: 36,
    maxAge: 54,
  },
  martial_coach: {
    label: '武館宗師',
    names: ['趙震', '宋剛', '韓教頭', '雷老虎', '鐵臂周威'],
    minAge: 35,
    maxAge: 52,
  },
};

export function createMaster(backgroundId: MasterBackgroundId): MasterInfo {
  const spec = MASTER_BACKGROUNDS[backgroundId];
  const name = spec.names[randInt(0, spec.names.length - 1)];
  return {
    name,
    age: randInt(spec.minAge, spec.maxAge),
    alive: true,
    backgroundId,
    backgroundLabel: spec.label,
  };
}

// 5 場「零劇透有機拜師」江湖兩難遭遇（唔再直接寫「要不要拜師」，揀中對應態度先驚喜揭曉高人身份！）
export const MASTER_MAIN_EVENTS: MainEventDef[] = [
  {
    id: 'master_hidden_drunk_beggar',
    title: '酒樓賴帳老丐',
    weight: 10,
    conditions: {
      minAge: 12,
      maxAge: 34,
      requiresMaster: false,
      once: true,
    },
    description:
      '酒樓裡一片大亂：一名衣衫襤褸、滿身酒氣的老乞丐偷喝了兩壺燒刀子還打翻掌櫃茶壺，夥計們正抄起木棒圍毆他。老丐嘻皮笑臉抱頭鼠竄，卻順手把一塊溫潤古玉掉在你腳邊。',
    options: [
      {
        id: 'pay_and_chicken',
        label: '替老乞丐付清二十兩酒錢，還順手買隻熱燒雞塞給他',
        hint: '白白破財替無賴解圍，掌櫃都覺得你傻',
        resolve: (s) => {
          const bg: MasterBackgroundId = Math.random() < 0.5 ? 'beggar_elder' : 'wandering_drunk';
          const master = createMaster(bg);
          return {
            text: `老乞丐咬一口燒雞忽然斂起嬉笑，單手一拂竟震開滿地碎瓷！原來他竟是隱世多年的${master.backgroundLabel}「${master.name}」，大笑稱你對胃口，硬收你做關門弟子並贈你白玉酒壺！`,
            silver: -Math.min(s.silver, 20),
            skills: { palm: 9, qinggong: 7 },
            unlockMartial: true,
            setMaster: master,
            addItems: ['白玉酒壺'],
          };
        },
      },
      {
        id: 'fair_mediate',
        label: '攔住夥計不許私刑，但也按住老丐要他刷碗抵債',
        hint: '有理有據，保住公道與銀兩',
        isDefault: true,
        resolve: () => ({
          text: '你幾句公道話說得掌櫃與老丐都沒脾氣，老丐嘀咕了兩句老實去後廚洗碗，街坊誇你處事沉穩。',
          comprehension: 5,
          fame: 5,
          morality: 4,
        }),
      },
      {
        id: 'pocket_jade',
        label: '冷眼旁觀，趁亂悄悄撿起腳邊那塊無名古玉離去',
        hint: '不問是非，先撈一件神秘舊物到手',
        resolve: () => ({
          text: '你不動聲色用腳蓋住古玉，待眾人鬧作一團時俯身收入懷中。這塊「無名古玉」摸上去溫潤異常，絕非凡品。',
          morality: -8,
          fortune: 5,
          addItems: ['無名古玉'],
        }),
      },
      {
        id: 'odor_clear_tavern',
        label: '大步擠進人堆張開雙臂替老丐擋棒，憑渾身奇異體味清場',
        hint: '不花一文銀兩，以獨門異味瞬間逼退眾人',
        isSecret: true,
        available: (s) => s.tags.includes('奇異臭狐'),
        resolve: () => {
          const bg: MasterBackgroundId = Math.random() < 0.5 ? 'beggar_elder' : 'wandering_drunk';
          const master = createMaster(bg);
          return {
            text: `你雙臂一展，渾身奇異狐臭瞬間燻得滿樓夥計涕淚橫流、丟下木棒四散奔逃！唯獨久慣酒氣的老丐拍腿大笑，稱你這身異味堪比護體神功——原來他竟是隱世多年的${master.backgroundLabel}「${master.name}」，當場免去酒錢硬收你為徒並贈白玉酒壺！`,
            skills: { palm: 11, qinggong: 9 },
            fortune: 5,
            unlockMartial: true,
            setMaster: master,
            addItems: ['白玉酒壺'],
          };
        },
      },
    ],
  },
  {
    id: 'master_hidden_rain_swordsman',
    title: '破廟削竹老漢',
    weight: 10,
    conditions: {
      minAge: 13,
      maxAge: 36,
      requiresMaster: false,
      once: true,
    },
    description:
      '暴雨如注，破廟裡一名沉默寡言、滿面鬍渣的落魄老漢正用鈍刀慢條斯理削著竹枝。三名佩刀惡漢闖入避雨，嫌老漢佔了乾地，一腳踢翻他身旁冷茶並舉刀喝罵。',
    options: [
      {
        id: 'shield_old_man',
        label: '遞給老漢半塊乾糧，挺身擋在前面叫惡漢別欺負老人',
        hint: '可能惹來皮肉之苦，但見不得以強凌弱',
        resolve: () => {
          const master = createMaster('sword_maniac');
          return {
            text: `你才剛捱了一下推搡，沉默老漢卻忽然抬眼——他只用手中半截竹枝輕輕一畫，三名惡漢佩刀齊齊斷成兩截逃命而去！原來他竟是傳說中的${master.backgroundLabel}「${master.name}」，默然點頭收你為徒！`,
            health: -4,
            skills: { sword: 11, neigong: 6 },
            unlockMartial: true,
            morality: 6,
            setMaster: master,
          };
        },
      },
      {
        id: 'buy_peace',
        label: '掏出十兩碎銀替老漢買個位置，息事寧人',
        hint: '花小錢消災，不冒受傷風險',
        isDefault: true,
        resolve: (s) => ({
          text: '惡漢掂量著銀子罵罵咧咧坐到另一邊，老漢臨走前深深看了你一眼，留下一塊刻著劍痕的竹片。',
          silver: -Math.min(s.silver, 10),
          skills: { sword: 4 },
          unlockMartial: true,
          morality: 4,
        }),
      },
      {
        id: 'watch_quietly',
        label: '縮回牆角裝睡，只暗中留意老漢削竹的奇特手勢',
        hint: '明哲保身，暗中學藝',
        resolve: () => ({
          text: '你冷眼旁觀不敢多事，卻見老漢被推搡時手腕毫無晃動、削出的竹屑竟片片厚薄一致，暗暗記下這手發勁法門。',
          comprehension: 6,
          skills: { sword: 3 },
          unlockMartial: true,
        }),
      },
    ],
  },
  {
    id: 'master_hidden_alley_herbalist',
    title: '暗巷怪藥翁',
    weight: 9,
    conditions: {
      minAge: 13,
      maxAge: 36,
      requiresMaster: false,
      once: true,
    },
    description:
      '城西巷尾一陣喧嘩：一個背著破藥簍的陰沉老人竟放出五彩蜈蚣嚇哭偷摘藥草的頑童，引來十幾名街坊拿著掃帚石塊怒罵「毒老怪」、要把他趕出城去。',
    options: [
      {
        id: 'defend_herbalist',
        label: '細看發現蜈蚣早已被拔掉毒牙，當眾替老人澄清並幫他撿回藥草',
        hint: '替古怪老人解圍，恐遭街坊白眼',
        resolve: () => {
          const master = createMaster('poison_hermit');
          return {
            text: `街坊半信半疑散去後，怪老人陰惻惻一笑：「總算遇上個不瞎的。」原來他竟是令正邪聞名的${master.backgroundLabel}「${master.name}」，當場收你為徒並擲來一隻「雙面藥囊」！`,
            skills: { qimen: 11, neigong: 5 },
            unlockMartial: true,
            comprehension: 4,
            setMaster: master,
            addItems: ['雙面藥囊'],
          };
        },
      },
      {
        id: 'buy_book_from_chaos',
        label: '趁亂出四十兩向老人買下他藥簍裡掉出的泛黃古醫經',
        hint: '花銀兩換寶物，不沾一身是非',
        resolve: (s) => ({
          text: '老人冷哼一聲收下四十兩把破書丟給你便轉身消失於暗巷；你翻開一看竟是失傳已久的「青囊醫典」！',
          silver: -Math.min(s.silver, 40),
          comprehension: 4,
          addItems: ['青囊醫典'],
        }),
      },
      {
        id: 'protect_kids',
        label: '先護住嚇壞的頑童把他們帶回父母身邊，不理怪老人去向',
        hint: '安撫百姓，增心性與名望',
        isDefault: true,
        resolve: () => ({
          text: '你把哭喊的孩子們平安送回家，街坊連聲道謝，那個怪老人則不知所蹤。',
          morality: 8,
          fame: 5,
        }),
      },
      {
        id: 'pick_up_centipede',
        label: '面不改色徒手拈起五彩蜈蚣放回藥簍，笑問老翁還缺幾味藥引',
        hint: '百毒不侵之軀無懼毒物，直探老翁真正來歷',
        isSecret: true,
        available: (s) => s.tags.includes('百毒不侵'),
        resolve: () => {
          const master = createMaster('poison_hermit');
          return {
            text: `滿巷街坊嚇得倒退三步，你卻徒手拈起五彩毒蜈毫髮無傷！怪藥翁雙眼驟亮，揮袖散去人群後哈哈大笑：「老夫尋了半生，總算遇見天生的試藥奇才！」原來他正是${master.backgroundLabel}「${master.name}」，當場收你為衣缽傳人並傾囊相授！`,
            skills: { qimen: 15, neigong: 7 },
            comprehension: 6,
            unlockMartial: true,
            setMaster: master,
            addItems: ['青囊醫典'],
            addTags: ['通曉醫理'],
          };
        },
      },
    ],
  },
  {
    id: 'master_hidden_wounded_stranger',
    title: '雪夜柴房血客',
    weight: 9,
    conditions: {
      minAge: 14,
      maxAge: 36,
      requiresMaster: false,
      once: true,
    },
    description:
      '雪夜三更，一名渾身染血、眼神森冷的黑衣人翻牆闖進你落腳的柴房；外頭火把通明，傳來正派巡哨高喊「搜捕邪道重犯」的腳步聲。',
    options: [
      {
        id: 'hide_stranger',
        label: '咬牙吹熄油燈將他藏進草堆，替他止血扛過門外盤查',
        hint: '冒大險包庇來歷不明之人，心性偏離正統',
        resolve: () => {
          const master = createMaster('demon_lord');
          return {
            text: `你面不改色打發走巡哨後，黑衣人緩緩拭去嘴角血跡冷笑：「夠膽色。」原來他正是威震黑道的${master.backgroundLabel}「${master.name}」，當場傳你霸道心法並收你為徒！`,
            health: -4,
            morality: -14,
            skills: { neigong: 10, qinggong: 7 },
            unlockMartial: true,
            setMaster: master,
            setSect: '玄陰教',
            setSectRank: '教眾',
          };
        },
      },
      {
        id: 'give_bandage_leave',
        label: '既不報官亦不留人，丟下一捲止血布與金創藥催他翻後窗速走',
        hint: '留一線餘地，保自己清白',
        isDefault: true,
        resolve: () => ({
          text: '黑衣人深深看了你一眼，臨走前反手丟下一件貼身「金絲軟甲」作謝禮便翻牆消失在雪夜裡！',
          fortune: 5,
          addItems: ['金絲軟甲'],
        }),
      },
      {
        id: 'tip_patrol',
        label: '拉開柴房木門向巡哨示警，領取官府正道賞銀',
        hint: '大義滅邪兼得厚賞，但也結下陰狠因果',
        resolve: () => ({
          text: '巡哨蜂擁而上制伏了重傷黑衣人，領頭大俠讚你深明大義，當場奉上一百五十兩賞銀！',
          silver: 150,
          fame: 10,
          morality: 4,
        }),
      },
    ],
  },
  {
    id: 'master_hidden_sweeping_elder',
    title: '校場掃地老伯',
    weight: 10,
    conditions: {
      minAge: 12,
      maxAge: 34,
      requiresMaster: false,
      once: true,
    },
    description:
      '城中校場外，幾個錦衣公子嫌一名掃地老伯揚起塵土，故意推倒老人還踩斷他的竹掃帚。你卻瞥見老伯摔倒那一瞬腰馬微沉、落地竟半點灰塵未起。',
    options: [
      {
        id: 'help_and_ask',
        label: '默默扶起老伯、替他買把新掃帚，並虛心請教剛才落地卸力的門道',
        hint: '細心尊老，也許能從尋常人身上學到真本事',
        resolve: (s) => {
          const bg: MasterBackgroundId = Math.random() < 0.5 ? 'orthodox_elder' : 'martial_coach';
          const master = createMaster(bg);
          return {
            text: `老伯拍掉衣衫塵土朗聲大笑：「小小年紀竟有這般眼力！」原來他正是隱名市井的${master.backgroundLabel}「${master.name}」，當場點頭收你為徒，傳你正統根基！`,
            silver: -Math.min(s.silver, 5),
            skills: bg === 'orthodox_elder' ? { sword: 9, neigong: 7 } : { palm: 10, neigong: 6 },
            unlockMartial: true,
            morality: 6,
            setMaster: master,
          };
        },
      },
      {
        id: 'scold_nobles',
        label: '當場喝止錦衣公子替老伯討回公道',
        hint: '仗義執言，漲名望但可能吃些虧',
        resolve: () => ({
          text: '你一番義正辭嚴說得眾圍觀百姓叫好，錦衣公子惱羞成怒推了你一把才悻悻離去。',
          health: -4,
          morality: 10,
          fame: 8,
        }),
      },
      {
        id: 'observe_footwork',
        label: '暗中記下老伯那式落地卸力步法，散場後獨自反覆拆演',
        hint: '不捲紛爭，憑眼力偷師化作輕功底子',
        isDefault: true,
        resolve: () => ({
          text: '你沒捲入紛爭，回家照著記憶反覆演練老伯那個卸力步法，竟摸出幾分紮實輕功底子。',
          skills: { qinggong: 5, neigong: 3 },
          unlockMartial: true,
          comprehension: 4,
        }),
      },
    ],
  },
  {
    id: 'master_test_disciple',
    title: '師父考較',
    weight: 12,
    conditions: {
      minAge: 16,
      requiresMaster: true,
      martialUnlocked: true,
      cooldown: 12,
      maxTriggersPerLife: 2,
    },
    description: (s) =>
      `師父${s.master!.name}（${s.master!.backgroundLabel}）喚你到靜室考較近年武學進境，問你願全力過招，還是請師父指點心法瓶頸。`,
    options: (s) => {
      const bg = s.master!.backgroundId;
      const sparSkills =
        bg === 'sword_maniac' || bg === 'orthodox_elder'
          ? { sword: 9, neigong: 5 }
          : bg === 'poison_hermit'
            ? { qimen: 9, neigong: 5 }
            : bg === 'demon_lord'
              ? { neigong: 8, qinggong: 7 }
              : { palm: 8, neigong: 6 };

      return [
        {
          id: 'full_spar',
          label: '傾盡全力與師父拆招百回',
          hint: '略耗健康，大幅精進師父專精武學',
          resolve: () => ({
            text: `你全力施為與師父${s.master!.name}拆招百餘合，雖氣喘吁吁，卻被點破數處致命破綻，招式大進！`,
            health: -6,
            skills: sparSkills,
            fame: 4,
          }),
        },
        {
          id: 'ask_theory',
          label: '奉茶請益，靜聽師父剖析內功心法與行氣瓶頸',
          hint: '不傷身子，穩步增加內功與悟性',
          isDefault: true,
          resolve: () => ({
            text: `師父${s.master!.name}徐徐講解運氣法門，令你豁然開朗。`,
            health: 3,
            skills: { neigong: 6 },
            comprehension: 3,
          }),
        },
        {
          id: 'ask_real_world_tactics',
          label: '備好酒菜孝敬師父，討教早年走江湖的應變偏招與奇門身法',
          hint: '略破少許碎銀，精進輕功奇門並增機緣',
          resolve: (st) => ({
            text: `酒酣耳熱間，師父${s.master!.name}將當年數次絕處逢生的脫身步法與臨陣詭招細細相授，令你大開眼界。`,
            silver: -Math.min(st.silver, 30),
            skills: { qinggong: 5, qimen: 4 },
            fortune: 4,
            morality: 4,
          }),
        },
      ];
    },
  },
];

// 8 種師父背景各自嘅「次要插曲」（清楚顯示 `觸發：師父・XXX`）
export const MASTER_MINOR_EVENTS: MinorEventDef[] = [
  {
    id: 'minor_master_orthodox',
    title: '師門訓誡',
    triggerLabel: '師父・名門長老',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['orthodox_elder'],
      cooldown: 4,
    },
    resolve: (s) =>
      s.morality <= -25
        ? {
            text: `師父${s.master!.name}聽聞你近來行事狠辣，嚴詞責罰你面壁思過三日，警告切莫誤入魔道。`,
            morality: 10,
            fame: -4,
            health: -4,
          }
        : {
            text: `師父${s.master!.name}帶你拜訪正道同盟，替你美言幾句並順手演練了一式名門劍訣。`,
            skills: { sword: 4, neigong: 3 },
            fame: 6,
            morality: 4,
          },
  },
  {
    id: 'minor_master_drunk',
    title: '醉裡傳招',
    triggerLabel: '師父・醉酒怪俠',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['wandering_drunk'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: `師父${s.master!.name}喝得大醉，拉著你買了兩壇好酒，醉眼朦朧間竟隨手演出一套鬼神莫測的醉拳步法！`,
      silver: -Math.min(s.silver, 25),
      skills: { palm: 5, qinggong: 5 },
      fortune: 2,
    }),
  },
  {
    id: 'minor_master_sword',
    title: '竹林餵劍',
    triggerLabel: '師父・隱世劍癡',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['sword_maniac'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        `師父${s.master!.name}清晨把你叫到竹林，一言不發連出三十劍逼你接招，雖劃破衣袖卻令你劍意驟凝。`,
        `師父${s.master!.name}於雨中以枯枝代劍與你拆招百合，點出你劍路三處細微滯澀。`,
      ]),
      health: -3,
      skills: { sword: 6 },
    }),
  },
  {
    id: 'minor_master_beggar',
    title: '破廟共飲',
    triggerLabel: '師父・群丐長老',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['beggar_elder'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: `師父${s.master!.name}烤了兩隻泥巴叫花雞邀你分食，酒酣耳熱間教你兩手幫中剛猛掌勁與市井消息網。`,
      health: 3,
      skills: { palm: 5, qinggong: 3 },
      fame: 4,
    }),
  },
  {
    id: 'minor_master_zen',
    title: '禪室點化',
    triggerLabel: '師父・古剎高僧',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['zen_abbot'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: `師父${s.master!.name}以佛門清淨梵音輕震你的心神，助你化開浮躁戾氣，氣血與內息俱安。`,
      health: 6,
      skills: { neigong: 5 },
      morality: 6,
      removeTags: s.tags.includes('暗傷纏身') && Math.random() < 0.35 ? ['暗傷纏身'] : [],
    }),
  },
  {
    id: 'minor_master_poison',
    title: '藥鼎試針',
    triggerLabel: '師父・毒醫鬼手',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['poison_hermit'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: pickFreshText(s, [
        `師父${s.master!.name}邊煉丹邊教你三門冷僻點穴與暗器手法，並塞給你幾包防身藥粉。`,
        `師父${s.master!.name}在藥廬拿銀針為你演示認穴解毒之法，順手傳授了一套奇門暗器手法。`,
      ]),
      skills: { qimen: 6 },
      health: 3,
    }),
  },
  {
    id: 'minor_master_demon',
    title: '魔壇試煉',
    triggerLabel: '師父・魔門護法',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['demon_lord'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: `師父${s.master!.name}不許你心慈手軟，強迫你以霸道魔功催谷內息，功力激進卻帶戾氣。`,
      skills: { neigong: 5, qinggong: 4 },
      health: -4,
      morality: -7,
    }),
  },
  {
    id: 'minor_master_coach',
    title: '樁功督課',
    triggerLabel: '師父・武館宗師',
    weight: 16,
    conditions: {
      requiresMaster: true,
      masterBackgrounds: ['martial_coach'],
      cooldown: 4,
    },
    resolve: (s) => ({
      text: `師父${s.master!.name}手拿戒尺盯著你打完十遍基本拳套，一招一式毫不含糊，根基愈發穩固。`,
      skills: { palm: 5, neigong: 3 },
      health: 2,
    }),
  },
];

// 師父年邁辭世遺澤事件（附贈各路師承壓箱遺物）
export function resolveMasterDeathEvent(state: GameState, m: MasterInfo): EventEffect {
  const strongBonus = getTotalMartial(state.skills) >= 120 ? 4 : 0;
  const grantIfMissing = (item: string) =>
    state.items.includes(item) ? undefined : [item];

  switch (m.backgroundId) {
    case 'sword_maniac': {
      const gift = grantIfMissing('天山寒霜鞘');
      return {
        text: gift
          ? `師父${m.name}（${m.age}歲・${m.backgroundLabel}）於松林靜坐羽化，臨終將畢生所悟的絕世劍譜與「天山寒霜鞘」留給了你。`
          : `師父${m.name}（${m.age}歲・${m.backgroundLabel}）於松林靜坐羽化，臨終將畢生所悟的絕世劍譜與劍意心法留給了你。`,
        skills: { sword: 14 + strongBonus, neigong: 6 },
        fame: 10,
        addItems: gift,
      };
    }
    case 'zen_abbot': {
      const gift = grantIfMissing('鎮寺沉香尺');
      return {
        text: gift
          ? `師父${m.name}（${m.age}歲・${m.backgroundLabel}）圓寂前替你摩頂灌氣，化去體內濁氣，留下慈悲佛門心傳與「鎮寺沉香尺」。`
          : `師父${m.name}（${m.age}歲・${m.backgroundLabel}）圓寂前替你摩頂灌氣，化去體內濁氣，留下慈悲佛門心傳。`,
        health: 16,
        skills: { neigong: 14 + strongBonus, palm: 6 },
        morality: 14,
        removeTags: ['暗傷纏身'],
        addItems: gift,
      };
    }
    case 'poison_hermit': {
      const gift = grantIfMissing('雙面藥囊');
      return {
        text: gift
          ? `師父${m.name}（${m.age}歲・${m.backgroundLabel}）辭世前將畢生藥典與貼身「雙面藥囊」交託給你。`
          : `師父${m.name}（${m.age}歲・${m.backgroundLabel}）辭世前將畢生藥典與獨門奇毒秘方盡數交託給你。`,
        skills: { qimen: 16 + strongBonus, neigong: 6 },
        addTags: ['通曉醫理'],
        addItems: gift,
      };
    }
    case 'demon_lord': {
      const gift = grantIfMissing('玄陰白骨令');
      return {
        text: gift
          ? `師父${m.name}（${m.age}歲・${m.backgroundLabel}）在仇敵圍攻下力戰而亡，臨死前狂笑著將「玄陰白骨令」與畢生真氣渡入你體內！`
          : `師父${m.name}（${m.age}歲・${m.backgroundLabel}）在仇敵圍攻下力戰而亡，臨死前狂笑著將畢生魔門真氣渡入你體內！`,
        skills: { neigong: 14, qinggong: 10 },
        fame: 12,
        morality: -8,
        addItems: gift,
      };
    }
    case 'beggar_elder': {
      const gift = grantIfMissing('九節青竹杖');
      return {
        text: gift
          ? `師父${m.name}（${m.age}歲・${m.backgroundLabel}）笑飲最後一碗烈酒後安然長逝，臨終將壓箱棒法心要與「九節青竹杖」傳給你，幫中兄弟無不動容。`
          : `師父${m.name}（${m.age}歲・${m.backgroundLabel}）笑飲最後一碗烈酒後安然長逝，臨終將壓箱棒法心要傳給你，幫中兄弟無不動容。`,
        skills: { palm: 12, qinggong: 8 },
        fame: 12,
        addItems: gift,
      };
    }
    case 'martial_coach': {
      const gift = grantIfMissing('青雲鐵臂環');
      return {
        text: gift
          ? `師父${m.name}（${m.age}歲・${m.backgroundLabel}）安詳辭世，將打磨半生的「青雲鐵臂環」與畢生拳譜手札託付於你。`
          : `師父${m.name}（${m.age}歲・${m.backgroundLabel}）安詳辭世，將畢生拳譜手札與少許積蓄託付於你。`,
        skills: { palm: 13 + strongBonus, neigong: 7 },
        silver: 140,
        fame: 8,
        addItems: gift,
      };
    }
    case 'wandering_drunk':
      return {
        text: `師父${m.name}（${m.age}歲・${m.backgroundLabel}）靠著老槐樹含笑醉逝，酒葫蘆底下藏著半卷從未示人的奇門身法！`,
        skills: { qinggong: 12, palm: 10 },
        fortune: 8,
        addItems: grantIfMissing('白玉酒壺'),
      };
    default:
      return {
        text: `師父${m.name}（${m.age}歲・${m.backgroundLabel}）安詳辭世，將畢生武學心得手札與少許積蓄託付於你。`,
        skills: { neigong: 10, sword: 8, palm: 8 },
        silver: 180,
        fame: 8,
        addItems: grantIfMissing('青雲鐵臂環'),
      };
  }
}
