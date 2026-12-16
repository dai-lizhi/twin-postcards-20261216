// Postcard 2 — inside the corner bakery: shelves of loaves, a glass counter
// of cakes, hanging lamps, a chalk menu and the shop cat asleep on a stool.
import {
  circle, ellipse, rect, roundRect, poly, line, arc, label,
  softShadow, flower, heart, vignette,
} from '../render.js';

export const bakery = {
  id: 'bakery',
  name: 'Postcard 2 · The Corner Bakery',
  short: 'Corner Bakery',
  timeLimit: 170,
  hints: 3,
  intro: 'Warm bread, chalk menus and one very round cat. Nine things in the bakery are not quite as they were this morning.',
  diffs: [
    { id: 'lamp', x: 300, y: 66, r: 30, label: 'the middle lamp shade changed colour' },
    { id: 'cherry', x: 182, y: 282, r: 26, label: 'a cherry went missing from the cake' },
    { id: 'cat', x: 522, y: 368, r: 32, label: "the cat's scarf changed colour" },
    { id: 'menu', x: 489, y: 205, r: 34, label: 'the chalk menu lost a line' },
    { id: 'jar', x: 168, y: 146, r: 28, label: 'a jam jar vanished from the shelf' },
    { id: 'loaf', x: 238, y: 220, r: 30, label: 'a loaf is missing from the rack' },
    { id: 'bunting', x: 178, y: 54, r: 30, label: 'a bunting flag changed colour' },
    { id: 'curtain', x: 56, y: 250, r: 30, label: 'the window curtain was drawn' },
    { id: 'plant', x: 428, y: 250, r: 28, label: 'the counter plant bloomed' },
  ],
  paint(ctx, changed) {
    const has = (id) => changed.has(id);
    // Wall and floor.
    rect(ctx, 0, 0, 600, 330, '#f7e3c3');
    for (let x = 0; x < 600; x += 60) line(ctx, x, 0, x, 330, 'rgba(190,150,100,.16)', 3);
    rect(ctx, 0, 330, 600, 110, '#b07a4e');
    for (let y = 344; y < 440; y += 24) line(ctx, 0, y, 600, y, 'rgba(90,55,30,.35)', 3);
    for (let x = 30; x < 600; x += 90) line(ctx, x, 330, x - 18, 440, 'rgba(90,55,30,.22)', 3);
    ellipse(ctx, 300, 412, 210, 24, 'rgba(228,87,46,.28)');
    ellipse(ctx, 300, 412, 168, 17, 'rgba(253,246,233,.5)');

    // Bunting across the top; one flag is a difference.
    arc(ctx, 300, -150, 330, Math.PI * 0.28, Math.PI * 0.72, '#8a6a44', 2.4);
    const flagColors = ['#e4572e', '#f2b134', '#17877b', '#ef6f9c', '#5d8ac8', '#e4572e', '#f2b134', '#17877b', '#ef6f9c'];
    for (let i = 0; i < 9; i++) {
      const x = 56 + i * 61;
      const y = 26 + Math.sin((i / 8) * Math.PI) * 20;
      const color = i === 2 && has('bunting') ? '#8e6cc8' : flagColors[i];
      poly(ctx, [[x - 15, y], [x + 15, y], [x, y + 30]], color);
    }

    // Hanging lamps.
    drawLamp(ctx, 120, '#17877b');
    drawLamp(ctx, 300, has('lamp') ? '#e4572e' : '#f2b134');
    drawLamp(ctx, 480, '#17877b');

    // Window with a street view, left.
    drawWindow(ctx, has('curtain'));

    // Bread shelves, centre-left wall.
    drawShelves(ctx, has('jar'), has('loaf'));

    // Chalk menu board, right wall.
    drawMenu(ctx, has('menu'));

    // Glass counter with cakes.
    drawCounter(ctx, has('cherry'));

    // Plant on the counter end; it can bloom.
    drawPlant(ctx, 428, 272, has('plant'));

    // Stool, cat, and a basket of baguettes.
    drawCat(ctx, 520, 352, has('cat') ? '#17877b' : '#e4572e');
    drawBasket(ctx, 64, 392);
    // Chalkboard A-sign by the door side.
    poly(ctx, [[356, 440], [380, 372], [404, 440]], '#5d4a36');
    poly(ctx, [[364, 432], [380, 382], [396, 432]], '#33504a');
    label(ctx, 'FRESH', 380, 404, 13, '#fdf6e9');
    label(ctx, 'today!', 380, 420, 12, '#f2b134');

    vignette(ctx, 0.1);
  },
};

