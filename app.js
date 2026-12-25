'use strict';

const el = id => document.getElementById(id);

// Storage keys (strictly getItem / setItem / removeItem for archive isolation).
const KEYS = {
  lang: 'stand-up-crowd.language',
  prefs: 'stand-up-crowd.prefs',
  custom: 'stand-up-crowd.custom'
};

function readStorage(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
function removeStorage(key) {
  try { localStorage.removeItem(key); } catch {}
}
function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

// Language setup
const language = el('language');
const helpDialog = el('helpDialog');
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
if (!choice) choice = matchLanguage(readStorage(KEYS.lang));
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) {
  language.add(new Option(text.name, code));
}

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function tr(key) {
  const lang = currentLang();
  return (messages[lang] && messages[lang][key]) || messages.en[key] || key;
}

// Load persisted preferences safely
const savedPrefs = safeParse(readStorage(KEYS.prefs), {});
let stageMode = 'setup'; // 'setup' | 'play' | 'summary'
let selectedDeck = ['mix', 'icebreaker', 'banquet', 'friends', 'family', 'custom'].includes(savedPrefs.deck)
  ? savedPrefs.deck : 'mix';
let selectedMode = savedPrefs.mode === 'bingo' ? 'bingo' : 'elimination';
let startCrowd = clampCrowd(Number(savedPrefs.startCrowd) || 30);
let soundEnabled = savedPrefs.sound !== false;
let darkTheme = savedPrefs.theme === 'dark';

let customRawText = readStorage(KEYS.custom) || '';
let customItems = parseCustomPromptLines(customRawText);

// Round runtime state
let deckQueue = [];
let finaleQueue = [];
let totalDeckSize = 0;
let currentCard = null;
let drawnCount = 0;
let skippedCount = 0;
let aliveCount = startCrowd;
let aliveHistory = []; // undo stack for survivor count
let shownHistory = []; // ONLY shown prompts (quietly skipped prompts never appear here)
let historyDrawerOpen = false;
let toastTimer = null;
let isRolling = false;
let rollTimer = null;

function clampCrowd(n) {
  if (!Number.isFinite(n)) return 30;
  return Math.max(0, Math.min(9999, Math.round(n)));
}

function persistPrefs() {
  writeStorage(KEYS.prefs, JSON.stringify({
    deck: selectedDeck,
    mode: selectedMode,
    startCrowd,
    sound: soundEnabled,
    theme: darkTheme ? 'dark' : 'light'
  }));
}

// ==================== WEB AUDIO SYNTHESIZER ====================
let audioCtx = null;

function getAudioContext() {
  if (!soundEnabled) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try { audioCtx = new Ctx(); } catch { return null; }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && audioCtx && audioCtx.state === 'running') {
    audioCtx.suspend().catch(() => {});
  }
});

function createNoiseBuffer(ctx, durationSec) {
  const len = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

function playTick() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.055);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.065);
}

function playFlipRoll(isFinale) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Crisp short snare roll (~0.32s) leading into warm chime or showdown chord
  const taps = isFinale ? 8 : 6;
  const step = isFinale ? 0.048 : 0.042;
  const noiseBuf = createNoiseBuffer(ctx, 0.045);

  for (let i = 0; i < taps; i++) {
    const t = now + i * step;
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900 + i * 160, t);
    filter.Q.setValueAtTime(2.2, t);
    const gain = ctx.createGain();
    const vol = 0.03 + (i / taps) * 0.055;
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noiseSource.start(t);
    noiseSource.stop(t + 0.042);
  }

  const end = now + taps * step;
  if (isFinale) {
    // Low warm brassy triad for showdown
    [196, 246.94, 293.66, 392].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1400, end);
      osc.frequency.setValueAtTime(freq, end);
      gain.gain.setValueAtTime(0.001, end);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.065 : 0.075, end + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, end + 0.72);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(ctx.destination);
      osc.start(end);
      osc.stop(end + 0.75);
    });
  } else {
    // Clean dual-tone ding-dong chime
    [[659.25, 0, 0.19], [880, 0.085, 0.34]].forEach(([freq, offset, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, end + offset);
      gain.gain.setValueAtTime(0.001, end + offset);
      gain.gain.linearRampToValueAtTime(0.11, end + offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, end + offset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(end + offset);
      osc.stop(end + offset + dur + 0.02);
    });
  }
}

