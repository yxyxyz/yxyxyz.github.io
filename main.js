"use strict";

const theme = document.querySelector(".theme");
const scene = document.querySelector(".scene");
const translate = document.querySelector(".translate");
const mail = document.querySelector(".mail");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let night = systemTheme.matches;
let english = false;
let tilt = false;

function updateTheme() {
  document.documentElement.dataset.theme = night ? "dark" : "light";
  theme.setAttribute("aria-label", night ? "Switch to light mode" : "Switch to dark mode");
  document.dispatchEvent(new Event("redraw"));
}

// Keep a manual choice across pages, even if the system uses another theme.
try {
  const saved = localStorage.getItem("theme");
  if (saved) night = saved === "dark";
} catch { /* Storage is optional. */ }
updateTheme();
theme.hidden = false;
theme.addEventListener("click", () => {
  night = !night;
  updateTheme();
  try {
    localStorage.setItem("theme", document.documentElement.dataset.theme);
  } catch { /* The switch still works for this page. */ }
});

function updateQuote() {
  const words = document.querySelector(".words");
  const credit = document.querySelector(".credit");
  words.lang = credit.lang = english ? "en" : "zh-Hans";
  if (english) {
    words.textContent = tilt
      ? "He steadied and turned it, and the flame recovered."
      : "The spirit dwells in the body as a flame burns on a candle.";
  } else {
    words.textContent = tilt ? "乃扶持转侧，火遂度而复。" : "精神居形体，犹火之然烛矣。";
  }
  credit.textContent = english ? "Huan Tan, Xinlun" : "桓谭《新论》";
  translate.textContent = english ? "中" : "EN";
  translate.setAttribute("aria-label", english ? "Show Chinese original" : "Show English translation");
}

translate.hidden = false;
translate.addEventListener("click", () => {
  english = !english;
  updateQuote();
});

if (mail) {
  const address = document.getElementById("email");
  mail.hidden = false;
  address.hidden = true;
  mail.addEventListener("click", () => {
    address.hidden = !address.hidden;
    mail.setAttribute("aria-expanded", String(!address.hidden));
  });
}

if (scene) {
  scene.hidden = false;
  scene.addEventListener("click", () => {
    tilt = !tilt;
    scene.setAttribute("aria-pressed", String(tilt));
    scene.setAttribute("aria-label", tilt ? "Steady the candle" : "Tip the candle");
    scene.querySelector(".hint").textContent = tilt ? "[ steady candle ]" : "[ tilt candle ]";
    updateQuote();
    document.dispatchEvent(new Event("redraw"));
  });
}

// The page headings share a nine-pixel baseline and a two-pixel descender.
const letters = {
  B: ['111110', '110011', '110011', '110011', '111110', '110011', '110011', '110011', '111110'],
  P: ['111110', '110011', '110011', '110011', '111110', '110000', '110000', '110000', '110000'],
  b: ['110000', '110000', '110000', '111110', '110011', '110011', '110011', '110011', '111110'],
  c: ['011110', '110011', '110000', '110000', '110011', '011110'],
  l: ['11', '11', '11', '11', '11', '11', '11', '11', '11'],
  o: ['011110', '110011', '110011', '110011', '110011', '011110'],
  s: ['011111', '110000', '011110', '000011', '000011', '111110'],
  t: ['01100', '01100', '11111', '01100', '01100', '01100', '01100', '00111'],
  Y: ['1100011', '1100011', '0110110', '0110110', '0011100', '0011100', '0011100', '0011100', '0011100'],
  u: ['110011', '110011', '110011', '110011', '110011', '011111'],
  x: ['110011', '110011', '011110', '011110', '110011', '110011'],
  i: ['11', '11', '00', '11', '11', '11', '11', '11', '11'],
  n: ['111110', '110011', '110011', '110011', '110011', '110011'],
  a: ['011110', '000011', '011111', '110011', '110011', '011111'],
  g: ['011111', '110011', '110011', '110011', '110011', '011111', '000011', '011110']
};
function drawTitle(heading) {
  const text = heading.textContent.trim();
  if (![...text].every(ch => ch === ' ' || Object.hasOwn(letters, ch))) return;

  let x = 0;
  let d = '';
  for (const ch of text) {
    if (ch === ' ') {
      x += 4;
      continue;
    }
    const glyph = letters[ch];
    const top = ch === 'g' ? 3 : 9 - glyph.length;
    glyph.forEach((row, i) => [...row].forEach((v, j) => {
      if (v === '1') d += `M${x + j} ${top + i}h1v1h-1Z`;
    }));
    x += glyph[0].length + 1;
  }

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${x + 7} 11`);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('shape-rendering', 'crispEdges');
  for (const [path, color] of [[d, 'currentColor'], [`M${x + 1} 7h6v2h-6Z`, 'var(--accent)']]) {
    const el = document.createElementNS(svg.namespaceURI, 'path');
    el.setAttribute('d', path);
    el.style.fill = color;
    svg.append(el);
  }
  const label = document.createElement('span');
  label.textContent = text;
  label.className = 'sr-only';
  heading.replaceChildren(label, svg);
}
drawTitle(document.querySelector('h1'));

// Draw on the native pixel grid. CSS enlarges each canvas without smoothing.
function pixelArt(id, paint, { animated = false } = {}) {
  const canvas = document.getElementById(id);
  const c = canvas.getContext("2d");
  let frame = 0;

  function box(x, y, width, height, color) {
    c.fillStyle = color;
    c.fillRect(x, y, width, height);
  }

  function line(x, y, x2, y2, color, width = 1) {
    const steps = Math.max(Math.abs(x2 - x), Math.abs(y2 - y), 1);
    for (let i = 0; i <= steps; i++) {
      box(Math.round(x + (x2 - x) * i / steps), Math.round(y + (y2 - y) * i / steps),
        width, width, color);
    }
  }

  function poly(points, color) {
    const ys = points.map(p => p[1]);
    const bottom = Math.max(...ys);
    for (let y = Math.min(...ys); y < bottom; y++) {
      const xs = [];
      points.forEach(([x1, y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length];
        if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) {
          xs.push(Math.round(x1 + (y - y1) * (x2 - x1) / (y2 - y1)));
        }
      });
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) box(xs[i], y, xs[i + 1] - xs[i], 1, color);
    }
  }

  function oval(cx, cy, rx, ry, color) {
    for (let y = -ry; y <= ry; y++) {
      const half = Math.round(rx * Math.sqrt(1 - (y / (ry + 0.25)) ** 2));
      box(cx - half, cy + y, 2 * half + 1, 1, color);
    }
  }

  function redraw() {
    c.clearRect(0, 0, canvas.width, canvas.height);
    paint({
      c, box, line, poly, oval, night, tilt, frame,
      ink: "#332c30", edge: night ? "#161921" : "#403339", gold: "#c47c31",
      light: "#ffda79", cream: "#fff0bb", brown: "#7f492c"
    });
  }

  redraw();
  document.addEventListener("redraw", redraw);
  if (!animated) return;

  let timer;
  function syncMotion() {
    clearInterval(timer);
    if (reducedMotion.matches || document.hidden) return;
    timer = setInterval(() => {
      frame = (frame + 1) % 4;
      redraw();
    }, 380);
  }
  reducedMotion.addEventListener("change", syncMotion);
  document.addEventListener("visibilitychange", syncMotion);
  syncMotion();
}
