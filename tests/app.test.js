import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { STICKERS, ALBUM_METADATA } from "../data.js";
import {
  applyStickerClick,
  applyStickerCorrection,
  computeStats,
  createLatestWinsQueue,
  escapeHtml,
  filterStickers,
  mergeCatalogWithProgress,
  sanitizeDuplicates,
  validateSupabaseConfig,
  validateStickerId,
  mapAuthError,
  parseAuthRedirectLocation,
  isConfirmedRecoveryEvent,
  state,
  syncIndicator,
  exportPdf,
  pdfLine,
  TRANSLATIONS,
  stickerLabel,
  renderStickerCard,
  localizeVenues,
  languageSwitch,
  resetAlbum,
  albumLoadFailed,
  bannerVisible,
  bannerSlots,
  syncStatusLive,
  retryAlbumLoad,
  retryFeedbackDelay,
  RETRY_FEEDBACK_MS,
  t,
} from "../app.js";

test("el dataset usa la edicion Alemania con 12 Coca-Cola y 20 FWC", () => {
  assert.equal(ALBUM_METADATA.edition, "germany");
  assert.equal(STICKERS.length, 992);
  assert.equal(
    STICKERS.filter((sticker) => sticker.tipo === "Coca-Cola").length,
    12,
  );
  assert.equal(
    STICKERS.filter((sticker) => sticker.grupo === "Especiales").length,
    20,
  );
});

test("el dataset respeta las paginas de inicio por seleccion del screenshot", () => {
  const mexico = STICKERS.find((sticker) => sticker.pais === "México");
  const germany = STICKERS.find((sticker) => sticker.pais === "Germany");
  const panama = STICKERS.find((sticker) => sticker.pais === "Panama");

  assert.equal(mexico.paginaInicioSeleccion, 8);
  assert.equal(germany.paginaInicioSeleccion, 40);
  assert.equal(panama.paginaInicioSeleccion, 104);
});

test("un sticker pasa de faltante a obtenido y luego suma repetidos", () => {
  const original = {
    id: "MEX1",
    obtenido: false,
    repetidos: 0,
  };

  const firstClick = applyStickerClick(original);
  const secondClick = applyStickerClick(firstClick);
  const thirdClick = applyStickerClick(secondClick);

  assert.deepEqual(firstClick, {
    id: "MEX1",
    obtenido: true,
    repetidos: 0,
  });
  assert.deepEqual(secondClick, {
    id: "MEX1",
    obtenido: true,
    repetidos: 1,
  });
  assert.deepEqual(thirdClick, {
    id: "MEX1",
    obtenido: true,
    repetidos: 2,
  });
});

test("el boton de correccion resta repetidos y luego devuelve a faltante", () => {
  const withRepeats = {
    id: "MEX1",
    obtenido: true,
    repetidos: 2,
  };

  const lessRepeated = applyStickerCorrection(withRepeats);
  const onlyOwned = applyStickerCorrection(lessRepeated);
  const missingAgain = applyStickerCorrection(onlyOwned);

  assert.deepEqual(lessRepeated, {
    id: "MEX1",
    obtenido: true,
    repetidos: 1,
  });
  assert.deepEqual(onlyOwned, {
    id: "MEX1",
    obtenido: true,
    repetidos: 0,
  });
  assert.deepEqual(missingAgain, {
    id: "MEX1",
    obtenido: false,
    repetidos: 0,
  });
});

test("mergeCatalogWithProgress aplica el overlay del progreso autenticado", () => {
  const merged = mergeCatalogWithProgress(
    [
      { id: "MEX1", obtenido: false, repetidos: 0, pais: "México" },
      { id: "CC1", obtenido: false, repetidos: 0, pais: "Coca-Cola" },
    ],
    [
      { sticker_id: "MEX1", obtained: true, duplicates: 2 },
      { sticker_id: "CC1", obtained: true, duplicates: 1 },
    ],
  );

  assert.equal(merged[0].obtenido, true);
  assert.equal(merged[0].repetidos, 2);
  assert.equal(merged[1].obtenido, true);
  assert.equal(merged[1].repetidos, 1);
});

