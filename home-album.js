// Inicio: el álbum abierto. El scroll pasa las páginas dobles, una por grupo,
// con los cromos reales del usuario ya pegados en su hueco.
import { GROUPS } from "./data.js";
import { flag, inkOn, motif, stickerArt, tilt } from "./album-art.js";

const COPY = {
  es: {
    h_empty: "992 huecos esperan su cromo",
    h_some: (n) => `Ya tienes ${n} de 992 cromos`,
    h_full: "Álbum completo: 992 de 992",
    lead: "Tu álbum del FIFA World Cup 2026, edición Alemania. Baja para pasar las páginas y ver qué falta en cada grupo.",
    hosts: "Estados Unidos, Canadá y México, del 11 de junio al 19 de julio de 2026.",
    open: "Marcar cromos", sign: "Iniciar sesión", skip: "Saltar las páginas",
    cover_kicker: "Álbum de cromos", cover_edition: "Edición Alemania",
    contents: "Índice", mine: "Mi álbum",
    row_teams: "Selecciones, grupos A a L", row_teams_d: "48 equipos con 20 cromos: escudo, foto de equipo y 18 jugadores",
    row_specials: "Especiales FWC", row_specials_d: "Países sede, museo FIFA y leyendas",
    row_coke: "Coca-Cola Germany", row_coke_d: "Exclusivos de la edición Alemania", pages: "Págs.",
    pasted: "pegados", missing: "huecos libres", dupes: "repetidos para cambiar", specials: "especiales", total: "cromos en total",
    group: "Grupo", of: "de", open_group: "Abrir grupo", view: "Ver en el álbum", last: "Últimas páginas",
    nav: "Páginas del álbum", start: "Portada", index: "Índice",
    format: "De 48 a uno", format_lead: "104 partidos. Cada ronda deja menos huecos en la página.",
    teams: "equipos", champion: "campeón", venues: "16 sedes", capacity: "Aforo",
    usa: "Estados Unidos", mex: "México", can: "Canadá",
  },
  en: {
    h_empty: "992 empty slots, waiting",
    h_some: (n) => `You have ${n} of 992 stickers`,
    h_full: "Album complete: 992 of 992",
    lead: "Your FIFA World Cup 2026 album, Germany edition. Scroll to turn the pages and see what each group is missing.",
    hosts: "United States, Canada and Mexico, 11 June to 19 July 2026.",
    open: "Mark stickers", sign: "Sign in", skip: "Skip the pages",
    cover_kicker: "Sticker album", cover_edition: "Germany edition",
    contents: "Contents", mine: "My album",
    row_teams: "Teams, groups A to L", row_teams_d: "48 teams with 20 stickers each: badge, team photo and 18 players",
    row_specials: "FWC specials", row_specials_d: "Host nations, FIFA museum and legends",
    row_coke: "Coca-Cola Germany", row_coke_d: "Exclusive to the Germany edition", pages: "Pp.",
    pasted: "pasted", missing: "empty slots", dupes: "duplicates to trade", specials: "specials", total: "stickers in total",
    group: "Group", of: "of", open_group: "Open group", view: "See in album", last: "Last pages",
    nav: "Album pages", start: "Cover", index: "Contents",
    format: "From 48 to one", format_lead: "104 matches. Every round leaves fewer slots on the page.",
    teams: "teams", champion: "champion", venues: "16 venues", capacity: "Capacity",
    usa: "United States", mex: "Mexico", can: "Canada",
  },
};

const SPECIAL_INK = "#0f4c81";
const COKE_INK = "#cc2b24";
// Qué cara va a sangre de tinta en cada doble página: izquierda, derecha, ninguna o ambas.
const LAYOUTS = ["l", "r", "n", "b"];

function slot(sticker, label) {
  const id = sticker.id;
  if (!sticker.obtenido) return `<i class="mini">${label}</i>`;
  const art = stickerArt(sticker);
  return `<i class="mini is-in${art.foil ? " is-foil" : ""}" style="--field:${art.field};--r:${tilt(id)}deg">${art.figure}</i>`;
}

function teamBlock(team, stickers, c, tCountry) {
  const got = stickers.filter((s) => s.obtenido).length;
  return `
    <button type="button" class="tb" data-action="open-team" data-group="${team.group}" data-team="${team.country}">
      <span class="tb__head">${flag(team.code)}<b>${tCountry(team.code)}</b><span class="tb__count">${got} ${c.of} 20</span></span>
      <span class="tb__slots" aria-hidden="true">${stickers.map((s, i) => slot(s, i + 1)).join("")}</span>
    </button>`;
}

