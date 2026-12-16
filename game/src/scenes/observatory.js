// Postcard 4 — a rooftop observatory at night: a brass telescope, string
// lights, cocoa for two, a cat in a scarf and the whole Milky Way overhead.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, arc, label,
  softShadow, star, heart, vignette,
} from '../render.js';

export const observatory = {
  id: 'observatory',
  name: 'Postcard 4 · Rooftop Observatory',
  short: 'Rooftop Observatory',
  timeLimit: 150,
  hints: 3,
  intro: 'The last postcard, and the sneakiest. Ten small changes hide among the stars, the string lights and the cocoa steam.',
  diffs: [
    { id: 'moon', x: 516, y: 72, r: 34, label: 'the moon changed its phase' },
    { id: 'comet', x: 196, y: 72, r: 38, label: 'the comet streaked away' },
    { id: 'telescope', x: 300, y: 238, r: 38, label: 'the telescope was repainted' },
    { id: 'bulb', x: 223, y: 163, r: 26, label: 'a string-light bulb went out' },
    { id: 'cat', x: 96, y: 330, r: 32, label: "the cat's scarf changed colour" },
    { id: 'steam', x: 452, y: 302, r: 28, label: 'the cocoa stopped steaming' },
    { id: 'book', x: 427, y: 324, r: 26, label: 'a book changed its cover' },
    { id: 'constellation', x: 392, y: 88, r: 42, label: 'a star joined the constellation' },
    { id: 'domewindow', x: 162, y: 312, r: 26, label: 'the dome window went dark' },
    { id: 'planet', x: 64, y: 140, r: 30, label: 'the ringed planet lost its ring' },
  ],
  paint(ctx, changed) {
    const has = (id) => changed.has(id);
    skyGradient(ctx, [[0, '#131c3a'], [0.55, '#27355e'], [1, '#3d4a78']]);
    drawStars(ctx, has('constellation'));
    if (!has('comet')) drawComet(ctx, 214, 62);
    drawMoon(ctx, 516, 72, has('moon'));
    drawPlanet(ctx, 64, 140, !has('planet'));

    // City skyline silhouette with lit windows.
    drawSkyline(ctx);

    // Rooftop floor and parapet.
    rect(ctx, 0, 356, 600, 84, '#4a3f55');
    for (let x = 0; x < 600; x += 52) line(ctx, x, 356, x - 14, 440, 'rgba(0,0,0,.25)', 3);
    rect(ctx, 0, 344, 600, 14, '#5d5069');
    rect(ctx, 0, 344, 600, 4, '#77688a');

    // Observatory dome, left.
    drawDome(ctx, 128, has('domewindow'));

    // String lights sagging between two poles.
    drawStringLights(ctx, has('bulb'));

    // Telescope on its tripod, centre.
    drawTelescope(ctx, 300, 268, has('telescope') ? '#17877b' : '#c9853e');

    // Table with cocoa, books and a lantern, right.
    drawTable(ctx, has('steam'), has('book'));

    // Cat on the parapet, watching the sky.
    drawRoofCat(ctx, 96, 330, has('cat') ? '#f2b134' : '#8e6cc8');

    // Potted plants and a rug.
    ellipse(ctx, 300, 424, 150, 16, 'rgba(142,108,200,.4)');
    ellipse(ctx, 300, 424, 112, 11, 'rgba(253,246,233,.28)');
    drawPot(ctx, 540, 398);
    drawPot(ctx, 214, 404);

    vignette(ctx, 0.16);
  },
};

const STAR_FIELD = [
  [30, 36, 2.2], [92, 58, 1.7], [196, 30, 2.4], [248, 66, 1.6], [300, 34, 2],
  [410, 44, 1.8], [452, 96, 2.2], [560, 150, 1.7], [36, 206, 1.6], [224, 118, 1.5],
  [486, 168, 1.6], [576, 40, 2.1], [140, 168, 1.4], [332, 140, 1.5], [420, 128, 1.4],
];