test("mergeCatalogWithProgress sanea repetidos invalidos del servidor", () => {
  const merged = mergeCatalogWithProgress(
    [{ id: "MEX1", obtenido: false, repetidos: 0, pais: "México" }],
    [{ sticker_id: "MEX1", obtained: false, duplicates: -7 }],
  );

  assert.equal(merged[0].obtenido, false);
  assert.equal(merged[0].repetidos, 0);
});

test("los filtros encuentran Coca-Cola faltantes y repetidos correctamente", () => {
  const stickers = [
    { id: "CC1", pais: "Coca-Cola", tipo: "Coca-Cola", obtenido: false, repetidos: 0, grupo: "Coca-Cola", nombre: "CC1", numero: "CC1", categoriaEspecial: "Coca-Cola Germany" },
    { id: "CC2", pais: "Coca-Cola", tipo: "Coca-Cola", obtenido: true, repetidos: 2, grupo: "Coca-Cola", nombre: "CC2", numero: "CC2", categoriaEspecial: "Coca-Cola Germany" },
  ];

  assert.equal(
    filterStickers(stickers, { section: "coca-cola", filter: "faltantes", query: "" }).length,
    1,
  );
  assert.equal(
    filterStickers(stickers, { section: "repetidos", filter: "repetidos", query: "" }).length,
    1,
  );
});

test("computeStats calcula progreso general y de Coca-Cola Alemania", () => {
  const stickers = [
    { id: "FWC1", grupo: "Especiales", pais: "Tournament", tipo: "Especial", categoriaEspecial: "FWC", obtenido: true, repetidos: 0 },
    { id: "MEX1", grupo: "A", pais: "México", tipo: "Escudo", categoriaEspecial: "", obtenido: true, repetidos: 1 },
    { id: "CC1", grupo: "Coca-Cola", pais: "Coca-Cola", tipo: "Coca-Cola", categoriaEspecial: "Coca-Cola Germany", obtenido: false, repetidos: 0 },
  ];

  const stats = computeStats(stickers);

  assert.equal(stats.total, 3);
  assert.equal(stats.obtenidos, 2);
  assert.equal(stats.faltantes, 1);
  assert.equal(stats.repetidos, 1);
  assert.equal(stats.cocaCola.total, 1);
  assert.equal(stats.cocaCola.faltantes, 1);
  assert.equal(stats.especiales.obtenidos, 2);
});

test("sanitizeDuplicates evita negativos y valores no numericos", () => {
  assert.equal(sanitizeDuplicates(-4), 0);
  assert.equal(sanitizeDuplicates("abc"), 0);
  assert.equal(sanitizeDuplicates(3), 3);
});

test("validateSupabaseConfig exige https, host valido y anon key de supabase", () => {
  assert.equal(
    validateSupabaseConfig({
      url: "https://demo.supabase.co",
      anonKey: "sb_publishable_demo",
    }).valid,
    true,
  );
  assert.equal(
    validateSupabaseConfig({
      url: "http://demo.supabase.co",
      anonKey: "sb_publishable_demo",
    }).valid,
    false,
  );
  assert.equal(
    validateSupabaseConfig({
      url: "https://example.com",
      anonKey: "token",
    }).valid,
    false,
  );
});

test("escapeHtml neutraliza caracteres peligrosos", () => {
  assert.equal(
    escapeHtml('<script>alert("x")</script>'),
    "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
  );
});

test("validateStickerId acepta ids validos y rechaza ids arbitrarios", () => {
  assert.equal(validateStickerId("FWC0"), true);
  assert.equal(validateStickerId("FWC19"), true);
  assert.equal(validateStickerId("FWC20"), false);
  assert.equal(validateStickerId("CC12"), true);
  assert.equal(validateStickerId("MEX20"), true);
  assert.equal(validateStickerId("DROP_TABLE"), false);
  assert.equal(validateStickerId("MEX99"), false);
});

