// Game state and rules for Twin Postcards: scenes, found differences,
// score, streaks, hints, the clock and progression between postcards.
import { SCENES } from './scenes.js';

export const FIND_POINTS = 100;
export const MISS_PENALTY = 25;
export const MISS_SECONDS = 5;
export const HINT_PENALTY = 50;

export class TwinPostcardsGame {
  constructor() {
    this.sceneIndex = 0;
    this.unlocked = 0;
    this.score = 0;
    this.totalFound = 0;
    this.totalClicks = 0;
    this.totalMisses = 0;
    this.bestStreak = 0;
    this.finished = new Set();
    this.resetScene(0);
    this.phase = 'title'; // title | playing | paused | sceneDone | timeUp | finished
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  get remaining() {
    return this.scene.diffs.length - this.found.size;
  }

  get accuracy() {
    return this.totalClicks === 0 ? 1 : this.totalFound / this.totalClicks;
  }

  resetScene(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.streak = 0;
    this.hintsLeft = this.scene.hints;
    this.timeLeft = this.scene.timeLimit;
    this.sceneScore = 0;
    this.sceneMisses = 0;
    this.hintTarget = null;
    this.hintUntil = 0;
  }

  startScene(index) {
    this.resetScene(index);
    this.phase = 'playing';
  }

  /** Check a click at panel coordinates (x, y). Returns what happened. */
  guess(x, y) {
    if (this.phase !== 'playing') return { kind: 'ignored' };
    this.totalClicks += 1;
    let best = null;
    let bestDist = Infinity;
    for (const diff of this.scene.diffs) {
      if (this.found.has(diff.id)) continue;
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist <= diff.r && dist < bestDist) {
        best = diff;
        bestDist = dist;
      }
    }
    if (best) {
      this.found.add(best.id);
      this.totalFound += 1;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const points = FIND_POINTS + (this.streak - 1) * 25;
      this.score += points;
      this.sceneScore += points;
      if (this.hintTarget === best.id) this.hintTarget = null;
      const done = this.remaining === 0;
      if (done) this.completeScene();
      return { kind: 'found', diff: best, points, done };
    }
    this.streak = 0;
    this.totalMisses += 1;
    this.sceneMisses += 1;
    this.score = Math.max(0, this.score - MISS_PENALTY);
    this.sceneScore = Math.max(0, this.sceneScore - MISS_PENALTY);
    this.timeLeft = Math.max(0, this.timeLeft - MISS_SECONDS);
    if (this.timeLeft <= 0) this.phase = 'timeUp';
    return { kind: 'miss' };
  }

  completeScene() {
    const timeBonus = Math.round(this.timeLeft) * 2;
    this.score += timeBonus;
    this.sceneScore += timeBonus;
    this.finished.add(this.sceneIndex);
    this.unlocked = Math.max(this.unlocked, Math.min(this.sceneIndex + 1, SCENES.length - 1));
    this.phase = this.sceneIndex === SCENES.length - 1 ? 'finished' : 'sceneDone';
    return timeBonus;
  }

  /** Spend a hint: reveal the area of one unfound difference. */
  useHint(now) {
    if (this.phase !== 'playing' || this.hintsLeft <= 0) return null;
    const open = this.scene.diffs.filter((d) => !this.found.has(d.id));
    if (open.length === 0) return null;
    const diff = open[Math.floor(Math.random() * open.length)];
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - HINT_PENALTY);
    this.hintTarget = diff.id;
    this.hintUntil = now + 2600;
    return diff;
  }

  /** Advance the clock by dt seconds. Returns 'timeUp' when it runs out. */
  tick(dt) {
    if (this.phase !== 'playing') return null;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.phase = 'timeUp';
      return 'timeUp';
    }
    return null;
  }

  stars() {
    if (this.accuracy >= 0.85 && this.totalMisses <= 4) return 3;
    if (this.accuracy >= 0.65) return 2;
    return 1;
  }
}
