// Postcard 1 — an alpine village at mid-morning: chalets, a clock tower,
// a cable car, a balloon drifting over the pines and a pond in front.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, arc, label,
  softShadow, cloud, pineTree, bird, flower, vignette,
} from '../render.js';

export const alpine = {
  id: 'alpine',
  name: 'Postcard 1 · Alpine Village',
  short: 'Alpine Village',
  timeLimit: 180,
  hints: 3,
  intro: 'A sleepy village under the peaks. The cable car is running, the balloon is up — but nine little things changed between the two prints.',
  diffs: [
    { id: 'balloon', x: 496, y: 76, r: 34, label: 'the balloon changed its stripes' },
    { id: 'snowcap', x: 338, y: 96, r: 30, label: 'a peak lost its snow cap' },
    { id: 'clock', x: 452, y: 182, r: 26, label: 'the tower clock tells another time' },
    { id: 'gondola', x: 238, y: 158, r: 30, label: 'the cable car was repainted' },
    { id: 'smoke', x: 174, y: 238, r: 34, label: 'the chimney smoke vanished' },
    { id: 'window', x: 502, y: 345, r: 24, label: 'a window went dark' },
    { id: 'bird', x: 362, y: 54, r: 26, label: 'one bird left the flock' },
    { id: 'pine', x: 574, y: 252, r: 32, label: 'a pine tree is missing' },
    { id: 'flowers', x: 238, y: 412, r: 34, label: 'the flower patch changed colour' },
  ],
  paint(ctx, changed) {
    const has = (id) => changed.has(id);
    skyGradient(ctx, [[0, '#7ec8e8'], [0.55, '#cdeef7'], [1, '#fdf3d8']]);

    // Sun with a warm halo, top left.
    circle(ctx, 62, 58, 40, 'rgba(255,214,110,.45)');
    circle(ctx, 62, 58, 27, '#ffd66e');
    circle(ctx, 62, 58, 21, '#ffe49a');
    cloud(ctx, 170, 52, 0.9);
    cloud(ctx, 420, 40, 0.7, 'rgba(255,255,255,.8)');
    cloud(ctx, 96, 118, 0.6, 'rgba(255,255,255,.75)');

    // Birds: a loose flock; one of them is a difference.
    bird(ctx, 318, 66, 1);
    bird(ctx, 344, 80, 0.8);
    if (!has('bird')) bird(ctx, 362, 54, 1.05);
    bird(ctx, 388, 72, 0.75);
    bird(ctx, 300, 88, 0.65);

    // Hot-air balloon drifting in from the right.
    drawBalloon(ctx, 496, 76, has('balloon') ? '#17877b' : '#e4572e');

    // Far peaks, then nearer ridges.
    poly(ctx, [[-10, 268], [120, 108], [250, 268]], '#8fb3cc');
    poly(ctx, [[150, 268], [338, 74], [520, 268]], '#7ba6c6');
    poly(ctx, [[400, 268], [520, 138], [620, 268]], '#93b8d2');
    // Snow caps (the middle one can melt away).
    poly(ctx, [[120, 108], [96, 142], [112, 136], [124, 150], [138, 134], [146, 144]], '#ffffff');
    if (!has('snowcap')) {
      poly(ctx, [[338, 74], [306, 118], [326, 110], [340, 128], [354, 108], [370, 120]], '#ffffff');
    } else {
      poly(ctx, [[338, 74], [326, 92], [338, 88], [348, 94]], '#e8f2f8');
    }
    poly(ctx, [[520, 138], [498, 168], [514, 162], [526, 174], [538, 160]], '#ffffff');
    // Rock shading strokes.
    line(ctx, 338, 128, 300, 220, 'rgba(70,110,140,.35)', 5);
    line(ctx, 120, 150, 92, 230, 'rgba(70,110,140,.3)', 4);
    line(ctx, 520, 174, 492, 240, 'rgba(70,110,140,.3)', 4);

    // Rolling meadow.
    poly(ctx, [[0, 262], [180, 238], [400, 252], [600, 240], [600, 440], [0, 440]], '#7fbf6a');
    poly(ctx, [[0, 330], [220, 306], [460, 322], [600, 310], [600, 440], [0, 440]], '#68ad55');
    ellipse(ctx, 120, 300, 130, 26, 'rgba(255,255,255,.14)');
    ellipse(ctx, 470, 292, 120, 22, 'rgba(255,255,255,.12)');

    // Cable-car line from the left shoulder to the tower hill.
    line(ctx, -6, 196, 452, 120, 'rgba(51,80,110,.75)', 2.4);
    line(ctx, -6, 206, 452, 130, 'rgba(51,80,110,.45)', 1.6);
    rect(ctx, 30, 196, 6, 64, '#5d4a36');
    line(ctx, 12, 196, 54, 196, '#5d4a36', 5);
    drawGondola(ctx, 238, 158, has('gondola') ? '#f2b134' : '#d64541');

    // Back row of pines along the ridge.
    for (const [x, y, s] of [[36, 292, 0.8], [78, 284, 0.65], [300, 282, 0.7], [356, 288, 0.85], [402,280,0.6]]) {
      pineTree(ctx, x, y, s);
    }

    // Clock tower on the right.
    drawTower(ctx, 452, has('clock'));

    if (!has('pine')) pineTree(ctx, 574, 292, 0.85);

    // Chalets.
    drawChalet(ctx, 74, 300, 118, '#f6e3c2', '#a34a32', has('smoke'));
    drawChalet(ctx, 250, 322, 96, '#fdeeda', '#7a4a2b', false);
    drawChalet(ctx, 478, 318, 104, '#f3e2ee', '#5d5a8a', false, has('window'));

    // Winding path to the pond.
    poly(ctx, [[286, 440], [318, 392], [306, 356], [330, 356], [344, 394], [356, 440]], '#e8d9b0');
    ellipse(ctx, 322, 404, 16, 5, 'rgba(160,130,80,.35)');
    ellipse(ctx, 334, 424, 18, 5, 'rgba(160,130,80,.3)');

    // Pond with a duck and reeds, bottom left.
    ellipse(ctx, 112, 412, 104, 26, '#79c7d8');
    ellipse(ctx, 112, 408, 92, 20, '#9adbe8');
    arc(ctx, 62, 408, 26, 0.15, Math.PI - 0.4, 'rgba(255,255,255,.7)', 2.4);
    arc(ctx, 150, 416, 30, 0.2, Math.PI - 0.5, 'rgba(255,255,255,.55)', 2.2);
    drawDuck(ctx, 128, 404);
    for (const x of [22, 34, 196, 208]) {
      line(ctx, x, 424, x - 3, 394, '#3d7a4a', 3);
      ellipse(ctx, x - 3, 392, 4, 9, '#8a5a33');
    }

    // Fence and flower beds in front.
    for (let x = 372; x <= 566; x += 24) {
      rect(ctx, x, 388, 5, 26, '#8a6a44');
      poly(ctx, [[x - 1, 388], [x + 2.5, 381], [x + 6, 388]], '#8a6a44');
    }
    line(ctx, 368, 396, 574, 396, '#a07c50', 4);
    line(ctx, 368, 408, 574, 408, '#a07c50', 4);
    const petal = has('flowers') ? '#8e6cc8' : '#ef6f9c';
    for (const [x, y] of [[208, 416], [224, 424], [238, 414], [252, 424], [266, 416], [220, 406], [250, 406]]) {
      flower(ctx, x, y, petal, '#f7c948', 1.15);
    }
    for (const [x, y] of [[404, 428], [424, 434], [516, 430], [536, 436]]) {
      flower(ctx, x, y, '#ffffff', '#f2b134', 1);
    }

    // Foreground pines framing the postcard (the right one can vanish).
    pineTree(ctx, 30, 436, 1.25);
    pineTree(ctx, 566, 436, 1.15);

    vignette(ctx, 0.1);
  },
};

