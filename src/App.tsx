import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ACHIEVEMENT_CATALOG,
  loadSavedAchievements,
  saveUnlockedAchievements,
  type SavedAchievementRecord,
} from './game/achievements';
import {
  getFameTitle,
  getItemTooltip,
  getLifeVerdict,
  getMartialRealm,
  getMoralityTitle,
  getTagTone,
  getTotalMartial,
  MARTIAL_SKILL_LIST,
} from './game/attributes';
import { generateStartingCharacter, type StartingCharacter } from './game/birth';
import {
  advanceOneYear,
  applyChoiceOption,
  continueAfterEnding,
  createInitialGameState,
  endCurrentLife,
  retireWithEnding,
} from './game/engine';
import { LEGENDARY_HIGHLIGHT_NAMES } from './game/events/legendaryShared';
import { getMarkTooltip, getSectPerkSummary } from './game/passiveTraits';
import type { ChoiceOptionDef, GameSpeed, GameState, LifeFocus, MartialSkillId } from './game/types';

function getTriggerBadgeTone(opt: ChoiceOptionDef): 'stat' | 'identity' | 'item' {
  if (opt.triggerBadge === '寶物' || (!opt.triggerBadge && opt.isSecret)) {
    return 'item';
  }
  if (
    opt.triggerBadge === '師門' ||
    opt.triggerBadge === '師父' ||
    opt.triggerBadge === '印記' ||
    opt.triggerBadge === '出身'
  ) {
    return 'identity';
  }
  return 'stat';
}

const BASE_YEAR_MS = 10000; // 1x 速度：每 10 秒過一歲
const CHOICE_TIMEOUT_MS = 10000; // 每個抉擇事件倒數 10 秒，逾時自動作出預設抉擇

// 0（紅）→ 50（琥珀）→ 100（綠）
function getStatHue(value: number): number {
  const v = Math.max(0, Math.min(100, value));
  return v <= 50 ? 4 + (v / 50) * 38 : 42 + ((v - 50) / 50) * 98;
}

// 武功數值漸變色：1–50 白 → 淺黃；51–100 淺黃 → 橙；破 100 由 CSS 呈現螢光淺紅
function getSkillColor(value: number): string | undefined {
  if (value <= 0 || value > 100) return undefined;
  if (value <= 50) {
    const t = value / 50;
    const s = Math.round(18 + t * 74);
    const l = Math.round(95 - t * 20);
    return `hsl(48, ${s}%, ${l}%)`;
  }
  const t = (value - 50) / 50;
  const h = Math.round(48 - t * 24);
  const s = Math.round(92 + t * 4);
  const l = Math.round(75 - t * 17);
  return `hsl(${h}, ${s}%, ${l}%)`;
}

const FOCUS_META: { id: LifeFocus; label: string }[] = [
  { id: 'free', label: '隨緣' },
  { id: 'martial', label: '問道習武' },
  { id: 'wealth', label: '市井財祿' },
  { id: 'jianghu', label: '江湖風雲' },
  { id: 'cultivate', label: '修身濟世' },
];