function playCheer() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Ascending victory fanfare
  const notes = [392, 523.25, 659.25, 783.99];
  notes.forEach((freq, idx) => {
    const t = now + idx * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.09, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.6);
  });
  // Filtered applause bursts simulating crowd cheer
  const clapBuf = createNoiseBuffer(ctx, 1.45);
  const cheerSource = ctx.createBufferSource();
  cheerSource.buffer = clapBuf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1600, now);
  bp.Q.setValueAtTime(0.85, now);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.08, now + 0.16);
  gain.gain.setValueAtTime(0.075, now + 0.85);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
  cheerSource.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  cheerSource.start(now);
  cheerSource.stop(now + 1.46);
}

// ==================== UTILITIES ====================
function showToast(text) {
  const node = el('toast');
  node.textContent = text;
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.hidden = true; }, 1900);
}

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function deckLabelKey(id) {
  return {
    mix: 'packMix',
    icebreaker: 'packIcebreaker',
    banquet: 'packBanquet',
    friends: 'packFriends',
    family: 'packFamily',
    custom: 'packCustom'
  }[id] || 'packMix';
}

function actionLabelKey(action) {
  return {
    stand: 'actionStand',
    sit: 'actionSit',
    stay: 'actionStay',
    finale: 'actionFinale'
  }[action] || 'actionStand';
}

function applyTheme() {
  document.documentElement.dataset.theme = darkTheme ? 'dark' : 'light';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', darkTheme ? '#0f1216' : '#ece8df');
  el('iconMoon').hidden = darkTheme;
  el('iconSun').hidden = !darkTheme;
  el('btnTheme').setAttribute('aria-pressed', String(darkTheme));
  el('btnTheme').setAttribute('aria-label', tr(darkTheme ? 'themeLight' : 'themeDark'));
}

function applySoundIcon() {
  el('iconSoundOn').hidden = !soundEnabled;
  el('iconSoundOff').hidden = soundEnabled;
  el('btnSound').setAttribute('aria-pressed', String(soundEnabled));
  el('btnSound').setAttribute('aria-label', tr(soundEnabled ? 'soundOn' : 'soundOff'));
}

// ==================== RENDERING ====================
function buildDeckGrid() {
  const grid = el('deckGrid');
  grid.replaceChildren();
  const lang = currentLang();
  const allIds = ['mix', ...CROWD_DECK_IDS, 'custom'];

  for (const id of allIds) {
    const items = getCrowdPrompts(id, lang, customItems);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'deck-card' + (selectedDeck === id ? ' active' : '');
    btn.dataset.deck = id;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(selectedDeck === id));

    const top = document.createElement('div');
    top.className = 'deck-card-top';
    const title = document.createElement('span');
    title.className = 'deck-card-title';
    title.textContent = tr(deckLabelKey(id));
    top.append(title);

    const count = document.createElement('span');
    count.className = 'deck-card-count';
    count.dir = 'ltr';
    count.textContent = items.length + ' ' + tr('cardsUnit');

    btn.append(top, count);
    btn.addEventListener('click', () => {
      selectedDeck = id;
      persistPrefs();
      playTick();
      buildDeckGrid();
    });
    grid.append(btn);
  }

  const activeCount = getCrowdPrompts(selectedDeck, lang, customItems).length;
  el('deckMeta').textContent = activeCount + ' ' + tr('cardsUnit');
}

function syncSetupControls() {
  el('modeGroup').querySelectorAll('[data-mode]').forEach(btn => {
    const on = btn.dataset.mode === selectedMode;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-checked', String(on));
  });
  el('modeHint').textContent = tr(selectedMode === 'elimination' ? 'modeHintElim' : 'modeHintBingo');
  el('crowdSection').hidden = selectedMode !== 'elimination';
  el('crowdPreview').textContent = String(startCrowd);
  el('inputStartCrowd').value = String(startCrowd);
  document.querySelectorAll('[data-crowd]').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.crowd) === startCrowd);
  });
  const lang = currentLang();
  el('promptLangNote').hidden = (lang === 'zh-TW' || lang === 'en');
  el('customCountLabel').textContent = String(customItems.length);
  buildDeckGrid();
}

function setScreen(mode) {
  stageMode = mode;
  el('screenSetup').hidden = mode !== 'setup';
  el('screenPlay').hidden = mode !== 'play';
  el('screenSummary').hidden = mode !== 'summary';
  if (mode !== 'play' && historyDrawerOpen) toggleHistoryDrawer(false);
}

