// Twin Postcards — boot, rendering loop and screen flow.
// Two near-identical postcards sit side by side; the left is the original,
// the right is its twin with the scene's differences applied. Found
// differences get a numbered ring on BOTH postcards, and the big counter
// in the HUD always says how many are still hiding.
import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { TwinPostcardsGame } from './game.js';
import { SoundBox } from './audio.js';
import { PANEL_W, PANEL_H, circle, label } from './render.js';
import { PANEL_GAP, pointerToPanel, Magnifier, bindKeyboard } from './input.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const els = {
  sceneName: document.getElementById('scene-name'),
  remain: document.getElementById('remain-count'),
  found: document.getElementById('found-count'),
  timer: document.getElementById('timer'),
  timerMeter: document.getElementById('timer').parentElement,
  timerSub: document.getElementById('timer-sub'),
  score: document.getElementById('score'),
  combo: document.getElementById('combo'),
  hints: document.getElementById('hints'),
  pips: document.getElementById('pips'),
  status: document.getElementById('status-line'),
  levelDots: document.getElementById('level-dots'),
  toast: document.getElementById('toast'),
  overlay: document.getElementById('overlay'),
  cardKicker: document.getElementById('card-kicker'),
  cardTitle: document.getElementById('card-title'),
  cardBody: document.getElementById('card-body'),
  cardStats: document.getElementById('card-stats'),
  scenePicker: document.getElementById('scene-picker'),
  cardAction: document.getElementById('card-action'),
  btnHint: document.getElementById('btn-hint'),
  btnPause: document.getElementById('btn-pause'),
  btnSound: document.getElementById('btn-sound'),
  btnRestart: document.getElementById('btn-restart'),
};

const game = new TwinPostcardsGame();
const sound = new SoundBox();
const magnifier = new Magnifier();
const changedSet = () => new Set(game.scene.diffs.map((d) => d.id));

let bursts = [];   // particle rings where a difference was found
let misses = [];   // fading red crosses where a guess missed
let toastTimer = 0;
let lastWholeSecond = -1;

function panelOrigin(panel) {
  return { x: panel === 1 ? PANEL_W + PANEL_GAP : 0, y: 6 };
}

function drawPanel(panel, now) {
  const { x: ox, y: oy } = panelOrigin(panel);
  ctx.save();
  ctx.translate(ox, oy);
  // Postcard frame with a perforated-stamp edge.
  ctx.fillStyle = '#fffdf7';
  ctx.beginPath();
  ctx.roundRect(-5, -5, PANEL_W + 10, PANEL_H + 10, 14);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, PANEL_W, PANEL_H, 10);
  ctx.clip();
  game.scene.paint(ctx, panel === 1 ? changedSet() : new Set());
  drawMarkers(now);
  drawHintRing(now);
  ctx.restore();
  ctx.strokeStyle = 'rgba(90,70,50,.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(0, 0, PANEL_W, PANEL_H, 10);
  ctx.stroke();
  // Corner tag: ORIGINAL / TWIN.
  const tag = panel === 0 ? 'ORIGINAL' : 'THE TWIN';
  ctx.fillStyle = panel === 0 ? 'rgba(34,48,74,.82)' : 'rgba(228,87,46,.9)';
  ctx.beginPath();
  ctx.roundRect(12, PANEL_H - 38, 104, 26, 13);
  ctx.fill();
  label(ctx, tag, 64, PANEL_H - 24, 13, '#ffffff');
  ctx.restore();
}

function drawMarkers(now) {
  const pulse = 1 + Math.sin(now / 280) * 0.05;
  game.scene.diffs.forEach((diff, i) => {
    if (!game.found.has(diff.id)) return;
    const r = Math.min(diff.r, 34) * pulse;
    ctx.strokeStyle = 'rgba(255,255,255,.95)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#17877b';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.stroke();
    // Numbered badge on the ring.
    const bx = diff.x + r * 0.72;
    const by = diff.y - r * 0.72;
    circle(ctx, bx, by, 12, '#17877b');
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.stroke();
    label(ctx, String(i + 1), bx, by + 0.5, 13, '#ffffff');
  });
}