export default function App() {
  const [character, setCharacter] = useState<StartingCharacter>(() =>
    generateStartingCharacter(1)
  );
  const [game, setGame] = useState<GameState | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<GameSpeed>(1);
  const [autoMode, setAutoMode] = useState(false);
  const [pauseOnChoice, setPauseOnChoice] = useState(false);
  const [confirmEndLife, setConfirmEndLife] = useState(false);
  const [showAllClues, setShowAllClues] = useState(false);
  const [savedAchievements, setSavedAchievements] = useState<
    Record<string, SavedAchievementRecord>
  >(() => loadSavedAchievements());
  const [yearProgress, setYearProgress] = useState(0); // 0 to 1
  const [choiceProgress, setChoiceProgress] = useState(0); // 0 to 1
  const [choicePaused, setChoicePaused] = useState(false);

  const autoModeRef = useRef(autoMode);
  autoModeRef.current = autoMode;

  const yearProgressRef = useRef(0);
  const choiceProgressRef = useRef(0);
  const rightColRef = useRef<HTMLElement | null>(null);
  const [inLifeSection, setInLifeSection] = useState(false);
  const [isMobileStacked, setIsMobileStacked] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 840 : false
  );
  const [showDesktopTop, setShowDesktopTop] = useState(false);

  // 追蹤捲動位置：手機版於右下角快速切換「人物狀態」與「控制／人生」
  useEffect(() => {
    if (!game) return;
    const updateScrollState = () => {
      const stacked = window.innerWidth <= 840;
      setIsMobileStacked(stacked);
      setShowDesktopTop(window.scrollY > 360);
      if (stacked && rightColRef.current) {
        const rect = rightColRef.current.getBoundingClientRect();
        setInLifeSection(rect.top <= 96);
      } else {
        setInLifeSection(false);
      }
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [game !== null]);

  const handleQuickJump = () => {
    if (isMobileStacked && !inLifeSection && rightColRef.current) {
      const targetY = Math.max(
        0,
        window.scrollY + rightColRef.current.getBoundingClientRect().top - 8
      );
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isYearRunning = Boolean(
    game &&
      !game.isDead &&
      !game.pendingChoice &&
      !game.activeEndingModal &&
      !isPaused
  );
  const activeChoiceId = game?.pendingChoice?.eventId ?? null;
  const isChoiceCounting = Boolean(
    game &&
      !game.isDead &&
      game.pendingChoice &&
      !game.activeEndingModal &&
      !isPaused &&
      !choicePaused &&
      !pauseOnChoice
  );

  // 自動為日誌與抉擇文案中的所有人物名字上色（零事件撰寫負擔）
  const nameHighlighter = useMemo(() => {
    if (!game) return null;
    const entries: { name: string; cls: string }[] = [
      { name: game.character.name, cls: 'name-self' },
      { name: game.character.father.name, cls: 'name-father' },
      { name: game.character.mother.name, cls: 'name-mother' },
      { name: '幽冥血尊', cls: 'name-legend' },
      ...LEGENDARY_HIGHLIGHT_NAMES.map((name) => ({ name, cls: 'name-legend' })),
    ];
    if (game.master?.name) {
      entries.push({ name: game.master.name, cls: 'name-master' });
    }
    const valid = entries
      .filter((e) => e.name && e.name.trim().length > 0)
      .sort((a, b) => b.name.length - a.name.length);
    const map = new Map<string, string>();
    for (const item of valid) {
      if (!map.has(item.name)) map.set(item.name, item.cls);
    }
    const escaped = Array.from(map.keys()).map((n) =>
      n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    if (escaped.length === 0) return null;
    return {
      regex: new RegExp(`(${escaped.join('|')})`, 'g'),
      map,
    };
  }, [game?.character.name, game?.character.father.name, game?.character.mother.name, game?.master?.name]);

  const renderColoredText = (text: string) => {
    if (!nameHighlighter) return text;
    const parts = text.split(nameHighlighter.regex);
    if (parts.length === 1) return text;
    return parts.map((part, idx) => {
      const cls = nameHighlighter.map.get(part);
      return cls ? (
        <span className={`person-name ${cls}`} key={idx}>
          {part}
        </span>
      ) : (
        part
      );
    });
  };

  // 每次解鎖新江湖成就時，自動寫入瀏覽器 localStorage 永久保存
  const unlockedCount = game?.unlockedEndings?.length ?? 0;
  useEffect(() => {
    if (!game || unlockedCount === 0) return;
    const latest = saveUnlockedAchievements(game.unlockedEndings);
    setSavedAchievements({ ...latest });
  }, [game?.character.generation, unlockedCount]);

  // 兩段式確認「結束此生」防誤觸：3 秒未再點擊自動恢復
  useEffect(() => {
    if (!confirmEndLife) return;
    const timer = window.setTimeout(() => setConfirmEndLife(false), 3000);
    return () => window.clearTimeout(timer);
  }, [confirmEndLife]);

  // 主時間條（嚴格每 10 秒只跳 1 歲，避免 React StrictMode 雙重觸發）
  useEffect(() => {
    if (!isYearRunning) return;

    const tickMs = 50;
    const step = (tickMs * speed) / BASE_YEAR_MS;

    const timer = window.setInterval(() => {
      const next = yearProgressRef.current + step;
      if (next >= 1) {
        yearProgressRef.current = 0;
        setYearProgress(0);
        setGame((curr) => (curr ? advanceOneYear(curr, autoModeRef.current) : curr));
      } else {
        yearProgressRef.current = next;
        setYearProgress(next);
      }
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isYearRunning, speed]);

  // 每次彈出新抉擇事件時重設倒數進度與暫停狀態
  useEffect(() => {
    choiceProgressRef.current = 0;
    setChoiceProgress(0);
    setChoicePaused(false);
  }, [activeChoiceId]);

  // 抉擇事件倒數條：逾時自動行預設（順其自然）選項
  useEffect(() => {
    if (!isChoiceCounting) return;

    const tickMs = 50;
    const step = tickMs / CHOICE_TIMEOUT_MS;

    const timer = window.setInterval(() => {
      const next = choiceProgressRef.current + step;
      if (next >= 1) {
        choiceProgressRef.current = 0;
        setChoiceProgress(0);
        setGame((curr) => {
          if (!curr?.pendingChoice) return curr;
          const def =
            curr.pendingChoice.options.find((o) => o.isDefault) ??
            curr.pendingChoice.options[curr.pendingChoice.options.length - 1];
          return applyChoiceOption(curr, def.id);
        });
      } else {
        choiceProgressRef.current = next;
        setChoiceProgress(next);
      }
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isChoiceCounting]);

  const handleReroll = () => {
    setCharacter((prev) => generateStartingCharacter(prev.generation + 1));
  };

  const handleStartLife = () => {
    setGame(createInitialGameState(character));
    setIsPaused(false);
    setConfirmEndLife(false);
    setSpeed(1);
    setAutoMode(false);
    yearProgressRef.current = 0;
    setYearProgress(0);
    choiceProgressRef.current = 0;
    setChoiceProgress(0);
  };

  const handleReincarnate = () => {
    const nextChar = generateStartingCharacter(character.generation + 1);
    setCharacter(nextChar);
    setGame(null);
    setIsPaused(false);
    setConfirmEndLife(false);
    setSavedAchievements(loadSavedAchievements());
    yearProgressRef.current = 0;
    setYearProgress(0);
    choiceProgressRef.current = 0;
    setChoiceProgress(0);
  };

  const handleChoose = (optionId: string) => {
    yearProgressRef.current = 0;
    setYearProgress(0);
    choiceProgressRef.current = 0;
    setChoiceProgress(0);
    setGame((curr) => (curr ? applyChoiceOption(curr, optionId) : curr));
  };

  const handleToggleAuto = () => {
    setAutoMode((prev) => {
      const next = !prev;
      if (next) {
        setPauseOnChoice(false);
        if (game?.pendingChoice) {
          const def =
            game.pendingChoice.options.find((o) => o.isDefault) ??
            game.pendingChoice.options[game.pendingChoice.options.length - 1];
          choiceProgressRef.current = 0;
          setChoiceProgress(0);
          setGame((curr) => (curr ? applyChoiceOption(curr, def.id) : curr));
        }
      }
      return next;
    });
  };

  const handleTogglePauseOnChoice = () => {
    setPauseOnChoice((prev) => {
      const next = !prev;
      if (next) setAutoMode(false);
      return next;
    });
  };

  const handleFocusChange = (focus: LifeFocus) => {
    setGame((curr) => (curr ? { ...curr, focus } : curr));
  };

  const handleContinueAfterEnding = () => {
    yearProgressRef.current = 0;
    setYearProgress(0);
    setGame((curr) => (curr ? continueAfterEnding(curr) : curr));
  };

  const handleRetireWithEnding = () => {
    setGame((curr) => (curr ? retireWithEnding(curr) : curr));
  };

  const handleEndCurrentLife = () => {
    if (!confirmEndLife) {
      setConfirmEndLife(true);
      return;
    }
    setConfirmEndLife(false);
    setGame((curr) => (curr ? endCurrentLife(curr) : curr));
  };

  const handleTogglePrimarySkill = (skillId: MartialSkillId) => {
    setGame((curr) =>
      curr
        ? {
            ...curr,
            primarySkill: curr.primarySkill === skillId ? null : skillId,
          }
        : curr
    );
  };

  // 開局畫面（0 歲投胎：極簡，悟性與機緣留待 1–10 歲隨機養成）
  if (!game) {
    return (
      <main className="birth-shell">
        <header className="top-bar">
          <div className="brand">
            <h1 className="brand-zh">轉生做大師</h1>
            <span className="brand-en">A Grandmaster</span>
          </div>
        </header>

        <section className="sheet">
          <div className="identity-row">
            <div>
              <div className="label">姓名</div>
              <div className="name-line">
                <span className="char-name name-self">{character.name}</span>
                <span className="gender-pill">{character.gender}</span>
              </div>
            </div>
          </div>

          <div className="divider" />

          <div className="block">
            <div className="block-title">父母</div>
            <div className="parents-list">
              <div className="parent-line">
                <span className="parent-role">父</span>
                <span className="parent-name-wrap">
                  <span className="parent-name name-father">{character.father.name}</span>
                  <span className="parent-age">{character.father.age}歲</span>
                </span>
                <span className={`tag tag-${character.father.category}`}>
                  {character.father.backgroundLabel}
                </span>
              </div>
              <div className="parent-line">
                <span className="parent-role">母</span>
                <span className="parent-name-wrap">
                  <span className="parent-name name-mother">{character.mother.name}</span>
                  <span className="parent-age">{character.mother.age}歲</span>
                </span>
                <span className={`tag tag-${character.mother.category}`}>
                  {character.mother.backgroundLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="birth-actions">
            <button className="secondary-btn" onClick={handleReroll}>
              重新投胎
            </button>
            <button className="primary-btn" onClick={handleStartLife}>
              開始人生
            </button>
          </div>
        </section>

        {/* 開局頁下方：江湖成就譜（不公開總數、不列未解鎖項，只記錄已解鎖成就） */}
        <section className="sheet achievement-gallery">
          <div className="gallery-head">
            <div>
              <div className="block-title">江湖成就譜</div>
              <div className="gallery-sub">
                {Object.keys(savedAchievements).length > 0
                  ? `已解鎖 ${Object.keys(savedAchievements).length} 項江湖成就`
                  : '尚未解鎖江湖成就'}
              </div>
            </div>
            {Object.keys(savedAchievements).length > 0 && (
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => setShowAllClues((v) => !v)}
              >
                {showAllClues ? '收起成就圖鑑' : '查看成就圖鑑'}
              </button>
            )}
          </div>

          {showAllClues && Object.keys(savedAchievements).length > 0 && (
            <div className="gallery-grid">
              {Object.values(savedAchievements)
                .sort((a, b) => a.firstUnlockedAt - b.firstUnlockedAt)
                .map((rec) => {
                  const meta = ACHIEVEMENT_CATALOG.find((a) => a.id === rec.id);
                  return (
                    <div
                      className="gallery-item unlocked"
                      key={rec.id}
                      title={rec.lastEpitaph}
                    >
                      <div className="gallery-item-name">
                        ★ {meta?.title ?? rec.title}
                      </div>
                      <div className="gallery-item-clue">
                        {rec.bestAge ? `${rec.bestAge} 歲達成` : '已達成'}
                        {rec.count > 1 ? ` · 共 ${rec.count} 次` : ''}
                      </div>
                      {rec.lastEpitaph && (
                        <div className="gallery-item-clue">{rec.lastEpitaph}</div>
                      )}
                    </div>
                  );
                })}
            </div>
          )}
        </section>
      </main>
    );
  }

  // 正式遊戲畫面：左 1/3 緊湊無框屬性欄 ＋ 右 2/3 時間條與人生記錄
  const remainingSec = Math.max(0, ((1 - yearProgress) * (BASE_YEAR_MS / speed)) / 1000);
  const choiceRemainingSec = Math.max(
    0,
    ((1 - choiceProgress) * CHOICE_TIMEOUT_MS) / 1000
  );
  const healthHue = Math.round(getStatHue(game.health));
  const compHue = Math.round(getStatHue(game.comprehension));
  const fortHue = Math.round(getStatHue(game.fortune));
  const moralityInfo = getMoralityTitle(game.morality);
  const fameTitle = getFameTitle(game.fame);
  const martialTotal = getTotalMartial(game.skills);

  const visibleFocuses = FOCUS_META;

  return (
    <div className="game-shell">
      {/* 左側 1/3：緊湊排版、無多餘外框，下方留白讓新屬性自然長出 */}
      <aside className="left-col">
        <div className="panel-card left-card">
          <div className="left-top-meta">
            <span className="brand-mini">轉生做大師</span>
            <span className="gen-tag">第 {game.character.generation} 世</span>
          </div>

          <div className="identity-row">
            <div className="name-line">
              <span className="char-name compact name-self">{game.character.name}</span>
              <span
                className={`gender-pill ${
                  game.gender !== game.character.gender ? 'changed' : ''
                }`}
              >
                {game.gender}
              </span>
            </div>
            <div className="silver-val compact">{game.silver} 兩</div>
          </div>

          <div className="parents-list compact">
            <div className={`parent-line ${!game.fatherAlive ? 'deceased' : ''}`}>
              <span className="parent-role">父</span>
              <span className="parent-name-wrap">
                <span className="parent-name compact name-father">{game.character.father.name}</span>
                <span className="parent-age">
                  {game.fatherAlive ? `${game.fatherAge}歲` : `已故·${game.fatherAge}歲`}
                </span>
              </span>
              <span className={`tag tag-${game.character.father.category}`}>
                {game.character.father.backgroundLabel}
              </span>
            </div>
            <div className={`parent-line ${!game.motherAlive ? 'deceased' : ''}`}>
              <span className="parent-role">母</span>
              <span className="parent-name-wrap">
                <span className="parent-name compact name-mother">{game.character.mother.name}</span>
                <span className="parent-age">
                  {game.motherAlive ? `${game.motherAge}歲` : `已故·${game.motherAge}歲`}
                </span>
              </span>
              <span className={`tag tag-${game.character.mother.category}`}>
                {game.character.mother.backgroundLabel}
              </span>
            </div>

            {game.master && (
              <div className={`parent-line master-line ${!game.master.alive ? 'deceased' : ''}`}>
                <span className="parent-role master-role">師</span>
                <span className="parent-name-wrap">
                  <span className="parent-name compact name-master">{game.master.name}</span>
                  <span className="parent-age">
                    {game.master.alive ? `${game.master.age}歲` : `已故·${game.master.age}歲`}
                  </span>
                </span>
                <span className="tag tag-master">
                  {game.master.backgroundLabel}
                </span>
              </div>
            )}
          </div>

          <div className="divider" />

          {/* 動態屬性列表（核心三維同行濃縮，無縮字遮擋） */}
          <div className="attr-list">
            <div className="core-stats-grid">
              <div className="core-stat-cell">
                <span className="attr-key">健康</span>
                <span
                  className="attr-val"
                  style={{ color: `hsl(${healthHue}, 72%, 58%)` }}
                >
                  {game.health}
                </span>
              </div>

              {game.comprehension > 0 && (
                <div className="core-stat-cell">
                  <span className="attr-key">悟性</span>
                  <span
                    className={`attr-val ${game.comprehension > 100 ? 'stat-break100' : ''}`}
                    style={
                      game.comprehension > 100
                        ? undefined
                        : { color: `hsl(${compHue}, 72%, 58%)` }
                    }
                  >
                    {game.comprehension}
                  </span>
                </div>
              )}

              {game.fortune > 0 && (
                <div className="core-stat-cell">
                  <span className="attr-key">機緣</span>
                  <span
                    className={`attr-val ${game.fortune > 100 ? 'stat-break100' : ''}`}
                    style={
                      game.fortune > 100
                        ? undefined
                        : { color: `hsl(${fortHue}, 72%, 58%)` }
                    }
                  >
                    {game.fortune}
                  </span>
                </div>
              )}
            </div>

            {(moralityInfo || fameTitle) && (
              <div className="social-stats-grid">
                {moralityInfo && (
                  <div className="attr-row social-stat-cell">
                    <span className="attr-key">心性</span>
                    <span
                      className={`attr-val ${
                        moralityInfo.tone === 'good' ? 'good' : 'evil'
                      }`}
                    >
                      {moralityInfo.label} ·{' '}
                      {game.morality > 0 ? `+${game.morality}` : game.morality}
                    </span>
                  </div>
                )}

                {fameTitle && (
                  <div className="attr-row social-stat-cell">
                    <span className="attr-key">名望</span>
                    <span className={`attr-val ${game.fame < 0 ? 'evil' : ''}`}>
                      {fameTitle} · {game.fame}
                    </span>
                  </div>
                )}
              </div>
            )}

            {game.sect && (
              <div className="sect-box">
                <div className="attr-row">
                  <span className="attr-key">師門</span>
                  <span className="attr-val">
                    {game.sect}
                    {game.sectRank ? ` · ${game.sectRank}` : ''}
                  </span>
                </div>
                {getSectPerkSummary(game.sect) && (
                  <div className="sect-perk-line">
                    {getSectPerkSummary(game.sect)}
                  </div>
                )}
              </div>
            )}

            {game.martialUnlocked && (
              <div className="martial-box">
                <div className="martial-box-head">
                  <span className="attr-key">武功</span>
                  <span className="attr-val gold">
                    {getMartialRealm(martialTotal)} · {martialTotal}
                  </span>
                </div>
                <div className="martial-subgrid">
                  {MARTIAL_SKILL_LIST.map((skill) => {
                    const val = game.skills[skill.id];
                    const isPrimary = game.primarySkill === skill.id;
                    return (
                      <button
                        type="button"
                        key={skill.id}
                        className={`skill-cell ${val > 0 ? 'has-val' : ''} ${
                          val >= 200
                            ? 'skill-break200'
                            : val > 100
                              ? 'skill-break100'
                              : ''
                        } ${isPrimary ? 'primary' : ''}`}
                        onClick={() => handleTogglePrimarySkill(skill.id)}
                        title={
                          isPrimary
                            ? `目前主修「${skill.label}」（再點取消主修）`
                            : `點擊設「${skill.label}」為練武主修`
                        }
                      >
                        <span className="skill-name">{skill.label}</span>
                        <span
                          className="skill-num"
                          style={
                            val > 0 && val <= 100
                              ? { color: getSkillColor(val) }
                              : undefined
                          }
                        >
                          {val}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 持有寶物（緊貼武功下方：有物品先顯示，可觸發專屬事件、插曲與成就） */}
          {(game.items ?? []).length > 0 && (
            <div className="items-block">
              <div className="items-label">持有寶物</div>
              <div className="marks-wrap">
                {(game.items ?? []).map((item) => {
                  const tip = getItemTooltip(item);
                  return (
                    <span
                      className={`item-pill ${tip ? 'has-tip' : ''}`}
                      key={item}
                      title={tip}
                    >
                      {item}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* 獨特印記（無分類 Tags，滑鼠懸停可查看長遠心性印記效果） */}
          {(game.tags ?? []).length > 0 && (
            <div className="marks-block">
              <div className="marks-wrap">
                {(game.tags ?? []).map((tag) => {
                  const tip = getMarkTooltip(tag);
                  return (
                    <span
                      className={`mark-pill mark-${getTagTone(tag)} ${tip ? 'has-tip' : ''}`}
                      key={tag}
                      title={tip}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* 本世已解鎖江湖成就徽章（疊於左欄最底） */}
          {(game.unlockedEndings ?? []).length > 0 && (
            <div className="endings-block">
              <div className="endings-label">本世江湖成就</div>
              <div className="marks-wrap">
                {(game.unlockedEndings ?? []).map((end) => (
                  <span
                    className="ending-badge-pill"
                    key={end.id}
                    title={`${end.unlockedAge ?? ''}歲達成：${end.epitaph}`}
                  >
                    ★ {end.title}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* 右側 2/3：時間倒數條 + 生活重心 + 抉擇卡 + 人生記錄 */}
      <section className="right-col" ref={rightColRef}>
        <header className="panel-card timer-card">
          <div className="timer-top">
            <div className="age-display">
              <span className="age-num">{game.age}</span>
              <span className="age-unit">歲</span>
              <span className="timer-status">
                {game.isDead
                  ? '此生已終'
                  : game.activeEndingModal
                    ? '達成江湖成就・待決定去留'
                    : isPaused
                      ? '已暫停'
                      : game.pendingChoice
                        ? pauseOnChoice
                          ? '抉擇暫停中・慢慢揀'
                          : choicePaused
                            ? '抉擇倒數已停止'
                            : `抉擇倒數 ${choiceRemainingSec.toFixed(1)} 秒`
                        : `${remainingSec.toFixed(1)} 秒後進入下一歲`}
              </span>
            </div>

            <div className="timer-controls">
              <button
                className={`ctrl-btn ${isPaused ? 'active' : ''}`}
                onClick={() => setIsPaused((p) => !p)}
                disabled={game.isDead}
              >
                {isPaused ? '繼續' : '暫停'}
              </button>

              <div className="speed-group">
                {([1, 2, 5] as GameSpeed[]).map((s) => (
                  <button
                    key={s}
                    className={`ctrl-btn ${speed === s ? 'active' : ''}`}
                    onClick={() => setSpeed(s)}
                    disabled={game.isDead}
                  >
                    {s}x
                  </button>
                ))}
              </div>

              <button
                className={`ctrl-btn ${pauseOnChoice ? 'pause-choice-on' : ''}`}
                onClick={handleTogglePauseOnChoice}
                disabled={game.isDead}
                title="開啟後，所有抉擇事件皆不倒數，時間暫停讓你慢慢揀"
              >
                抉擇暫停{pauseOnChoice ? '・開' : ''}
              </button>

              <button
                className={`ctrl-btn ${autoMode ? 'auto-on' : ''}`}
                onClick={handleToggleAuto}
                disabled={game.isDead}
                title="開啟後，所有事件皆自動推進"
              >
                全自動{autoMode ? '・開' : ''}
              </button>

              <button
                className={`ctrl-btn end-life-btn ${confirmEndLife ? 'confirm' : ''}`}
                onClick={handleEndCurrentLife}
                disabled={game.isDead}
                title="主動結束這一世並進入終局總結（需點擊兩次確認）"
              >
                {confirmEndLife ? '確認結束？' : '結束此生'}
              </button>
            </div>
          </div>

          <div className="countdown-track">
            <div
              className="countdown-fill"
              style={{
                width: `${game.isDead ? 100 : Math.min(100, yearProgress * 100)}%`,
              }}
            />
          </div>

          {game.age >= 11 && !game.isDead && (
            <div className="focus-bar">
              <span className="focus-caption">生活重心</span>
              <div className="focus-buttons">
                {visibleFocuses.map((item) => (
                  <button
                    key={item.id}
                    className={`focus-btn ${game.focus === item.id ? 'active' : ''}`}
                    onClick={() => handleFocusChange(item.id)}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* 達成江湖成就慶祝卡：角色未死可繼續闖蕩解鎖更多成就，亦可主動封劍結束此生 */}
        {game.activeEndingModal && !game.isDead && (
          <div className="panel-card summary-card true-ending ending-continue-card">
            <div className="summary-top">
              <div>
                <div className="summary-kicker">
                  達成江湖成就 · {game.age} 歲解鎖
                </div>
                <h2 className="summary-title">{game.activeEndingModal.title}</h2>
                <p className="summary-reason">
                  {renderColoredText(game.activeEndingModal.epitaph)}
                </p>
              </div>
              <div className="ending-action-col">
                <button
                  className="primary-btn summary-btn"
                  onClick={handleContinueAfterEnding}
                >
                  繼續闖蕩紅塵
                </button>
                <button
                  className="secondary-btn summary-btn"
                  onClick={handleRetireWithEnding}
                >
                  功成身退・結束此生
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 真正終局（角色辭世或主動封劍歸塵）：展示本世所有解鎖成就！ */}
        {game.isDead && (
          <div className={`panel-card summary-card ${(game.unlockedEndings ?? []).length > 0 ? 'true-ending' : ''}`}>
            <div className="summary-top">
              <div>
                <div className="summary-kicker">
                  {(game.unlockedEndings ?? []).length > 0
                    ? `此生終局 · 享年 ${game.age} 歲 · 共達成 ${(game.unlockedEndings ?? []).length} 項江湖成就`
                    : `此生終局 · 享年 ${game.age} 歲`}
                </div>
                <h2 className="summary-title">
                  {game.ending ? game.ending.title : getLifeVerdict(game)}
                </h2>
                <p className="summary-reason">
                  {renderColoredText(
                    game.deathReason || (game.ending ? game.ending.epitaph : '')
                  )}
                </p>
                {(game.unlockedEndings ?? []).length > 0 && (
                  <div className="summary-endings-shelf">
                    {(game.unlockedEndings ?? []).map((end) => (
                      <span
                        className="ending-badge-pill"
                        key={end.id}
                        title={end.epitaph}
                      >
                        ★ {end.unlockedAge ? `${end.unlockedAge}歲・` : ''}
                        {end.title}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <button className="primary-btn summary-btn" onClick={handleReincarnate}>
                再轉一世
              </button>
            </div>
          </div>
        )}

        {/* 重大抉擇事件卡（帶 10 秒倒數條，點擊卡片任何位置即可停止倒數） */}
        {game.pendingChoice && !game.isDead && (
          <div
            className={`panel-card choice-card ${choicePaused || isPaused || pauseOnChoice ? 'countdown-stopped' : ''}`}
            onClick={() => {
              if (!choicePaused && !pauseOnChoice) setChoicePaused(true);
            }}
          >
            <div
              className={`choice-timer-zone ${choicePaused || isPaused || pauseOnChoice ? 'paused' : ''}`}
              onClick={(e) => {
                if (choicePaused && !pauseOnChoice) {
                  e.stopPropagation();
                  setChoicePaused(false);
                }
              }}
              title={
                pauseOnChoice
                  ? '已開啟「抉擇暫停」，無須倒數'
                  : choicePaused
                    ? '點擊繼續倒數'
                    : '點擊卡片任何位置停止倒數'
              }
            >
              <div className="choice-head-row">
                <span className="choice-kicker">{game.age} 歲 · 關鍵抉擇</span>
                <span className="choice-timer-text">
                  {pauseOnChoice
                    ? '抉擇暫停中・慢慢揀'
                    : isPaused || choicePaused
                      ? '倒數已停止'
                      : `${choiceRemainingSec.toFixed(1)} 秒後自動抉擇`}
                </span>
              </div>

              <div className="choice-countdown-track">
                <div
                  className="choice-countdown-fill"
                  style={{
                    width: `${pauseOnChoice ? 100 : Math.max(0, (1 - choiceProgress) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <h2 className="choice-title">{game.pendingChoice.title}</h2>
            <p className="choice-desc">{renderColoredText(game.pendingChoice.description)}</p>
            <div className="choice-options">
              {game.pendingChoice.options.map((opt) => (
                <button
                  key={opt.id}
                  className={`choice-btn ${opt.isDefault ? 'default-opt' : ''} ${
                    opt.isSecret ? 'secret-opt' : opt.triggerBadge ? 'triggered-opt' : ''
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleChoose(opt.id);
                  }}
                >
                  <span className="choice-opt-label">
                    {opt.triggerBadge ? (
                      <span className={`opt-trigger-badge tone-${getTriggerBadgeTone(opt)}`}>
                        {opt.triggerBadge}
                      </span>
                    ) : (
                      opt.isSecret && <span className="secret-badge">奇緣</span>
                    )}
                    {opt.label}
                  </span>
                  {opt.hint && <span className="choice-opt-hint">{opt.hint}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 生平記錄（每歲一個 box；若有插曲則分上下兩部分，並標示觸發來源） */}
        <div className="panel-card log-card">
          <div className="log-header">生平記錄</div>
          <div className="log-list">
            {game.logs.map((entry) => (
              <article
                className={`log-item ${entry.isMajor ? 'major' : ''}`}
                key={entry.id}
              >
                <div className="log-main-part">
                  <span className="log-age">{entry.age} 歲</span>
                  <div className="log-body">
                    <p className="log-text">{renderColoredText(entry.text)}</p>
                    {entry.deltas.length > 0 && (
                      <div className="delta-row">
                        {entry.deltas.map((d, idx) => (
                          <span
                            className={`delta-pill delta-${d.tone}`}
                            key={`${entry.id}-d-${idx}`}
                          >
                            {d.label} {d.value}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {entry.minor && (
                  <div className="log-minor-part">
                    <span className="log-minor-label">插曲</span>
                    <div className="log-body">
                      <div className="minor-meta-row">
                        {entry.minor.title && (
                          <span className="minor-title">{entry.minor.title}</span>
                        )}
                        <span className="minor-trigger">
                          觸發：{entry.minor.triggerLabel}
                        </span>
                      </div>
                      <p className="log-text minor-text">
                        {renderColoredText(entry.minor.text)}
                      </p>
                      {entry.minor.deltas.length > 0 && (
                        <div className="delta-row">
                          {entry.minor.deltas.map((d, idx) => (
                            <span
                              className={`delta-pill delta-${d.tone}`}
                              key={`${entry.minor!.id}-d-${idx}`}
                            >
                              {d.label} {d.value}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 右下角固定快速跳轉掣：手機一鍵在「人物狀態」與「控制／人生」之間上下切換 */}
      {(isMobileStacked || showDesktopTop) && (
        <button
          type="button"
          className={`quick-jump-btn ${
            isMobileStacked && !inLifeSection && game.pendingChoice ? 'has-choice' : ''
          }`}
          onClick={handleQuickJump}
          aria-label={
            isMobileStacked
              ? inLifeSection
                ? '跳返最頂查看人物狀態'
                : '跳落人生經歷與抉擇'
              : '返回頁面頂部'
          }
        >
          {isMobileStacked
            ? inLifeSection
              ? '↑ 狀態'
              : game.pendingChoice
                ? '↓ 抉擇'
                : '↓ 人生'
            : '↑ 頂部'}
        </button>
      )}
    </div>
  );
}