function drawLamp(ctx, x, shade) {
  line(ctx, x, 0, x, 44, '#5d4a36', 3);
  circle(ctx, x, 86, 30, 'rgba(255,214,110,.35)');
  poly(ctx, [[x - 30, 76], [x - 11, 42], [x + 11, 42], [x + 30, 76]], shade);
  ellipse(ctx, x, 76, 30, 6, 'rgba(0,0,0,.16)');
  circle(ctx, x, 82, 8, '#ffe49a');
}

function drawWindow(ctx, curtainDrawn) {
  roundRect(ctx, 22, 176, 104, 140, 10, '#8a6a44');
  roundRect(ctx, 30, 184, 88, 124, 7, '#bfe6f2');
  circle(ctx, 96, 208, 13, '#ffd66e');
  poly(ctx, [[30, 308], [30, 262], [62, 238], [92, 262], [118, 244], [118, 308]], '#7fbf6a');
  rect(ctx, 44, 268, 26, 24, '#f6e3c2');
  poly(ctx, [[40, 270], [57, 254], [74, 270]], '#a34a32');
  line(ctx, 74, 184, 74, 308, '#8a6a44', 5);
  line(ctx, 30, 246, 118, 246, '#8a6a44', 5);
  // Curtains: tied back, or drawn across the left pane.
  poly(ctx, [[30, 184], [52, 184], [40, 250], [30, 308]], '#ef6f9c');
  if (curtainDrawn) poly(ctx, [[30, 184], [74, 184], [70, 308], [30, 308]], '#ef6f9c');
  poly(ctx, [[118, 184], [96, 184], [108, 250], [118, 308]], '#ef6f9c');
  line(ctx, 24, 180, 124, 180, '#5d4a36', 5);
  // Flower box under the sill.
  rect(ctx, 30, 316, 88, 13, '#a34a32');
  flower(ctx, 46, 318, '#e4572e', '#f7c948', 0.9);
  flower(ctx, 74, 318, '#ffffff', '#f2b134', 0.9);
  flower(ctx, 102, 318, '#ef6f9c', '#f7c948', 0.9);
}

function drawShelves(ctx, jarGone, loafGone) {
  // Top shelf: jam jars.
  rect(ctx, 150, 168, 196, 9, '#8a6a44');
  line(ctx, 162, 177, 162, 192, '#6b4a2f', 5);
  line(ctx, 334, 177, 334, 192, '#6b4a2f', 5);
  const jars = [
    [168, '#d64541'], [204, '#f29b38'], [240, '#8e6cc8'], [276, '#d64541'], [312, '#7fbf6a'],
  ];
  jars.forEach(([x, color], i) => {
    if (i === 0 && jarGone) return;
    roundRect(ctx, x - 13, 128, 26, 40, 6, 'rgba(255,255,255,.75)');
    roundRect(ctx, x - 10, 138, 20, 27, 5, color);
    rect(ctx, x - 13, 122, 26, 8, '#5d4a36');
    ellipse(ctx, x - 4, 146, 4, 9, 'rgba(255,255,255,.55)');
  });
  // The missing jar is the one at the shelf's left end; mark its spot in data.
  // Middle shelf: loaves and croissants.
  rect(ctx, 150, 238, 196, 9, '#8a6a44');
  line(ctx, 162, 247, 162, 262, '#6b4a2f', 5);
  line(ctx, 334, 247, 334, 262, '#6b4a2f', 5);
  const loaves = [[186, '#d99a4e'], [238, '#c9853e'], [290, '#e0aa5c']];
  loaves.forEach(([x, color], i) => {
    if (i === 1 && loafGone) return;
    ellipse(ctx, x, 222, 30, 17, color);
    arc(ctx, x - 14, 214, 8, Math.PI * 1.15, Math.PI * 1.7, 'rgba(255,240,210,.85)', 3);
    arc(ctx, x + 2, 212, 8, Math.PI * 1.15, Math.PI * 1.7, 'rgba(255,240,210,.85)', 3);
    arc(ctx, x + 17, 215, 7, Math.PI * 1.15, Math.PI * 1.7, 'rgba(255,240,210,.85)', 3);
  });
  // Wait — loaf difference sits over the middle loaf; data points there.
  for (const x of [168, 322]) drawCroissant(ctx, x, 226);
  label(ctx, 'sourdough · rye · brioche', 248, 258, 12.5, '#8a6a44');
}