test("busqueda de paises por idioma (ingles/espanol)", () => {
  const originalLang = state.lang;
  const mockStickers = [
    { id: "GER1", equipoCodigo: "GER", pais: "Germany", grupo: "B", nombre: "Manuel Neuer", numero: "GER1", tipo: "Normal", categoriaEspecial: "" },
  ];

  // Caso 1: Lenguaje en Español -> Buscar "Alemania" deberia retornar el cromo, pero "Germany" no
  state.lang = "es";
  const searchEsAlemania = filterStickers(mockStickers, { query: "Alemania" });
  assert.equal(searchEsAlemania.length, 1);
  assert.equal(searchEsAlemania[0].id, "GER1");

  const searchEsGermany = filterStickers(mockStickers, { query: "Germany" });
  assert.equal(searchEsGermany.length, 0);

  // Caso 2: Lenguaje en Ingles -> Buscar "Germany" deberia retornar el cromo, pero "Alemania" no
  state.lang = "en";
  const searchEnGermany = filterStickers(mockStickers, { query: "Germany" });
  assert.equal(searchEnGermany.length, 1);
  assert.equal(searchEnGermany[0].id, "GER1");

  const searchEnAlemania = filterStickers(mockStickers, { query: "Alemania" });
  assert.equal(searchEnAlemania.length, 0);

  // Restaurar idioma original
  state.lang = originalLang;
});

test("mapAuthError traduce correctamente los mensajes de error de Supabase", () => {
  const originalLang = state.lang;
  state.lang = "es";

  assert.equal(mapAuthError("User already registered"), "Este email ya está registrado. Inicia sesión o restablece tu contraseña.");
  assert.equal(mapAuthError("Invalid login credentials"), "Email o contraseña incorrectos.");
  assert.equal(mapAuthError("Email not confirmed"), "Debes confirmar tu email antes de iniciar sesión. Revisa tu bandeja de entrada.");
  assert.equal(mapAuthError("Password should be at least 6 characters"), "La contraseña debe tener al menos 6 caracteres.");
  assert.equal(mapAuthError("Email rate limit exceeded"), "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.");
  assert.equal(mapAuthError("Invalid email format"), "El formato del email no es válido.");
  assert.equal(mapAuthError("Unknown random error message"), "Unknown random error message");

  state.lang = "en";
  assert.equal(mapAuthError("User already registered"), "This email is already registered. Sign in or reset your password.");
  assert.equal(mapAuthError("Invalid login credentials"), "Incorrect email or password.");

  state.lang = originalLang;
});

test("parseAuthRedirectLocation reconoce recovery implicito en el hash", () => {
  const redirect = parseAuthRedirectLocation({
    search: "",
    hash: "#access_token=access&refresh_token=refresh&type=recovery",
  });

  assert.equal(redirect.isRecovery, true);
  assert.equal(redirect.hasImplicitSession, true);
  assert.equal(redirect.tokenHash, "");
});

test("parseAuthRedirectLocation reconoce recovery con token_hash y enlaces expirados", () => {
  const tokenRedirect = parseAuthRedirectLocation({
    search: "?token_hash=hashed-token&type=recovery",
    hash: "",
  });
  const expiredRedirect = parseAuthRedirectLocation({
    search: "",
    hash: "#error=access_denied&error_code=otp_expired",
  });

  assert.equal(tokenRedirect.isRecovery, true);
  assert.equal(tokenRedirect.tokenHash, "hashed-token");
  assert.equal(tokenRedirect.hasImplicitSession, false);
  assert.equal(expiredRedirect.error, "access_denied");
  assert.equal(expiredRedirect.errorCode, "otp_expired");
});

test("INITIAL_SESSION no consume un enlace recovery antes de confirmar la sesion", () => {
  const session = { user: { id: "recovering-user" } };

  assert.equal(isConfirmedRecoveryEvent("INITIAL_SESSION", null, true), false);
  assert.equal(isConfirmedRecoveryEvent("INITIAL_SESSION", session, true), false);
  assert.equal(isConfirmedRecoveryEvent("SIGNED_IN", session, true), true);
  assert.equal(isConfirmedRecoveryEvent("PASSWORD_RECOVERY", session, false), true);
});

function deferredWriter() {
  const calls = [];
  const writer = (value) =>
    new Promise((resolve, reject) => {
      calls.push({ value, resolve, reject });
    });
  return { calls, writer };
}

const flush = () => new Promise((resolve) => setImmediate(resolve));