function drawHintRing(now) {
  if (!game.hintTarget || now > game.hintUntil) return;
  const diff = game.scene.diffs.find((d) => d.id === game.hintTarget);
  if (!diff) return;
  const t = (now % 900) / 900;
  for (const [r, alpha] of [[52 - t * 18, 0.9], [66 - t * 18, 0.45]]) {
    ctx.strokeStyle = `rgba(242,177,52,${alpha})`;
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, now / 500, now / 500 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  label(ctx, 'look here!', diff.x, diff.y - 62, 16, '#b97a08');
}

function drawEffects(now) {
  bursts = bursts.filter((b) => now - b.at < 650);
  for (const b of bursts) {
    const t = (now - b.at) / 650;
    for (const panel of [0, 1]) {
      const { x: ox, y: oy } = panelOrigin(panel);
      ctx.strokeStyle = `rgba(23,135,123,${1 - t})`;
      ctx.lineWidth = 4 - t * 2;
      ctx.beginPath();
      ctx.arc(ox + b.x, oy + b.y, 14 + t * 44, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t;
        circle(ctx, ox + b.x + Math.cos(a) * (18 + t * 40), oy + b.y + Math.sin(a) * (18 + t * 40), 3.4 * (1 - t) + 1, `rgba(242,177,52,${1 - t})`);
      }
    }
    const { x: ox, y: oy } = panelOrigin(b.panel);
    label(ctx, `+${b.points}`, ox + b.x, oy + b.y - 34 - t * 26, 21, `rgba(15,102,92,${1 - t * 0.6})`);
  }
  misses = misses.filter((m) => now - m.at < 700);
  for (const m of misses) {
    const t = (now - m.at) / 700;
    const { x: ox, y: oy } = panelOrigin(m.panel);
    const x = ox + m.x;
    const y = oy + m.y;
    ctx.strokeStyle = `rgba(193,39,45,${1 - t})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const [dx, dy] of [[-11, -11], [11, 11], [11, -11], [-11, 11]]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    label(ctx, '−5s', x, y - 26 - t * 14, 17, `rgba(193,39,45,${1 - t * 0.5})`);
  }
}

function drawMagnifier() {
  if (!magnifier.visible || game.phase !== 'playing') return;
  const { x, y } = magnifier.stagePoint();
  ctx.strokeStyle = 'rgba(255,255,255,.95)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 21, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#22304a';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(x, y, 21, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineCap = 'round';
  for (const [dx, dy] of [[-30, 0], [30, 0], [0, -30], [0, 30]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
  circle(ctx, x, y, 2.6, '#e4572e');
}

function render(now) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPanel(0, now);
  drawPanel(1, now);
  drawEffects(now);
  drawMagnifier();
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  els.sceneName.textContent = game.scene.name;
  els.remain.textContent = String(game.remaining);
  els.found.textContent = `${game.found.size} of ${game.scene.diffs.length} found`;
  els.timer.textContent = fmtTime(game.timeLeft);
  els.timerMeter.classList.toggle('danger', game.phase === 'playing' && game.timeLeft <= 20);
  els.timerSub.textContent = game.phase === 'paused' ? 'paused' : 'on the clock';
  els.score.textContent = String(game.score);
  els.combo.textContent = game.streak > 1 ? `streak ×${game.streak}` : 'combo ×1';
  els.hints.textContent = String(game.hintsLeft);
  els.btnHint.disabled = game.phase !== 'playing' || game.hintsLeft <= 0;
  els.btnPause.textContent = game.phase === 'paused' ? '▶ Resume' : '⏸ Pause';
  els.pips.innerHTML = game.scene.diffs
    .map((d, i) => `<span class="pip${game.found.has(d.id) ? ' found' : ''}">${game.found.has(d.id) ? '✓' : i + 1}</span>`)
    .join('');
  els.levelDots.innerHTML = SCENES
    .map((s, i) => `<span class="level-dot${i === game.sceneIndex ? ' current' : ''}${game.finished.has(i) ? ' done' : ''}" title="${s.short}">${game.finished.has(i) ? '✓' : i + 1}</span>`)
    .join('');
}

function toast(text, kind = '') {
  els.toast.textContent = text;
  els.toast.className = `show ${kind}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.className = ''; }, 2100);
}

// ---------- flow ----------

function setStatus(text) {
  els.status.textContent = text;
}

