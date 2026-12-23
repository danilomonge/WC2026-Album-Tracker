// Arte propio del álbum: tintas, camisetas genéricas, escudos inventados y
// tramas. Nada de aquí reproduce emblemas, retratos ni tipografías oficiales.

const INK = "#14121a";
const PAPER = "#fdfcf8";

// field = fondo del cromo, shirt = camiseta, trim = vivos,
// pattern = dibujo de la tela (patternColor lo pinta).
const KITS = {
  MEX: ["#e4483a", "#0b7a4b", "#fdfcf8"],
  RSA: ["#0b7a4b", "#ffc629", "#0b7a4b"],
  KOR: ["#2454b8", "#e03131", "#14121a"],
  CZE: ["#1d4a8f", "#d6222a", "#fdfcf8"],
  CAN: ["#f1cfc6", "#d6222a", "#fdfcf8"],
  BIH: ["#ffcf24", "#1c3f95", "#fdfcf8"],
  QAT: ["#e8cdb9", "#8a1538", "#fdfcf8"],
  SUI: ["#f5b7ab", "#d6222a", "#fdfcf8"],
  BRA: ["#0b8a43", "#ffd92e", "#0b8a43"],
  MAR: ["#0b6b3a", "#c1272d", "#0b6b3a"],
  HAI: ["#d6222a", "#1f3fa8", "#fdfcf8"],
  SCO: ["#5aa7e0", "#1b2a5e", "#fdfcf8"],
  USA: ["#1f3a7a", "#fdfcf8", "#1f3a7a", "hoops", "#d6222a"],
  PAR: ["#1f4fb0", "#fdfcf8", "#1f4fb0", "stripes", "#d6222a"],
  AUS: ["#0b6b3a", "#ffc629", "#0b6b3a"],
  TUR: ["#f0c9bd", "#d6222a", "#fdfcf8", "band", "#fdfcf8"],
  GER: ["#ffc629", "#fdfcf8", "#14121a", "band", "#14121a"],
  CUW: ["#ffd92e", "#1f4fb0", "#ffd92e"],
  CIV: ["#0b8a43", "#ff7a1a", "#0b8a43"],
  ECU: ["#1f3a8a", "#ffd92e", "#1f3a8a"],
  NED: ["#1f3a8a", "#ff6a13", "#14121a"],
  JPN: ["#e03131", "#1f3f9e", "#fdfcf8"],
  SWE: ["#0b5fa5", "#ffd029", "#0b5fa5"],
  TUN: ["#d6222a", "#fdfcf8", "#d6222a"],
  BEL: ["#ffd029", "#c8202b", "#14121a"],
  EGY: ["#e9cf9c", "#c8202b", "#14121a"],
  IRN: ["#1f9a50", "#fdfcf8", "#c8202b"],
  NZL: ["#b9c4c9", "#14121a", "#fdfcf8"],
  ESP: ["#ffd029", "#c8202b", "#ffd029"],
  CPV: ["#e4483a", "#1f3f9e", "#fdfcf8"],
  KSA: ["#cfe2c4", "#0b7a4b", "#fdfcf8"],
  URU: ["#ffd029", "#6cb8e6", "#14121a"],
  FRA: ["#e0313a", "#1c2f6e", "#fdfcf8"],
  SEN: ["#0b8a43", "#fdfcf8", "#0b8a43"],
  IRQ: ["#f1cfc6", "#0b7a4b", "#fdfcf8"],
  NOR: ["#1c2f6e", "#c8202b", "#fdfcf8"],
  ARG: ["#1c3f7e", "#fdfcf8", "#14121a", "stripes", "#7cc1ea"],
  ALG: ["#0b7a4b", "#fdfcf8", "#0b7a4b"],
  AUT: ["#f1cfc6", "#c8202b", "#fdfcf8"],
  JOR: ["#0b6b3a", "#fdfcf8", "#c8202b"],
  POR: ["#0b6b3a", "#b5172b", "#0b6b3a"],
  COD: ["#d6222a", "#2a8fe0", "#ffd029"],
  UZB: ["#1f8fd6", "#fdfcf8", "#1f8fd6"],
  COL: ["#c8202b", "#ffd92e", "#1f3a8a"],
  ENG: ["#c8202b", "#fdfcf8", "#1c2f6e"],
  CRO: ["#1f3a8a", "#fdfcf8", "#1f3a8a", "checks", "#d6222a"],
  GHA: ["#ffd029", "#fdfcf8", "#14121a"],
  PAN: ["#1f3a8a", "#d6222a", "#fdfcf8"],
};