test("la cola de guardado envia una sola escritura por cromo y la ultima gana", async () => {
  const { calls, writer } = deferredWriter();
  const queue = createLatestWinsQueue(writer);

  const first = queue.enqueue("MEX1", { repetidos: 0 });
  const second = queue.enqueue("MEX1", { repetidos: 1 });
  const third = queue.enqueue("MEX1", { repetidos: 2 });
  await flush();

  // Mientras la primera escritura sigue en vuelo no se lanza ninguna otra.
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].value, { repetidos: 0 });

  calls[0].resolve(true);
  await flush();

  // Los toques intermedios se fusionan: solo se envia el estado mas reciente.
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[1].value, { repetidos: 2 });

  calls[1].resolve(true);
  assert.deepEqual(await Promise.all([first, second, third]), [true, true, true]);
  assert.equal(queue.size, 0);
});

test("la cola de guardado no bloquea cromos distintos y se recupera de errores", async () => {
  const { calls, writer } = deferredWriter();
  const queue = createLatestWinsQueue(writer);

  const mex = queue.enqueue("MEX1", "a");
  const ger = queue.enqueue("GER1", "b");
  await flush();
  assert.equal(calls.length, 2);

  calls[0].reject(new Error("network"));
  calls[1].resolve(false);
  assert.equal(await mex, false);
  assert.equal(await ger, false);
  assert.equal(queue.size, 0);

  const retry = queue.enqueue("MEX1", "c");
  await flush();
  assert.equal(calls.length, 3);
  calls[2].resolve(true);
  assert.equal(await retry, true);
});

function withLang(lang, fn) {
  const previous = state.lang;
  state.lang = lang;
  try {
    return fn();
  } finally {
    state.lang = previous;
  }
}

test("el indicador de sincronizacion dice el estado real", () => {
  const base = { runtimeAvailable: true, cloudUnavailable: false, isSyncing: false, signedIn: true, syncError: false };

  assert.deepEqual(syncIndicator(base), { key: "synced", state: "synced" });
  assert.deepEqual(syncIndicator({ ...base, isSyncing: true }), { key: "syncing", state: "syncing" });
  // Sin sesion nunca dice "Sincronizado" ni pinta el punto verde.
  assert.deepEqual(syncIndicator({ ...base, signedIn: false }), { key: "status.signed_out", state: "offline" });
  // Si el SDK de Supabase no cargo, se dice que no hay nube.
  assert.deepEqual(
    syncIndicator({ ...base, signedIn: false, cloudUnavailable: true }),
    { key: "status.cloud_unavailable", state: "error" },
  );
  // Si el ultimo guardado o la carga fallo, tampoco dice "Sincronizado".
  assert.deepEqual(syncIndicator({ ...base, syncError: true }), { key: "status.sync_error", state: "error" });
  assert.deepEqual(syncIndicator({ ...base, runtimeAvailable: false }), { key: "read_only", state: "offline" });
});

test("los textos nuevos del estado y del PDF existen en ambos idiomas", () => {
  const keys = ["status.signed_out", "status.cloud_unavailable", "status.sync_error", "toast.pdf_error", "auth.error.cloud_unavailable", "card.dupe"];
  for (const lang of ["es", "en"]) {
    withLang(lang, () => {
      for (const key of keys) assert.notEqual(t(key), key, `${lang}: falta ${key}`);
    });
  }
  assert.notEqual(withLang("es", () => t("status.signed_out")), withLang("en", () => t("status.signed_out")));
});

test("si jsPDF no carga, la exportacion avisa en vez de fallar en silencio", async () => {
  const previousSession = state.session;
  state.session = { user: { id: "u1", email: "fan@example.com" } };
  const messages = [];
  try {
    const ok = await exportPdf("faltantes", {
      loadLib: async () => { throw new Error("offline"); },
      notify: (message) => messages.push(message),
    });
    assert.equal(ok, false);
    assert.deepEqual(messages, [t("toast.pdf_error")]);

    // Tras el fallo se puede volver a intentar y, si carga, guarda el PDF.
    const saved = [];
    class FakePdf {
      setFontSize() {}
      text() {}
      addPage() {}
      splitTextToSize(line) { return [line]; }
      save(name) { saved.push(name); }
    }
    const retry = await exportPdf("repetidos", { loadLib: async () => ({ jsPDF: FakePdf }), notify: (m) => messages.push(m) });
    assert.equal(retry, true);
    assert.deepEqual(saved, [t("pdf.filename_duplicates")]);
    assert.equal(messages.length, 1);
  } finally {
    state.session = previousSession;
  }
});