function handleGuess(x, y, panel) {
  if (game.phase !== 'playing') return;
  sound.ensure();
  const result = game.guess(x, y);
  const now = performance.now();
  if (result.kind === 'found') {
    bursts.push({ x: result.diff.x, y: result.diff.y, panel, points: result.points, at: now });
    sound.find(game.streak);
    toast(`Found it — ${result.diff.label}!`, 'good');
    setStatus(game.remaining > 0
      ? `${game.remaining} still hiding. Keep comparing…`
      : 'That was the last one!');
    if (result.done) {
      sound.fanfare();
      setTimeout(showSceneEnd, 850);
    }
  } else if (result.kind === 'miss') {
    misses.push({ x, y, panel, at: now });
    sound.miss();
    toast('Nothing different there — minus 5 seconds!', 'bad');
    setStatus('A miss costs 25 points and 5 seconds. Look again, slowly.');
    if (game.phase === 'timeUp') setTimeout(showTimeUp, 650);
  }
  refreshHud();
}

function useHint() {
  const diff = game.useHint(performance.now());
  if (!diff) {
    if (game.phase === 'playing') toast('No hints left on this postcard!', 'bad');
    return;
  }
  sound.hint();
  toast('A hint rings the hiding place… (−50)');
  setStatus('The golden ring shows where one difference hides.');
  refreshHud();
}

function togglePause() {
  if (game.phase === 'playing') {
    game.phase = 'paused';
    showCard({
      kicker: 'Paused',
      title: 'Postcard on hold',
      body: 'The clock is stopped. The differences are not going anywhere — unlike that bird, possibly.',
      action: 'Keep hunting',
      onAction: togglePause,
    });
  } else if (game.phase === 'paused') {
    game.phase = 'playing';
    hideCard();
  }
  refreshHud();
}

function showCard({ kicker, title, body, stats = [], action, onAction, picker = false }) {
  els.cardKicker.textContent = kicker;
  els.cardTitle.textContent = title;
  els.cardBody.innerHTML = body;
  els.cardStats.innerHTML = stats
    .map(([value, labelText]) => `<div class="stat"><b>${value}</b><span>${labelText}</span></div>`)
    .join('');
  els.scenePicker.innerHTML = '';
  if (picker) {
    SCENES.forEach((scene, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = `${game.finished.has(i) ? '✓ ' : ''}${i + 1}. ${scene.short} (${scene.diffs.length})`;
      btn.className = i === game.sceneIndex ? 'current' : '';
      btn.disabled = i > game.unlocked;
      btn.title = i > game.unlocked ? 'Finish the earlier postcards to unlock' : scene.name;
      btn.addEventListener('click', () => startScene(i));
      els.scenePicker.appendChild(btn);
    });
  }
  els.cardAction.textContent = action;
  els.cardAction.onclick = onAction;
  els.overlay.hidden = false;
}

function hideCard() {
  els.overlay.hidden = true;
}

function startScene(index) {
  game.startScene(index);
  bursts = [];
  misses = [];
  hideCard();
  setStatus(game.scene.intro);
  refreshHud();
}

function showTitle() {
  game.phase = 'title';
  showCard({
    kicker: 'A spot-the-difference hunt',
    title: 'Twin Postcards',
    body: `Four postcard pairs, <b>${TOTAL_DIFFS} differences</b> in all. Each twin looks almost ` +
      'identical to its original — click a difference on <b>either</b> postcard to ring it on both. ' +
      'Misses cost time, hints ring the hiding place, and the counter up top always says how many are left.',
    stats: [
      [String(SCENES.length), 'postcards'],
      [String(TOTAL_DIFFS), 'differences'],
      ['3', 'hints each'],
    ],
    action: game.finished.size > 0 ? 'Continue hunting' : 'Start hunting',
    onAction: () => startScene(Math.min(game.unlocked, SCENES.length - 1)),
    picker: true,
  });
  refreshHud();
}

function showSceneEnd() {
  const last = game.sceneIndex === SCENES.length - 1;
  if (last) {
    const stars = '★'.repeat(game.stars()) + '☆'.repeat(3 - game.stars());
    showCard({
      kicker: 'All postcards solved',
      title: `Sharp eyes! ${stars}`,
      body: 'Every twin has given up its secrets — the balloon, the cat, the octopus hat, all of them. ' +
        'The postcards can finally be posted.',
      stats: [
        [String(game.score), 'final score'],
        [`${game.totalFound}/${TOTAL_DIFFS}`, 'found'],
        [`${Math.round(game.accuracy * 100)}%`, 'accuracy'],
        [`×${game.bestStreak}`, 'best streak'],
      ],
      action: 'Play again',
      onAction: () => {
        Object.assign(game, new TwinPostcardsGame());
        showTitle();
      },
      picker: true,
    });
  } else {
    showCard({
      kicker: `${game.scene.short} complete`,
      title: 'Every difference found!',
      body: `The twin is exposed. Next postcard: <b>${SCENES[game.sceneIndex + 1].name}</b> — ` +
        `${SCENES[game.sceneIndex + 1].diffs.length} differences, ` +
        `${fmtTime(SCENES[game.sceneIndex + 1].timeLimit)} on the clock.`,
      stats: [
        [String(game.sceneScore), 'postcard score'],
        [fmtTime(game.timeLeft), 'time to spare'],
        [String(game.sceneMisses), 'misses'],
        [String(game.score), 'total score'],
      ],
      action: 'Next postcard →',
      onAction: () => startScene(game.sceneIndex + 1),
      picker: true,
    });
  }
  refreshHud();
}

