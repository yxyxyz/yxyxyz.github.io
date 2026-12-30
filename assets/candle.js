pixelArt("candle", ({
  c,
  box,
  line,
  poly,
  oval,
  night,
  ink,
  edge,
  gold,
  light,
  cream,
  brown,
  tilt,
  frame
}) => {
  const cx = 72,
    fx = tilt ? 85 : 72,
    fy = tilt ? 37 : 30,
    variation = [0, 1, 0, -1][frame];
  oval(62, 101, 57, 6, night ? '#25252a' : '#e9dfcc');
  oval(65, 100, 46, 5, night ? '#101519' : '#cdbba2');
  for (const [x, y, w] of [[3, 98, 8], [11, 105, 14], [32, 109, 23], [88, 107, 10], [106, 104, 11], [114, 96, 7]]) box(x, y, w, 1, night ? '#514338' : '#d0bfa1');
  const flameGlow = c.createRadialGradient(fx, fy, 1, fx, fy, tilt ? 21 : 40);
  flameGlow.addColorStop(0, night ? '#ffb54185' : '#ffc4507a');
  flameGlow.addColorStop(.63, night ? '#fd902521' : '#ffce5830');
  flameGlow.addColorStop(1, '#ffb43100');
  box(fx - 41, fy - 41, 82, 82, flameGlow);
  function book(x, y, w, h, depth, shell, back, trim) {
    poly([[x, y], [x + w - 18, y - 5], [x + w, y + depth - 5], [x + w, y + depth + h - 4], [x + 18, y + depth + h + 1], [x - 1, y + h], [x - 1, y + 1]], edge);
    poly([[x, y + 1], [x + w - 18, y - 4], [x + w - 2, y + depth - 5], [x + 18, y + depth]], back);
    poly([[x + 2, y + 1], [x + w - 19, y - 3], [x + w - 6, y + depth - 6], [x + 19, y + depth - 2]], shell);
    poly([[x, y + 1], [x + 18, y + depth], [x + 18, y + depth + h - 1], [x, y + h - 1]], back);
    poly([[x + 19, y + depth + 1], [x + w - 1, y + depth - 4], [x + w - 1, y + depth + h - 6], [x + 19, y + depth + h - 1]], '#d9b685');
    line(x + 19, y + depth + 1, x + w - 2, y + depth - 4, cream, 2);
    line(x + 19, y + depth + h - 2, x + w - 2, y + depth + h - 7, '#a97a53');
    line(x + 23, y + depth + 4, x + w - 9, y + depth - 1, '#bc9469');
    line(x + 33, y + depth + 5, x + w - 4, y + depth + 1, '#f3d9a3');
    line(x + 18, y + depth + h - 1, x + w - 2, y + depth + h - 6, shell, 2);
    for (const d of [4, 13]) line(x + d, y + Math.round(d * depth / 18) + 1, x + d, y + Math.round(d * depth / 18) + h - 2, trim, 2);
  }
  book(23, 85, 91, 10, 9, '#496766', '#2f4548', '#c89753');
  book(19, 74, 89, 10, 10, '#b65735', '#793829', '#ebac57');
  poly([[76, 87], [83, 86], [83, 100], [79, 97], [76, 101]], '#843027');
  poly([[77, 87], [82, 87], [82, 98], [79, 96], [77, 98]], '#c44727');
  oval(70, 76, 30, 4, '#743b28');
  oval(cx, 75, 25, 5, edge);
  oval(cx, 73, 28, 5, ink);
  oval(cx, 72, 27, 5, gold);
  oval(cx, 71, 26, 4, light);
  oval(cx, 71, 23, 3, brown);
  oval(cx, 71, 19, 2, '#b2672b');
  box(51, 74, 10, 1, cream);
  box(76, 75, 9, 1, cream);
  box(59, 76, 7, 1, gold);
  oval(cx, 69, 15, 4, edge);
  oval(cx, 68, 14, 4, gold);
  oval(cx, 68, 12, 2, light);
  oval(cx, 68, 10, 2, brown);
  for (let y = 68; y >= 41; y--) {
    const shift = tilt ? Math.round((68 - y) * .48) : 0;
    const x = cx + shift;
    box(x - 11, y, 23, 1, ink);
    box(x - 10, y, 21, 1, '#ca844c');
    box(x - 9, y, 17, 1, '#f4c27a');
    box(x - 8, y, 11, 1, '#ffdfa0');
    box(x - 7, y, 3, 1, '#fff3c6');
    box(x + 7, y, 2, 1, '#e7a65a');
    if (y <= 46 || y <= 56 && y >= 44) box(x + 3, y, 2, 1, '#d79855');
    if (y < 46) {
      box(x - 10, y, 20, 1, '#fff3c6');
      box(x + 6, y, 4, 1, '#f6d38e');
    }
    if (y <= 52) {
      box(x - 9, y, 4, 1, '#f6c77e');
      box(x - 9, y, 3, 1, '#fff8d6');
    }
    if (y <= 57) {
      box(x + 1, y, 4, 1, '#e9af64');
      box(x + 1, y, 3, 1, '#fff4bf');
    }
    if (y <= 49) box(x + 7, y, 2, 1, '#ffe5a0');
  }
  oval(fx, 41, 11, 3, ink);
  oval(fx, 41, 10, 2, '#fff6d8');
  oval(fx, 41, 7, 1, '#e6a14c');
  line(fx, 41, fx, 37, ink, 2);
  line(fx, 37, fx - 1, 35, brown, 2);
  const offset = variation + (tilt ? 2 : 0);
  function fire(coords, col) {
    poly(coords.map(([x, y]) => [fx + Math.round(x * (tilt ? .68 : 1)) + Math.round((37 - y) / 27 * offset), 37 + Math.round((y - 37) * (tilt ? .49 : 1))]), col);
  }
  fire([[-2, 38], [-7, 35], [-9, 31], [-9, 26], [-6, 21], [-4, 19], [-5, 24], [-2, 20], [0, 16], [1, 10], [5, 15], [6, 21], [9, 26], [9, 32], [6, 36], [3, 38]], '#bd4e20');
  fire([[-2, 37], [-6, 34], [-8, 30], [-7, 25], [-6, 24], [-6, 27], [-2, 23], [1, 17], [2, 13], [4, 18], [4, 21], [8, 27], [8, 31], [5, 35], [2, 37]], '#f68224');
  fire([[-2, 37], [-6, 32], [-5, 28], [-1, 24], [2, 19], [3, 25], [6, 28], [6, 32], [3, 36]], '#ffca39');
  fire([[-2, 36], [-4, 32], [-2, 28], [0, 26], [0, 29], [2, 26], [4, 32], [2, 36]], '#fff9ad');
  const bottle = '#25474a';
  poly([[14, 91], [14, 81], [18, 77], [18, 73], [16, 73], [16, 69], [29, 69], [29, 73], [27, 73], [27, 77], [32, 81], [32, 91], [29, 94], [17, 94]], edge);
  box(16, 81, 14, 10, bottle);
  box(18, 79, 10, 2, bottle);
  box(19, 75, 7, 5, bottle);
  box(17, 70, 11, 2, '#65918a');
  box(19, 74, 7, 1, '#dfae60');
  box(16, 82, 2, 7, '#658d82');
  box(18, 81, 4, 1, '#9cc1a3');
  box(24, 83, 5, 7, '#192e33');
  box(17, 91, 12, 1, '#171e27');
  poly([[21, 68], [21, 56], [17, 50], [15, 43], [15, 33], [18, 28], [17, 23], [25, 28], [30, 35], [31, 42], [28, 47], [30, 46], [29, 52], [26, 56], [27, 57], [24, 64]], edge);
  poly([[22, 63], [22, 54], [18, 49], [16, 42], [16, 35], [19, 28], [19, 26], [24, 29], [29, 35], [30, 42], [26, 49], [29, 48], [25, 55], [26, 56]], '#4e7872');
  poly([[20, 28], [20, 35], [24, 45], [24, 57], [28, 48], [25, 50], [29, 41], [27, 34]], '#84a290');
  line(20, 29, 23, 40, '#dec193');
  line(23, 40, 24, 52, '#d7c594');
  line(24, 52, 22, 69, '#e8bf72');
  for (const y of [37, 42, 47]) line(17 + (y - 37) / 5, y, 21 + (y - 37) / 5, y + 4, '#294a49');
  for (const [x, y] of [[8, 94], [35, 96], [40, 99], [111, 89]]) box(x, y, 2, 1, brown);
  for (const [x, y, s] of [[46, 24, 2], [96, 14, 1], [108, 39, 2], [39, 52, 1], [57, 8, 1], [90, 28, 1], [101, 57, 1]]) {
    if (tilt && x > 55) continue;
    const color = (x + frame) % 4 === 0 ? gold : night ? '#ffd580' : '#dc8b37';
    if (s === 2) {
      box(x - 2, y, 5, 1, color);
      box(x, y - 3, 1, 7, color);
    } else box(x, y, 1, 2, color);
  }
}, {
  animated: true
});
