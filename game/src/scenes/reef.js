// Postcard 3 — a coral reef lagoon: a turtle cruising over the coral, an
// octopus in a party hat, a treasure chest and a clam with a pearl.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, arc,
  softShadow, star, vignette,
} from '../render.js';

export const reef = {
  id: 'reef',
  name: 'Postcard 3 · Coral Lagoon',
  short: 'Coral Lagoon',
  timeLimit: 160,
  hints: 3,
  intro: 'Sunbeams, bubbles and very nosy fish. Ten things drifted, vanished or changed colour while the turtle was not looking.',
  diffs: [
    { id: 'fish', x: 128, y: 108, r: 30, label: 'the lead fish changed colour' },
    { id: 'turtle', x: 330, y: 128, r: 34, label: 'a spot vanished from the turtle shell' },
    { id: 'chest', x: 486, y: 372, r: 36, label: 'the treasure chest lid closed' },
    { id: 'bubbles', x: 78, y: 196, r: 28, label: 'a column of bubbles stopped' },
    { id: 'starfish', x: 196, y: 402, r: 28, label: 'the starfish changed colour' },
    { id: 'octopus', x: 112, y: 292, r: 36, label: "the octopus lost its party hat" },
    { id: 'coral', x: 448, y: 304, r: 34, label: 'a coral branch broke off' },
    { id: 'minnow', x: 512, y: 150, r: 26, label: 'a little fish swam away' },
    { id: 'pearl', x: 300, y: 398, r: 28, label: 'the clam lost its pearl' },
    { id: 'seahorse', x: 556, y: 262, r: 28, label: 'the seahorse turned the other way' },
  ],
  paint(ctx, changed) {
    const has = (id) => changed.has(id);
    skyGradient(ctx, [[0, '#3fa7c4'], [0.5, '#2b7fa8'], [1, '#175d84']]);
    // Sunbeams slanting through the water.
    for (const [x, w] of [[70, 46], [210, 34], [360, 52], [500, 36]]) {
      poly(ctx, [[x, 0], [x + w, 0], [x + w - 90, 440], [x - 90, 440]], 'rgba(255,246,200,.10)');
    }
    // Surface shimmer.
    for (let x = 18; x < 600; x += 46) arc(ctx, x, 12, 20, 0.15, Math.PI - 0.3, 'rgba(255,255,255,.5)', 2.6);
    // Distant rock silhouettes.
    poly(ctx, [[-10, 440], [-10, 300], [70, 250], [140, 320], [150, 440]], 'rgba(16,70,98,.55)');
    poly(ctx, [[470, 440], [500, 290], [570, 252], [610, 320], [610, 440]], 'rgba(16,70,98,.5)');

    // Sandy floor.
    poly(ctx, [[0, 392], [160, 372], [360, 386], [600, 368], [600, 440], [0, 440]], '#ecd9a8');
    poly(ctx, [[0, 414], [220, 398], [440, 410], [600, 400], [600, 440], [0, 440]], '#e2c98f');
    for (const [x, y] of [[60, 420], [250, 426], [430, 420], [540, 428], [150, 432]]) {
      ellipse(ctx, x, y, 16, 4, 'rgba(180,150,90,.4)');
    }

    // Seaweed fronds.
    for (const [x, h, sway] of [[36, 130, 12], [58, 96, -8], [238, 84, 9], [392, 110, -11], [566, 140, 10], [540, 92, -7]]) {
      drawSeaweed(ctx, x, 428, h, sway);
    }

    // Coral gardens left and right (one branch is a difference).
    drawCoral(ctx, 176, 392, '#ef6f9c', 1);
    drawCoral(ctx, 420, 386, '#f29b38', 1.15, has('coral'));
    drawAnemone(ctx, 258, 396, '#8e6cc8');
    drawAnemone(ctx, 352, 402, '#ef6f9c');

    // Bubble columns.
    if (!has('bubbles')) drawBubbles(ctx, 78, 250, 6);
    drawBubbles(ctx, 452, 210, 5);
    drawBubbles(ctx, 268, 150, 4);

    // Fish school, top left — the lead fish can change colour.
    drawFish(ctx, 128, 108, 1.15, has('fish') ? '#8e6cc8' : '#f7c948', '#e4572e');
    drawFish(ctx, 84, 140, 0.9, '#f7c948', '#e4572e');
    drawFish(ctx, 170, 142, 0.85, '#f29b38', '#c25e3a');
    drawFish(ctx, 118, 172, 0.7, '#f7c948', '#e4572e');
    // A pair of blue tangs mid-water and one little minnow.
    drawFish(ctx, 470, 196, 0.95, '#3f7fd0', '#22304a');
    drawFish(ctx, 516, 224, 0.8, '#3f7fd0', '#22304a');
    if (!has('minnow')) drawFish(ctx, 512, 150, 0.62, '#ef6f9c', '#c94f7c');

    // Turtle cruising centre-top.
    drawTurtle(ctx, 330, 128, has('turtle'));

    // Seahorse by the right rocks; it can face the other way.
    drawSeahorse(ctx, 556, 262, has('seahorse') ? -1 : 1);

    // Octopus with (or without) its party hat.
    drawOctopus(ctx, 112, 330, !has('octopus'));

    // Clam with a pearl, starfish, shells.
    drawClam(ctx, 300, 404, !has('pearl'));
    star(ctx, 196, 402, 21, has('starfish') ? '#3fa7c4' : '#f29b38');
    circle(ctx, 196, 402, 4, 'rgba(255,255,255,.65)');
    drawShell(ctx, 92, 418, '#f6b8c8');
    drawShell(ctx, 452, 424, '#fdeeda');
    // A crab peeking from behind a rock.
    drawCrab(ctx, 388, 420);

    // Treasure chest, bottom right; its lid can be shut.
    drawChest(ctx, 486, 386, !has('chest'));

    vignette(ctx, 0.14);
  },
};