function showTimeUp() {
  sound.gameOver();
  showCard({
    kicker: 'Time up',
    title: 'The postcard wins this round',
    body: `${game.remaining} difference${game.remaining === 1 ? '' : 's'} stayed hidden on ` +
      `<b>${game.scene.short}</b>. Shake it off — the twin is not that clever.`,
    stats: [
      [`${game.found.size}/${game.scene.diffs.length}`, 'found'],
      [String(game.score), 'score kept'],
    ],
    action: 'Try this postcard again',
    onAction: () => startScene(game.sceneIndex),
    picker: true,
  });
  refreshHud();
}

// ---------- wiring ----------

canvas.addEventListener('pointerdown', (event) => {
  const hit = pointerToPanel(canvas, event);
  if (hit) handleGuess(hit.x, hit.y, hit.panel);
});
els.btnHint.addEventListener('click', useHint);
els.btnPause.addEventListener('click', togglePause);
els.btnRestart.addEventListener('click', () => {
  if (game.phase === 'title') return;
  startScene(game.sceneIndex);
});
els.btnSound.addEventListener('click', () => {
  sound.muted = !sound.muted;
  els.btnSound.textContent = sound.muted ? '🔇 Muted' : '🔊 Sound';
  if (!sound.muted) sound.hint();
});
bindKeyboard(magnifier, {
  onGuess: (x, y, panel) => handleGuess(x, y, panel),
  onHint: useHint,
  onPause: togglePause,
  onMute: () => els.btnSound.click(),
  onAny: () => {},
});

// ---------- main loop ----------

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const event = game.tick(dt);
  if (event === 'timeUp') showTimeUp();
  const whole = Math.ceil(game.timeLeft);
  if (game.phase === 'playing' && whole !== lastWholeSecond) {
    lastWholeSecond = whole;
    if (whole <= 10 && whole > 0) sound.tick();
    refreshHud();
  }
  render(now);
  requestAnimationFrame(frame);
}

// ---------- screenshot staging ----------
// ?shot=1..4 stages each postcard mid-hunt (some rings on, several still
// hiding, the counter mid-count) so screenshots show the real game state.
function stageShot(n) {
  const index = Math.min(Math.max(n - 1, 0), SCENES.length - 1);
  game.unlocked = SCENES.length - 1;
  game.startScene(index);
  const foundCounts = [3, 4, 5, 4];
  const scores = [375, 650, 925, 700];
  const times = [118, 96, 84, 71];
  const order = [0, 2, 4, 6, 1, 3, 5, 7, 8, 9];
  for (let i = 0; i < foundCounts[index]; i++) {
    game.found.add(game.scene.diffs[order[i]].id);
  }
  game.totalFound = foundCounts[index];
  game.score = scores[index];
  game.streak = 3;
  game.timeLeft = times[index];
  if (index === 1) {
    // Show a hint ring in action on the bakery shot.
    game.hintsLeft = 2;
    const open = game.scene.diffs.find((d) => !game.found.has(d.id));
    game.hintTarget = open.id;
    game.hintUntil = performance.now() + 60_000;
  }
  if (index === 2) {
    // Show the keyboard magnifier hunting on the reef shot.
    magnifier.visible = true;
    magnifier.panel = 1;
    magnifier.x = 470;
    magnifier.y = 196;
  }
  hideCard();
  setStatus(`${game.remaining} differences still hiding on ${game.scene.short} — click either postcard when you spot one.`);
  refreshHud();
}

const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam) {
  stageShot(Number(shotParam) || 1);
} else {
  showTitle();
}
refreshHud();
requestAnimationFrame(frame);

// Exposed for play-testing in the console.
window.__twinPostcards = { game, startScene, handleGuess };