test("las tarjetas dicen al lector de pantalla si el cromo esta pegado y sus repetidos", () => {
  const missing = { ...STICKERS.find((s) => s.id === "MEX2"), obtenido: false, repetidos: 0 };
  const owned = { ...missing, obtenido: true, repetidos: 1 };
  const many = { ...missing, obtenido: true, repetidos: 3 };

  assert.match(renderStickerCard(missing), /aria-pressed="false"/);
  assert.match(renderStickerCard(owned), /aria-pressed="true"/);

  withLang("es", () => {
    assert.equal(stickerLabel(missing), `MEX2, ${missing.nombre}: te falta`);
    assert.equal(stickerLabel(owned), `MEX2, ${missing.nombre}: pegado, 1 repetido`);
    assert.equal(stickerLabel(many), `MEX2, ${missing.nombre}: pegado, 3 repetidos`);
  });
  withLang("en", () => {
    assert.equal(stickerLabel(owned), `MEX2, ${missing.nombre}: pasted, 1 duplicate`);
    assert.equal(stickerLabel(many), `MEX2, ${missing.nombre}: pasted, 3 duplicates`);
    const badge = STICKERS.find((s) => s.id === "MEX1");
    assert.match(stickerLabel({ ...badge, obtenido: false, repetidos: 0 }), /^MEX1, Badge: missing$/);
  });
});

test("las sedes con nombre en espanol se traducen en ingles", () => {
  const venues = [
    { city: "Ciudad de México", cityEn: "Mexico City", country: "MEX" },
    { city: "Toronto", country: "CAN" },
  ];
  assert.deepEqual(localizeVenues(venues, "en").map((v) => v.city), ["Mexico City", "Toronto"]);
  assert.deepEqual(localizeVenues(venues, "es").map((v) => v.city), ["Ciudad de México", "Toronto"]);
});

test("ningun texto de la interfaz usa puntos medios ni barras como separador", () => {
  for (const [lang, strings] of Object.entries(TRANSLATIONS)) {
    for (const [key, value] of Object.entries(strings)) {
      assert.doesNotMatch(String(value), /\u00b7|\u2022| \| /, `${lang}.${key}: "${value}"`);
    }
  }
});

test("si la carga del album falla, el indicador lo dice y ofrece reintentar", () => {
  const base = { runtimeAvailable: true, cloudUnavailable: false, isSyncing: false, signedIn: true, syncError: true };
  assert.deepEqual(syncIndicator({ ...base, loadError: true }), { key: "status.load_error", state: "error" });
  // Mientras se reintenta se ve "Sincronizando", no el error.
  assert.deepEqual(syncIndicator({ ...base, loadError: true, isSyncing: true }), { key: "syncing", state: "syncing" });
  // Un guardado fallido sin error de carga sigue siendo un error de sincronizacion.
  assert.deepEqual(syncIndicator(base), { key: "status.sync_error", state: "error" });
  for (const lang of ["es", "en"]) {
    withLang(lang, () => {
      for (const key of ["status.load_error", "sync_retry", "banner.load_error", "toast.load_locked"]) {
        assert.notEqual(t(key), key, `${lang}: falta ${key}`);
      }
    });
  }
});

test("las lineas del PDF se leen como frase", () => {
  const mex = { numero: "MEX3", nombre: "Edson Alvarez", pais: "Mexico", grupo: "A", repetidos: 2 };
  const coke = { numero: "CC6", nombre: "Virgil van Dijk", pais: "Coca-Cola", grupo: "Coca-Cola", repetidos: 1 };
  withLang("es", () => {
    assert.equal(pdfLine(mex, "faltantes"), "MEX3 Edson Alvarez (Mexico, grupo A)");
    assert.equal(pdfLine(mex, "repetidos"), "MEX3 Edson Alvarez (Mexico, grupo A), 2 repetidos");
    assert.equal(pdfLine(coke, "repetidos"), "CC6 Virgil van Dijk (Coca-Cola), 1 repetido");
  });
  withLang("en", () => {
    assert.equal(pdfLine(mex, "repetidos"), "MEX3 Edson Alvarez (Mexico, group A), 2 duplicates");
  });
});

