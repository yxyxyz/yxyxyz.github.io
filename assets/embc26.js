pixelArt("embc26", ({
  box,
  line,
  poly,
  oval,
  night,
  ink,
  edge,
  gold,
  light,
  cream
}) => {
  const shadow = night ? '#25272c' : '#eadfca',
    shade = night ? '#101519' : '#c6af8a';
  const teal = '#375653',
    jade = '#72978b',
    mint = '#b7d4b1',
    caseDark = '#80583c',
    amber = '#e4933e';
  const skin = '#e3ad96',
    tan = '#b67565',
    peach = '#f7ceba',
    dark = '#362b2e';
  oval(48, 96, 46, 6, shadow);
  oval(49, 95, 41, 4, shade);
  for (const [x, y, w] of [[4, 92, 9], [18, 101, 28], [60, 104, 25], [91, 99, 8]]) box(x, y, w, 1, shade);
  const trace = (pts, col, w = 1) => pts.slice(1).forEach(([x, y], j) => line(...pts[j], x, y, col, w));
  // A compact bench oscilloscope and its recessed display.
  box(15, 86, 12, 9, ink);
  box(61, 86, 12, 9, ink);
  poly([[8, 40], [12, 36], [23, 31], [79, 31], [86, 37], [86, 83], [79, 91], [10, 91], [8, 88]], ink);
  poly([[11, 39], [23, 33], [78, 33], [83, 38], [76, 42]], '#f7ce8c');
  poly([[77, 40], [84, 36], [84, 82], [77, 89]], caseDark);
  box(10, 39, 67, 50, '#c68b56');
  box(10, 39, 66, 47, '#e6b778');
  box(11, 39, 64, 2, cream);
  box(10, 41, 2, 43, '#ffdfa1');
  box(13, 85, 61, 1, '#ae7044');
  for (let i = 0; i < 5; i++) line(80, 45 + i * 4, 82, 43 + i * 4, ink);
  for (let i = 0; i < 8; i++) line(25 + i * 5, 35, 28 + i * 5, 34, '#ac714e');
  box(14, 44, 48, 35, caseDark);
  box(15, 45, 46, 33, ink);
  box(17, 47, 42, 29, teal);
  box(18, 48, 40, 27, '#1f3938');
  for (let x = 22; x < 58; x += 5) box(x, 49, 1, 25, '#30504a');
  for (let y = 51; y < 75; y += 5) box(18, y, 40, 1, '#30504a');
  const samples = [0, 0, -1, 1, -1, 0, 2, -3, 1, -1, 4, -7, 8, -3, 2, -10, 11, -7, 4, 1, -3, 2, -1, 1, 0, 0, -2, 3, -5, 7, -9, 4, -4, 3, -1, 2, -1, 0, 1, 0];
  trace(samples.map((v, k) => [18 + k, 61 + v]), '#b9efa6');
  box(19, 49, 6, 1, jade);
  box(19, 50, 2, 1, jade);
  for (const [y, color] of [[49, amber], [61, mint], [73, jade]]) {
    oval(69, y, 5, 5, caseDark);
    oval(68, y, 4, 4, ink);
    oval(68, y, 3, 3, color);
    line(68, y, 69, y - 2, ink);
  }
  box(15, 81, 6, 2, teal);
  box(23, 81, 6, 2, teal);
  box(31, 81, 6, 2, teal);
  box(49, 81, 5, 2, '#aa4b22');
  box(50, 81, 3, 1, light);
  oval(68, 82, 3, 3, ink);
  oval(68, 82, 1, 1, gold);
  // Keep the band fixed while leaning the palm toward the oscilloscope.
  const lean = ([x, y]) => [Math.round(124 + (x - 123) * .91 + (y - 72) * .18), Math.round(72 - (x - 123) * .17 + (y - 72) * .96)];
  const handFill = (points, col) => poly(points.map(lean), col);
  const handLine = (points, col, w = 1) => trace(points.map(lean), col, w);
  const palm = [[108, 96], [109, 72], [104, 66], [98, 55], [90, 47], [88, 42], [90, 39], [94, 39], [99, 43], [105, 48], [104, 36], [100, 19], [102, 15], [107, 15], [110, 18], [115, 37], [116, 37], [115, 11], [117, 7], [122, 7], [125, 10], [125, 35], [127, 35], [130, 15], [133, 12], [137, 12], [140, 15], [139, 24], [136, 40], [138, 40], [144, 28], [148, 26], [152, 28], [153, 32], [145, 52], [142, 65], [137, 73], [139, 96]];
  handFill(palm, skin);
  handLine([...palm, palm[0]], dark, 2);
  handFill([[109, 95], [111, 72], [106, 64], [101, 55], [91, 45], [93, 43], [106, 53], [110, 62], [116, 69], [115, 95]], tan);
  handFill([[131, 94], [130, 72], [136, 62], [139, 48], [148, 30], [151, 30], [144, 51], [141, 65], [136, 73], [137, 94]], tan);
  handFill([[116, 95], [118, 71], [115, 65], [121, 69], [127, 68], [126, 94]], peach);
  handLine([[104, 18], [106, 18], [111, 39]], peach, 2);
  handLine([[119, 10], [121, 10], [120, 35]], peach, 2);
  handLine([[133, 17], [135, 15], [131, 37]], peach, 2);
  handLine([[141, 42], [148, 30]], peach, 2);
  handLine([[92, 42], [96, 44], [105, 53]], peach, 2);
  handLine([[107, 48], [114, 52], [119, 59], [119, 64]], tan);
  handLine([[114, 46], [121, 44], [128, 44], [135, 47]], tan);
  handLine([[118, 51], [127, 49], [132, 50]], tan);
  handLine([[122, 64], [129, 61]], tan);
  for (const [x, y, w] of [[106, 29, 4], [119, 21, 4], [119, 32, 4], [132, 26, 4], [142, 39, 3]]) handLine([[x, y], [x + w - 1, y]], tan);
  // A ribbed cuff and a loose sleeve continue off the lower edge.
  poly([[108, 83], [138, 83], [145, 100], [146, 110], [111, 110]], dark);
  poly([[110, 85], [136, 85], [143, 101], [144, 110], [113, 110]], skin);
  poly([[110, 86], [115, 86], [119, 102], [113, 102]], tan);
  poly([[107, 93], [110, 91], [140, 88], [144, 90], [146, 96], [151, 100], [157, 110], [103, 110], [105, 103], [108, 100]], ink);
  poly([[110, 95], [140, 90], [142, 92], [144, 98], [149, 102], [153, 110], [106, 110], [110, 102]], teal);
  poly([[109, 94], [140, 90], [143, 97], [110, 102]], jade);
  line(109, 94, 140, 90, mint);
  line(110, 102, 144, 97, ink, 2);
  for (let i = 0; i < 8; i++) {
    const y = 95 - Math.floor(i / 2);
    line(111 + i * 4, y, 112 + i * 4, y + 4, teal);
  }
  line(113, 105, 124, 104, jade, 2);
  line(142, 100, 148, 106, jade, 2);
  line(136, 102, 132, 109, '#243d40', 2);
  // Segmented armband with copper contacts and a lead to the scope.
  box(106, 74, 35, 15, ink);
  box(107, 76, 33, 11, teal);
  for (let x = 108; x <= 135; x += 7) {
    box(x, 73, 6, 17, ink);
    box(x + 1, 74, 4, 14, jade);
    box(x + 1, 77, 4, 10, teal);
    box(x + 1, 75, 4, 1, mint);
    box(x + 2, 83, 2, 3, amber);
  }
  box(118, 75, 12, 13, ink);
  box(119, 76, 10, 10, teal);
  box(120, 77, 8, 1, jade);
  box(122, 80, 4, 3, light);
  box(123, 80, 2, 2, cream);
  box(104, 79, 6, 6, ink);
  box(105, 80, 4, 2, gold);
  const cable = [[68, 82], [68, 90], [72, 94], [83, 94], [90, 87], [94, 82], [98, 81], [105, 81]];
  trace(cable, ink, 3);
  trace(cable.map(([x, y]) => [x + 1, y]), jade);
  for (const [x, y] of [[15, 19], [62, 21], [151, 68]]) {
    box(x - 2, y, 5, 1, gold);
    box(x, y - 3, 1, 7, night ? light : gold);
  }
  for (const [x, y] of [[29, 26], [77, 13], [156, 57], [95, 65]]) box(x, y, 2, 2, night ? light : gold);
});