function drawBalloon(ctx, x, y, stripe) {
  ellipse(ctx, x, y, 30, 36, '#fdf6e9');
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 30, 36, 0, 0, Math.PI * 2);
  ctx.clip();
  rect(ctx, x - 30, y - 38, 15, 76, stripe);
  rect(ctx, x - 7, y - 38, 14, 76, stripe);
  rect(ctx, x + 15, y - 38, 15, 76, stripe);
  ellipse(ctx, x - 11, y - 16, 9, 18, 'rgba(255,255,255,.45)');
  ctx.restore();
  arc(ctx, x, y, 30, 0, Math.PI * 2, 'rgba(90,70,50,.35)', 1.6);
  line(ctx, x - 12, y + 32, x - 8, y + 48, '#6b4a2f', 2);
  line(ctx, x + 12, y + 32, x + 8, y + 48, '#6b4a2f', 2);
  roundRect(ctx, x - 11, y + 48, 22, 15, 3, '#a9713f');
  line(ctx, x - 11, y + 54, x + 11, y + 54, '#7d5228', 2);
}

function drawGondola(ctx, x, y, body) {
  line(ctx, x, y - 26, x, y - 6, '#3c4c5e', 4);
  circle(ctx, x, y - 28, 6, '#3c4c5e');
  roundRect(ctx, x - 27, y - 6, 54, 42, 9, body);
  roundRect(ctx, x - 21, y, 42, 20, 5, '#cdeef7');
  line(ctx, x, y, x, y + 20, 'rgba(60,76,94,.5)', 2.4);
  circle(ctx, x - 10, y + 13, 5.5, '#f2c094');
  circle(ctx, x + 11, y + 13, 5.5, '#8a5a3b');
  rect(ctx, x - 27, y + 28, 54, 5, 'rgba(0,0,0,.18)');
}