function drawSeaweed(ctx, x, y, h, sway) {
  ctx.strokeStyle = '#2e8b6e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + sway, y - h * 0.35, x - sway, y - h * 0.7, x + sway * 0.6, y - h);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120,220,180,.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 2, y);
  ctx.bezierCurveTo(x + sway - 2, y - h * 0.35, x - sway - 2, y - h * 0.7, x + sway * 0.6 - 2, y - h);
  ctx.stroke();
}

function drawCoral(ctx, x, y, color, s, branchGone = false) {
  softShadow(ctx, x, y + 6, 52 * s, 9, 0.2);
  const branch = (bx, by, len, angle, w) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    line(ctx, bx, by, ex, ey, color, w);
    circle(ctx, ex, ey, w * 0.62, color);
    return [ex, ey];
  };
  line(ctx, x, y, x, y - 34 * s, color, 15 * s);
  let [ax, ay] = branch(x, y - 30 * s, 44 * s, -Math.PI / 2 - 0.55, 10 * s);
  branch(ax, ay, 26 * s, -Math.PI / 2 - 0.95, 7 * s);
  branch(ax, ay, 24 * s, -Math.PI / 2 - 0.2, 7 * s);
  if (!branchGone) {
    let [bx, by] = branch(x, y - 34 * s, 52 * s, -Math.PI / 2 + 0.42, 10 * s);
    branch(bx, by, 28 * s, -Math.PI / 2 + 0.85, 7 * s);
    branch(bx, by, 26 * s, -Math.PI / 2 + 0.08, 7 * s);
  }
  let [cx, cy] = branch(x, y - 36 * s, 40 * s, -Math.PI / 2 - 0.05, 9 * s);
  branch(cx, cy, 22 * s, -Math.PI / 2 - 0.4, 6 * s);
  branch(cx, cy, 22 * s, -Math.PI / 2 + 0.35, 6 * s);
  for (const [dx, dy] of [[-30, -66], [26, -84], [2, -96], [-44, -40], [40, -52]]) {
    if (branchGone && dx > 10) continue;
    circle(ctx, x + dx * s, y + dy * s, 4.5 * s, 'rgba(255,255,255,.75)');
  }
}