function drawCroissant(ctx, x, y) {
  arc(ctx, x, y, 15, Math.PI * 0.95, Math.PI * 2.05, '#d99a4e', 11);
  arc(ctx, x, y, 15, Math.PI * 1.1, Math.PI * 1.9, '#b97a33', 3);
}

function drawMenu(ctx, lineGone) {
  roundRect(ctx, 414, 104, 150, 118, 8, '#6b4a2f');
  roundRect(ctx, 422, 112, 134, 102, 5, '#33504a');
  label(ctx, '— MENU —', 489, 130, 16, '#f2b134');
  const items = ['croissant  3', 'sourdough  6', 'plum tart  5', 'cocoa      4'];
  items.forEach((item, i) => {
    if (i === 2 && lineGone) return;
    label(ctx, item, 489, 154 + i * 17, 14.5, '#fdf6e9', 'center', 600);
  });
  heart(ctx, 540, 128, 0.8, '#ef6f9c');
}

function drawCounter(ctx, cherryGone) {
  softShadow(ctx, 262, 402, 180, 13);
  // Counter body and top.
  roundRect(ctx, 120, 330, 300, 70, 8, '#8a5a3b');
  for (let x = 140; x < 410; x += 44) rect(ctx, x, 342, 30, 46, 'rgba(255,235,200,.14)');
  rect(ctx, 112, 320, 316, 14, '#6b4a2f');
  // Glass case.
  roundRect(ctx, 128, 252, 268, 70, 10, 'rgba(190,230,242,.4)');
  line(ctx, 128, 252, 396, 252, 'rgba(140,190,210,.9)', 4);
  line(ctx, 128, 252, 128, 322, 'rgba(140,190,210,.7)', 3);
  line(ctx, 396, 252, 396, 322, 'rgba(140,190,210,.7)', 3);
  line(ctx, 128, 322, 396, 322, 'rgba(140,190,210,.9)', 4);
  ellipse(ctx, 190, 282, 52, 16, 'rgba(255,255,255,.35)', -0.5);
  // Cakes on stands inside the case.
  drawCake(ctx, 182, 306, '#ef6f9c', '#fdf6e9', !cherryGone);
  drawCake(ctx, 262, 306, '#7a4a2b', '#f2c094', true);
  drawCake(ctx, 342, 306, '#f7c948', '#ffffff', true);
  // Till and a paper bag on the counter's right end.
  roundRect(ctx, 440, 292, 52, 34, 6, '#4e6e8e');
  rect(ctx, 448, 282, 36, 14, '#33506e');
  label(ctx, '12', 466, 289, 11, '#bfe6f2');
  for (let i = 0; i < 3; i++) circle(ctx, 452 + i * 14, 308, 4, '#d9e6f0');
}

function drawCake(ctx, x, y, icing, sponge, cherry) {
  line(ctx, x, y + 8, x, y + 16, '#b9c6d2', 4);
  ellipse(ctx, x, y + 17, 34, 5, '#d9e6f0');
  roundRect(ctx, x - 30, y - 16, 60, 26, 5, sponge);
  roundRect(ctx, x - 30, y - 16, 60, 12, 5, icing);
  for (const dx of [-20, -7, 7, 20]) circle(ctx, x + dx, y - 3, 4.5, icing);
  if (cherry) {
    circle(ctx, x, y - 22, 7, '#c1272d');
    ellipse(ctx, x - 2.5, y - 25, 2.4, 3.2, 'rgba(255,255,255,.7)');
    arc(ctx, x + 2, y - 30, 6, Math.PI * 1.1, Math.PI * 1.9, '#3d7a4a', 2.2);
  }
}

function drawPlant(ctx, x, y, bloomed) {
  poly(ctx, [[x - 15, y], [x + 15, y], [x + 10, y + 26], [x - 10, y + 26]], '#c25e3a');
  rect(ctx, x - 16, y - 5, 32, 8, '#a34a32');
  for (const [dx, dy, rot] of [[-14, -22, -0.7], [0, -30, 0], [14, -22, 0.7], [-7, -16, -0.35], [8, -15, 0.4]]) {
    ellipse(ctx, x + dx, y + dy, 7, 15, '#3d7a4a', rot);
  }
  if (bloomed) {
    flower(ctx, x - 12, y - 26, '#ef6f9c', '#f7c948', 1.25);
    flower(ctx, x + 13, y - 30, '#e4572e', '#f7c948', 1.25);
    flower(ctx, x + 1, y - 38, '#ffffff', '#f2b134', 1.15);
  }
}