function drawTower(ctx, x, clockChanged) {
  softShadow(ctx, x + 6, 356, 46, 10);
  rect(ctx, x - 26, 196, 52, 158, '#efe0c8');
  rect(ctx, x - 26, 196, 12, 158, 'rgba(160,120,80,.25)');
  for (let y = 224; y < 350; y += 26) line(ctx, x - 26, y, x + 26, y, 'rgba(170,140,100,.35)', 2);
  poly(ctx, [[x - 36, 200], [x, 138], [x + 36, 200]], '#4e6e8e');
  poly(ctx, [[x, 138], [x + 36, 200], [x + 12, 200]], 'rgba(0,0,0,.14)');
  line(ctx, x, 138, x, 116, '#5d4a36', 3);
  poly(ctx, [[x, 116], [x + 24, 122], [x, 129]], '#e4572e');
  // Clock face: hands at ten past ten, or five to four on the twin.
  circle(ctx, x, 182, 21, '#fffdf4');
  arc(ctx, x, 182, 21, 0, Math.PI * 2, '#8a6a44', 3.4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 16.5, 182 + Math.sin(a) * 16.5, i % 3 === 0 ? 2.2 : 1.3, '#5d4a36');
  }
  const hourA = clockChanged ? (3.9 / 12) * Math.PI * 2 - Math.PI / 2 : (10.17 / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = clockChanged ? (55 / 60) * Math.PI * 2 - Math.PI / 2 : (10 / 60) * Math.PI * 2 - Math.PI / 2;
  line(ctx, x, 182, x + Math.cos(hourA) * 10, 182 + Math.sin(hourA) * 10, '#22304a', 3.6);
  line(ctx, x, 182, x + Math.cos(minA) * 15, 182 + Math.sin(minA) * 15, '#22304a', 2.6);
  circle(ctx, x, 182, 2.6, '#e4572e');
  roundRect(ctx, x - 11, 252, 22, 30, 10, '#6b4a2f');
  circle(ctx, x + 6, 268, 2.2, '#f2b134');
  roundRect(ctx, x - 9, 220, 18, 20, 8, '#ffe9a8');
  line(ctx, x, 220, x, 240, '#8a6a44', 2);
}