function half(side, solid, inner, extra = "") {
  return `<div class="half half--${side}${solid ? " is-solid" : ""}">${extra}${inner}<span class="half__shade"></span></div>`;
}

export function homeMarkup({ stats, stickers, lang, signedIn, tCountry, t, venues }) {
  const c = COPY[lang] || COPY.es;
  const byTeam = new Map();
  stickers.forEach((s) => {
    if (!byTeam.has(s.equipoCodigo)) byTeam.set(s.equipoCodigo, []);
    byTeam.get(s.equipoCodigo).push(s);
  });

  const groupSpreads = GROUPS.map((group, index) => {
    const layout = LAYOUTS[index % 4];
    const progress = stats.byGroup[index];
    const blocks = group.teams.map((team) =>
      teamBlock({ ...team, group: group.letter }, byTeam.get(team.code), c, tCountry));
    const first = group.teams[0].page;
    return `
      <section class="spread" data-spread="${index + 1}" data-look="${layout}" style="--ink:${group.color};--on:${inkOn(group.color)}" aria-label="${c.group} ${group.letter}">
        ${half("l", layout === "l" || layout === "b", `
          <header class="spread__head">
            <span class="spread__letter" aria-hidden="true">${group.letter}</span>
            <h3>${c.group} ${group.letter}</h3>
            <p><b>${progress.obtenidos}</b> ${c.of} ${progress.total}</p>
          </header>
          ${blocks[0]}${blocks[1]}
          <span class="folio">${first}</span>`, motif(group.letter, "l"))}
        ${half("r", layout === "r" || layout === "b", `
          ${blocks[2]}${blocks[3]}
          <footer class="spread__foot">
            <button type="button" class="btn" data-action="open-team" data-group="${group.letter}" data-team="all">${c.open_group} ${group.letter}</button>
          </footer>
          <span class="folio">${first + 7}</span>`, motif(group.letter, "r"))}
      </section>`;
  }).join("");

  const fwc = byTeam.get("FWC");
  const coke = byTeam.get("CC");
  const lastIndex = GROUPS.length + 1;
  const headline = stats.obtenidos === 0 ? c.h_empty : stats.faltantes === 0 ? c.h_full : c.h_some(stats.obtenidos);
  const samples = ["GER7", "ECU10", "ARG12", "CRO4"].map((id) => stickers.find((s) => s.id === id));
  const tabs = [["-1", c.start, "★"], ["0", c.index, "≡"], ...GROUPS.map((g, i) => [String(i + 1), `${c.group} ${g.letter}`, g.letter, g.color]), [String(lastIndex), c.last, "+", SPECIAL_INK]];

  const rounds = [
    [48, "group", 48], [32, "r32", 32], [16, "r16", 16], [8, "qf", 8], [4, "sf", 4], [2, "final", 2],
  ].map(([count, key, cells]) => `
      <li class="round" data-n="${count}">
        <div class="round__text"><h3>${t(`home.stage.${key}`)}</h3><p>${t(`home.stage.${key}_desc`)}</p></div>
        <div class="round__cells" aria-hidden="true">${`<i></i>`.repeat(cells)}</div>
      </li>`).join("");

  const venueColumns = [["USA", c.usa], ["MEX", c.mex], ["CAN", c.can]].map(([code, name]) => `
      <div class="venues__col" data-host="${code}">
        <h3>${flag(code)}${name}</h3>
        <ul>${venues.filter((v) => v.country === code).map((v) => `<li><span>${v.city}</span><span>${v.capacity}</span></li>`).join("")}</ul>
      </div>`).join("");

  return `
    <div class="home">
      <div class="album-track" id="album-track">
        <section class="hero">
          <h1>${headline}</h1>
          <p class="hero__lead">${c.lead}</p>
          <p class="hero__hosts">${c.hosts}</p>
          <div class="hero__cta">
            <button type="button" class="btn btn--ink" data-section="all">${c.open}</button>
            ${signedIn ? "" : `<button type="button" class="btn" data-action="open-auth">${c.sign}</button>`}
            <a class="hero__skip" href="#torneo">${c.skip}</a>
          </div>
          <div class="hero__loose" aria-hidden="true">
            ${samples.map((s, i) => { const art = stickerArt(s); return `<span class="cromo loose loose--${i}" style="--field:${art.field}"><span class="cromo__art">${art.figure}</span><span class="cromo__label">${tCountry(s.equipoCodigo)}</span></span>`; }).join("")}
          </div>
        </section>

        <div class="album-stage">
          <div class="book">
            <div class="book__board book__board--r"></div>
            <div class="spread spread--cover" data-spread="-1">
              <div class="half half--r cover" aria-hidden="true">
                <svg class="cover__pitch" viewBox="0 0 600 750" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="12"><circle cx="300" cy="375" r="215"/><path d="M0 375H600M130 0V120H470V0M130 750V630H470V750"/></svg>
                <span class="cover__tone"></span>
                <span class="cover__num"><b>26</b><b>26</b></span>
                <span class="cover__title">${c.cover_kicker}</span>
                <span class="cover__edition">${c.cover_edition}</span>
                <span class="half__shade"></span>
              </div>
            </div>

            <section class="spread spread--index" data-spread="0" style="--ink:#1f4fd8;--on:#fdfcf8" aria-label="${c.contents}">
              ${half("l", true, `
                <h3 class="index__title">${c.contents}</h3>
                <ol class="index">
                  <li><b>960</b><span>${c.row_teams}<small>${c.row_teams_d}</small></span><em>${c.pages} 8–105</em></li>
                  <li><b>20</b><span>${c.row_specials}<small>${c.row_specials_d}</small></span><em>${c.pages} 0–3, 106–109</em></li>
                  <li><b>12</b><span>${c.row_coke}<small>${c.row_coke_d}</small></span><em>${c.pages} 112–113</em></li>
                </ol>
                <ul class="index__groups">${GROUPS.map((g) => `<li><b>${g.letter}</b>${g.teams.map((team) => flag(team.code)).join("")}<span>${g.teams[0].page}</span></li>`).join("")}</ul>`)}
              ${half("r", false, `
                <h3 class="index__title">${c.mine}</h3>
                <p class="mine"><b>${stats.obtenidos}</b><span>${c.pasted}<small>${stats.porcentaje.toFixed(1)}%</small></span></p>
                <ul class="mine__rest">
                  <li><b>${stats.faltantes}</b> ${c.missing}</li>
                  <li><b>${stats.repetidos}</b> ${c.dupes}</li>
                  <li><b>${stats.especiales.obtenidos}/${stats.especiales.total}</b> ${c.specials}</li>
                  <li><b>${stats.cocaCola.obtenidos}/${stats.cocaCola.total}</b> Coca-Cola</li>
                  <li><b>${stats.total}</b> ${c.total}</li>
                </ul>`)}
            </section>

            ${groupSpreads}

            <section class="spread spread--last" data-spread="${lastIndex}" data-look="b" style="--ink:${SPECIAL_INK};--on:#fdfcf8" aria-label="${c.last}">
              ${half("l", true, `
                <h3 class="last__title">${c.row_specials}</h3>
                <div class="last__slots" aria-hidden="true">${fwc.map((s, i) => slot(s, i)).join("")}</div>
                <footer class="spread__foot"><button type="button" class="btn" data-section="especiales">${c.view}</button><p><b>${fwc.filter((s) => s.obtenido).length}</b> ${c.of} 20</p></footer>`)}
              <div class="half half--r is-solid" style="--ink:${COKE_INK}">
                <h3 class="last__title">${c.row_coke}</h3>
                <div class="last__slots last__slots--coke" aria-hidden="true">${coke.map((s, i) => slot(s, i + 1)).join("")}</div>
                <footer class="spread__foot"><button type="button" class="btn" data-section="coca-cola">${c.view}</button><p><b>${stats.cocaCola.obtenidos}</b> ${c.of} 12</p></footer>
                <span class="half__shade"></span>
              </div>
            </section>
            <nav class="thumbs" aria-label="${c.nav}">
              ${tabs.map(([to, label, text, color]) => `<button type="button" data-goto="${to}" aria-label="${label}" title="${label}"${color ? ` style="--ink:${color};--on:${inkOn(color)}"` : ""}>${text}</button>`).join("")}
            </nav>
          </div>
        </div>
      </div>

      <section class="torneo" id="torneo" tabindex="-1">
        <div class="torneo__head"><h2>${c.format}</h2><p>${c.format_lead}</p></div>
        <ol class="rounds">${rounds}</ol>
      </section>

      <section class="venues">
        <div class="venues__head"><h2>${c.venues}</h2><p>${c.capacity}</p></div>
        <div class="venues__cols">${venueColumns}</div>
      </section>
    </div>`;
}

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => v * v * (3 - 2 * v);
const DWELL = 0.42; // parte de cada tramo en la que la página se queda quieta

