// Mouse and keyboard input. The magnifier is a keyboard-driven crosshair
// that lives on one postcard at a time; Tab flips it to the twin.
import { PANEL_W, PANEL_H } from './render.js';

export const PANEL_GAP = 24;
export const STAGE_W = PANEL_W * 2 + PANEL_GAP;
export const STAGE_H = PANEL_H + 12;

/** Map a pointer event on the canvas to { panel, x, y } in panel space. */
export function pointerToPanel(canvas, event) {
  const box = canvas.getBoundingClientRect();
  const sx = (event.clientX - box.left) * (canvas.width / box.width);
  const sy = (event.clientY - box.top) * (canvas.height / box.height);
  return stageToPanel(sx, sy);
}

export function stageToPanel(sx, sy) {
  const y = sy - 6;
  if (y < 0 || y > PANEL_H) return null;
  if (sx >= 0 && sx <= PANEL_W) return { panel: 0, x: sx, y };
  const rx = sx - PANEL_W - PANEL_GAP;
  if (rx >= 0 && rx <= PANEL_W) return { panel: 1, x: rx, y };
  return null;
}

export class Magnifier {
  constructor() {
    this.panel = 1;
    this.x = PANEL_W / 2;
    this.y = PANEL_H / 2;
    this.visible = false;
  }

  move(dx, dy) {
    this.visible = true;
    this.x = Math.min(PANEL_W - 8, Math.max(8, this.x + dx));
    this.y = Math.min(PANEL_H - 8, Math.max(8, this.y + dy));
  }

  switchPanel() {
    this.visible = true;
    this.panel = this.panel === 0 ? 1 : 0;
  }

  /** Stage coordinates of the magnifier centre. */
  stagePoint() {
    return {
      x: this.x + (this.panel === 1 ? PANEL_W + PANEL_GAP : 0),
      y: this.y + 6,
    };
  }
}

const MOVE_KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
};

/** Wire keyboard controls; handlers: onGuess, onHint, onPause, onMute, onAny. */
export function bindKeyboard(magnifier, handlers) {
  const held = new Set();
  window.addEventListener('keydown', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (MOVE_KEYS[key]) {
      event.preventDefault();
      held.add(key);
      const step = event.shiftKey ? 26 : 13;
      const [dx, dy] = MOVE_KEYS[key];
      magnifier.move(dx * step, dy * step);
      handlers.onAny?.();
    } else if (key === 'Tab') {
      event.preventDefault();
      magnifier.switchPanel();
      handlers.onAny?.();
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      magnifier.visible = true;
      handlers.onGuess(magnifier.x, magnifier.y, magnifier.panel);
    } else if (key === 'h') {
      handlers.onHint();
    } else if (key === 'p' || key === 'Escape') {
      handlers.onPause();
    } else if (key === 'm') {
      handlers.onMute();
    }
  });
  window.addEventListener('keyup', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    held.delete(key);
  });
  return held;
}
