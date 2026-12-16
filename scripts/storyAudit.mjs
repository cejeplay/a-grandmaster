import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';

const workspace = process.cwd();
const require = createRequire(path.join(workspace, 'package.json'));
const esbuild = require('esbuild');

const count = Number(process.argv[2] || 20);
const outPath = process.argv[3] || '';

const entryCode = `
import { generateStartingCharacter } from './src/game/birth';
import { createInitialGameState, advanceOneYear, applyChoiceOption, continueAfterEnding, retireWithEnding } from './src/game/engine';
import { getLifeVerdict, getMartialRealm, getTotalMartial } from './src/game/attributes';

const COUNT = ${count};
const stories = [];
const eventFreq = {};
const fillerTextFreq = {};
const verdictFreq = {};
const tagSeenCount = {};
const tagTriggeredCount = {};

let totalYears = 0;
let focusFallbackYears = 0;
let minorTriggeredCount = 0;
let choiceTriggeredCount = 0;

const stageCounts = {
  childhood_1_10: { years: 0, special: 0 },
  youth_11_25: { years: 0, special: 0 },
  prime_26_50: { years: 0, special: 0 },
  elder_51_plus: { years: 0, special: 0 },
};

function pickOptionForStyle(options, style) {
  if (style === 'auto') {
    return options.find((o) => o.isDefault) ?? options[options.length - 1];
  }
  const nonDefault = options.filter((o) => !o.isDefault);
  if (nonDefault.length === 0) return options[0];
  if (style === 'bold') return nonDefault[0];
  if (style === 'varied') return options[Math.floor(Math.random() * options.length)];
  // 'cautious': 40% default, 60% last non-default / calmer choice
  if (Math.random() < 0.4) return options.find((o) => o.isDefault) ?? options[options.length - 1];
  return nonDefault[nonDefault.length - 1];
}

const styles = ['bold', 'varied', 'cautious', 'auto'];

for (let i = 0; i < COUNT; i++) {
  const style = styles[i % styles.length];
  const char = generateStartingCharacter(i + 1);
  let state = createInitialGameState(char);
  let lifeChoices = 0;

  for (let y = 0; y < 120 && !state.isDead; y++) {
    state = advanceOneYear(state, style === 'auto');
    if (state.pendingChoice) {
      choiceTriggeredCount++;
      lifeChoices++;
      const opt = pickOptionForStyle(state.pendingChoice.options, style);
      state = applyChoiceOption(state, opt.id);
    }
    if (state.activeEndingModal) {
      // 驗證「解鎖結局後可繼續玩」：若角色仲好健康（≥ 40）就繼續闖蕩衝多個結局！
      state = state.health >= 40 ? continueAfterEnding(state) : retireWithEnding(state);
    }
  }

  const chronLogs = [...state.logs].reverse();
  const seenEventsInLife = new Set();
  const textCountsInLife = {};
  let lifeFocusYears = 0;
  let lifeMinorCount = 0;
  let primeElderYears = 0;
  let primeElderFocusYears = 0;
  const triggeredTagText = new Set();

  for (const log of chronLogs) {
    if (log.age >= 1 && log.kind === 'main') {
      totalYears++;
      const isFocus = log.id.includes('-focus');
      if (isFocus) {
        focusFallbackYears++;
        lifeFocusYears++;
        fillerTextFreq[log.text] = (fillerTextFreq[log.text] || 0) + 1;
      }
      if (log.age >= 26) {
        primeElderYears++;
        if (isFocus) primeElderFocusYears++;
      }
      const bucket =
        log.age <= 10 ? stageCounts.childhood_1_10 :
        log.age <= 25 ? stageCounts.youth_11_25 :
        log.age <= 50 ? stageCounts.prime_26_50 : stageCounts.elder_51_plus;
      bucket.years++;
      if (!isFocus) bucket.special++;
    }
    if (log.minor) {
      minorTriggeredCount++;
      lifeMinorCount++;
      for (const tag of state.tags) {
        if (log.minor.triggerLabel.includes(tag)) {
          triggeredTagText.add(tag);
        }
      }
    }
    if (log.age >= 1) {
      textCountsInLife[log.text] = (textCountsInLife[log.text] || 0) + 1;
    }
  }

  for (const tag of state.tags) {
    tagSeenCount[tag] = (tagSeenCount[tag] || 0) + 1;
    if (triggeredTagText.has(tag)) {
      tagTriggeredCount[tag] = (tagTriggeredCount[tag] || 0) + 1;
    }
  }

  for (const evId of state.triggeredEvents) {
    if (!evId.startsWith('focus-') && !evId.startsWith('childhood-fallback-') && !evId.startsWith('birth_')) {
      seenEventsInLife.add(evId);
    }
  }
  for (const evId of seenEventsInLife) {
    eventFreq[evId] = (eventFreq[evId] || 0) + 1;
  }

  const verdict = state.ending ? '★' + state.ending.title : getLifeVerdict(state);
  verdictFreq[verdict] = (verdictFreq[verdict] || 0) + 1;

  const repeatedPairs = Object.entries(textCountsInLife)
    .filter(([, c]) => c > 1)
    .sort((a, b) => b[1] - a[1]);
  const maxSameSentence = repeatedPairs.length > 0 ? repeatedPairs[0][1] : 1;

  stories.push({
    index: i + 1,
    style,
    name: state.character.name,
    initGender: state.character.gender,
    finalGender: state.gender,
    age: state.age,
    father: state.character.father.name + '(' + state.character.father.backgroundLabel + (state.fatherAlive ? ',在世' + state.fatherAge + '歲' : ',已故' + state.fatherAge + '歲') + ')',
    mother: state.character.mother.name + '(' + state.character.mother.backgroundLabel + (state.motherAlive ? ',在世' + state.motherAge + '歲' : ',已故' + state.motherAge + '歲') + ')',
    master: state.master ? state.master.name + '(' + state.master.backgroundLabel + (state.master.alive ? ',在世' : ',已故') + ')' : '無',
    sect: state.sect ? state.sect + '·' + (state.sectRank || '') : '無',
    comp: state.comprehension,
    fort: state.fortune,
    silver: state.silver,
    morality: state.morality,
    fame: state.fame,
    martialTotal: getTotalMartial(state.skills),
    martialRealm: state.martialUnlocked ? getMartialRealm(getTotalMartial(state.skills)) : '無武功',
    skills: state.skills,
    tags: state.tags,
    verdict,
    deathReason: state.deathReason,
    choicesCount: lifeChoices,
    minorCount: lifeMinorCount,
    focusRatioPct: state.age > 0 ? Math.round((lifeFocusYears / state.age) * 100) : 0,
    primeElderFillerPct: primeElderYears > 0 ? Math.round((primeElderFocusYears / primeElderYears) * 100) : 0,
    maxSameSentence,
    topRepeatedLine: repeatedPairs[0] || null,
    logs: chronLogs,
  });
}

const topEvents = Object.entries(eventFreq)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 18);

const topFillers = Object.entries(fillerTextFreq)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 10);

const tagReport = Object.entries(tagSeenCount)
  .map(([tag, seen]) => ({
    tag,
    seen,
    triggeredMinorInLives: tagTriggeredCount[tag] || 0,
  }))
  .sort((a, b) => b.seen - a.seen);

console.log(JSON.stringify({
  summary: {
    count: COUNT,
    avgAge: Math.round(stories.reduce((s, x) => s + x.age, 0) / COUNT),
    overallFocusFillerPct: Math.round((focusFallbackYears / Math.max(1, totalYears)) * 100),
    avgMinorPerLife: Number((minorTriggeredCount / COUNT).toFixed(1)),
    avgChoicesPerLife: Number((choiceTriggeredCount / COUNT).toFixed(1)),
    livesWithHeavyPrimeElderFillerGt70Pct: stories.filter((s) => s.primeElderFillerPct >= 70).length,
    stageSpecialPct: {
      childhood_1_10: Math.round((stageCounts.childhood_1_10.special / Math.max(1, stageCounts.childhood_1_10.years)) * 100),
      youth_11_25: Math.round((stageCounts.youth_11_25.special / Math.max(1, stageCounts.youth_11_25.years)) * 100),
      prime_26_50: Math.round((stageCounts.prime_26_50.special / Math.max(1, stageCounts.prime_26_50.years)) * 100),
      elder_51_plus: Math.round((stageCounts.elder_51_plus.special / Math.max(1, stageCounts.elder_51_plus.years)) * 100),
    },
    uniqueVerdictsCount: Object.keys(verdictFreq).length,
    verdictFreq: Object.entries(verdictFreq).sort((a, b) => b[1] - a[1]),
    topEventsAcross20Lives: topEvents,
    topRepeatedFillerLines: topFillers,
    tagReport,
  },
  stories,
}, null, 2));
`;

const res = await esbuild.build({
  stdin: {
    contents: entryCode,
    resolveDir: workspace,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  packages: 'external',
});

const tmpFile = path.join(workspace, 'node_modules', '.tmp-story-audit.mjs');
fs.writeFileSync(tmpFile, res.outputFiles[0].text, 'utf8');

const origLog = console.log;
let captured = '';
console.log = (...args) => {
  captured += args.join(' ') + '\n';
};

try {
  await import('file:///' + tmpFile.replace(/\\/g, '/'));
} finally {
  console.log = origLog;
  fs.unlinkSync(tmpFile);
}

if (outPath) {
  fs.writeFileSync(outPath, captured, 'utf8');
  const data = JSON.parse(captured);
  console.log(JSON.stringify(data.summary, null, 2));
} else {
  const data = JSON.parse(captured);
  console.log(JSON.stringify(data.summary, null, 2));
}
