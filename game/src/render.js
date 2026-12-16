// Shared canvas painting helpers. Every scene is drawn from plain vector
// shapes with these, so the two postcards are rendered by the same code and
// only the flagged differences change between them.

export const PANEL_W = 600;
export const PANEL_H = 440;

export function skyGradient(ctx, stops, h = PANEL_H) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2, dash = null) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.setLineDash(dash ?? []);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function arc(ctx, x, y, r, from, to, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, from, to);
  ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function softShadow(ctx, x, y, rx, ry, alpha = 0.16) {
  ellipse(ctx, x, y, rx, ry, `rgba(30,40,60,${alpha})`);
}

export function cloud(ctx, x, y, s, color = 'rgba(255,255,255,.92)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function pineTree(ctx, x, y, s, trunk = '#6b4632', leaf = '#2e6b4f', leafDark = '#24573f') {
  rect(ctx, x - 3 * s, y - 16 * s, 6 * s, 18 * s, trunk);
  poly(ctx, [[x, y - 96 * s], [x - 24 * s, y - 44 * s], [x + 24 * s, y - 44 * s]], leafDark);
  poly(ctx, [[x, y - 78 * s], [x - 29 * s, y - 24 * s], [x + 29 * s, y - 24 * s]], leaf);
  poly(ctx, [[x, y - 56 * s], [x - 33 * s, y - 4 * s], [x + 33 * s, y - 4 * s]], leafDark);
}

export function bird(ctx, x, y, s, color = '#33506e') {
  arc(ctx, x - 7 * s, y, 7 * s, Math.PI * 1.08, Math.PI * 1.92, color, 2.4 * s);
  arc(ctx, x + 7 * s, y, 7 * s, Math.PI * 1.08, Math.PI * 1.92, color, 2.4 * s);
}

export function flower(ctx, x, y, petal, center = '#f7c948', s = 1) {
  line(ctx, x, y, x, y - 9 * s, '#3d7a4a', 2 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 4.4 * s, y - 12 * s + Math.sin(a) * 4.4 * s, 3.6 * s, petal);
  }
  circle(ctx, x, y - 12 * s, 2.8 * s, center);
}

export function star(ctx, x, y, r, color, points = 5) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function heart(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + 8 * s);
  ctx.bezierCurveTo(x - 13 * s, y - 3 * s, x - 7 * s, y - 13 * s, x, y - 5 * s);
  ctx.bezierCurveTo(x + 7 * s, y - 13 * s, x + 13 * s, y - 3 * s, x, y + 8 * s);
  ctx.fill();
}

export function vignette(ctx, alpha = 0.12) {
  const g = ctx.createRadialGradient(300, 215, 240, 300, 220, 470);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(18,24,40,${alpha})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