function setBadgeIcon(action) {
  el('badgeIconStand').hidden = action !== 'stand' && action !== 'ready';
  el('badgeIconSit').hidden = action !== 'sit';
  el('badgeIconStay').hidden = action !== 'stay';
  el('badgeIconFinale').hidden = action !== 'finale';
}

function triggerFlipAnimation() {
  const card = el('cueCard');
  card.classList.remove('flip-anim');
  void card.offsetWidth;
  card.classList.add('flip-anim');
}

function renderCueCard(animate = false) {
  const card = el('cueCard');
  const textEl = el('promptText');
  const subEl = el('promptSub');
  const badgeText = el('actionBadgeText');
  const serialEl = el('cardSerial');

  if (!currentCard) {
    card.dataset.action = 'ready';
    setBadgeIcon('ready');
    badgeText.textContent = tr(deckLabelKey(selectedDeck));
    textEl.textContent = tr('readyPrompt');
    textEl.classList.remove('is-long');
    subEl.textContent = tr('readySub');
    serialEl.textContent = '0 / ' + totalDeckSize;
  } else {
    const act = currentCard.action || 'stand';
    card.dataset.action = act;
    setBadgeIcon(act);
    badgeText.textContent = tr(actionLabelKey(act));
    textEl.textContent = currentCard.text;
    textEl.classList.toggle('is-long', currentCard.text.length > 42);
    if (act === 'finale') {
      subEl.textContent = tr(selectedMode === 'bingo' ? 'subBingoFinale' : 'subFinale');
    } else if (selectedMode === 'bingo') {
      subEl.textContent = tr('subBingo');
    } else {
      subEl.textContent = tr(act === 'sit' ? 'subElimSit' : act === 'stay' ? 'subElimStay' : 'subElimStand');
    }
    serialEl.textContent = act === 'finale' ? '★' : '#' + String(drawnCount).padStart(2, '0');
  }

  const finaleHintReady = selectedMode === 'elimination' && aliveCount >= 1 && aliveCount <= 5 &&
    (!currentCard || currentCard.action !== 'finale');
  el('finaleBanner').hidden = !finaleHintReady;
  card.classList.toggle('finale-alert', finaleHintReady);
  el('btnFinale').classList.toggle('is-ready', finaleHintReady);

  el('cardProgress').textContent = drawnCount + ' / ' + totalDeckSize;
  if (animate) triggerFlipAnimation();
}

function renderPlayHud() {
  el('playDeckChip').textContent = tr(deckLabelKey(selectedDeck));
  el('playModeChip').textContent = tr(selectedMode === 'elimination' ? 'modeElim' : 'modeBingo');
  el('historyCount').textContent = String(shownHistory.length);

  if (selectedMode === 'elimination') {
    el('counterLabel').textContent = tr('aliveLabel');
    el('aliveValue').textContent = String(aliveCount);
    el('elimAdjusters').hidden = false;
    el('btnAliveEdit').disabled = false;
    el('btnUndoCount').hidden = aliveHistory.length === 0;
    el('btnFinishLabel').textContent = tr('crownWinner');
  } else {
    el('counterLabel').textContent = tr('roundLabel');
    el('aliveValue').textContent = String(drawnCount);
    el('elimAdjusters').hidden = true;
    el('btnAliveEdit').disabled = true;
    el('btnUndoCount').hidden = true;
    el('btnFinishLabel').textContent = tr('endShow');
  }
}

function renderHistoryDrawer() {
  const list = el('historyList');
  list.replaceChildren();
  el('historyEmpty').hidden = shownHistory.length > 0;
  el('btnClearHistory').disabled = shownHistory.length === 0;
  for (let i = shownHistory.length - 1; i >= 0; i--) {
    const entry = shownHistory[i];
    const li = document.createElement('li');
    li.className = 'history-item';

    const meta = document.createElement('div');
    meta.className = 'history-item-meta';
    const num = document.createElement('span');
    num.dir = 'ltr';
    num.textContent = '#' + String(entry.seq).padStart(2, '0');
    const tag = document.createElement('span');
    tag.className = 'history-tag action-' + entry.action;
    tag.textContent = tr(actionLabelKey(entry.action));
    meta.append(num, tag);

    const body = document.createElement('div');
    body.className = 'history-item-text';
    body.textContent = entry.text;

    li.append(meta, body);
    list.append(li);
  }
}