function drawAnemone(ctx, x, y, color) {
  ellipse(ctx, x, y, 30, 13, color);
  for (let i = 0; i < 11; i++) {
    const a = Math.PI + (i / 10) * Math.PI;
    const ex = x + Math.cos(a) * 30;
    const ey = y + Math.sin(a) * 26;
    line(ctx, x + Math.cos(a) * 12, y - 4, ex, ey, color, 5);
    circle(ctx, ex, ey, 4, 'rgba(255,255,255,.8)');
  }
  // A clownfish hiding in it.
  drawFish(ctx, x + 6, y - 22, 0.5, '#f29b38', '#ffffff');
}

function drawBubbles(ctx, x, y, n) {
  for (let i = 0; i < n; i++) {
    const bx = x + Math.sin(i * 1.7) * 9;
    const by = y - i * 26;
    const r = 4 + (i % 3) * 2.2;
    circle(ctx, bx, by, r, 'rgba(220,245,255,.35)');
    arc(ctx, bx, by, r, 0, Math.PI * 2, 'rgba(255,255,255,.75)', 1.6);
    circle(ctx, bx - r * 0.35, by - r * 0.35, r * 0.28, 'rgba(255,255,255,.9)');
  }
}

function drawFish(ctx, x, y, s, body, stripe) {
  poly(ctx, [[x - 20 * s, y], [x - 36 * s, y - 14 * s], [x - 36 * s, y + 14 * s]], stripe);
  ellipse(ctx, x, y, 26 * s, 15 * s, body);
  poly(ctx, [[x - 4 * s, y - 13 * s], [x + 8 * s, y - 22 * s], [x + 12 * s, y - 11 * s]], stripe);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 26 * s, 15 * s, 0, 0, Math.PI * 2);
  ctx.clip();
  rect(ctx, x + 2 * s, y - 16 * s, 7 * s, 32 * s, stripe);
  rect(ctx, x - 14 * s, y - 16 * s, 5 * s, 32 * s, 'rgba(255,255,255,.55)');
  ctx.restore();
  circle(ctx, x + 15 * s, y - 3 * s, 3.4 * s, '#ffffff');
  circle(ctx, x + 16 * s, y - 3 * s, 2 * s, '#22304a');
  arc(ctx, x + 20 * s, y + 4 * s, 4.5 * s, Math.PI * 0.15, Math.PI * 0.75, 'rgba(34,48,74,.6)', 1.8 * s);
}

function drawTurtle(ctx, x, y, spotGone) {
  // Flippers.
  ellipse(ctx, x - 52, y + 22, 26, 11, '#5da271', 0.6);
  ellipse(ctx, x + 48, y + 26, 24, 10, '#5da271', -0.5);
  ellipse(ctx, x - 44, y - 24, 22, 9, '#6cb381', -0.55);
  // Head with a cheerful eye.
  circle(ctx, x + 78, y - 6, 17, '#6cb381');
  circle(ctx, x + 84, y - 11, 3.6, '#ffffff');
  circle(ctx, x + 85, y - 11, 2.1, '#22304a');
  arc(ctx, x + 86, y + 2, 6, Math.PI * 0.1, Math.PI * 0.7, '#2e5b3e', 2.2);
  circle(ctx, x + 74, y + 2, 4.5, 'rgba(246,184,200,.8)');
  // Shell.
  ellipse(ctx, x, y, 72, 44, '#3d7a4a');
  ellipse(ctx, x, y - 4, 62, 36, '#4c9159');
  const spots = [[-34, -14, 13], [0, -22, 15], [34, -12, 13], [-18, 10, 12], [20, 12, 12]];
  spots.forEach(([dx, dy, r], i) => {
    if (i === 1 && spotGone) return;
    poly(ctx, hexPoints(x + dx, y + dy - 4, r), '#35704a');
    poly(ctx, hexPoints(x + dx, y + dy - 4, r * 0.62), '#5da271');
  });
  arc(ctx, x, y - 4, 62, Math.PI * 1.05, Math.PI * 1.95, 'rgba(255,255,255,.35)', 4);
}

