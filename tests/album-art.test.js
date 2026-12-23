import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { GROUPS, SELECTIONS, STICKERS } from "../data.js";
import { artSprite, inkOn, stickerArt } from "../album-art.js";
import { homeMarkup } from "../home-album.js";
import { computeStats } from "../app.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function contrast(a, b) {
  const lum = (hex) => [1, 3, 5]
    .map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("cada cromo tiene dibujo y todos sus simbolos existen en el sprite", () => {
  const sprite = artSprite();
  STICKERS.forEach((sticker) => {
    const art = stickerArt(sticker);
    assert.match(art.field, /^#[0-9a-f]{6}$/, sticker.id);
    for (const [, id] of art.figure.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(sprite.includes(`id="${id}"`), `${sticker.id}: falta ${id}`);
    }
  });
});

test("cada seleccion tiene bandera propia servida desde el repositorio", () => {
  SELECTIONS.forEach(({ code }) => assert.ok(existsSync(resolve(ROOT, `art/flags/${code}.svg`)), code));
});

test("el texto sobre la tinta de cada grupo cumple contraste AA", () => {
  GROUPS.forEach(({ letter, color }) => assert.ok(contrast(color, inkOn(color)) >= 4.5, `grupo ${letter}`));
});

test("Inicio pinta los 992 huecos y solo pega los cromos obtenidos", () => {
  const stickers = STICKERS.map((sticker, i) => ({ ...sticker, obtenido: i % 4 === 0 }));
  const html = homeMarkup({
    stats: computeStats(stickers), stickers, lang: "es", signedIn: true,
    tCountry: (code) => code, t: (key) => key, venues: [],
  });
  assert.equal((html.match(/class="mini/g) || []).length, 992);
  assert.equal((html.match(/class="mini is-in/g) || []).length, 248);
  assert.doesNotMatch(readFileSync(resolve(ROOT, "index.html"), "utf8"), /fonts\.g(oogleapis|static)\.com/);
});