function drawCat(ctx, x, y, scarf) {
  // Stool.
  ellipse(ctx, x, y + 52, 40, 10, '#6b4a2f');
  line(ctx, x - 28, y + 56, x - 34, y + 86, '#5d4a36', 6);
  line(ctx, x + 28, y + 56, x + 34, y + 86, '#5d4a36', 6);
  // Round body, head, ears, tail.
  ellipse(ctx, x, y + 26, 38, 30, '#f29b38');
  ellipse(ctx, x, y + 36, 24, 18, '#fbd9ae');
  arc(ctx, x + 40, y + 34, 20, -0.4, Math.PI * 0.85, '#e08a2e', 10);
  circle(ctx, x - 4, y - 12, 27, '#f29b38');
  poly(ctx, [[x - 26, y - 26], [x - 20, y - 46], [x - 6, y - 32]], '#f29b38');
  poly(ctx, [[x + 6, y - 33], [x + 18, y - 47], [x + 22, y - 25]], '#f29b38');
  poly(ctx, [[x - 21, y - 29], [x - 19, y - 40], [x - 11, y - 31]], '#f6b8c8');
  poly(ctx, [[x + 10, y - 33], [x + 17, y - 41], [x + 19, y - 29]], '#f6b8c8');
  // Stripes and a sleepy face.
  for (const dx of [-16, -4, 8]) arc(ctx, x + dx, y - 34, 6, Math.PI * 1.15, Math.PI * 1.85, '#d17c26', 3);
  arc(ctx, x - 15, y - 12, 6, Math.PI * 0.12, Math.PI * 0.88, '#7a4a1e', 2.6);
  arc(ctx, x + 7, y - 12, 6, Math.PI * 0.12, Math.PI * 0.88, '#7a4a1e', 2.6);
  poly(ctx, [[x - 7, y - 4], [x - 1, y - 4], [x - 4, y]], '#e4572e');
  arc(ctx, x - 8, y + 1, 5, 0.1, Math.PI * 0.8, '#7a4a1e', 2.2);
  arc(ctx, x, y + 1, 5, Math.PI * 0.2, Math.PI * 0.9, '#7a4a1e', 2.2);
  for (const s of [-1, 1]) {
    line(ctx, x - 4 + s * 14, y - 3, x - 4 + s * 30, y - 6, 'rgba(122,74,30,.6)', 1.8);
    line(ctx, x - 4 + s * 14, y + 2, x - 4 + s * 30, y + 4, 'rgba(122,74,30,.6)', 1.8);
  }
  // Scarf around the neck — the difference.
  arc(ctx, x - 4, y + 12, 24, Math.PI * 0.08, Math.PI * 0.92, scarf, 11);
  roundRect(ctx, x + 12, y + 16, 13, 30, 5, scarf);
  line(ctx, x + 12, y + 40, x + 25, y + 40, 'rgba(255,255,255,.65)', 3);
  // Paws.
  ellipse(ctx, x - 18, y + 52, 12, 7, '#fbd9ae');
  ellipse(ctx, x + 14, y + 52, 12, 7, '#fbd9ae');
}

function drawBasket(ctx, x, y) {
  for (const [dx, rot] of [[-16, -0.32], [0, -0.08], [16, 0.2]]) {
    ctx.save();
    ctx.translate(x + dx, y - 34);
    ctx.rotate(rot);
    roundRect(ctx, -7, -46, 14, 58, 7, '#d99a4e');
    arc(ctx, 0, -34, 6, Math.PI * 1.1, Math.PI * 1.8, 'rgba(255,240,210,.9)', 2.6);
    arc(ctx, 0, -20, 6, Math.PI * 1.1, Math.PI * 1.8, 'rgba(255,240,210,.9)', 2.6);
    ctx.restore();
  }
  poly(ctx, [[x - 38, y - 18], [x + 38, y - 18], [x + 28, y + 34], [x - 28, y + 34]], '#a9713f');
  for (let i = 0; i < 3; i++) line(ctx, x - 36 + i * 3, y - 4 + i * 13, x + 36 - i * 3, y - 4 + i * 13, 'rgba(90,55,30,.45)', 3);
  rect(ctx, x - 40, y - 24, 80, 9, '#8a5a33');
}