test("con la carga fallida no se genera un PDF que diga que falta todo", async () => {
  const previousSession = state.session;
  const previousLoadError = state.loadError;
  state.session = { user: { id: "u1", email: "fan@example.com" } };
  state.loadError = true;
  const messages = [];
  let loaded = false;
  try {
    const ok = await exportPdf("faltantes", {
      loadLib: async () => { loaded = true; return {}; },
      notify: (message) => messages.push(message),
    });
    assert.equal(ok, false);
    assert.equal(loaded, false);
    assert.deepEqual(messages, [t("toast.load_locked")]);
  } finally {
    state.session = previousSession;
    state.loadError = previousLoadError;
  }
});

test("con la carga fallida no se puede reiniciar el progreso, con el mismo aviso", async () => {
  const previous = { session: state.session, supabase: state.supabase, loadError: state.loadError };
  let deleted = false;
  state.session = { user: { id: "u1", email: "fan@example.com" } };
  state.supabase = { from: () => { deleted = true; throw new Error("no debe llamarse"); } };
  state.loadError = true;
  const messages = [];
  let asked = false;
  try {
    const ok = await resetAlbum({
      confirm: () => { asked = true; return true; },
      notify: (message) => messages.push(message),
    });
    assert.equal(ok, false);
    assert.equal(asked, false, "no se pregunta si se va a bloquear igual");
    assert.equal(deleted, false);
    assert.deepEqual(messages, [t("toast.load_locked")]);
  } finally {
    Object.assign(state, previous);
  }
});

test("el aviso rojo de arriba trae su propio Reintentar", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const banner = html.match(/<div id="read-only-banner"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(banner, "falta el aviso de arriba");
  assert.match(banner[1], /<button id="banner-retry"[^>]*data-retry-load/);
  // El de la contraportada sigue y usa el mismo manejador.
  assert.match(html, /<button id="sync-retry"[^>]*data-retry-load/);
  // Los textos ya no mandan al final de la página.
  for (const lang of ["es", "en"]) {
    withLang(lang, () => {
      for (const key of ["banner.load_error", "toast.load_locked"]) {
        assert.doesNotMatch(t(key), /final de la página|bottom of the page/, `${lang}.${key}`);
      }
    });
  }
});

test("el selector de idioma ofrece el otro idioma con una frase, sin flechas", () => {
  assert.deepEqual(languageSwitch("es"), { lang: "en", short: "EN", label: "Switch to English" });
  assert.deepEqual(languageSwitch("en"), { lang: "es", short: "ES", label: "Cambiar a español" });
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const button = html.match(/<button id="lang-toggle"[\s\S]*?<\/button>/);
  assert.ok(button, "falta el boton de idioma de la contraportada");
  for (const text of [languageSwitch("es").label, languageSwitch("en").label, button[0]]) {
    assert.doesNotMatch(text, /\u2192|\u2190|\u21c4|->/);
  }
});

test("la nube que no responde y la carga fallida cuentan como el mismo fallo de carga", () => {
  const base = { runtimeAvailable: true, cloudUnavailable: false, signedIn: true, loadError: false };
  assert.equal(albumLoadFailed(base), false);
  // "No pudimos cargar tu album"
  assert.equal(albumLoadFailed({ ...base, loadError: true }), true);
  // "La nube no responde": sin SDK no hay sesion, pero tambien es un fallo de carga.
  assert.equal(albumLoadFailed({ ...base, signedIn: false, cloudUnavailable: true }), true);
  // Sin sesion y con la nube bien no hay nada que reintentar.
  assert.equal(albumLoadFailed({ ...base, signedIn: false }), false);
  // Un guardado fallido no es un fallo de carga.
  assert.equal(albumLoadFailed({ ...base, loadError: false }), false);
  // Abierta como file:// no hay nube que reintentar.
  assert.equal(albumLoadFailed({ ...base, runtimeAvailable: false, cloudUnavailable: true }), false);
  // Los dos estados del indicador son los que ofrecen reintentar.
  assert.equal(syncIndicator({ ...base, signedIn: false, cloudUnavailable: true, isSyncing: false, syncError: false }).key, "status.cloud_unavailable");
  assert.equal(syncIndicator({ ...base, loadError: true, isSyncing: false, syncError: true }).key, "status.load_error");
});

