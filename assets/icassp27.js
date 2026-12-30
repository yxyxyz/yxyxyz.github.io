pixelArt("icassp27", ({
  box,
  line,
  poly,
  oval,
  night,
  ink,
  gold,
  light,
  cream
}) => {
  const steel = night ? '#829e99' : '#30474a',
    teal = '#345f5d',
    deep = '#203840',
    sun = '#ffc365';
  const path = (pts, col, w = 1) => pts.slice(1).forEach(([x, y], j) => line(...pts[j], x, y, col, w));
  oval(81, 96, 72, 5, night ? '#242629' : '#e5d9c1');
  for (let y = 0; y < 78; y++) {
    const side = Math.round(Math.sqrt(42 * 42 - (y - 42) ** 2));
    box(96 - side, 11 + y, side * 2 + 1, 1, ['#324b61', '#49637a', '#6e8992', '#9ba6a2', '#dfb188', '#efaa62', '#ed8c46'][Math.min(6, Math.floor(y / 11))]);
  }
  oval(113, 44, 13, 13, sun);
  oval(113, 43, 11, 11, '#ffe9a7');
  for (const [x, y, w] of [[74, 29, 13], [80, 27, 11], [98, 45, 13], [115, 48, 20], [129, 50, 12], [48, 52, 25], [57, 50, 8]]) box(x, y, w, 1, cream);
  for (const [x, y] of [[85, 18], [95, 24], [71, 35], [120, 29], [102, 18]]) box(x, y, 1, 1, cream);
  poly([[35, 76], [58, 56], [68, 63], [76, 54], [95, 71], [123, 59], [150, 80], [150, 94], [35, 94]], '#71847c');
  for (const [x, y, w] of [[52, 72, 11], [63, 62, 12], [78, 70, 8], [87, 58, 14], [104, 66, 8], [126, 59, 12], [138, 75, 9]]) {
    box(x, y, w, 32 - (y - 62), '#466365');
    box(x, y, w, 2, '#809b8b');
    for (let j = y + 5; j < 90; j += 6) for (let k = x + 2; k < x + w - 1; k += 4) box(k, j, 2, 2, (j + k) % 3 ? '#79978b' : sun);
  }
  function tower(x, y, s) {
    const strut = (points, w = 1) => path(points.map(([a, b]) => [x + Math.round(a * s), y + Math.round(b * s)]), steel, w);
    for (const sign of [-1, 1]) {
      strut([[0, 0], [sign * 4, 11], [sign * 5, 35], [sign * 9, 58], [sign * 17, 80]], 2);
      strut([[0, 4], [sign * 5, 0], [sign * 5, 10]]);
      for (const [b, r] of [[12, 15], [24, 20], [36, 23]]) {
        strut([[0, b - 5], [sign * r, b], [0, b]], 2);
        strut([[sign * r, b + 1], [sign * (r - 5), b + 4], [sign * 5, b]]);
        const xx = x + Math.round(sign * r * s),
          yy = y + Math.round(b * s);
        box(xx, yy + 1, 1, 5, steel);
        box(xx - 1, yy + 4, 3, 2, gold);
      }
      for (const [a, b, d, e] of [[4, 12, 5, 24], [5, 24, 5, 36], [5, 36, 7, 48], [7, 48, 9, 58], [9, 58, 13, 69], [13, 69, 17, 80]]) {
        strut([[a * sign, b], [-d * sign, e]]);
        strut([[-a, b], [a, b]]);
      }
      box(x + Math.round(sign * 17 * s) - 3, y + Math.round(80 * s), 8, 3, deep);
    }
  }
  for (let j = 0; j < 3; j++) {
    const arm = [15, 20, 23][j],
      height = 31 + j * 12;
    for (let x = 0; x <= 92; x++) {
      const u = x / 92;
      box(36 + arm + x, Math.round(height + u * (8 - j * 4) + 13 * u * (1 - u) * 4), 1, 1, deep);
    }
    line(36 - arm, height, 2, height + 7, steel);
  }
  tower(36, 14, 1);
  for (const [x, y, w] of [[58, 79, 16], [74, 71, 13], [87, 82, 12], [99, 60, 17], [116, 73, 9], [125, 68, 13], [138, 83, 13]]) {
    box(x, y, w, 96 - y, deep);
    box(x + 1, y + 1, w - 3, 93 - y, teal);
    box(x, y, w, 1, '#a1a48a');
    if (w > 12) {
      box(x + 3, y - 3, w - 7, 3, deep);
      box(x + 5, y - 7, 1, 5, deep);
    }
    for (let j = y + 4; j < 93; j += 5) for (let k = x + 3; k < x + w - 2; k += 4) box(k, j, 2, 2, (j + k) % 5 < 3 ? light : '#72958a');
  }
  box(12, 95, 141, 2, steel);
  box(37, 100, 30, 1, night ? teal : '#bfa88b');
  const points = [[57, 81], [66, 79], [72, 74], [79, 76], [85, 65], [91, 68], [99, 57], [105, 60], [110, 54]];
  path(points, ink, 3);
  path(points, light, 2);
  for (const [x, y] of [[57, 81], [85, 65], [110, 54]]) {
    box(x - 1, y - 1, 5, 5, ink);
    box(x, y, 3, 3, cream);
  }
  for (const [x, y, x2, y2] of [[115, 52, 118, 49], [121, 48, 124, 50], [127, 52, 130, 53], [133, 51, 136, 47], [139, 44, 142, 40], [145, 38, 148, 34]]) {
    line(x, y, x2, y2, ink, 3);
    line(x, y, x2, y2, sun, 2);
  }
  box(147, 32, 5, 5, ink);
  box(148, 33, 3, 3, light);
  for (const [x, y] of [[12, 13], [56, 12], [145, 22]]) {
    box(x - 2, y, 5, 1, gold);
    box(x, y - 3, 1, 7, night ? light : gold);
  }
});