function drawChalet(ctx, x, y, w, wall, roof, smokeGone, windowDark = false) {
  const h = w * 0.52;
  softShadow(ctx, x + w / 2, y + h + 6, w * 0.56, 9);
  rect(ctx, x, y, w, h, wall);
  rect(ctx, x, y + h - 12, w, 12, 'rgba(140,100,60,.22)');
  // Timber beams.
  line(ctx, x + 4, y + 4, x + w - 4, y + 4, 'rgba(122,84,50,.55)', 4);
  line(ctx, x + w / 2, y + 2, x + w / 2, y + h, 'rgba(122,84,50,.35)', 3);
  // Roof with overhang and a chimney.
  poly(ctx, [[x - 12, y + 4], [x + w / 2, y - w * 0.34], [x + w + 12, y + 4]], roof);
  poly(ctx, [[x + w / 2, y - w * 0.34], [x + w + 12, y + 4], [x + w / 2, y + 4]], 'rgba(0,0,0,.13)');
  const chX = x + w * 0.72;
  rect(ctx, chX, y - w * 0.3, 13, 24, '#9a7b63');
  rect(ctx, chX - 2, y - w * 0.3 - 4, 17, 6, '#7d6249');
  if (!smokeGone && w > 110) {
    ellipse(ctx, chX + 8, y - w * 0.3 - 16, 9, 7, 'rgba(255,255,255,.9)');
    ellipse(ctx, chX + 18, y - w * 0.3 - 28, 12, 9, 'rgba(255,255,255,.8)');
    ellipse(ctx, chX + 32, y - w * 0.3 - 42, 15, 11, 'rgba(255,255,255,.65)');
  }
  // Door and windows with shutters and flower boxes.
  roundRect(ctx, x + w / 2 - 11, y + h - 38, 22, 38, 9, '#6b4a2f');
  circle(ctx, x + w / 2 + 6, y + h - 18, 2.2, '#f2b134');
  for (const wx of [x + 14, x + w - 34]) {
    const lit = !(windowDark && wx < x + w / 2);
    roundRect(ctx, wx, y + 16, 20, 22, 3, lit ? '#ffe9a8' : '#4a5a72');
    line(ctx, wx + 10, y + 16, wx + 10, y + 38, '#8a6a44', 2);
    line(ctx, wx, y + 27, wx + 20, y + 27, '#8a6a44', 2);
    rect(ctx, wx - 7, y + 16, 6, 22, '#3f7d5c');
    rect(ctx, wx + 21, y + 16, 6, 22, '#3f7d5c');
    rect(ctx, wx - 2, y + 39, 24, 6, '#a34a32');
    circle(ctx, wx + 3, y + 39, 3.4, '#ef6f9c');
    circle(ctx, wx + 11, y + 37, 3.4, '#e4572e');
    circle(ctx, wx + 18, y + 39, 3.4, '#f7c948');
  }
}

function drawDuck(ctx, x, y) {
  ellipse(ctx, x, y, 17, 10, '#ffffff');
  poly(ctx, [[x - 14, y - 4], [x - 24, y - 11], [x - 13, y + 2]], '#eef3f6');
  circle(ctx, x + 14, y - 9, 8, '#ffffff');
  poly(ctx, [[x + 20, y - 10], [x + 31, y - 7], [x + 20, y - 4]], '#f29b38');
  circle(ctx, x + 16, y - 11, 1.8, '#22304a');
  arc(ctx, x - 2, y - 2, 9, 0.2, Math.PI - 0.4, 'rgba(150,170,185,.8)', 2.2);
  label(ctx, '', x, y, 1, '#000');
}