test("Inicio y Estadisticas ensenan el aviso rojo solo cuando falla la carga", () => {
  for (const section of ["inicio", "stats"]) {
    assert.equal(bannerVisible(section, false), false, `${section} sin fallo`);
    assert.equal(bannerVisible(section, true), true, `${section} con fallo`);
  }
  // En las secciones del album el aviso se ve siempre, como antes.
  for (const section of ["todos", "faltantes", "repetidos", "coca-cola"]) {
    assert.equal(bannerVisible(section, false), true, section);
  }
});

test("reintentar sigue el mismo camino en los dos fallos: conectar y luego cargar", async () => {
  const previous = { cloudUnavailable: state.cloudUnavailable, loadError: state.loadError, isSyncing: state.isSyncing };
  try {
    for (const failure of [{ cloudUnavailable: true, loadError: false }, { cloudUnavailable: false, loadError: true }]) {
      Object.assign(state, failure, { isSyncing: false });
      const calls = [];
      const ok = await retryAlbumLoad({
        connect: async () => { calls.push("connect"); },
        load: async () => { calls.push("load"); },
      });
      assert.equal(ok, true);
      assert.deepEqual(calls, ["connect", "load"], JSON.stringify(failure));
    }
  } finally {
    Object.assign(state, previous);
  }
});

test("un segundo Reintentar mientras el primero sigue no lanza otra carga", async () => {
  const previous = { isSyncing: state.isSyncing };
  state.isSyncing = false;
  let release;
  let loads = 0;
  try {
    const first = retryAlbumLoad({
      connect: () => new Promise((resolve) => { release = resolve; }),
      load: async () => { loads += 1; },
    });
    assert.equal(await retryAlbumLoad({ connect: async () => {}, load: async () => { loads += 1; } }), false);
    release();
    assert.equal(await first, true);
    assert.equal(loads, 1);
    // Si el intento falla, el boton queda listo para otro.
    assert.equal(await retryAlbumLoad({ connect: async () => { throw new Error("offline"); }, load: async () => {} }), false);
    assert.equal(await retryAlbumLoad({ connect: async () => {}, load: async () => { loads += 1; } }), true);
    assert.equal(loads, 2);
    // Mientras ya se sincroniza, no se duplica la peticion.
    state.isSyncing = true;
    assert.equal(await retryAlbumLoad({ connect: async () => {}, load: async () => { loads += 1; } }), false);
    assert.equal(loads, 2);
  } finally {
    Object.assign(state, previous);
  }
});

test("el aviso rojo de carga fallida se anuncia con role=alert y los demas avisos no", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const banner = html.match(/<div id="read-only-banner"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(banner, "falta el aviso de arriba");
  // La region de alerta existe vacia desde el principio, asi el lector la anuncia al llenarse.
  assert.match(banner[1], /<span id="banner-alert" role="alert"><\/span>/);
  // El texto de los avisos normales no es una region viva.
  assert.match(banner[1], /<span id="banner-text"><\/span>/);
  assert.doesNotMatch(banner[0].match(/<div[^>]*>/)[0], /role=|aria-live/);

  const failure = withLang("es", () => t("banner.load_error"));
  assert.deepEqual(bannerSlots(failure, { retry: true }), { text: "", alert: failure });
  const notSigned = withLang("es", () => t("banner.not_signed_in"));
  assert.deepEqual(bannerSlots(notSigned), { text: notSigned, alert: "" });
  assert.deepEqual(bannerSlots("", { retry: true }), { text: "", alert: "" });
  assert.deepEqual(bannerSlots(""), { text: "", alert: "" });
});

test("con la carga fallida el indicador de abajo calla para no repetir el aviso", () => {
  const base = { runtimeAvailable: true, cloudUnavailable: false, isSyncing: false, signedIn: true, syncError: false, loadError: false };
  // "No pudimos cargar tu album" y "La nube no responde": el aviso rojo ya lo dice.
  for (const failed of [{ ...base, syncError: true, loadError: true }, { ...base, cloudUnavailable: true, signedIn: false }]) {
    const indicator = syncIndicator(failed);
    assert.equal(indicator.state, "error");
    assert.equal(syncStatusLive(indicator.state, albumLoadFailed(failed)), "off");
  }
  // Mientras se reintenta, "Sincronizando" si se anuncia.
  const retrying = { ...base, isSyncing: true, loadError: true };
  assert.equal(syncStatusLive(syncIndicator(retrying).state, albumLoadFailed(retrying)), "polite");
  // Sincronizado y error al guardar (sin fallo de carga) siguen anunciandose.
  assert.equal(syncStatusLive(syncIndicator(base).state, albumLoadFailed(base)), "polite");
  const saveError = { ...base, syncError: true };
  assert.equal(syncStatusLive(syncIndicator(saveError).state, albumLoadFailed(saveError)), "polite");
  const signedOut = { ...base, signedIn: false };
  assert.equal(syncStatusLive(syncIndicator(signedOut).state, albumLoadFailed(signedOut)), "polite");
});