function luminance(hex) {
  const channel = (at) => {
    const v = parseInt(hex.slice(at, at + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

/** Tinta de texto (negra o papel) con más contraste sobre un color plano. */
export function inkOn(hex) {
  const l = luminance(hex);
  return (l + 0.05) / 0.056 > 1.02 / (l + 0.05) ? INK : PAPER;
}

const SHIRT = "M30 12 38 8Q45 17 52 8L60 12 81 27 70 43 63 38V84H27V38L20 43 9 27Z";

function pattern(kind, color) {
  if (kind === "stripes") {
    return [29, 43, 57].map((x) => `<path d="M${x} 0h6v90h-6z" fill="${color}"/>`).join("");
  }
  if (kind === "hoops") {
    return [30, 44, 58, 72].map((y) => `<path d="M0 ${y}h90v6H0z" fill="${color}"/>`).join("");
  }
  if (kind === "band") return `<path d="M0 40h90v13H0z" fill="${color}"/>`;
  if (kind === "checks") {
    let d = "";
    for (let y = 0; y < 10; y += 1) {
      for (let x = 0; x < 10; x += 1) if ((x + y) % 2) d += `M${x * 9} ${y * 9}h9v9h-9z`;
    }
    return `<path d="${d}" fill="${color}"/>`;
  }
  return "";
}

const CRESTS = [
  "M45 6 78 16V46C78 66 62 78 45 85 28 78 12 66 12 46V16Z",
  "M45 6A39 39 0 1 1 44.9 6Z",
  "M14 10H76V56L45 84 14 56Z",
  "M45 5 80 24V65L45 85 10 65V24Z",
];

function bust(x, y, shirt) {
  return `<g transform="translate(${x} ${y})"><path d="M-9 20C-9 9-5 7 0 7S9 9 9 20Z" fill="${shirt}" stroke="${INK}" stroke-width="1.3"/><circle r="5" cy="1" fill="${INK}"/></g>`;
}

/** Un único <svg> con todos los dibujos; los cromos los llaman con <use>. */
export function artSprite() {
  const teams = Object.entries(KITS).map(([code, [field, shirt, trim, kind, color]], index) => {
    const row = (count, y) =>
      Array.from({ length: count }, (_, i) => bust(60 + (i - (count - 1) / 2) * 18, y, shirt)).join("");
    return `
      <clipPath id="clip-${code}"><path d="${SHIRT}"/></clipPath>
      <symbol id="kit-${code}" viewBox="0 0 90 90">
        <g transform="translate(1.8 1.6)"><path d="${SHIRT}" fill="${shirt}"/>
        <g clip-path="url(#clip-${code})">${pattern(kind, color)}</g></g>
        <path d="M38 8Q45 17 52 8" fill="none" stroke="${trim}" stroke-width="5"/>
        <path d="M12 30 21 40M78 30 69 40" stroke="${trim}" stroke-width="4"/>
        <path d="${SHIRT}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M27 38V26M63 38V26" stroke="${INK}" stroke-width="1.4" fill="none"/>
      </symbol>
      <symbol id="squad-${code}" viewBox="0 0 120 72">
        <path d="M0 40h120v32H0z" fill="${trim === field ? shirt : trim}" opacity=".55"/>
        ${row(6, 18)}${row(5, 38)}
        <path d="M0 59h120" stroke="${INK}" stroke-width="1.5"/>
      </symbol>
      <symbol id="crest-${code}" viewBox="0 0 90 90">
        <path d="${CRESTS[index % 4]}" fill="${shirt === PAPER ? field : shirt}" stroke="${INK}" stroke-width="2.4"/>
        <path d="M8 34h74v24H8z" fill="${PAPER}" stroke="${INK}" stroke-width="2.4"/>
        <text x="45" y="53" text-anchor="middle" font-family="Bowlby One, Impact, sans-serif" font-size="19" fill="${INK}">${code}</text>
      </symbol>`;
  }).join("");

  return `<svg class="art-sprite" width="0" height="0" aria-hidden="true" focusable="false">${teams}
    <symbol id="art-ball" viewBox="0 0 90 90">
      <circle cx="46.5" cy="46.5" r="36" fill="${PAPER}"/>
      <g fill="${INK}"><path d="M45 29 60 40 54 58H36L30 40Z"/><path d="M45 9l11 5-11 8-11-8zM80 36l1 13-10-5 2-11zM10 36l7-3 2 11-10 5zM62 77l-3-12 12-2-1 9zM28 77l-8-5-1-9 12 2z"/></g>
      <path d="M45 29V20M60 40l11 4M54 58l6 9M36 58l-6 9M30 40l-11 4" stroke="${INK}" stroke-width="2"/>
      <circle cx="45" cy="45" r="36" fill="none" stroke="${INK}" stroke-width="2.4"/>
    </symbol>
    <symbol id="art-star" viewBox="0 0 90 90">
      <path d="M45 6 56 32 84 34 62 52 70 80 45 64 20 80 28 52 6 34 34 32Z" fill="${PAPER}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    </symbol>
  </svg>`;
}

const use = (id, cls = "") => `<svg class="cromo__fig ${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;

/** Giro leve y estable por cromo: pegados a mano, nunca dos veces distinto. */
export function tilt(id) {
  let h = 7;
  for (const char of id) h = (h * 31 + char.charCodeAt(0)) % 997;
  return ((h % 9) - 4) * 0.45;
}

/** Dibujo interior del cromo. Devuelve { field, figure, foil }. */
export function stickerArt(sticker) {
  const code = sticker.equipoCodigo;
  const kit = KITS[code];
  if (kit) {
    if (sticker.tipo === "Escudo") return { field: "#c9ced6", figure: use(`crest-${code}`, "is-crest"), foil: true };
    if (sticker.tipo === "Team Photo") return { field: kit[0], figure: use(`squad-${code}`, "is-squad"), foil: false };
    const variant = Number(sticker.id.slice(code.length)) % 4;
    return { field: kit[0], figure: use(`kit-${code}`, `is-kit v${variant}`), foil: false };
  }
  if (code === "CC") {
    return { field: "#d8231f", figure: `<b class="cromo__big">${sticker.numero.replace("CC", "")}</b><i class="cromo__fizz"></i>`, foil: false };
  }
  const year = /(19|20)(\d\d)/.exec(sticker.nombre);
  if (year) return { field: "#d9b24a", figure: `<b class="cromo__year">${year[1]}<br>${year[2]}</b>`, foil: true };
  const host = { FWC6: "CAN", FWC7: "MEX", FWC8: "USA" }[sticker.id];
  if (host) return { field: "#c9ced6", figure: `<img class="cromo__host" src="./art/flags/${host}.svg" alt="" loading="lazy">`, foil: true };
  return { field: "#c9ced6", figure: use(sticker.id === "FWC5" ? "art-ball" : "art-star", "is-crest"), foil: true };
}

export function flag(code) {
  return KITS[code]
    ? `<img class="flag" src="./art/flags/${code}.svg" width="30" height="20" alt="" loading="lazy">`
    : "";
}

export function kitField(code) {
  return KITS[code]?.[0] ?? "#c9ced6";
}

// Un trazo de campo distinto para cada grupo, dibujado a página doble (1200 x 750).
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const MOTIFS = {
  A: `<circle cx="600" cy="375" r="290"/><path d="M600 0V750"/><circle cx="600" cy="375" r="12" fill="currentColor"/>`,
  B: range(6, (i) => `<circle cx="0" cy="750" r="${120 + i * 110}"/>`) + range(3, (i) => `<circle cx="1200" cy="0" r="${120 + i * 110}"/>`),
  C: `<path d="M0 110H330V640H0M0 240H150V510H0M1200 110H870V640H1200M1200 240H1050V510H1200"/><path d="M330 270A150 150 0 0 1 330 480M870 270A150 150 0 0 0 870 480"/>`,
  D: `<g stroke-width="62">${range(9, (i) => `<path d="M${i * 190 - 420} 790 ${i * 190 + 60} -40"/>`)}</g>`,
  E: range(20, (i) => `<path d="M${i * 100 - 700} 750 ${i * 100 + 50} 0M${i * 100 - 700} 0 ${i * 100 + 50} 750"/>`),
  F: range(8, (i) => `<circle cx="180" cy="180" r="${50 + i * 85}"/>`) + range(8, (i) => `<circle cx="1020" cy="600" r="${50 + i * 85}"/>`),
  G: range(5, (r) => range(8, (c) => `<path d="M${c * 175 + (r % 2) * 87} ${r * 152 + 10}l87 50v100l-87 50-87-50V${r * 152 + 60}z"/>`)),
  H: `<g stroke-width="75">${range(8, (i) => `<path d="M${i * 150 + 75} 0V750"/>`)}</g>`,
  I: `<g stroke-dasharray="4 34" stroke-linecap="round" stroke-width="16"><path d="M40 700C300 60 460 60 560 420M640 680C760 -60 1080 20 1160 330"/></g><circle cx="560" cy="470" r="46"/><circle cx="1160" cy="380" r="46"/>`,
  J: `<g fill="currentColor" stroke="none"><path d="M120 0 0 520V750H330ZM480 0 380 750H600V480ZM720 0 600 480V750H830ZM1080 0 880 750H1200V520Z"/></g>`,
  K: `<path d="${range(4, (r) => `M0 ${r * 200 + 60}${range(12, (i) => `l50 ${i % 2 ? -110 : 110}l50 ${i % 2 ? 110 : -110}`)}`)}" stroke-width="30"/>`,
  L: `<g stroke-width="14"><circle cx="130" cy="560" r="44"/><circle cx="470" cy="180" r="44"/><circle cx="1060" cy="540" r="44"/><path d="M250 250l80 80m0-80-80 80M720 170l80 80m0-80-80 80M860 600l80 80m0-80-80 80M190 510C300 330 360 300 430 230M455 145l-20 95-70-60M1010 500C930 330 900 290 830 250M820 330l0-85 80 20"/></g>`,
};

export function motif(letter, side) {
  return `<svg class="motif motif--${side}" viewBox="${side === "l" ? 0 : 600} 0 600 750" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="10" aria-hidden="true">${MOTIFS[letter] || MOTIFS.A}</svg>`;
}

// Iconos de línea gruesa, recortados como clichés de imprenta.
const ICONS = {
  inicio: "M3 5h8v15H3zM13 5h8v15h-8z",
  all: "M3 4h7v7H3zM14 4h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  repetidos: "M8 8h12v13H8zM8 16H4V3h12v5",
  faltantes: "M4 3h3M10 3h4M17 3h3v3M20 9v5M20 17v4h-3M14 21h-4M7 21H4v-4M4 14V9M4 6V3",
  especiales: "M12 3l2.7 6 6.3.6-4.8 4.3 1.5 6.6L12 17l-5.7 3.5 1.5-6.6L3 9.6 9.3 9z",
  "coca-cola": "M7 7h10l-1.5 14h-7zM6 7h12M12 7l2-5h3",
  stats: "M4 21V11h4v10M10 21V4h4v17M16 21v-7h4v7",
  search: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 21 21",
  close: "M5 5l14 14M19 5 5 19",
  logout: "M14 4H4v16h10M9 12h12M17 8l4 4-4 4",
  pdf: "M12 3v12M7 10l5 5 5-5M4 20h16",
};

export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
}