let teardown = null;

export function unmountHome() {
  teardown?.();
  teardown = null;
}

export function mountHome() {
  unmountHome();
  const track = document.querySelector("#album-track");
  if (!track) return;
  const stage = track.querySelector(".album-stage");
  const spreads = [...track.querySelectorAll(".spread")].map((el) => ({
    el,
    j: Number(el.dataset.spread),
    left: el.querySelector(".half--l"),
    right: el.querySelector(".half--r"),
  }));
  const thumbs = [...track.querySelectorAll("[data-goto]")];
  const last = spreads.length - 2;
  const steps = last + 1;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wide = window.matchMedia("(min-width: 900px)");
  const abort = new AbortController();
  let live = false;
  let frame = 0;
  let current = null;

  const turn = (el, visible, angle, shade, z) => {
    if (!el) return;
    el.style.visibility = visible ? "visible" : "hidden";
    if (!visible) return;
    el.style.transform = angle ? `perspective(2600px) rotateY(${angle.toFixed(2)}deg)` : "none";
    el.style.zIndex = z;
    const cover = el.querySelector(":scope > .half__shade");
    if (cover) cover.style.opacity = shade.toFixed(3);
  };

  const position = () => {
    const travel = track.offsetHeight - stage.offsetHeight;
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const u = clamp((top - track.getBoundingClientRect().top) / travel) * (steps + DWELL);
    const whole = Math.floor(u);
    return Math.min(last, whole - 1 + ease(clamp((u - whole - DWELL) / (1 - DWELL))));
  };

  const paint = () => {
    frame = 0;
    if (!live) return;
    const s = position();
    spreads.forEach(({ el, j, left, right }) => {
      if (wide.matches) {
        // Doble página: la hoja derecha se levanta y cae convertida en la izquierda siguiente.
        const lift = clamp((s - j) * 2);
        const land = clamp((s - (j - 0.5)) * 2);
        el.style.transform = "none";
        el.style.visibility = "visible";
        el.style.zIndex = "auto";
        turn(right, s < j + 0.5 && s > j - 1, -90 * lift, lift * 0.45, 40 - j);
        turn(left, s > j - 0.5 && s < j + 1, 90 * (1 - land), (1 - land) * 0.45, 60 + j);
      } else {
        // Una página por grupo: gira entera sobre el lomo.
        const lift = clamp(s - j);
        const visible = s < j + 1 && s > j - 1;
        el.style.visibility = visible ? "visible" : "hidden";
        el.style.zIndex = 40 - j;
        el.style.transform = lift ? `perspective(1500px) rotateY(${(-94 * lift).toFixed(2)}deg)` : "none";
        [left, right].forEach((side) => turn(side, visible, 0, lift * 0.4, 1));
      }
      if (Math.abs(s - j) < 0.3) el.classList.add("is-seen");
    });
    const near = Math.round(s);
    if (near !== current) {
      current = near;
      thumbs.forEach((b) => {
        if (Number(b.dataset.goto) === near) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      // Lo que no se ve tampoco se puede enfocar.
      spreads.forEach(({ el, j }) => { el.inert = j !== near; });
    }
  };

  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };

  const layout = () => {
    const height = window.innerHeight;
    live = !reduced.matches && height >= (wide.matches ? 540 : 600);
    track.classList.toggle("is-live", live);
    if (live) {
      current = null;
      schedule();
      return;
    }
    spreads.forEach(({ el, left, right }) => {
      el.classList.add("is-seen");
      el.inert = false;
      [el, left, right].forEach((node) => {
        if (!node) return;
        node.style.transform = node.style.visibility = node.style.zIndex = "";
      });
    });
  };

  const options = { signal: abort.signal, passive: true };
  window.addEventListener("scroll", schedule, options);
  window.addEventListener("resize", layout, options);
  reduced.addEventListener("change", layout, options);
  wide.addEventListener("change", layout, options);
  track.addEventListener("click", (event) => {
    const button = event.target.closest("[data-goto]");
    if (!button) return;
    const travel = track.offsetHeight - stage.offsetHeight;
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const target = ((Number(button.dataset.goto) + 1) + DWELL * 0.4) / (steps + DWELL);
    const start = track.getBoundingClientRect().top + window.scrollY - top;
    // Salto directo: recorrer catorce páginas a toda velocidad marea.
    window.scrollTo({ top: start + travel * target, behavior: "instant" });
  }, { signal: abort.signal });

  layout();
  teardown = () => { abort.abort(); if (frame) cancelAnimationFrame(frame); };
}