function toggleHistoryDrawer(open) {
  historyDrawerOpen = Boolean(open);
  el('historyDrawer').hidden = !historyDrawerOpen;
  el('historyBackdrop').hidden = !historyDrawerOpen;
  el('btnHistory').setAttribute('aria-expanded', String(historyDrawerOpen));
  if (historyDrawerOpen) renderHistoryDrawer();
}

function renderSummary() {
  const deckName = tr(deckLabelKey(selectedDeck));
  const modeName = tr(selectedMode === 'elimination' ? 'modeElim' : 'modeBingo');
  el('sumSubtitle').textContent = `${modeName} · ${deckName}`;
  el('sumStartBox').hidden = selectedMode !== 'elimination';
  el('sumSurvivorBox').hidden = selectedMode !== 'elimination';
  el('sumStartVal').textContent = String(startCrowd);
  el('sumSurvivorVal').textContent = String(aliveCount);
  el('sumShownVal').textContent = String(shownHistory.length);
  el('sumSkippedVal').textContent = String(skippedCount);
  el('btnContinuePlay').hidden = deckQueue.length === 0;
}

// ==================== GAME FLOW ====================
function buildQueues() {
  const lang = currentLang();
  const base = getCrowdPrompts(selectedDeck, lang, customItems);
  deckQueue = shuffle(base);
  totalDeckSize = base.length;
  finaleQueue = shuffle(getFinalePrompts(lang));
}

function startSession() {
  const lang = currentLang();
  const base = getCrowdPrompts(selectedDeck, lang, customItems);
  if (!base.length) {
    showToast(tr('emptyCustom'));
    helpDialog.showModal();
    el('customInput').focus();
    return;
  }
  startCrowd = Math.max(1, clampCrowd(Number(el('inputStartCrowd').value) || startCrowd || 30));
  persistPrefs();
  buildQueues();
  currentCard = null;
  drawnCount = 0;
  skippedCount = 0;
  aliveCount = startCrowd;
  aliveHistory = [];
  shownHistory = [];
  setScreen('play');
  renderCueCard(false);
  renderPlayHud();
  renderHistoryDrawer();
  playTick();
}

function revealCard(next, isQuietSkipReplacement = false) {
  currentCard = next;
  if (!isQuietSkipReplacement) {
    drawnCount++;
  }
  shownHistory.push({
    seq: drawnCount,
    action: next.action || 'stand',
    text: next.text
  });
  renderCueCard(true);
  renderPlayHud();
  if (historyDrawerOpen) renderHistoryDrawer();
}

function flipNextCard(forceFinale = false, isSkip = false) {
  if (isRolling) return;

  if (forceFinale) {
    if (!finaleQueue.length) {
      finaleQueue = shuffle(getFinalePrompts(currentLang()));
    }
    const card = finaleQueue.pop();
    isRolling = true;
    playFlipRoll(true);
    clearTimeout(rollTimer);
    rollTimer = setTimeout(() => {
      isRolling = false;
      revealCard(card, false);
    }, 180);
    return;
  }

  if (!deckQueue.length) {
    showToast(tr('deckExhausted'));
    return;
  }

  const card = deckQueue.pop();
  if (isSkip) {
    // Quiet skip: remove current card from shown history WITHOUT recording skipped item.
    if (currentCard && shownHistory.length && shownHistory[shownHistory.length - 1].text === currentCard.text) {
      shownHistory.pop();
    }
    skippedCount++;
    playTick();
    // Keep same sequence slot when replacing an awkward prompt.
    const replaceSlot = currentCard !== null && drawnCount > 0;
    revealCard(card, replaceSlot);
    return;
  }

  isRolling = true;
  playFlipRoll(card.action === 'finale');
  clearTimeout(rollTimer);
  rollTimer = setTimeout(() => {
    isRolling = false;
    revealCard(card, false);
  }, 160);
}

function adjustAlive(delta) {
  if (selectedMode !== 'elimination') return;
  const next = clampCrowd(aliveCount + delta);
  if (next === aliveCount) return;
  aliveHistory.push(aliveCount);
  if (aliveHistory.length > 30) aliveHistory.shift();
  aliveCount = next;
  playTick();
  renderPlayHud();
  renderCueCard(false);
}

function setAliveExact(value) {
  const next = clampCrowd(value);
  if (next === aliveCount) return;
  aliveHistory.push(aliveCount);
  if (aliveHistory.length > 30) aliveHistory.shift();
  aliveCount = next;
  playTick();
  renderPlayHud();
  renderCueCard(false);
}