function drawStars(ctx, extraStar) {
  // Milky Way band.
  ctx.save();
  ctx.translate(300, 110);
  ctx.rotate(-0.42);
  ellipse(ctx, 0, 0, 360, 44, 'rgba(200,215,255,.10)');
  ellipse(ctx, 0, 0, 360, 24, 'rgba(220,232,255,.10)');
  ctx.restore();
  for (const [x, y, r] of STAR_FIELD) {
    circle(ctx, x, y, r, 'rgba(255,255,255,.9)');
    star(ctx, x, y, r * 2.6, 'rgba(255,255,255,.35)', 4);
  }
  // A little constellation, centre-top; a sixth star can join it.
  const pts = [[318, 96], [342, 74], [366, 88], [388, 62], [404, 84]];
  for (let i = 0; i < pts.length - 1; i++) {
    line(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 'rgba(180,205,255,.55)', 1.8, [5, 4]);
  }
  for (const [x, y] of pts) {
    circle(ctx, x, y, 3.4, '#ffffff');
    star(ctx, x, y, 9, 'rgba(190,215,255,.5)', 4);
  }
  if (extraStar) {
    line(ctx, 404, 84, 428, 104, 'rgba(180,205,255,.55)', 1.8, [5, 4]);
    circle(ctx, 428, 104, 3.4, '#ffffff');
    star(ctx, 428, 104, 9, 'rgba(190,215,255,.5)', 4);
  }
}

function drawComet(ctx, x, y) {
  const g = ctx.createLinearGradient(x, y, x - 110, y + 52);
  g.addColorStop(0, 'rgba(190,235,255,.95)');
  g.addColorStop(1, 'rgba(190,235,255,0)');
  ctx.fillStyle = g;
  poly(ctx, [[x, y - 7], [x - 118, y + 58], [x - 96, y + 66], [x + 4, y + 8]], g);
  circle(ctx, x, y, 9, '#eaf7ff');
  star(ctx, x, y, 17, 'rgba(190,235,255,.65)', 4);
}

function drawMoon(ctx, x, y, crescent) {
  circle(ctx, x, y, 44, 'rgba(253,246,217,.16)');
  circle(ctx, x, y, 31, '#fdf3cf');
  for (const [dx, dy, r] of [[-12, -8, 6], [8, 12, 8], [14, -14, 5], [-4, 16, 4.5]]) {
    circle(ctx, x + dx, y + dy, r, 'rgba(214,196,150,.65)');
  }
  if (crescent) {
    // Shadow eats the left two-thirds, leaving a crescent.
    circle(ctx, x - 17, y - 5, 28, '#1b2749');
  }
  // A tiny flag planted on top, either way.
  line(ctx, x - 4, y - 30, x - 4, y - 48, '#d9e6f0', 2.4);
  poly(ctx, [[x - 4, y - 48], [x + 14, y - 43], [x - 4, y - 38]], '#e4572e');
}

function drawPlanet(ctx, x, y, ringOn) {
  circle(ctx, x, y, 21, '#e8a2b8');
  arc(ctx, x, y - 4, 19, Math.PI * 1.08, Math.PI * 1.6, 'rgba(255,255,255,.55)', 5);
  arc(ctx, x, y + 6, 18, Math.PI * 0.15, Math.PI * 0.7, 'rgba(190,90,120,.55)', 5);
  if (ringOn) {
    ctx.strokeStyle = '#f2d492';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(x, y + 3, 36, 11, -0.28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(242,212,146,.5)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(x, y + 3, 43, 14, -0.28, 0, Math.PI * 2);
    ctx.stroke();
    // Redraw the planet's front so the ring passes behind it.
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 24, y - 24, 48, 26);
    ctx.clip();
    circle(ctx, x, y, 21, '#e8a2b8');
    arc(ctx, x, y - 4, 19, Math.PI * 1.08, Math.PI * 1.6, 'rgba(255,255,255,.55)', 5);
    ctx.restore();
  }
  circle(ctx, x + 34, y - 26, 5, '#bfe6f2');
}

function drawSkyline(ctx) {
  const buildings = [
    [196, 268, 44, 88], [246, 292, 36, 64], [404, 276, 48, 80], [458, 300, 34, 56], [520, 282, 52, 74],
  ];
  for (const [x, y, w, h] of buildings) {
    rect(ctx, x, y, w, h, '#1c2747');
    for (let wy = y + 12; wy < y + h - 8; wy += 18) {
      for (let wx = x + 8; wx < x + w - 6; wx += 15) {
        const lit = ((wx * 7 + wy * 13) % 5) < 3;
        rect(ctx, wx, wy, 7, 9, lit ? 'rgba(255,217,130,.9)' : 'rgba(120,140,180,.35)');
      }
    }
  }
}