function hexPoints(x, y, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.5;
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 0.82]);
  }
  return pts;
}

function drawSeahorse(ctx, x, y, dir) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.strokeStyle = '#f2b134';
  ctx.lineCap = 'round';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(2, -34);
  ctx.bezierCurveTo(16, -14, 14, 8, 2, 24);
  ctx.bezierCurveTo(-8, 38, 2, 50, 14, 46);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(14, 42, 8, Math.PI * 0.2, Math.PI * 1.7);
  ctx.stroke();
  // Head, snout, coronet, belly stripes, dorsal fin.
  circle(ctx, 4, -38, 11, '#f2b134');
  roundRect(ctx, 10, -42, 20, 8, 4, '#f2b134');
  for (const dx of [-4, 2, 8]) line(ctx, dx, -47, dx - 2, -58, '#e09a1f', 4);
  circle(ctx, 7, -40, 2.6, '#22304a');
  poly(ctx, [[-8, -6], [-24, -18], [-20, 4]], 'rgba(242,177,52,.65)');
  for (const dy of [-22, -8, 6, 20]) arc(ctx, 6, dy, 11, Math.PI * 1.15, Math.PI * 1.8, 'rgba(190,120,20,.55)', 3);
  ellipse(ctx, 8, 8, 9, 15, 'rgba(255,230,170,.7)');
  ctx.restore();
}

function drawOctopus(ctx, x, y, hatOn) {
  softShadow(ctx, x, y + 58, 52, 10, 0.22);
  // Tentacles curling out.
  for (const [dx, curl] of [[-38, -1], [-20, -0.5], [0, 0], [20, 0.5], [38, 1]]) {
    ctx.strokeStyle = '#c65b8f';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.7, y + 34);
    ctx.bezierCurveTo(x + dx, y + 52, x + dx + curl * 16, y + 58, x + dx + curl * 24, y + 46);
    ctx.stroke();
    circle(ctx, x + dx + curl * 24, y + 46, 5, '#e58bb4');
  }
  // Head.
  ellipse(ctx, x, y, 42, 40, '#d96ba0');
  ellipse(ctx, x - 14, y - 18, 16, 12, 'rgba(255,255,255,.35)');
  for (const [dx, dy] of [[-26, -24], [24, -28], [30, -6], [-32, -2]]) circle(ctx, x + dx, y + dy, 4, 'rgba(255,255,255,.5)');
  circle(ctx, x - 15, y + 2, 8, '#ffffff');
  circle(ctx, x + 15, y + 2, 8, '#ffffff');
  circle(ctx, x - 14, y + 3, 4, '#22304a');
  circle(ctx, x + 16, y + 3, 4, '#22304a');
  arc(ctx, x, y + 14, 9, Math.PI * 0.12, Math.PI * 0.88, '#8e3a63', 3);
  circle(ctx, x - 27, y + 13, 6, 'rgba(246,150,180,.85)');
  circle(ctx, x + 27, y + 13, 6, 'rgba(246,150,180,.85)');
  if (hatOn) {
    poly(ctx, [[x - 17, y - 34], [x + 15, y - 38], [x + 2, y - 74]], '#f2b134');
    poly(ctx, [[x - 10, y - 47], [x + 10, y - 50], [x + 6, y - 60], [x - 5, y - 57]], '#e4572e');
    circle(ctx, x + 2, y - 76, 7, '#ef6f9c');
  }
}

function drawClam(ctx, x, y, pearlThere) {
  softShadow(ctx, x, y + 18, 44, 8, 0.2);
  // Open shells.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.5);
  ellipse(ctx, 0, -14, 40, 20, '#b48ec7');
  ellipse(ctx, 0, -14, 31, 14, '#d9c2e8');
  ctx.restore();
  ellipse(ctx, x, y + 8, 42, 19, '#9a74b8');
  ellipse(ctx, x, y + 4, 33, 13, '#e8d9f4');
  for (const dx of [-26, -13, 0, 13, 26]) arc(ctx, x + dx, y + 8, 9, Math.PI * 0.1, Math.PI * 0.9, 'rgba(90,60,120,.4)', 2.4);
  if (pearlThere) {
    circle(ctx, x, y - 6, 11, '#fdf6e9');
    ellipse(ctx, x - 4, y - 10, 4, 5.5, '#ffffff');
    star(ctx, x + 14, y - 18, 6, 'rgba(255,255,255,.9)', 4);
  }
}