function undoAlive() {
  if (!aliveHistory.length) return;
  aliveCount = aliveHistory.pop();
  playTick();
  renderPlayHud();
  renderCueCard(false);
}

function finishShow() {
  clearTimeout(rollTimer);
  isRolling = false;
  setScreen('summary');
  renderSummary();
  playCheer();
}

// ==================== TRANSLATION & SHARE ====================
function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';

  for (const id of ['language', 'help', 'close']) {
    el(id).setAttribute('aria-label', t[id]);
  }
  el('btnCloseHistory').setAttribute('aria-label', t.close);
  el('btnShareTop').setAttribute('aria-label', t.share);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (t[key]) node.textContent = t[key];
  }
  for (const node of document.querySelectorAll('[data-placeholder]')) {
    const key = node.dataset.placeholder;
    if (t[key]) node.setAttribute('placeholder', t[key]);
  }

  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'stand-up-crowd', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }

  applyTheme();
  applySoundIcon();
  syncSetupControls();
  if (stageMode === 'play') {
    renderCueCard(false);
    renderPlayHud();
    if (historyDrawerOpen) renderHistoryDrawer();
  } else if (stageMode === 'summary') {
    renderSummary();
  }
}

async function sharePayload(isRecap) {
  const url = 'https://peterkuo.github.io/stand-up-crowd/';
  let text = tr('appTitle') + ' — ' + tr('readySub');
  if (isRecap) {
    const deckName = tr(deckLabelKey(selectedDeck));
    const modeName = tr(selectedMode === 'elimination' ? 'modeElim' : 'modeBingo');
    // Privacy: never include custom prompt contents in shared text.
    const stats = selectedMode === 'elimination'
      ? `${startCrowd} → ${aliveCount} · ${shownHistory.length} ${tr('cardsUnit')}`
      : `${shownHistory.length} ${tr('cardsUnit')}`;
    text = `${tr('appTitle')} (${modeName} · ${deckName}: ${stats})`;
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: tr('appTitle'), text, url });
      return;
    } catch {
      // User canceled or unsupported share target; fall through safely to copy only if AbortError not thrown.
    }
  }
  const combined = `${text}\n${url}`;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(combined);
      showToast(tr('copied'));
      return;
    }
  } catch {}
  showToast(url);
}

// ==================== EVENT BINDINGS ====================
language.onchange = () => {
  choice = matchLanguage(language.value);
  if (choice) writeStorage(KEYS.lang, choice);
  else removeStorage(KEYS.lang);
  if (location.protocol !== 'file:') {
    try {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    } catch {}
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

el('help').onclick = () => {
  el('customInput').value = customRawText;
  el('customCountLabel').textContent = String(customItems.length);
  el('customStatus').textContent = '';
  helpDialog.showModal();
};

el('btnTheme').onclick = () => {
  darkTheme = !darkTheme;
  persistPrefs();
  applyTheme();
  playTick();
};

el('btnSound').onclick = () => {
  soundEnabled = !soundEnabled;
  persistPrefs();
  applySoundIcon();
  if (soundEnabled) playTick();
};

el('btnShareTop').onclick = () => { sharePayload(false); };
el('btnShareSummary').onclick = () => { sharePayload(true); };

el('btnOpenCustom').onclick = () => {
  el('customInput').value = customRawText;
  el('customCountLabel').textContent = String(customItems.length);
  el('customStatus').textContent = '';
  helpDialog.showModal();
  el('customInput').focus();
};

el('modeGroup').querySelectorAll('[data-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedMode = btn.dataset.mode === 'bingo' ? 'bingo' : 'elimination';
    persistPrefs();
    playTick();
    syncSetupControls();
  });
});

document.querySelectorAll('[data-crowd]').forEach(btn => {
  btn.addEventListener('click', () => {
    startCrowd = Number(btn.dataset.crowd) || 30;
    persistPrefs();
    playTick();
    syncSetupControls();
  });
});

el('btnStartMinus').onclick = () => {
  startCrowd = Math.max(2, startCrowd - 5);
  persistPrefs();
  playTick();
  syncSetupControls();
};

el('btnStartPlus').onclick = () => {
  startCrowd = Math.min(9999, startCrowd + 5);
  persistPrefs();
  playTick();
  syncSetupControls();
};

el('inputStartCrowd').addEventListener('input', e => {
  const val = Number(e.target.value);
  if (Number.isFinite(val) && val >= 2 && val <= 9999) {
    startCrowd = Math.round(val);
    el('crowdPreview').textContent = String(startCrowd);
    document.querySelectorAll('[data-crowd]').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.crowd) === startCrowd);
    });
    persistPrefs();
  }
});

