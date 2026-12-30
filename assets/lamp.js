"use strict";

// Raise the wick in short pixel steps. A second click can reverse it mid-lift.
let lift = 0;
let wickTimer;
scene.hidden = false;
scene.addEventListener("click", () => {
  tended = !tended;
  const action = tended ? "Lower the wick" : "Tend the flame";
  scene.setAttribute("aria-label", action);
  scene.querySelector(".hint").textContent = "[ " + action.toLowerCase() + " ]";
  updateQuote();

  clearTimeout(wickTimer);
  const target = tended ? 4 : 0;
  function moveWick() {
    lift = reducedMotion.matches ? target : lift + Math.sign(target - lift);
    document.dispatchEvent(new Event("redraw"));
    if (lift !== target) wickTimer = setTimeout(moveWick, 75);
  }
  moveWick();
});

pixelArt("lamp", ({ c, box, line, poly, oval, night, frame, ink, edge, cream, light, gold }) => {
  const jade = "#43796d", deep = "#234542", green = "#75a08a", glint = "#bccea0";
  const bronze = "#986336", amber = "#dda451";
  const sway = [0, 1, 0, -1][frame];
  const shadow = night ? "#10151b" : "#c8baa6";
  c.save();
  c.translate(5, 2);

  // The desk is suggested only by contact shadows and a few strokes of grain.
  oval(62, 97, 59, 8, night ? "#24272b" : "#e8e1d4");
  oval(62, 80, 31, 5, shadow);
  oval(73, 101, 46, 5, shadow);
  oval(25, 95, 21, 5, shadow);
  for (const [x, y, w] of [[3, 92, 5], [12, 104, 13], [30, 106, 8], [61, 108, 27], [106, 104, 10], [115, 86, 6]]) {
    box(x, y, w, 1, night ? "#56483d" : "#d4c6b0");
  }

  // A bronze dou lamp: splayed foot, slender stem and shallow basin.
  c.save();
  c.translate(-15, 0);
  const x = 79;
  oval(x, 76, 22, 5, edge);
  oval(x, 75, 21, 4, bronze);
  oval(x, 74, 21, 4, deep);
  oval(x, 73, 20, 4, green);
  oval(x, 73, 17, 3, jade);
  oval(x + 3, 74, 14, 2, deep);
  box(61, 75, 6, 1, glint);
  box(70, 79, 12, 1, amber);
  box(88, 78, 6, 1, bronze);
  poly([[63, 73], [70, 69], [74, 63], [74, 48], [84, 48], [84, 63], [88, 69], [95, 73], [89, 75], [69, 75]], edge);
  poly([[65, 73], [72, 69], [75, 63], [75, 48], [83, 48], [83, 64], [87, 70], [92, 73], [84, 75], [72, 75]], deep);
  poly([[65, 73], [73, 68], [76, 62], [76, 49], [80, 49], [80, 65], [83, 73], [76, 74]], jade);
  box(76, 51, 2, 14, green);
  box(82, 54, 1, 10, bronze);
  line(76, 65, 70, 72, green, 2);
  line(76, 65, 72, 70, glint);
  for (const y of [50, 62]) {
    oval(x, y, 7, 2, edge);
    box(73, y - 1, 13, 2, bronze);
    box(74, y - 1, 8, 1, amber);
    box(75, y - 1, 3, 1, cream);
    box(77, y + 1, 7, 1, jade);
  }
  // Facets and patina follow the curvature of the cast bowl.
  poly([[50, 35], [108, 35], [105, 43], [97, 49], [88, 52], [70, 52], [61, 49], [53, 43]], edge);
  poly([[52, 36], [106, 36], [103, 43], [96, 48], [88, 50], [70, 50], [62, 48], [55, 43]], deep);
  poly([[53, 37], [92, 39], [88, 46], [80, 49], [69, 49], [60, 45], [55, 42]], jade);
  poly([[54, 38], [65, 39], [71, 48], [60, 44]], green);
  line(56, 41, 61, 44, glint);
  line(97, 46, 103, 42, bronze);
  box(65, 47, 5, 1, bronze);
  box(78, 47, 4, 1, green);
  box(86, 44, 3, 1, green);
  box(93, 46, 2, 1, jade);
  box(73, 49, 13, 1, bronze);
  for (let i = -3; i <= 3; i++) {
    const y = 44 - Math.round(i * i / 3);
    const color = i < 0 ? "#ddbe72" : "#b38c4e";
    line(x + i * 6 - 2, y, x + i * 6, y + 1, color);
    line(x + i * 6, y + 1, x + i * 6 + 2, y, color);
  }
  oval(x, 35, 29, 7, edge);
  oval(x, 34, 29, 6, bronze);
  oval(x, 33, 28, 6, amber);
  oval(x, 33, 26, 5, deep);
  oval(x, 34, 24, 4, "#60412b");
  oval(x, 35, 20, 2, "#a05a24");
  box(57, 37, 7, 1, light);
  box(68, 39, 12, 1, cream);
  box(84, 40, 7, 1, bronze);
  box(98, 37, 6, 1, green);
  box(91, 29, 5, 1, light);
  oval(x, 34, 8 + lift, 1, "#e7892a");
  box(76 + sway, 35, 7, 1, light);
  box(85, 36, 4, 1, amber);

  // The wick, oil reflection and light pool grow together.
  const fx = x - 1 + lift, fy = 30 - lift;
  line(x, 34, fx, fy, ink, 2);
  box(fx, fy, 2, 2, "#ba411c");
  const radius = 18 + lift;
  const halo = c.createRadialGradient(fx, fy - 4, 1, fx, fy - 4, radius);
  halo.addColorStop(0, night ? "#ffc951aa" : "#ffbc4880");
  halo.addColorStop(.48, night ? "#ff8c302f" : "#ff982629");
  halo.addColorStop(1, "#f7932600");
  box(fx - radius, fy - 4 - radius, 2 * radius, 2 * radius, halo);
  const tip = 16 + lift * 2 + (frame === 1 ? 1 : 0);
  const lean = 3 + Math.round(lift / 2) + sway;
  function fire(points, color) {
    poly(points.map(([dx, dy]) => [fx + dx, fy - dy]), color);
  }
  fire([[0, -1], [-5, 2], [-5, 6], [0, 11 + lift], [lean, tip], [lean + 1, tip - 6], [6, 6], [5, 2], [2, 0]], "#bd471a");
  fire([[0, 0], [-4, 2], [-4, 6], [lean, tip - 2], [5, 6], [4, 2]], "#ff8421");
  fire([[0, 0], [-3, 3], [-2, 7], [lean - 1, tip - 5], [4, 5], [3, 1]], "#ffcd32");
  fire([[0, 0], [-2, 3], [1, 8 + lift], [3, 3]], "#fffbc0");
  for (const [sx, sy, size] of [[51, 15, 1], [66, 22, 0], [99, 18, 1], [112, 52, 0], [49, 58, 0]]) {
    const color = (frame + sx) % 4 === 0 ? amber : night ? light : gold;
    box(sx - size, sy, 2 * size + 1, 1, color);
    box(sx, sy - 2 * size, 1, 4 * size + 1, color);
  }

  c.restore();

  // Slip by slip, with two cords crossing the vertical rows of ink.
  function slip(x, y, i) {
    line(x, y, x + 7, y + 20, "#734025", 5);
    line(x, y, x + 7, y + 20, i % 2 ? "#e4ae61" : "#efc37a", 4);
    line(x, y, x + 7, y + 20, "#ffdf94");
    box(x, y, 4, 1, "#ffe7a7");
    box(x + 7, y + 22, 4, 1, "#ad693a");
    for (let j = 0; j < 4; j++) {
      const px = x + 1 + j, py = y + 6 + 3 * j;
      const stroke = (i * 3 + j * 7) % 5;
      if (stroke === 4 && j === 3) break;
      box(px, py, stroke === 3 ? 1 : 3, 1, "#5e3827");
      box(px + stroke % 3, py + 1, stroke % 2 + 1, 1, "#754325");
    }
    for (const [dx, dy] of [[1, 3], [6, 18]]) {
      box(x + dx, y + dy, 5, 2, "#762c20");
      box(x + dx, y + dy, 4, 1, "#bf502b");
    }
  }
  for (let i = 0; i < 12; i++) slip(39 + i * 5, 82 - Math.floor(i / 3), i);

  // The rolled end shows concentric layers of bamboo and the woven binding.
  const roll = (dx, dy, color, w) => line(92 + dx, 77 + dy, 102 + dx, 97 + dy, color, w);
  poly([[90, 83], [91, 77], [95, 74], [102, 74], [107, 77], [118, 97], [101, 102]], edge);
  poly([[91, 82], [95, 75], [104, 76], [115, 98], [101, 100]], "#9a5429");
  for (const [dx, dy, color] of [[0, 3, "#aa5726"], [2, 0, "#e39c49"], [5, -2, "#ffda85"], [9, -2, "#e8ac54"], [12, 0, "#bb6d30"]]) {
    roll(dx, dy, "#834522", 4);
    roll(dx, dy, color, 3);
  }
  for (const dy of [3, 15]) {
    const sx = 92 + Math.round(dy / 2), sy = 77 + dy;
    poly([[sx, sy + 7], [sx, sy + 2], [sx + 5, sy - 2], [sx + 11, sy - 2], [sx + 15, sy], [sx + 16, sy + 3], [sx + 11, sy + 1], [sx + 5, sy + 1]], "#882e24");
    box(sx + 5, sy - 2, 6, 1, "#e06536");
  }
  oval(109, 98, 9, 8, edge);
  oval(109, 98, 8, 7, "#b06533");
  oval(109, 98, 7, 6, "#f5c475");
  oval(109, 98, 5, 4, "#90512b");
  oval(109, 98, 4, 3, "#ffda88");
  oval(109, 98, 2, 2, "#6b3926");
  box(104, 98, 3, 1, "#ffd486");
  box(110, 97, 3, 1, "#6b3926");
  box(111, 92, 3, 1, cream);
  box(103, 101, 2, 1, "#99502b");

  // The near lip supports the shaft while the bristles settle into the ink.
  oval(25, 89, 21, 9, edge);
  oval(25, 88, 20, 8, "#333440");
  oval(25, 85, 21, 9, edge);
  oval(25, 85, 20, 8, "#68616a");
  oval(25, 85, 18, 7, "#494955");
  oval(27, 85, 15, 6, "#252535");
  oval(27, 86, 14, 5, "#242633");
  box(17, 85, 6, 1, "#55505b");
  box(32, 82, 5, 1, bronze);
  box(11, 80, 5, 1, "#b29277");
  box(17, 78, 7, 1, "#a9957f");
  box(27, 93, 7, 1, "#756364");
  line(9, 86, 13, 83, "#736975");

  // A foreshortened bamboo brush, angled up toward the bronze lamp.
  line(1, 113, 20, 98, night ? shadow : "#342c273d", 3);
  line(14, 101, 28, 90, "#161822", 3);
  poly([[-2, 111], [22, 89], [27, 94], [2, 116]], edge);
  line(0, 111, 22, 91, "#a76130", 3);
  line(0, 111, 22, 91, "#da9848", 2);
  line(1, 110, 21, 92, "#f6ca7e");
  line(-2, 111, 1, 114, ink, 2);
  line(1, 109, 4, 112, bronze);
  line(19, 93, 22, 96, "#963626", 2);
  line(21, 92, 24, 95, amber);
  line(22, 90, 25, 93, ink, 2);
  line(23, 89, 26, 92, gold);
  poly([[23, 89], [28, 85], [35, 85], [38, 84], [34, 89], [27, 93]], "#0e111a");
  poly([[24, 89], [28, 86], [33, 85], [30, 88], [33, 88], [27, 92]], "#c7a576");
  line(25, 89, 29, 86, cream, 2);
  line(31, 85, 37, 84, "#a69780");
  line(31, 90, 37, 86, "#655e62");
  box(37, 87, 2, 1, amber);
  c.restore();
}, { animated: true });