function drawShell(ctx, x, y, color) {
  poly(ctx, [[x, y + 10], [x - 16, y - 8], [x - 6, y - 14], [x + 6, y - 14], [x + 16, y - 8]], color);
  for (const dx of [-10, -4, 3, 10]) line(ctx, x, y + 9, x + dx, y - 11, 'rgba(160,110,110,.5)', 2);
}

function drawCrab(ctx, x, y) {
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      line(ctx, x + s * 16, y + 4 + i * 3, x + s * (30 + i * 4), y + 12 + i * 3, '#d64541', 4);
    }
    circle(ctx, x + s * 26, y - 12, 10, '#e4572e');
    poly(ctx, [[x + s * 26, y - 20], [x + s * 36, y - 26], [x + s * 33, y - 12]], '#c73e1d');
  }
  ellipse(ctx, x, y, 21, 14, '#e4572e');
  line(ctx, x - 7, y - 12, x - 9, y - 22, '#c73e1d', 3.4);
  line(ctx, x + 7, y - 12, x + 9, y - 22, '#c73e1d', 3.4);
  circle(ctx, x - 9, y - 24, 4.6, '#ffffff');
  circle(ctx, x + 9, y - 24, 4.6, '#ffffff');
  circle(ctx, x - 9, y - 24, 2.3, '#22304a');
  circle(ctx, x + 9, y - 24, 2.3, '#22304a');
  arc(ctx, x, y + 3, 7, Math.PI * 0.15, Math.PI * 0.85, '#8e2f1a', 2.4);
}

function drawChest(ctx, x, y, lidOpen) {
  softShadow(ctx, x, y + 40, 58, 10, 0.25);
  if (lidOpen) {
    // Lid swung back, gold heaped inside.
    ctx.save();
    ctx.translate(x - 44, y - 12);
    ctx.rotate(-0.42);
    roundRect(ctx, 0, -34, 94, 34, 13, '#7a4a2b');
    rect(ctx, 41, -34, 12, 34, '#f2b134');
    line(ctx, 0, -17, 94, -17, 'rgba(0,0,0,.22)', 3);
    ctx.restore();
    ellipse(ctx, x, y - 6, 44, 15, '#f7c948');
    for (const [dx, dy] of [[-28, -10], [-8, -16], [14, -13], [30, -8], [2, -8]]) {
      circle(ctx, x + dx, y + dy, 7, '#ffd66e');
      arc(ctx, x + dx, y + dy, 7, 0, Math.PI * 2, '#d99a1f', 2);
    }
    star(ctx, x + 22, y - 22, 7, '#ffffff', 4);
  } else {
    roundRect(ctx, x - 46, y - 34, 92, 34, 14, '#7a4a2b');
    rect(ctx, x - 6, y - 34, 12, 34, '#f2b134');
    line(ctx, x - 46, y - 18, x + 46, y - 18, 'rgba(0,0,0,.22)', 3);
  }
  roundRect(ctx, x - 46, y - 6, 92, 46, 6, '#8a5a33');
  for (const dx of [-30, 0, 30]) rect(ctx, x + dx - 5, y - 6, 10, 46, '#f2b134');
  line(ctx, x - 46, y + 12, x + 46, y + 12, 'rgba(0,0,0,.2)', 3);
  roundRect(ctx, x - 10, y - 2, 20, 24, 5, '#d99a1f');
  circle(ctx, x, y + 8, 4.6, '#5d4303');
  rect(ctx, x - 2, y + 8, 4, 8, '#5d4303');
  // Spilled coins.
  for (const [dx, dy] of [[-58, 38], [-44, 44], [54, 40], [66, 34]]) {
    ellipse(ctx, x + dx, y + dy, 8, 4, '#ffd66e');
  }
}