el('btnStart').onclick = startSession;
el('btnBackSetup').onclick = () => {
  clearTimeout(rollTimer);
  isRolling = false;
  setScreen('setup');
  syncSetupControls();
};

el('btnFlip').onclick = () => flipNextCard(false, false);
el('btnSkip').onclick = () => flipNextCard(false, true);
el('btnFinale').onclick = () => flipNextCard(true, false);
el('btnHistory').onclick = () => toggleHistoryDrawer(!historyDrawerOpen);
el('btnCloseHistory').onclick = () => toggleHistoryDrawer(false);
el('historyBackdrop').onclick = () => toggleHistoryDrawer(false);

el('btnClearHistory').onclick = () => {
  shownHistory = [];
  renderHistoryDrawer();
  renderPlayHud();
};

el('btnMinus5').onclick = () => adjustAlive(-5);
el('btnMinus1').onclick = () => adjustAlive(-1);
el('btnPlus1').onclick = () => adjustAlive(1);
el('btnUndoCount').onclick = undoAlive;

el('btnAliveEdit').onclick = () => {
  if (selectedMode !== 'elimination') return;
  const raw = window.prompt(tr('enterCountPrompt'), String(aliveCount));
  if (raw === null) return;
  const parsed = Number(raw.trim());
  if (Number.isFinite(parsed)) setAliveExact(parsed);
};

el('btnFinish').onclick = finishShow;
el('btnReplayCheer').onclick = () => playCheer();

el('btnContinuePlay').onclick = () => {
  setScreen('play');
  renderCueCard(false);
  renderPlayHud();
};

el('btnReshuffle').onclick = () => {
  startSession();
};

el('btnSummarySetup').onclick = () => {
  setScreen('setup');
  syncSetupControls();
};

// Custom prompts controls inside help dialog
el('btnSaveCustom').onclick = () => {
  customRawText = el('customInput').value;
  customItems = parseCustomPromptLines(customRawText);
  writeStorage(KEYS.custom, customRawText);
  el('customCountLabel').textContent = String(customItems.length);
  el('customStatus').textContent = tr('customSaved') + ' (' + customItems.length + ')';
  if (customItems.length) {
    selectedDeck = 'custom';
    persistPrefs();
  }
  buildDeckGrid();
  playTick();
};

el('btnLoadSample').onclick = () => {
  el('customInput').value = tr('customPlaceholder');
  playTick();
};

el('btnClearCustom').onclick = () => {
  customRawText = '';
  customItems = [];
  el('customInput').value = '';
  removeStorage(KEYS.custom);
  el('customCountLabel').textContent = '0';
  el('customStatus').textContent = tr('customCleared');
  if (selectedDeck === 'custom') selectedDeck = 'mix';
  persistPrefs();
  buildDeckGrid();
};

// Keyboard & Presenter Clicker shortcuts
document.addEventListener('keydown', event => {
  const target = event.target;
  const inEditable = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
  if (event.key === 'Escape') {
    if (historyDrawerOpen) {
      toggleHistoryDrawer(false);
      event.preventDefault();
    }
    return;
  }
  if (helpDialog.open || inEditable || event.ctrlKey || event.metaKey || event.altKey) return;

  const k = event.key;
  if (k === 'm' || k === 'M') {
    el('btnSound').click();
    return;
  }
  if (stageMode !== 'play') return;

  if (k === ' ' || k === 'Enter' || k === 'ArrowRight' || k === 'PageDown') {
    event.preventDefault();
    flipNextCard(false, false);
  } else if (k === 's' || k === 'S' || k === 'ArrowLeft' || k === 'PageUp') {
    event.preventDefault();
    flipNextCard(false, true);
  } else if (k === 'f' || k === 'F') {
    event.preventDefault();
    flipNextCard(true, false);
  } else if (k === 'h' || k === 'H') {
    event.preventDefault();
    toggleHistoryDrawer(!historyDrawerOpen);
  } else if ((k === 'ArrowDown' || k === '-' || k === '_') && selectedMode === 'elimination') {
    event.preventDefault();
    adjustAlive(-1);
  } else if ((k === 'ArrowUp' || k === '+' || k === '=') && selectedMode === 'elimination') {
    event.preventDefault();
    adjustAlive(1);
  }
});

// Initial boot
translate();
setScreen('setup');