test("con la nube caida el inicio de sesion manda a Reintentar, no a recargar", () => {
  const expected = { es: "Reintentar", en: "Try again" };
  for (const lang of ["es", "en"]) {
    withLang(lang, () => {
      const message = t("auth.error.cloud_unavailable");
      assert.doesNotMatch(message, /recarga|reload/i, lang);
      // Nombra el mismo boton que ensena la pagina en ese idioma.
      assert.ok(message.includes(t("sync_retry")), lang);
      assert.equal(t("sync_retry"), expected[lang]);
    });
  }
});

test("un Reintentar que vuelve a fallar vacia el role=alert y lo llena otra vez", () => {
  for (const lang of ["es", "en"]) {
    withLang(lang, () => {
      const failure = t("banner.load_error");
      const pending = t("syncing");
      const before = bannerSlots(failure, { retry: true });
      const during = bannerSlots(failure, { retry: true, pending });
      const after = bannerSlots(failure, { retry: true });
      // Antes: el fallo esta en la region de alerta.
      assert.deepEqual(before, { text: "", alert: failure }, lang);
      // Durante el intento se ve "Sincronizando..." y la alerta queda vacia...
      assert.deepEqual(during, { text: pending, alert: "" }, lang);
      // ...asi, si falla otra vez, la alerta se llena de nuevo y el lector la anuncia.
      assert.equal(after.alert, failure, lang);
      assert.notEqual(during.alert, after.alert, lang);
      // El texto de espera no lleva puntos medios.
      assert.doesNotMatch(pending, /\u00b7/, lang);
    });
  }
  // Los avisos sin "Reintentar" y el aviso vacio no cambian con el intento en marcha.
  const notSigned = withLang("es", () => t("banner.not_signed_in"));
  assert.deepEqual(bannerSlots(notSigned, { pending: "x" }), { text: notSigned, alert: "" });
  assert.deepEqual(bannerSlots("", { retry: true, pending: "x" }), { text: "", alert: "" });
});

test("un Reintentar fallido deja ver Sincronizando un momento minimo", () => {
  assert.equal(RETRY_FEEDBACK_MS, 700);
  // Sin conexion falla al instante: se espera el tiempo completo.
  assert.equal(retryFeedbackDelay(0), RETRY_FEEDBACK_MS);
  assert.equal(retryFeedbackDelay(200), RETRY_FEEDBACK_MS - 200);
  // Si el intento ya tardo lo suficiente, no se anade espera.
  assert.equal(retryFeedbackDelay(RETRY_FEEDBACK_MS), 0);
  assert.equal(retryFeedbackDelay(5000), 0);
  // Valores raros no alargan la espera por encima del minimo.
  assert.equal(retryFeedbackDelay(-50), RETRY_FEEDBACK_MS);
  assert.equal(retryFeedbackDelay(undefined), RETRY_FEEDBACK_MS);
});

test("el aviso de nube caida del inicio de sesion usa una clave auth.error con el mismo texto", () => {
  const expected = {
    es: "No pudimos conectar con la nube. Revisa tu conexión, cierra esta ventana y usa Reintentar en el aviso de arriba.",
    en: "Could not reach the cloud. Check your connection, close this window and use Try again in the notice above.",
  };
  for (const lang of ["es", "en"]) {
    assert.equal(TRANSLATIONS[lang]["auth.error.cloud_unavailable"], expected[lang], lang);
    assert.equal(TRANSLATIONS[lang]["toast.cloud_unavailable"], undefined, lang);
  }
  const source = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.doesNotMatch(source, /toast\.cloud_unavailable/);
  // Se usa en el envio del formulario y en el boton de Google del mismo formulario.
  assert.equal(source.match(/t\(state\.cloudUnavailable \? "auth\.error\.cloud_unavailable"/g)?.length, 2);
});