function drawDome(ctx, x, windowDark) {
  softShadow(ctx, x, 356, 86, 11, 0.3);
  rect(ctx, x - 74, 268, 148, 88, '#6d5a7d');
  for (let y = 288; y < 356; y += 22) line(ctx, x - 74, y, x + 74, y, 'rgba(0,0,0,.18)', 3);
  // Dome with its slit.
  ctx.fillStyle = '#93a7c4';
  ctx.beginPath();
  ctx.arc(x, 270, 76, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, 270, 76, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  rect(ctx, x - 76, 194, 52, 76, 'rgba(255,255,255,.22)');
  for (let i = 0; i < 5; i++) arc(ctx, x, 270, 76 - i * 14, Math.PI, Math.PI * 2, 'rgba(70,90,120,.35)', 2.4);
  ctx.restore();
  poly(ctx, [[x + 8, 270], [x + 26, 196], [x + 48, 200], [x + 38, 270]], '#131c3a');
  star(ctx, x + 30, 224, 6, 'rgba(255,255,255,.9)', 4);
  circle(ctx, x, 192, 6, '#f2b134');
  // Door and the round window that can go dark.
  roundRect(ctx, x - 52, 300, 34, 56, 15, '#4a3a2e');
  circle(ctx, x - 26, 330, 3, '#f2b134');
  circle(ctx, x + 34, 312, 17, windowDark ? '#2c3757' : '#ffe9a8');
  arc(ctx, x + 34, 312, 17, 0, Math.PI * 2, '#4a3f55', 4);
  line(ctx, x + 34, 295, x + 34, 329, '#4a3f55', 3);
  line(ctx, x + 17, 312, x + 51, 312, '#4a3f55', 3);
  if (!windowDark) circle(ctx, x + 34, 312, 30, 'rgba(255,233,168,.18)');
}

function drawStringLights(ctx, bulbOut) {
  line(ctx, 196, 344, 196, 128, '#3a3049', 6);
  line(ctx, 572, 344, 572, 128, '#3a3049', 6);
  // Two sagging spans.
  const spans = [[196, 384], [384, 572]];
  const colors = ['#ffd66e', '#ef6f9c', '#7fd8c8', '#f7a072', '#b8a2e8'];
  spans.forEach(([x1, x2], span) => {
    ctx.strokeStyle = 'rgba(20,16,34,.85)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x1, 130);
    ctx.quadraticCurveTo((x1 + x2) / 2, 196, x2, 130);
    ctx.stroke();
    for (let i = 1; i <= 6; i++) {
      const t = i / 7;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * 130 + 2 * (1 - t) * t * 196 + t * t * 130;
      const isOut = bulbOut && span === 0 && i === 1;
      line(ctx, x, y, x, y + 9, '#2c2438', 2.6);
      if (!isOut) circle(ctx, x, y + 17, 13, 'rgba(255,214,110,.28)');
      circle(ctx, x, y + 17, 7, isOut ? '#5a5a6e' : colors[(span * 6 + i) % colors.length]);
      if (!isOut) circle(ctx, x - 2, y + 14, 2.2, 'rgba(255,255,255,.9)');
    }
  });
}

function drawTelescope(ctx, x, y, body) {
  softShadow(ctx, x, y + 104, 74, 11, 0.3);
  // Tripod.
  line(ctx, x, y + 34, x - 52, y + 104, '#5d4a36', 8);
  line(ctx, x, y + 34, x + 52, y + 104, '#5d4a36', 8);
  line(ctx, x, y + 34, x + 4, y + 104, '#4a3a2a', 8);
  circle(ctx, x, y + 32, 13, '#8a6a44');
  // Tube angled up to the right.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.62);
  roundRect(ctx, -86, -17, 150, 34, 15, body);
  roundRect(ctx, 44, -21, 34, 42, 10, '#8a6a44');
  ellipse(ctx, 78, 0, 7, 19, '#bfe6f2');
  ellipse(ctx, 78, 0, 4, 12, '#5d8ac8');
  for (const dx of [-58, -18, 26]) rect(ctx, dx, -18, 9, 36, 'rgba(0,0,0,.2)');
  roundRect(ctx, -104, -8, 22, 16, 6, '#5d4a36');
  circle(ctx, -108, 0, 7, '#33506e');
  // Finder scope on top.
  roundRect(ctx, -30, -32, 66, 11, 5, '#8a6a44');
  ellipse(ctx, 36, -26, 4, 6, '#bfe6f2');
  ctx.restore();
  // Star chart pinned to the tripod.
  ctx.save();
  ctx.translate(x - 58, y + 58);
  ctx.rotate(-0.08);
  roundRect(ctx, -26, -32, 52, 64, 4, '#fdf6e9');
  for (const [dx, dy] of [[-14, -18], [2, -24], [14, -8], [-6, 4], [10, 16], [-16, 18]]) {
    star(ctx, dx, dy, 4.5, '#5d8ac8', 4);
  }
  line(ctx, -14, -18, 2, -24, 'rgba(93,138,200,.6)', 1.6);
  line(ctx, 2, -24, 14, -8, 'rgba(93,138,200,.6)', 1.6);
  label(ctx, 'SKY', 0, 27, 10, '#8a6a44');
  ctx.restore();
}

function drawTable(ctx, steamGone, bookChanged) {
  softShadow(ctx, 470, 404, 92, 10, 0.3);
  rect(ctx, 392, 344, 156, 12, '#7a5a40');
  rect(ctx, 404, 356, 10, 46, '#5d4430');
  rect(ctx, 526, 356, 10, 46, '#5d4430');
  // Lantern.
  circle(ctx, 528, 316, 30, 'rgba(255,214,110,.3)');
  roundRect(ctx, 514, 300, 28, 40, 7, '#3a3049');
  roundRect(ctx, 519, 306, 18, 28, 5, '#ffd66e');
  arc(ctx, 528, 300, 10, Math.PI, Math.PI * 2, '#3a3049', 3.4);
  // Two mugs of cocoa; the steam can stop.
  drawMug(ctx, 452, 330, '#e4572e', !steamGone);
  drawMug(ctx, 490, 332, '#17877b', true);
  heart(ctx, 452, 332, 0.65, '#fdf6e9');
  // Stack of books; the middle cover can change.
  // Books sit left of the mugs on the table top (y=344).
  for (const [x, y, w, h, color] of [[398, 331, 56, 13, '#5d8ac8'], [404, 318, 46, 13, bookChanged ? '#e4572e' : '#17877b'], [410, 306, 36, 12, '#8e6cc8']]) {
    roundRect(ctx, x, y, w, h, 3, color);
    rect(ctx, x + w - 7, y + 2, 5, h - 4, '#fdf6e9');
  }
  star(ctx, 428, 312, 5, '#fdf6e9', 4);
}

function drawMug(ctx, x, y, color, steam) {
  if (steam) {
    for (const dx of [-6, 5]) {
      ctx.strokeStyle = 'rgba(255,255,255,.75)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + dx, y - 16);
      ctx.bezierCurveTo(x + dx - 6, y - 26, x + dx + 6, y - 34, x + dx, y - 46);
      ctx.stroke();
    }
  }
  roundRect(ctx, x - 14, y - 14, 28, 28, 6, color);
  ellipse(ctx, x, y - 14, 14, 4.5, '#6b4a2f');
  arc(ctx, x + 17, y, 8, -Math.PI / 2, Math.PI / 2, color, 4.5);
  ellipse(ctx, x, y + 16, 19, 4, 'rgba(0,0,0,.22)');
}

function drawRoofCat(ctx, x, y, scarf) {
  // Sitting silhouette with a wrapped scarf, tail curled round.
  ellipse(ctx, x, y + 8, 26, 24, '#46557a');
  circle(ctx, x - 2, y - 24, 19, '#46557a');
  poly(ctx, [[x - 18, y - 34], [x - 14, y - 52], [x - 3, y - 40]], '#46557a');
  poly(ctx, [[x + 4, y - 41], [x + 13, y - 53], [x + 16, y - 35]], '#46557a');
  arc(ctx, x + 26, y + 18, 17, -0.5, Math.PI * 0.9, '#46557a', 9);
  // Eyes looking up at the stars.
  circle(ctx, x - 8, y - 27, 2.6, '#ffd66e');
  circle(ctx, x + 5, y - 27, 2.6, '#ffd66e');
  arc(ctx, x - 2, y - 19, 4.5, Math.PI * 0.15, Math.PI * 0.85, 'rgba(255,255,255,.7)', 1.8);
  // Scarf.
  arc(ctx, x - 2, y - 8, 17, Math.PI * 0.05, Math.PI * 0.95, scarf, 9);
  roundRect(ctx, x + 8, y - 4, 11, 26, 5, scarf);
  line(ctx, x + 8, y + 16, x + 19, y + 16, 'rgba(255,255,255,.65)', 3);
  ellipse(ctx, x - 14, y + 30, 10, 6, '#46557a');
  ellipse(ctx, x + 10, y + 30, 10, 6, '#46557a');
}

function drawPot(ctx, x, y) {
  poly(ctx, [[x - 18, y], [x + 18, y], [x + 13, y + 30], [x - 13, y + 30]], '#a34a32');
  rect(ctx, x - 19, y - 6, 38, 9, '#8a3d29');
  for (const [dx, dy, rot] of [[-13, -20, -0.65], [0, -28, 0], [13, -20, 0.65]]) {
    ellipse(ctx, x + dx, y + dy, 7, 16, '#2e6b4f', rot);
  }
  circle(ctx, x, y - 34, 5, '#ef6f9c');
}
