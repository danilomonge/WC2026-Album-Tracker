import { GROUPS, SELECTIONS, STICKERS } from "./data.js";
import { artSprite, flag, icon, inkOn, stickerArt, tilt } from "./album-art.js";
import { homeMarkup, mountHome, unmountHome } from "./home-album.js";

const STORAGE_KEYS = {
  config: "panini-supabase-config",
  view: "panini-ui-view",
};

const DEFAULT_SUPABASE_CONFIG = {
  url: "https://aeavyxfybxiqrfjrriqe.supabase.co",
  anonKey: "sb_publishable_6J5tU2ZuqOR8ONsLyYYc_g_EzbB_Bh8",
};

const SECTION_LABELS = {
  inicio: "Inicio",
  all: "Todos los cromos",
  repetidos: "Mis repetidos",
  faltantes: "Me faltan",
  especiales: "Especiales",
  "coca-cola": "Coca-Cola",
  stats: "Estadísticas",
};

const FILTER_LABELS = {
  todos: "Todos",
  obtenidos: "Obtenidos",
  repetidos: "Repetidos",
  faltantes: "Faltantes",
  especiales: "Especiales",
  "coca-cola": "Coca-Cola",
  escudos: "Escudos",
  "team-photos": "Team Photos",
  logos: "Logos",
};

// ─── i18n ────────────────────────────────────────────────────────────────────
export const TRANSLATIONS = {
  es: {
    // Sections
    inicio:"Inicio", all:"Todos los cromos", repetidos:"Mis repetidos",
    faltantes:"Me faltan", especiales:"Especiales", "coca-cola":"Coca-Cola", stats:"Estadísticas",
    "short.inicio":"Inicio","short.all":"Álbum","short.repetidos":"Repetidos",
    "short.faltantes":"Faltan","short.especiales":"Especiales","short.coca-cola":"Coca","short.stats":"Stats",
    // Filters
    "filter.todos":"Todos","filter.obtenidos":"Obtenidos","filter.repetidos":"Repetidos",
    "filter.faltantes":"Faltantes","filter.especiales":"Especiales","filter.coca-cola":"Coca-Cola",
    "filter.escudos":"Escudos","filter.estadios":"Estadios","filter.team-photos":"Fotos de equipo","filter.logos":"FWC",
    // Controls
    group_by:"Agrupar por", group:"Grupo", selection:"Selección", page:"Página",
    all_groups:"Todos los grupos", group_letter:"Grupo", all_selections:"Todas las selecciones",
    all_pages:"Todas las páginas", page_abbr:"Pág.", page_full:"Página",
    // Status / auth
    syncing:"Sincronizando…", synced:"Sincronizado", read_only:"Solo lectura", sign_in:"Iniciar sesión",
    "status.signed_out":"Inicia sesión para guardar tu álbum", "status.cloud_unavailable":"La nube no responde, por ahora solo puedes mirar",
    "status.sync_error":"No se guardó el último cambio, vuelve a intentarlo",
    "status.load_error":"No pudimos cargar tu álbum", sync_retry:"Reintentar",
    "banner.load_error":"No pudimos cargar tu álbum. Para no perder nada, no se puede marcar ni borrar nada hasta que cargue.",
    search_placeholder:"Buscar país, jugador, número…",
    "banner.file_protocol":"Abre la app desde un servidor (http://localhost o GitHub Pages) para iniciar sesión.",
    "banner.not_signed_in":"Modo lectura. Inicia sesión para marcar cromos, generar PDFs y sincronizar tu progreso entre dispositivos.",
    // Sidebar stats
    obtained:"Obtenidos", missing:"Faltantes", duplicates:"Repetidos",
    yet_to_paste:"aún por pegar", available_for_trade:"disponibles para cambio", pct_of_album:"% del álbum",
    global_progress:"Progreso global", sticker_visible:"cromo a la vista", stickers_visible:"cromos a la vista", stickers_visible_short:"stickers visibles",
    // Sidebar actions
    actions:"Acciones", pdf_missing:"PDF de faltantes", pdf_duplicates:"PDF de repetidos",
    sign_in_register:"Iniciar sesión / registro", reset_progress:"Reiniciar progreso",
    sync_note:"Tu progreso se sincroniza en la nube cuando inicias sesión.",
    disclaimer:"Proyecto independiente para coleccionistas. No está afiliado, patrocinado ni respaldado por Panini, FIFA o Coca-Cola; sus marcas pertenecen a sus dueños.",
    nav_label:"Secciones", index_label:"Índice por grupo", search_label:"Buscar", close:"Cerrar", sign_out:"Cerrar sesión",
    sort_and_filter:"Ordenar y acotar", tab_all:"Todo", clear_filters:"Quitar filtros", see_album:"Ver el álbum",
    "card.badge":"Escudo", "card.team_photo":"Foto de equipo", "card.missing":"te falta", "card.owned":"pegado", "card.dupes":"repetidos", "card.dupe":"repetido", "stats.sheet":"Los 992 huecos",
    "stats.sheet_desc":"Cada fila es una selección y cada cuadro, un cromo. Toca una fila para abrirla en el álbum.",
    "empty.none_duplicates":"Todavía no tienes repetidos","empty.none_duplicates_desc":"Cuando toques un cromo que ya está pegado, aparecerá aquí con la cantidad que te sobra.",
    "empty.all_done":"No te falta ninguno","empty.all_done_desc":"Todos los huecos están llenos.",
    language_label:"Idioma", language:"Idioma",
    // Stats view
    "stats.overview":"Panorama general","stats.completed":"Completado",
    "stats.by_category":"Por categoría","stats.team":"Selecciones",
    "stats.top_selections":"Selecciones con más progreso","stats.by_group":"Progreso por grupo",
    "stats.priority":"Pendientes prioritarios","stats.selections_100":"Selecciones al 100%",
    "stats.groups_100":"Grupos al 100%","stats.especiales_pending":"Especiales pendientes",
    "stats.coke_pending":"Coca-Cola pendientes","stats.lagging":"Selecciones más rezagadas",
    "stats.of":"de","stats.edition":"Alemania","stats.edition_label":"Versión",
    // Empty state
    "empty.title":"No hay stickers para esta vista",
    "empty.desc":"Prueba con otro filtro, cambia la agrupación o limpia la búsqueda.",
    // Auth
    "auth.account":"Cuenta","auth.title.login":"Iniciar sesión","auth.title.register":"Crear cuenta",
    "auth.google":"Continuar con Google","auth.or_email":"o con email",
    "auth.error.provider_disabled":"Este método de acceso no está habilitado.",
    "auth.email":"Email","auth.password":"Contraseña",
    "auth.forgot_password":"¿Olvidaste tu contraseña?",
    "auth.submit.login":"Entrar","auth.submit.register":"Registrarme","auth.submit.reset":"Enviar enlace",
    "auth.toggle.to_register":"¿No tienes cuenta? Regístrate",
    "auth.toggle.to_login":"¿Ya tienes cuenta? Inicia sesión",
    "auth.toggle.back_to_login":"← Volver a iniciar sesión",
    "auth.title.reset":"Restablecer contraseña",
    "auth.reset_hint":"Ingresa tu email y te enviaremos un enlace para crear una nueva contraseña.",
    "auth.title.update":"Nueva contraseña",
    "auth.submit.update":"Guardar contraseña",
    "auth.update_hint":"Elige una nueva contraseña para tu cuenta.",
    "auth.confirm_password":"Confirmar contraseña",
    "toast.password_updated":"Contraseña actualizada correctamente.",
    "card.correct":"Corregir cromo",
    "toast.password_update_error":"No se pudo actualizar la contraseña.",
    "toast.reset_email_sent":"Si existe una cuenta con ese email, recibirás un enlace en tu bandeja de entrada.",
    "toast.reset_email_error":"No pudimos enviar el correo. Verifica el email e inténtalo de nuevo.",
    "auth.error.already_registered":"Este email ya está registrado. Inicia sesión o restablece tu contraseña.",
    "auth.error.invalid_credentials":"Email o contraseña incorrectos.",
    "auth.error.email_not_confirmed":"Debes confirmar tu email antes de iniciar sesión. Revisa tu bandeja de entrada.",
    "auth.error.weak_password":"La contraseña debe tener al menos 6 caracteres.",
    "auth.error.rate_limit":"Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
    "auth.error.invalid_email":"El formato del email no es válido.",
    "auth.error.link_expired":"Este link ha expirado. Solicita uno nuevo desde el formulario.",
    "auth.error.password_mismatch":"Las contraseñas no coinciden.",
    "auth.error.network":"Error de conexión. Comprueba tu internet e inténtalo de nuevo.",
    "auth.error.cloud_unavailable":"No pudimos conectar con la nube. Revisa tu conexión, cierra esta ventana y usa Reintentar en el aviso de arriba.",
    "home.album_title":"Mi álbum",
    "home.obtained":"obtenidos",
    "home.stage.group":"Fase de grupos",
    "home.stage.group_desc":"12 grupos de 4 equipos y 72 partidos. Pasan los 2 primeros de cada grupo y los 8 mejores terceros.",
    "home.stage.r32":"Ronda de 32","home.stage.r32_desc":"32 equipos. Es la primera vez que el Mundial tiene esta ronda.",
    "home.stage.r16":"Octavos de final","home.stage.r16_desc":"16 equipos",
    "home.stage.qf":"Cuartos de final","home.stage.qf_desc":"8 equipos",
    "home.stage.sf":"Semifinales","home.stage.sf_desc":"4 equipos",
    "home.stage.final":"Final","home.stage.final_desc":"MetLife Stadium, East Rutherford (NJ), 19 de julio de 2026",
    // Toasts / confirms
    "confirm.reset":"¿Seguro que quieres borrar todo tu progreso sincronizado?",
    "toast.sync_error":"No pudimos sincronizar tu progreso. Intenta de nuevo en unos segundos.",
    "toast.load_locked":"Tu álbum aún no ha cargado, así que este cambio no se guardaría. Usa Reintentar en el aviso de arriba.",
    "toast.sign_in_required":"Inicia sesión para guardar tu progreso.",
    "toast.invalid_sticker":"El identificador del sticker no es válido.",
    "toast.save_error":"No se pudo guardar tu cambio. Intenta de nuevo.",
    "toast.file_protocol":"La edición de stickers requiere abrir la app desde localhost o GitHub Pages.",
    "toast.not_found":"No encontramos ese sticker en el catálogo.",
    "toast.reset_success":"Álbum reiniciado.","toast.reset_error":"No se pudo reiniciar el álbum.",
    "toast.no_stickers":"No hay stickers para exportar.",
    "toast.pdf_error":"No se pudo generar el PDF. Revisa tu conexión e inténtalo de nuevo.",
    "toast.reset_session":"Necesitas una sesión activa para reiniciar el álbum.",
    "toast.account_created":"Cuenta creada. Revisa tu correo si te pide confirmar.",
    "toast.signed_in":"Sesión iniciada.","toast.connected_as":"Conectado como","toast.init_error":"No pudimos inicializar la aplicación.",
    "toast.use_server":"Usa localhost o GitHub Pages para iniciar sesión.",
    "toast.login_server":"El login requiere abrir la app desde localhost o GitHub Pages.",
    "toast.export_server":"La exportación autenticada requiere localhost o GitHub Pages.",
    "pdf.missing_title":"Mis faltantes del Panini 2026","pdf.duplicates_title":"Mis repetidos del Panini 2026",
    "pdf.user":"Usuario","pdf.generated":"Generado","pdf.filename_missing":"panini-faltantes-germany.pdf",
    "pdf.filename_duplicates":"panini-repetidos-germany.pdf",
  },
  en: {
    inicio:"Home", all:"All stickers", repetidos:"My duplicates",
    faltantes:"Missing", especiales:"Specials", "coca-cola":"Coca-Cola", stats:"Statistics",
    "short.inicio":"Home","short.all":"Album","short.repetidos":"Dupes",
    "short.faltantes":"Missing","short.especiales":"Specials","short.coca-cola":"Coke","short.stats":"Stats",
    "filter.todos":"All","filter.obtenidos":"Collected","filter.repetidos":"Duplicates",
    "filter.faltantes":"Missing","filter.especiales":"Specials","filter.coca-cola":"Coca-Cola",
    "filter.escudos":"Shields","filter.estadios":"Stadiums","filter.team-photos":"Team Photos","filter.logos":"FWC",
    group_by:"Group by", group:"Group", selection:"Selection", page:"Page",
    all_groups:"All groups", group_letter:"Group", all_selections:"All selections",
    all_pages:"All pages", page_abbr:"Pg.", page_full:"Page",
    syncing:"Syncing…", synced:"Synced", read_only:"Read only", sign_in:"Sign in",
    "status.signed_out":"Sign in to save your album", "status.cloud_unavailable":"The cloud is not responding, view only for now",
    "status.sync_error":"Your last change was not saved, please try again",
    "status.load_error":"We couldn't load your album", sync_retry:"Try again",
    "banner.load_error":"We couldn't load your album. To keep your progress safe, nothing can be marked or deleted until it loads.",
    search_placeholder:"Search country, player, number…",
    "banner.file_protocol":"Open the app from a server (http://localhost or GitHub Pages) to sign in.",
    "banner.not_signed_in":"Read-only mode. Sign in to mark stickers, generate PDFs and sync your progress.",
    obtained:"Collected", missing:"Missing", duplicates:"Duplicates",
    yet_to_paste:"still to paste", available_for_trade:"available for trade", pct_of_album:"% of album",
    global_progress:"Global progress", sticker_visible:"sticker in view", stickers_visible:"stickers in view", stickers_visible_short:"stickers visible",
    actions:"Actions", pdf_missing:"PDF of missing", pdf_duplicates:"PDF of duplicates",
    sign_in_register:"Sign in / Register", reset_progress:"Reset progress",
    sync_note:"Your progress syncs to the cloud when you sign in.",
    disclaimer:"Independent project for collectors. Not affiliated with, sponsored by or endorsed by Panini, FIFA or Coca-Cola; their trademarks belong to their owners.",
    nav_label:"Sections", index_label:"Index by group", search_label:"Search", close:"Close", sign_out:"Sign out",
    sort_and_filter:"Sort and narrow down", tab_all:"All", clear_filters:"Clear filters", see_album:"See the album",
    "card.badge":"Badge", "card.team_photo":"Team photo", "card.missing":"missing", "card.owned":"pasted", "card.dupes":"duplicates", "card.dupe":"duplicate", "stats.sheet":"All 992 slots",
    "stats.sheet_desc":"Each row is a team and each square a sticker. Tap a row to open it in the album.",
    "empty.none_duplicates":"No duplicates yet","empty.none_duplicates_desc":"Tap a sticker you have already pasted and it will show up here with your spare count.",
    "empty.all_done":"Nothing missing","empty.all_done_desc":"Every slot is filled.",
    language_label:"Language", language:"Language",
    "stats.overview":"Overview","stats.completed":"Completed",
    "stats.by_category":"By category","stats.team":"Selections",
    "stats.top_selections":"Top selections by progress","stats.by_group":"Progress by group",
    "stats.priority":"Priority pending","stats.selections_100":"Selections at 100%",
    "stats.groups_100":"Groups at 100%","stats.especiales_pending":"Specials pending",
    "stats.coke_pending":"Coca-Cola pending","stats.lagging":"Most lagging selections",
    "stats.of":"of","stats.edition":"Germany","stats.edition_label":"Version",
    "empty.title":"No stickers for this view",
    "empty.desc":"Try a different filter, change the grouping, or clear the search.",
    "auth.account":"Account","auth.title.login":"Sign in","auth.title.register":"Create account",
    "auth.google":"Continue with Google","auth.or_email":"or with email",
    "auth.error.provider_disabled":"This sign-in method is not enabled.",
    "auth.email":"Email","auth.password":"Password",
    "auth.forgot_password":"Forgot your password?",
    "auth.submit.login":"Sign in","auth.submit.register":"Register","auth.submit.reset":"Send link",
    "auth.toggle.to_register":"Don't have an account? Register",
    "auth.toggle.to_login":"Already have an account? Sign in",
    "auth.toggle.back_to_login":"← Back to sign in",
    "auth.title.reset":"Reset password",
    "auth.reset_hint":"Enter your email and we'll send you a link to create a new password.",
    "auth.title.update":"New password",
    "auth.submit.update":"Save password",
    "auth.update_hint":"Choose a new password for your account.",
    "auth.confirm_password":"Confirm password",
    "toast.password_updated":"Password updated successfully.",
    "card.correct":"Correct sticker",
    "toast.password_update_error":"Could not update password.",
    "toast.reset_email_sent":"If an account exists with that email, you'll receive a reset link in your inbox.",
    "toast.reset_email_error":"Could not send the email. Check the address and try again.",
    "auth.error.already_registered":"This email is already registered. Sign in or reset your password.",
    "auth.error.invalid_credentials":"Incorrect email or password.",
    "auth.error.email_not_confirmed":"Please confirm your email before signing in. Check your inbox.",
    "auth.error.weak_password":"Password must be at least 6 characters.",
    "auth.error.rate_limit":"Too many attempts. Please wait a few minutes and try again.",
    "auth.error.invalid_email":"The email format is not valid.",
    "auth.error.link_expired":"This link has expired. Please request a new one from the form.",
    "auth.error.password_mismatch":"Passwords do not match.",
    "auth.error.network":"Connection error. Check your internet and try again.",
    "auth.error.cloud_unavailable":"Could not reach the cloud. Check your connection, close this window and use Try again in the notice above.",
    "home.album_title":"My album",
    "home.obtained":"collected",
    "home.stage.group":"Group stage",
    "home.stage.group_desc":"12 groups of 4 teams and 72 matches. The top 2 of each group and the 8 best third-placed teams advance.",
    "home.stage.r32":"Round of 32","home.stage.r32_desc":"32 teams. The first World Cup to have this round.",
    "home.stage.r16":"Round of 16","home.stage.r16_desc":"16 teams",
    "home.stage.qf":"Quarter-finals","home.stage.qf_desc":"8 teams",
    "home.stage.sf":"Semi-finals","home.stage.sf_desc":"4 teams",
    "home.stage.final":"Final","home.stage.final_desc":"MetLife Stadium, East Rutherford (NJ), 19 July 2026",
    "confirm.reset":"Are you sure you want to delete all your synced progress?",
    "toast.sync_error":"Could not sync your progress. Please try again in a few seconds.",
    "toast.load_locked":"Your album hasn't loaded yet, so this change wouldn't be saved. Use Try again in the notice above.",
    "toast.sign_in_required":"Sign in to save your progress.",
    "toast.invalid_sticker":"The sticker ID is not valid.",
    "toast.save_error":"Could not save your change. Please try again.",
    "toast.file_protocol":"Sticker editing requires opening the app from localhost or GitHub Pages.",
    "toast.not_found":"That sticker was not found in the catalog.",
    "toast.reset_success":"Album reset.","toast.reset_error":"Could not reset the album.",
    "toast.no_stickers":"No stickers to export.",
    "toast.pdf_error":"Could not create the PDF. Check your connection and try again.",
    "toast.reset_session":"You need an active session to reset the album.",
    "toast.account_created":"Account created. Check your email if asked to confirm.",
    "toast.signed_in":"Signed in.","toast.connected_as":"Signed in as","toast.init_error":"Could not initialize the application.",
    "toast.use_server":"Use localhost or GitHub Pages to sign in.",
    "toast.login_server":"Login requires opening the app from localhost or GitHub Pages.",
    "toast.export_server":"Authenticated export requires localhost or GitHub Pages.",
    "pdf.missing_title":"My missing Panini 2026 stickers","pdf.duplicates_title":"My Panini 2026 duplicates",
    "pdf.user":"User","pdf.generated":"Generated","pdf.filename_missing":"panini-missing-germany.pdf",
    "pdf.filename_duplicates":"panini-duplicates-germany.pdf",
  },
};

export function t(key) {
  return (TRANSLATIONS[state?.lang ?? "es"] ?? TRANSLATIONS.es)[key] ?? TRANSLATIONS.es[key] ?? key;
}

const COUNTRY_NAMES_ES = {
  MEX:"México", RSA:"Sudáfrica", KOR:"Corea del Sur", CZE:"República Checa",
  CAN:"Canadá", BIH:"Bosnia-Herzegovina", QAT:"Catar", SUI:"Suiza",
  BRA:"Brasil", MAR:"Marruecos", HAI:"Haití", SCO:"Escocia",
  USA:"EE.UU.", PAR:"Paraguay", AUS:"Australia", TUR:"Türkiye",
  GER:"Alemania", CUW:"Curazao", CIV:"Costa de Marfil", ECU:"Ecuador",
  NED:"Países Bajos", JPN:"Japón", SWE:"Suecia", TUN:"Túnez",
  BEL:"Bélgica", EGY:"Egipto", IRN:"Irán", NZL:"Nueva Zelanda",
  ESP:"España", CPV:"Cabo Verde", KSA:"Arabia Saudita", URU:"Uruguay",
  FRA:"Francia", SEN:"Senegal", IRQ:"Irak", NOR:"Noruega",
  ARG:"Argentina", ALG:"Argelia", AUT:"Austria", JOR:"Jordania",
  POR:"Portugal", COD:"Rep. Dem. Congo", UZB:"Uzbekistán", COL:"Colombia",
  ENG:"Inglaterra", CRO:"Croacia", GHA:"Ghana", PAN:"Panamá",
};

const COUNTRY_NAMES_EN = {
  MEX:"Mexico", RSA:"South Africa", KOR:"Korea Republic", CZE:"Czechia",
  CAN:"Canada", BIH:"Bosnia-Herzegovina", QAT:"Qatar", SUI:"Switzerland",
  BRA:"Brazil", MAR:"Morocco", HAI:"Haiti", SCO:"Scotland",
  USA:"USA", PAR:"Paraguay", AUS:"Australia", TUR:"Türkiye",
  GER:"Germany", CUW:"Curaçao", CIV:"Côte d'Ivoire", ECU:"Ecuador",
  NED:"Netherlands", JPN:"Japan", SWE:"Sweden", TUN:"Tunisia",
  BEL:"Belgium", EGY:"Egypt", IRN:"IR Iran", NZL:"New Zealand",
  ESP:"Spain", CPV:"Cabo Verde", KSA:"Saudi Arabia", URU:"Uruguay",
  FRA:"France", SEN:"Senegal", IRQ:"Iraq", NOR:"Norway",
  ARG:"Argentina", ALG:"Algeria", AUT:"Austria", JOR:"Jordan",
  POR:"Portugal", COD:"Congo DR", UZB:"Uzbekistan", COL:"Colombia",
  ENG:"England", CRO:"Croatia", GHA:"Ghana", PAN:"Panama",
};

function tCountry(code) {
  if (!code) return code;
  return (state?.lang === "en" ? COUNTRY_NAMES_EN : COUNTRY_NAMES_ES)[code] ?? code;
}

function applyStaticTranslations() {
  // Inputs with placeholder
  const qInput = document.querySelector("#query-input");
  if (qInput) qInput.placeholder = t("search_placeholder");
  const mobileQInput = document.querySelector("#mobile-query-input");
  if (mobileQInput) mobileQInput.placeholder = t("search_placeholder");
  // View mode select options
  const viewMode = document.querySelector("#view-mode");
  if (viewMode) {
    [...viewMode.options].forEach(opt => {
      if (opt.value === "group")     opt.text = t("group");
      if (opt.value === "selection") opt.text = t("selection");
      if (opt.value === "page")      opt.text = t("page");
    });
  }
  // Controls labels (first text-node children of label elements)
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = t(key);
    } else {
      // Update just the first text node (preserves child elements like <select>)
      const textNode = [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
      if (textNode) textNode.textContent = t(key) + " ";
      else el.textContent = t(key);
    }
  });
  // Auth modal dynamic labels — re-apply current mode translations
  if (document.querySelector("#auth-title")) switchAuthMode(state.authMode);
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nLabel));
    if (el.tagName === "BUTTON") el.title = t(el.dataset.i18nLabel);
  });
  // Los dos botones de idioma ofrecen el otro idioma, escrito en ese idioma.
  const other = languageSwitch(state.lang);
  document.querySelectorAll(".tool[data-lang-toggle]").forEach((el) => {
    el.innerHTML = `<span lang="${other.lang}">${other.short}</span>`;
    el.setAttribute("aria-label", other.label);
    el.title = other.label;
  });
  const langLabel = document.querySelector("#lang-label");
  if (langLabel) {
    langLabel.textContent = other.label;
    langLabel.lang = other.lang;
  }
}

/**
 * El idioma al que lleva el botón, con su nombre en ese mismo idioma, para que
 * quien no lee el actual encuentre el suyo: "Switch to English" desde español
 * y "Cambiar a español" desde inglés, sin flechas ni separadores.
 */
export function languageSwitch(lang) {
  return lang === "en"
    ? { lang: "es", short: "ES", label: "Cambiar a español" }
    : { lang: "en", short: "EN", label: "Switch to English" };
}

// ─────────────────────────────────────────────────────────────────────────────

const VALID_STICKER_IDS = new Set(STICKERS.map((sticker) => sticker.id));

export const state = {
  catalog: STICKERS,
  stickers: STICKERS,
  session: null,
  supabase: null,
  authMode: "login",
  section: "inicio",
  filter: "todos",
  query: "",
  viewMode: "group",
  selectedGroup: "all",
  selectedTeam: "all",
  selectedPage: "all",
  isSyncing: false,
  // true when the last load or save against Supabase failed; cleared on the next success.
  syncError: false,
  // true mientras falla la carga del álbum desde la nube: la vista muestra el
  // catálogo vacío, así que no se deja marcar cromos hasta que cargue.
  loadError: false,
  // true when the Supabase SDK could not be loaded (offline, blocked CDN).
  cloudUnavailable: false,
  // true mientras corre un "Reintentar" pedido por el usuario: el aviso rojo
  // dice "Sincronizando…" y vacía su role="alert", para volver a anunciar el
  // fallo si el intento termina mal.
  retryPending: false,
  config: loadConfig(),
  authSubscription: null,
  googleAuthEnabled: false,
  isRecovering: false,
  pendingLinkError: false,
  // Issue #8: wrap localStorage.getItem in try/catch — it throws in restricted
  // Safari private-browsing and certain iOS WebViews even when the global exists.
  lang: (() => { try { return localStorage.getItem("panini-lang") || "es"; } catch (_) { return "es"; } })(),
};

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function sanitizeDuplicates(value) {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0;
  }
  return Math.min(parsed, 99);
}

export function validateStickerId(stickerId) {
  return VALID_STICKER_IDS.has(String(stickerId || ""));
}

function isFileProtocol() {
  return typeof window !== "undefined" && window.location.protocol === "file:";
}

function isAuthRuntimeAvailable() {
  return !isFileProtocol();
}

export function parseAuthRedirectLocation(locationLike = {}) {
  const searchParams = new URLSearchParams(locationLike.search || "");
  const hashParams = new URLSearchParams(String(locationLike.hash || "").replace(/^#/, ""));
  const getParam = (key) => searchParams.get(key) || hashParams.get(key) || "";
  const type = getParam("type");

  return {
    type,
    tokenHash: getParam("token_hash"),
    hasImplicitSession: Boolean(getParam("access_token") && getParam("refresh_token")),
    error: getParam("error"),
    errorCode: getParam("error_code"),
    isRecovery: type === "recovery",
  };
}

export function isConfirmedRecoveryEvent(event, session, recoveryPending) {
  return event === "PASSWORD_RECOVERY" ||
    (recoveryPending && event !== "INITIAL_SESSION" && Boolean(session));
}

function clearAuthRedirectLocation() {
  if (typeof window === "undefined" || !window.history?.replaceState) {
    return;
  }

  const authKeys = [
    "access_token", "refresh_token", "expires_at", "expires_in", "provider_token",
    "token_type", "token_hash", "type", "code", "error", "error_code",
    "error_description",
  ];
  const cleanUrl = new URL(window.location.href);
  authKeys.forEach((key) => cleanUrl.searchParams.delete(key));

  const hashParams = new URLSearchParams(cleanUrl.hash.replace(/^#/, ""));
  authKeys.forEach((key) => hashParams.delete(key));
  const remainingHash = hashParams.toString();
  cleanUrl.hash = remainingHash ? `#${remainingHash}` : "";

  window.history.replaceState(
    null,
    document.title,
    `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`,
  );
}

export function validateSupabaseConfig(config) {
  if (!config.url || !config.anonKey) {
    return {
      valid: false,
      message: "Completa la URL del proyecto y la anon key.",
    };
  }

  try {
    const parsed = new URL(config.url);
    const validHost = /\.supabase\.co$/i.test(parsed.hostname);
    const validProtocol = parsed.protocol === "https:";
    if (!validProtocol || !validHost) {
      return {
        valid: false,
        message: "La URL debe ser HTTPS y terminar en .supabase.co.",
      };
    }
  } catch {
    return {
      valid: false,
      message: "La URL de Supabase no es válida.",
    };
  }

  if (!/^sb_(publishable|anon)_/i.test(config.anonKey)) {
    return {
      valid: false,
      message: "La anon key no tiene el formato esperado de Supabase.",
    };
  }

  return { valid: true, message: "" };
}

function loadConfig() {
  if (typeof window === "undefined") {
    return { ...DEFAULT_SUPABASE_CONFIG };
  }

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.config));
    if (saved && saved.url && saved.anonKey) {
      return saved;
    }
  } catch {
    // fall through to defaults
  }
  return { ...DEFAULT_SUPABASE_CONFIG };
}

function loadViewState() {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.view));
    if (saved) {
      state.section = "inicio";
      state.filter = saved.filter || state.filter;
      state.viewMode = saved.viewMode || state.viewMode;
      state.selectedGroup = saved.selectedGroup || state.selectedGroup;
      state.selectedTeam = saved.selectedTeam || state.selectedTeam;
      state.selectedPage = saved.selectedPage || state.selectedPage;
      // query is intentionally NOT restored — searches should not persist across page loads
    }
  } catch {
    return;
  }
}

function saveViewState() {
  if (typeof window === "undefined") {
    return;
  }

  // Issue #8: guard against localStorage being unavailable (private browsing,
  // quota exceeded, or security restrictions).
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.view,
      JSON.stringify({
        section: state.section,
        filter: state.filter,
        viewMode: state.viewMode,
        selectedGroup: state.selectedGroup,
        selectedTeam: state.selectedTeam,
        selectedPage: state.selectedPage,
        // query is intentionally excluded — searches should not persist across page loads
      }),
    );
  } catch (e) {
    console.warn("saveViewState: could not write to localStorage:", e);
  }
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function isSpecialSticker(sticker) {
  return [
    "Especial",
    "Escudo",
    "Team Photo",
    "Estadio",
    "Logo",
    "Mascota",
    "Trophy",
    "Host City",
    "Promocional",
    "Coca-Cola",
    "Coca-Cola especial",
  ].includes(sticker.tipo);
}

function isCocaColaSticker(sticker) {
  return sticker.tipo === "Coca-Cola" || sticker.categoriaEspecial === "Coca-Cola Germany";
}

export function applyStickerClick(sticker) {
  if (!sticker.obtenido) {
    return { ...sticker, obtenido: true, repetidos: 0 };
  }

  return {
    ...sticker,
    obtenido: true,
    repetidos: sanitizeDuplicates(sticker.repetidos + 1),
  };
}

export function applyStickerCorrection(sticker) {
  if (sticker.repetidos > 0) {
    return { ...sticker, repetidos: sticker.repetidos - 1 };
  }

  if (sticker.obtenido) {
    return { ...sticker, obtenido: false, repetidos: 0 };
  }

  return sticker;
}

export function mergeCatalogWithProgress(catalog, progressRows) {
  const progressMap = new Map(
    progressRows
      .filter((row) => validateStickerId(row.sticker_id))
      .map((row) => [
        row.sticker_id,
        {
          obtenido: Boolean(row.obtained) || sanitizeDuplicates(row.duplicates) > 0,
          repetidos: sanitizeDuplicates(row.duplicates),
        },
      ]),
  );

  return catalog.map((sticker) => ({
    ...sticker,
    ...(progressMap.get(sticker.id) || {
      obtenido: false,
      repetidos: 0,
    }),
  }));
}

export function filterStickers(stickers, options) {
  const {
    section = "all",
    filter = "todos",
    query = "",
    selectedGroup = "all",
    selectedTeam = "all",
    selectedPage = "all",
  } = options;

  const normalizedQuery = normalizeText(query);

  return stickers.filter((sticker) => {
    if (selectedGroup !== "all" && sticker.grupo !== selectedGroup) {
      return false;
    }

    if (selectedTeam !== "all" && sticker.pais !== selectedTeam) {
      return false;
    }

    if (selectedPage !== "all" && String(sticker.pagina) !== String(selectedPage)) {
      return false;
    }

    if (normalizedQuery) {
      const countryName = state?.lang === "es"
        ? (COUNTRY_NAMES_ES[sticker.equipoCodigo] || sticker.pais)
        : sticker.pais;

      const haystack = normalizeText(
        [
          countryName,
          sticker.grupo,
          sticker.nombre,
          sticker.numero,
          sticker.tipo,
          sticker.categoriaEspecial,
        ].join(" "),
      );

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    if (section === "repetidos" && sticker.repetidos <= 0) {
      return false;
    }

    if (section === "faltantes" && sticker.obtenido) {
      return false;
    }

    if (section === "especiales" && !isSpecialSticker(sticker)) {
      return false;
    }

    if (section === "coca-cola" && !isCocaColaSticker(sticker)) {
      return false;
    }

    switch (filter) {
      case "obtenidos":
        return sticker.obtenido;
      case "repetidos":
        return sticker.repetidos > 0;
      case "faltantes":
        return !sticker.obtenido;
      case "especiales":
        return isSpecialSticker(sticker);
      case "coca-cola":
        return isCocaColaSticker(sticker);
      case "escudos":
        return sticker.tipo === "Escudo";
      case "estadios":
        return sticker.tipo === "Estadio";
      case "team-photos":
        return sticker.tipo === "Team Photo";
      case "logos":
        return sticker.id.startsWith("FWC");
      default:
        return true;
    }
  });
}

export function computeStats(stickers) {
  const total = stickers.length;
  const obtenidos = stickers.filter((sticker) => sticker.obtenido).length;
  const faltantes = total - obtenidos;
  const repetidos = stickers.reduce((sum, sticker) => sum + sticker.repetidos, 0);
  const especiales = stickers.filter(isSpecialSticker);
  const cocaCola = stickers.filter(isCocaColaSticker);

  const byGroup = GROUPS.map((group) => {
    const groupStickers = stickers.filter((sticker) => sticker.grupo === group.letter);
    const collected = groupStickers.filter((sticker) => sticker.obtenido).length;

    return {
      label: `${t("group_letter")} ${group.letter}`,
      key: group.letter,
      total: groupStickers.length,
      obtenidos: collected,
      progress: groupStickers.length ? (collected / groupStickers.length) * 100 : 0,
      color: group.color,
    };
  });

  const bySelection = SELECTIONS.map((selection) => {
    const selectionStickers = stickers.filter((sticker) => sticker.pais === selection.country);
    const collected = selectionStickers.filter((sticker) => sticker.obtenido).length;

    return {
      label: tCountry(selection.code),
      key: selection.code,
      total: selectionStickers.length,
      obtenidos: collected,
      progress: selectionStickers.length
        ? (collected / selectionStickers.length) * 100
        : 0,
      group: selection.group,
      page: selection.page,
      color: selection.color,
    };
  });

  return {
    total,
    obtenidos,
    faltantes,
    repetidos,
    porcentaje: total ? (obtenidos / total) * 100 : 0,
    especiales: {
      total: especiales.length,
      obtenidos: especiales.filter((sticker) => sticker.obtenido).length,
      faltantes: especiales.filter((sticker) => !sticker.obtenido).length,
    },
    cocaCola: {
      total: cocaCola.length,
      obtenidos: cocaCola.filter((sticker) => sticker.obtenido).length,
      faltantes: cocaCola.filter((sticker) => !sticker.obtenido).length,
      repetidos: cocaCola.reduce((sum, sticker) => sum + sticker.repetidos, 0),
    },
    byGroup,
    bySelection,
  };
}

function sortStickers(stickers) {
  return [...stickers].sort((left, right) => {
    if (left.ordenGrupo !== right.ordenGrupo) {
      return left.ordenGrupo - right.ordenGrupo;
    }

    if (left.ordenPais !== right.ordenPais) {
      return left.ordenPais - right.ordenPais;
    }

    if (left.pagina !== right.pagina) {
      return left.pagina - right.pagina;
    }

    return String(left.numero).localeCompare(String(right.numero), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  });
}

function sectionName(sticker) {
  if (sticker.equipoCodigo === "FWC") return `${t("especiales")} FWC`;
  if (sticker.equipoCodigo === "CC") return "Coca-Cola Germany";
  return tCountry(sticker.equipoCodigo);
}

function groupStickers(stickers, mode) {
  const sorted = sortStickers(stickers);
  const groups = new Map();

  sorted.forEach((sticker) => {
    let key = sticker.grupo;
    let label = `${t("group_letter")} ${sticker.grupo}`;
    let accent = sticker.colorGrupo;

    if (mode === "selection") {
      key = sticker.pais;
      label = sectionName(sticker);
    } else if (mode === "page") {
      key = `page-${sticker.pagina}`;
      label = `${t("page_full")} ${sticker.pagina}`;
    }

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        label,
        accent,
        stickers: [],
      });
    }

    groups.get(key).stickers.push(sticker);
  });

  return [...groups.values()];
}

function getSelectionOptions(selectedGroup) {
  const allSelections =
    selectedGroup === "all"
      ? SELECTIONS
      : SELECTIONS.filter((selection) => selection.group === selectedGroup);
  return allSelections;
}

function getPageOptions() {
  const pages = new Set(STICKERS.map((sticker) => sticker.pagina));
  return [...pages].sort((left, right) => left - right);
}

/**
 * Dónde va el texto del aviso de arriba. Con la carga fallida (el aviso rojo con
 * "Reintentar") va en #banner-alert, que tiene role="alert" y lo anuncia el
 * lector de pantalla en cuanto aparece; los demás avisos van en #banner-text,
 * que no se anuncia solo. Uno de los dos queda siempre vacío.
 *
 * Mientras corre un "Reintentar" (pending con el texto "Sincronizando…"), el
 * aviso enseña ese texto en #banner-text y deja #banner-alert vacío. Si el
 * intento falla, el fallo vuelve a #banner-alert y el lector lo anuncia otra vez.
 */
export function bannerSlots(message, { retry = false, pending = "" } = {}) {
  const text = message || "";
  if (!retry || !text) return { text, alert: "" };
  return pending ? { text: pending, alert: "" } : { text: "", alert: text };
}

// El aviso de arriba; con la carga fallida lleva su propio "Reintentar" para
// que en el móvil no haya que bajar hasta el final de la página.
function setBannerMessage(message, tone = "muted", { retry = false } = {}) {
  const banner = document.querySelector("#read-only-banner");
  const text = banner.querySelector("#banner-text");
  const alert = banner.querySelector("#banner-alert");
  const retryButton = banner.querySelector("#banner-retry");
  const slots = bannerSlots(message, { retry, pending: state.retryPending ? t("syncing") : "" });
  banner.dataset.tone = tone;
  // Sin mensaje no se ve; el atributo hidden lo maneja renderApp según la sección.
  banner.dataset.empty = String(!message);
  // Solo se reescribe si cambia, para que el aviso rojo no se repita en cada render.
  if (text.textContent !== slots.text) text.textContent = slots.text;
  if (alert && alert.textContent !== slots.alert) alert.textContent = slots.alert;
  if (retryButton) retryButton.hidden = !(retry && message);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function openModal(modalId) {
  const el = document.querySelector(modalId);
  if (el) {
    el.removeAttribute("hidden");
    el.classList.remove("hidden");
    el.classList.add("flex");
  }
}

function closeModal(modalId) {
  const el = document.querySelector(modalId);
  if (el) {
    el.setAttribute("hidden", "hidden");
    el.classList.add("hidden");
    el.classList.remove("flex");
  }
}

function openAuthModal() {
  switchAuthMode("login");
  document.querySelector("#auth-email").value = "";
  document.querySelector("#auth-password").value = "";
  document.querySelector("#auth-password-confirm").value = "";
  clearAuthError();
  openAuthModal.trigger = document.activeElement;
  openModal("#auth-modal");
  document.querySelector("#auth-email").focus();
}

function closeAuthModal() {
  closeModal("#auth-modal");
  openAuthModal.trigger?.focus?.();
  switchAuthMode("login");
  document.querySelector("#auth-email").value = "";
  document.querySelector("#auth-password").value = "";
  document.querySelector("#auth-password-confirm").value = "";
}

async function loadAuthProviderAvailability() {
  try {
    const response = await Promise.race([
      fetch(`${state.config.url}/auth/v1/settings`, {
        headers: { apikey: state.config.anonKey },
      }),
      new Promise((_, reject) => {
        setTimeout(() => reject(new Error("auth settings timeout")), 5_000);
      }),
    ]);
    if (response.ok) {
      const settings = await response.json();
      state.googleAuthEnabled = Boolean(settings.external?.google);
    }
  } catch (error) {
    console.warn("Could not load Supabase auth providers:", error.message);
  } finally {
    switchAuthMode(state.authMode);
  }
}

async function ensureSupabaseClient() {
  if (state.supabase) {
    return state.supabase;
  }

  if (!isAuthRuntimeAvailable()) {
    return null;
  }

  if (!state.config.url || !state.config.anonKey) {
    return null;
  }

  const authRedirect = typeof window !== "undefined"
    ? parseAuthRedirectLocation(window.location)
    : parseAuthRedirectLocation();
  state.isRecovering = authRedirect.isRecovery;

  // Supabase error redirect (e.g. expired/used recovery link):
  // #error=access_denied&error_code=otp_expired&error_description=...
  if (authRedirect.error && (
    authRedirect.isRecovery ||
    authRedirect.error === "access_denied" ||
    authRedirect.errorCode === "otp_expired"
  )) {
    state.isRecovering = false;
    state.pendingLinkError = true;
    clearAuthRedirectLocation();
  }

  let createClient;
  try {
    ({ createClient } = await import("https://esm.sh/@supabase/supabase-js@2.50.0"));
  } catch {
    console.warn("Could not load Supabase SDK — running in offline mode.");
    state.cloudUnavailable = true;
    return null;
  }
  state.cloudUnavailable = false;
  // Supabase project sends password-recovery emails with the implicit flow
  // (tokens in the URL hash: #access_token=...&type=recovery).
  // flowType:'implicit' tells detectSessionInUrl to parse the hash fragment;
  // without it the default PKCE client ignores hash tokens and getSession()
  // returns null, so the recovery modal never appears.
  state.supabase = createClient(state.config.url, state.config.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      ...(authRedirect.hasImplicitSession ? { flowType: "implicit" } : {}),
    },
  });
  void loadAuthProviderAvailability();

  if (state.authSubscription) {
    state.authSubscription.unsubscribe();
  }

  const { data: authListener } = state.supabase.auth.onAuthStateChange((event, session) => {
    state.session = session;

    // INITIAL_SESSION can be emitted before the recovery token in the URL has
    // been exchanged. Do not clear that URL until Supabase confirms a recovery
    // session, or the one-time token would be lost before it can be used.
    const isRecovery = isConfirmedRecoveryEvent(event, session, state.isRecovering);
    if (isRecovery) {
      state.isRecovering = false;
      clearAuthRedirectLocation();
    }

    // Startup loads progress once in hydrateApp; INITIAL_SESSION must remain a
    // no-op here while any recovery URL is still being processed.
    if (event === "INITIAL_SESSION") {
      return;
    }

    // Supabase holds its auth lock while this callback runs. Queries made from an
    // awaited callback can wait for that same lock forever after reload/token
    // refresh, leaving the UI stuck at "Sincronizando" and auth unusable.
    // Defer all work that may touch Supabase until the callback has returned.
    setTimeout(async () => {
      await loadRemoteProgress();
      renderApp();

      if (isRecovery) {
        switchAuthMode("update");
        openModal("#auth-modal");
      }
    }, 0);
  });
  state.authSubscription = authListener.subscription;

  // Custom recovery templates use ?token_hash=...&type=recovery. Unlike hash
  // token redirects, these must be exchanged explicitly to establish a session.
  if (authRedirect.isRecovery && authRedirect.tokenHash && !state.pendingLinkError) {
    const { error } = await state.supabase.auth.verifyOtp({
      token_hash: authRedirect.tokenHash,
      type: "recovery",
    });
    if (error) {
      state.isRecovering = false;
      state.pendingLinkError = true;
      clearAuthRedirectLocation();
    }
  }

  // Issue #3: getSession() can hang indefinitely if the Supabase project is
  // paused or the token refresh network request stalls. Race it against a 10 s
  // timeout so the UI is never blocked permanently.
  let session = null;
  try {
    const result = await Promise.race([
      state.supabase.auth.getSession(),
      new Promise((_, rej) => setTimeout(() => rej(new Error("getSession timeout")), 10_000)),
    ]);
    session = result?.data?.session ?? null;
  } catch (e) {
    console.warn("ensureSupabaseClient: getSession failed or timed out:", e.message);
    session = null;
  }
  state.session = session;

  // Fallback: with Supabase PKCE flow, detectSessionInUrl may process the recovery
  // token during createClient() — before onAuthStateChange is registered — so the
  // PASSWORD_RECOVERY event is never delivered to the listener.  If isRecovering is
  // still true here (no callback consumed it) but we now have a valid session, show
  // the "New password" modal directly.
  if (state.isRecovering && session) {
    state.isRecovering = false;
    clearAuthRedirectLocation();
    // Defer until hydrateApp's final renderApp() has finished
    setTimeout(() => {
      switchAuthMode("update");
      openModal("#auth-modal");
    }, 0);
  }

  // Supabase redirected with an error hash (e.g. expired recovery link).
  // Open the reset-password form so the user can request a fresh link,
  // and show a clear message explaining what happened.
  if (state.pendingLinkError) {
    state.pendingLinkError = false;
    setTimeout(() => {
      switchAuthMode("reset");
      openModal("#auth-modal");
      showAuthError(t("auth.error.link_expired"));
    }, 0);
  }

  return state.supabase;
}

function _handleSyncError(err) {
  const msg = (err?.message || "").toLowerCase();
  const isAuthError =
    err?.status === 401 ||
    err?.code === "PGRST301" ||
    msg.includes("jwt") ||
    msg.includes("expired") ||
    msg.includes("invalid signature");
  if (isAuthError) {
    console.warn("Session expired or invalid, signing out locally.");
    state.session = null;
    state.stickers = state.catalog;
    // Issue #18: fire-and-forget signOut() is intentional here. We have already
    // reset local state (session null, stickers = catalog) so the UI is instantly
    // in a logged-out state. The async call is a best-effort server-side token
    // invalidation. If it fails, no harm is done because local state is clean.
    try { state.supabase?.auth.signOut(); } catch (_) {}
    state.loadError = false;
  } else {
    state.syncError = true;
    state.loadError = true;
    setBannerMessage(t("banner.load_error"), "warning", { retry: true });
    state.stickers = state.catalog;
  }
}

async function loadRemoteProgress() {
  if (!state.session || !state.supabase) {
    state.isSyncing = false;
    state.stickers = state.catalog;
    return;
  }

  // Issue #1 / #2: concurrency guard — bump the generation so any previously
  // in-flight call will detect it is stale and skip writing state.
  const myGeneration = ++_syncGeneration;

  state.isSyncing = true;
  renderStatus();

  // Watchdog: if Supabase doesn't respond in 12 s (e.g. paused project, token
  // refresh hanging), unstick the UI so the user isn't left in a frozen state.
  // Issue #17: watchdog must also clear itself from any concurrent-call scenario —
  // the flag is only cleared when THIS call's generation is still current.
  const watchdog = setTimeout(() => {
    if (state.isSyncing && myGeneration === _syncGeneration) {
      console.warn("loadRemoteProgress: timed out after 12 s");
      state.isSyncing = false;
      // El intento se da por terminado: el aviso rojo vuelve y se anuncia.
      state.retryPending = false;
      state.syncError = true;
      state.loadError = true;
      state.stickers = state.catalog;
      setBannerMessage(t("banner.load_error"), "warning", { retry: true });
      renderApp();
    }
  }, 12_000);

  try {
    const { data, error } = await state.supabase
      .from("user_sticker_progress")
      .select("sticker_id, obtained, duplicates")
      .eq("user_id", state.session.user.id);

    // Issue #1: if a newer call started while we were awaiting, discard our result.
    if (myGeneration !== _syncGeneration) return;

    if (error) {
      _handleSyncError(error);
    } else {
      state.stickers = mergeCatalogWithProgress(state.catalog, data || []);
      state.syncError = false;
      state.loadError = false;
      // Issue #12: clear any previously-set sync-error banner on successful load
      // so it doesn't remain stuck after a successful retry.
      setBannerMessage("", "success");
    }
  } catch (e) {
    if (myGeneration !== _syncGeneration) return;
    _handleSyncError(e);
  } finally {
    clearTimeout(watchdog);
    // Issue #2: only reset isSyncing if we are still the active call.
    if (myGeneration === _syncGeneration) {
      state.isSyncing = false;
      renderStatus();
    }
  }
}

/**
 * Serializes asynchronous writes per key and coalesces bursts so only the
 * newest value is written ("latest wins").
 *
 * Fast taps on a sticker used to start one network request per tap in
 * parallel. Requests can complete out of order, so an older upsert or delete
 * could land last and silently overwrite the newer state in the database
 * (for example the UI shows +2 duplicates but the database keeps +0).
 * With this queue, at most one write per key is in flight; while it runs,
 * further values replace each other and only the latest one is sent next.
 *
 * Every enqueue() promise resolves to the result of the write that carried
 * its value (or a newer value for the same key).
 */
export function createLatestWinsQueue(writer) {
  const entries = new Map();

  async function drain(key, entry) {
    while (entry.pending) {
      const { value, waiters } = entry.pending;
      entry.pending = null;
      let result = false;
      try {
        result = await writer(value);
      } catch {
        result = false;
      }
      waiters.forEach((resolve) => resolve(result));
    }
    entries.delete(key);
  }

  return {
    enqueue(key, value) {
      return new Promise((resolve) => {
        let entry = entries.get(key);
        if (!entry) {
          entry = { pending: null };
          entries.set(key, entry);
          entry.pending = { value, waiters: [resolve] };
          void drain(key, entry);
          return;
        }
        if (entry.pending) {
          entry.pending.value = value;
          entry.pending.waiters.push(resolve);
        } else {
          entry.pending = { value, waiters: [resolve] };
        }
      });
    },
    get size() {
      return entries.size;
    },
  };
}

const _stickerWriteQueue = createLatestWinsQueue(
  ({ sticker, userId }) => persistSticker(sticker, userId),
);
let _activeStickerWrites = 0;

async function persistSticker(sticker, expectedUserId = state.session?.user?.id) {
  if (!state.session || !state.supabase) {
    showToast(t("toast.sign_in_required"));
    return false;
  }

  if (!validateStickerId(sticker.id)) {
    showToast(t("toast.invalid_sticker"));
    return false;
  }

  // A queued write belongs to the account that made the change. If the user
  // signed out or switched accounts before it ran, drop it instead of writing
  // one account's sticker state into another account.
  if (state.session.user.id !== expectedUserId) {
    return false;
  }

  // Issue #5: snapshot session and user_id now; if the session is invalidated
  // mid-flight we detect it cleanly instead of crashing or using a stale user_id.
  const snapshotUserId = state.session.user.id;

  const payload = {
    user_id: snapshotUserId,
    sticker_id: sticker.id,
    obtained: sticker.obtenido,
    duplicates: sticker.repetidos,
  };

  _activeStickerWrites += 1;
  state.isSyncing = true;
  renderStatus();

  let success = false;
  try {
    // Issue #5: if the user signed out between the guard above and the await,
    // abort silently — the caller's error path (loadRemoteProgress) handles recovery.
    if (!state.session || state.session.user.id !== snapshotUserId) {
      return false;
    }

    let error = null;
    if (!sticker.obtenido && sticker.repetidos === 0) {
      ({ error } = await state.supabase
        .from("user_sticker_progress")
        .delete()
        .eq("user_id", snapshotUserId)
        .eq("sticker_id", sticker.id));
    } else {
      ({ error } = await state.supabase
        .from("user_sticker_progress")
        .upsert(payload, { onConflict: "user_id,sticker_id" }));
    }
    if (error) {
      state.syncError = true;
      showToast(t("toast.save_error"));
    } else {
      // A successful write does not clear a failed load: only a full reload
      // (loadRemoteProgress) proves the album on screen matches the cloud.
      success = true;
    }
  } catch (e) {
    state.syncError = true;
    showToast(t("toast.save_error"));
  } finally {
    // Writes for different stickers can overlap; keep the "syncing" indicator
    // on until the last one finishes.
    _activeStickerWrites = Math.max(0, _activeStickerWrites - 1);
    state.isSyncing = _activeStickerWrites > 0;
    renderStatus();
  }

  return success;
}

function patchStickerCard(stickerId, sticker) {
  // Issue #16 adjacent: for querySelector, CSS.escape() is correct (not escapeHtml
  // which produces HTML entities that don't match DOM attribute values). In practice
  // all sticker IDs are alphanumeric so both are no-ops, but use CSS.escape for
  // correctness and forward-safety.
  const article = document.querySelector(`article[data-sticker-id="${CSS.escape(stickerId)}"]`);
  if (!article) return;

  article.classList.toggle("is-owned", sticker.obtenido);
  article.classList.toggle("is-missing", !sticker.obtenido);
  const surface = article.querySelector(".sticker-card__surface");
  surface?.setAttribute("aria-label", stickerLabel(sticker));
  surface?.setAttribute("aria-pressed", String(sticker.obtenido));
  article.classList.toggle("has-dupes", sticker.repetidos > 0);
  const badge = article.querySelector(".sticker-card__badge");
  if (badge) badge.textContent = sticker.repetidos > 0 ? `+${sticker.repetidos}` : "";

  // Los contadores de la página y del índice acompañan al cromo recién pegado.
  document.querySelectorAll("[data-count]").forEach((el) => {
    const [kind, key] = el.dataset.count.split(":");
    if (sticker[kind] !== key) return;
    const set = state.stickers.filter((item) => item[kind] === key);
    el.textContent = `${set.filter((item) => item.obtenido).length} / ${set.length}`;
  });
}

async function updateSticker(stickerId, updater) {
  if (!isAuthRuntimeAvailable()) {
    showToast(t("toast.file_protocol"));
    return;
  }

  if (!state.session) {
    openAuthModal();
    return;
  }

  // Con la carga fallida la vista es el catálogo vacío: guardar un toque aquí
  // pisaría en la nube lo que el usuario ya tenía (por ejemplo sus repetidos).
  if (state.loadError) {
    showToast(t("toast.load_locked"));
    return;
  }

  const current = state.stickers.find((item) => item.id === stickerId);
  if (!current) {
    showToast(t("toast.not_found"));
    return;
  }
  const next = updater(current);
  state.stickers = state.stickers.map((item) => (item.id === stickerId ? next : item));

  // Paint the card change in the current frame — zero DOM work beyond the one card.
  patchStickerCard(stickerId, next);

  // Defer everything else to after the browser paints the card change.
  const needsFullRender = state.section === "faltantes" || state.section === "repetidos";
  requestAnimationFrame(() => {
    if (needsFullRender) {
      renderApp();
    } else {
      const stats = computeStats(state.stickers);
      renderOverview(stats);
      renderStatus();
    }
  });

  const success = await _stickerWriteQueue.enqueue(stickerId, {
    sticker: next,
    userId: state.session.user.id,
  });
  if (!success) {
    await loadRemoteProgress();
    renderApp();
  }
}

function renderFilters() {
  const filterBar = document.querySelector("#filter-chips");
  const hiddenInSection = {
    repetidos: ["obtenidos", "repetidos", "faltantes"],
    faltantes:  ["obtenidos", "repetidos", "faltantes"],
  };
  const hidden = hiddenInSection[state.section] || [];
  filterBar.innerHTML = Object.keys(FILTER_LABELS)
    .filter(value => !hidden.includes(value))
    .map(value => `
      <button class="chip ${state.filter === value ? "is-active" : ""}" data-filter="${value}">
        ${escapeHtml(t("filter." + value))}
      </button>
    `)
    .join("");
}

function renderSelectOptions() {
  const groupSelect = document.querySelector("#group-select");
  const teamSelect = document.querySelector("#team-select");
  const pageSelect = document.querySelector("#page-select");

  // Issue #16: escape group.letter inside HTML attributes and text nodes.
  groupSelect.innerHTML = `
    <option value="all">${t("all_groups")}</option>
    ${GROUPS.map((group) => `<option value="${escapeHtml(group.letter)}">${t("group_letter")} ${escapeHtml(group.letter)}</option>`).join("")}
    <option value="Especiales">${t("especiales")} FWC</option>
    <option value="Coca-Cola">Coca-Cola</option>
  `;
  groupSelect.value = state.selectedGroup;

  teamSelect.innerHTML = `
    <option value="all">${t("all_selections")}</option>
    ${getSelectionOptions(state.selectedGroup)
      .map((team) => `<option value="${escapeHtml(team.country)}">${escapeHtml(tCountry(team.code))}</option>`)
      .join("")}
  `;
  if (!getSelectionOptions(state.selectedGroup).some((team) => team.country === state.selectedTeam)) {
    state.selectedTeam = "all";
  }
  teamSelect.value = state.selectedTeam;

  pageSelect.innerHTML = `
    <option value="all">${t("all_pages")}</option>
    ${getPageOptions().map((page) => `<option value="${page}">${t("page_abbr")} ${page}</option>`).join("")}
  `;
  pageSelect.value = state.selectedPage;
}

function renderSectionTabs() {
  const sections = Object.keys(SECTION_LABELS);
  const tab = (className, withIcon) => (value) => `
    <button type="button" class="${className} ${state.section === value ? "is-active" : ""}" data-section="${value}"${state.section === value ? ' aria-current="page"' : ""}>
      ${withIcon ? icon(value) : ""}<span>${escapeHtml(t("short." + value))}</span>
    </button>
  `;
  const focused = document.activeElement?.closest?.("#section-tabs, #mobile-nav");
  document.querySelector("#section-tabs").innerHTML = sections.map(tab("section-tab", false)).join("");
  document.querySelector("#mobile-nav").innerHTML = sections.map(tab("mobile-tab", true)).join("");
  focused?.querySelector(".is-active")?.focus({ preventScroll: true });
}

// Uñeros del álbum: navegan por grupo y a la vez dicen cuánto hay pegado.
function renderIndexTabs(stats) {
  const nav = document.querySelector("#index-tabs");
  const count = (key) => {
    const set = state.stickers.filter((sticker) => sticker.grupo === key);
    return `${set.filter((sticker) => sticker.obtenido).length} / ${set.length}`;
  };
  const tabs = [
    ["all", t("tab_all"), "#14121a", `${stats.obtenidos} / ${stats.total}`],
    ...GROUPS.map((group) => [group.letter, group.letter, group.color, count(group.letter)]),
    ["Especiales", "FWC", "#0f4c81", count("Especiales")],
    ["Coca-Cola", "Coca", "#cc2b24", count("Coca-Cola")],
  ];
  nav.innerHTML = tabs.map(([key, label, color, total]) => `
    <button type="button" class="index-tab ${state.selectedGroup === key ? "is-active" : ""}" data-index-group="${key}"
      aria-pressed="${state.selectedGroup === key}" style="--ink:${color};--on:${inkOn(color)}">
      <b>${escapeHtml(label)}</b><small ${key === "all" ? 'id="index-total"' : `data-count="grupo:${key}"`}>${total}</small>
    </button>
  `).join("");
  // En móvil el índice se desliza: el grupo elegido siempre queda a la vista.
  const active = nav.querySelector(".is-active");
  if (active && (active.offsetLeft < nav.scrollLeft || active.offsetLeft + active.offsetWidth > nav.scrollLeft + nav.clientWidth)) {
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }
}

/**
 * Decides what the sync indicator shows so it never claims "Synced" when
 * nothing is being saved. Returns the translation key and the data-state
 * used by the CSS ("synced" | "syncing" | "offline" | "error").
 */
export function syncIndicator({ runtimeAvailable, cloudUnavailable, isSyncing, signedIn, syncError, loadError = false }) {
  if (!runtimeAvailable) return { key: "read_only", state: "offline" };
  if (isSyncing) return { key: "syncing", state: "syncing" };
  if (cloudUnavailable) return { key: "status.cloud_unavailable", state: "error" };
  if (!signedIn) return { key: "status.signed_out", state: "offline" };
  if (loadError) return { key: "status.load_error", state: "error" };
  if (syncError) return { key: "status.sync_error", state: "error" };
  return { key: "synced", state: "synced" };
}

/**
 * true cuando el álbum no pudo llegar de la nube: o no cargó el SDK de Supabase
 * ("La nube no responde") o falló la lectura del progreso ("No pudimos cargar
 * tu álbum"). Los dos casos enseñan el mismo aviso rojo con "Reintentar" y
 * siguen el mismo camino de reintento.
 */
export function albumLoadFailed({ runtimeAvailable, cloudUnavailable, signedIn, loadError }) {
  if (!runtimeAvailable) return false;
  return Boolean(cloudUnavailable || (signedIn && loadError));
}

/**
 * Si el aviso de arriba se enseña en esta sección. Inicio y Estadísticas lo
 * ocultan para no tapar la portada, salvo cuando falla la carga: entonces la
 * vista vacía no es el álbum real y hay que decirlo con su "Reintentar".
 */
export function bannerVisible(section, loadFailed) {
  return loadFailed || !["inicio", "stats"].includes(section);
}

/**
 * aria-live del indicador de la contraportada. Con la carga fallida el aviso
 * rojo de arriba ya lo anuncia (role="alert"), así que el indicador calla para
 * que el lector de pantalla no diga el mismo fallo dos veces. En los demás
 * estados (sincronizando, sincronizado, error al guardar) sigue en "polite".
 */
export function syncStatusLive(indicatorState, loadFailed) {
  return loadFailed && indicatorState === "error" ? "off" : "polite";
}

function currentLoadFailed() {
  return albumLoadFailed({
    runtimeAvailable: isAuthRuntimeAvailable(),
    cloudUnavailable: state.cloudUnavailable,
    signedIn: !!state.session,
    loadError: state.loadError,
  });
}

function renderStatus() {
  const authButton = document.querySelector("#auth-trigger");
  const signOutButton = document.querySelector("#sign-out-button");
  const syncStatus = document.querySelector("#sync-status");
  const mobileDot = document.querySelector("#mobile-sync-dot");
  const pdfMissingBtn = document.querySelector("#download-missing-pdf");
  const pdfDuplicatesBtn = document.querySelector("#download-repeated-pdf");
  const resetBtn = document.querySelector("#reset-album");
  const openAuthBtn = document.querySelector("#open-auth");

  const loggedIn = !!state.session;
  const disabledClasses = ["opacity-40", "cursor-not-allowed", "pointer-events-none"];

  [pdfMissingBtn, pdfDuplicatesBtn, resetBtn].forEach(btn => {
    if (!btn) return;
    if (loggedIn) {
      btn.disabled = false;
      disabledClasses.forEach(c => btn.classList.remove(c));
    } else {
      btn.disabled = true;
      disabledClasses.forEach(c => btn.classList.add(c));
    }
  });

  if (openAuthBtn) {
    if (loggedIn) {
      openAuthBtn.disabled = true;
      disabledClasses.forEach(c => openAuthBtn.classList.add(c));
    } else {
      openAuthBtn.disabled = false;
      disabledClasses.forEach(c => openAuthBtn.classList.remove(c));
    }
  }


  if (!isAuthRuntimeAvailable()) {
    authButton.textContent = t("read_only");
    authButton.disabled = true;
    disabledClasses.forEach(c => authButton.classList.add(c));
    signOutButton.classList.add("hidden");
    signOutButton.disabled = true;
    setBannerMessage(t("banner.file_protocol"), "warning");
  } else if (state.cloudUnavailable) {
    // Sin SDK no hay sesión que mirar: mismo aviso y mismo "Reintentar" que la carga fallida.
    authButton.textContent = t("sign_in");
    authButton.disabled = false;
    disabledClasses.forEach(c => authButton.classList.remove(c));
    signOutButton.classList.add("hidden");
    signOutButton.disabled = true;
    setBannerMessage(t("banner.load_error"), "warning", { retry: true });
  } else if (!state.session) {
    authButton.textContent = t("sign_in");
    authButton.disabled = false;
    disabledClasses.forEach(c => authButton.classList.remove(c));
    signOutButton.classList.add("hidden");
    signOutButton.disabled = true;
    setBannerMessage(t("banner.not_signed_in"), "muted");
  } else {
    authButton.textContent = state.session.user.email.split("@")[0];
    authButton.disabled = true;
    disabledClasses.forEach(c => authButton.classList.add(c));
    signOutButton.classList.remove("hidden");
    signOutButton.disabled = false;
    // Con la carga fallida el aviso queda arriba: la vista vacía no es el álbum real.
    if (state.loadError) setBannerMessage(t("banner.load_error"), "warning", { retry: true });
    else setBannerMessage("", "success");
  }


  const indicator = syncIndicator({
    runtimeAvailable: isAuthRuntimeAvailable(),
    cloudUnavailable: state.cloudUnavailable,
    isSyncing: state.isSyncing,
    signedIn: loggedIn,
    syncError: state.syncError,
    loadError: state.loadError,
  });
  // El indicador es una región aria-live: solo se reescribe si cambia, para
  // que el lector de pantalla no repita el mismo estado en cada render.
  // Antes de cambiar el texto: si el aviso rojo de arriba ya anuncia el fallo, este calla.
  const statusLive = syncStatusLive(indicator.state, currentLoadFailed());
  if (syncStatus.getAttribute("aria-live") !== statusLive) syncStatus.setAttribute("aria-live", statusLive);
  const statusText = t(indicator.key);
  if (syncStatus.textContent !== statusText) syncStatus.textContent = statusText;
  syncStatus.dataset.state = indicator.state;
  syncStatus.setAttribute("aria-busy", String(indicator.state === "syncing"));

  // "Reintentar" de la contraportada: en los dos fallos de carga, no mientras se reintenta.
  const retryButton = document.querySelector("#sync-retry");
  if (retryButton) retryButton.hidden = !currentLoadFailed() || state.isSyncing;

  // Mobile connection dot — same state as the text: "synced" | "syncing" | "offline" | "error"
  if (mobileDot) {
    mobileDot.dataset.state = indicator.state;
    mobileDot.title = indicator.state === "offline" ? "" : t(indicator.key);
  }
}

function renderOverview(stats) {
  const pct = stats.porcentaje.toFixed(1);

  const percentEl = document.querySelector("#progress-percent");
  const barEl = document.querySelector("#progress-bar");
  const detailEl = document.querySelector("#progress-detail");
  if (percentEl) percentEl.textContent = `${pct}%`;
  if (barEl) barEl.style.width = `${pct}%`;
  if (detailEl) detailEl.textContent = `${stats.obtenidos} / ${stats.total}`;

  const indexTotal = document.querySelector("#index-total");
  if (indexTotal) indexTotal.textContent = `${stats.obtenidos} / ${stats.total}`;

  document.querySelector("#stats-summary").innerHTML = [
    [stats.obtenidos, t("obtained")],
    [stats.faltantes, t("missing")],
    [stats.repetidos, t("duplicates")],
    [`${stats.cocaCola.obtenidos}/${stats.cocaCola.total}`, "Coca-Cola"],
  ].map(([value, label]) => `<p><b>${escapeHtml(value)}</b> ${escapeHtml(label)}</p>`).join("");
}

// El catálogo nombra escudos y fotos en inglés ("Mexico Logo"); en la página ya
// se ve de qué selección son, así que basta con decir qué es cada uno.
function stickerName(sticker) {
  if (sticker.tipo === "Escudo") return t("card.badge");
  if (sticker.tipo === "Team Photo") return t("card.team_photo");
  return sticker.nombre;
}

export function stickerLabel(sticker) {
  const status = !sticker.obtenido
    ? t("card.missing")
    : sticker.repetidos > 0
      ? `${t("card.owned")}, ${sticker.repetidos} ${t(sticker.repetidos === 1 ? "card.dupe" : "card.dupes")}`
      : t("card.owned");
  return `${sticker.numero}, ${stickerName(sticker)}: ${status}`;
}

export function renderStickerCard(sticker) {
  const classes = [
    "sticker-card",
    sticker.obtenido ? "is-owned" : "is-missing",
    sticker.repetidos > 0 ? "has-dupes" : "",
    sticker.tipo === "Team Photo" ? "is-wide" : "",
    sticker.tipo !== "Normal" ? "is-special" : "",
  ].filter(Boolean).join(" ");
  // Issue #16: escape everything that comes from the catalog.
  const safeId = escapeHtml(sticker.id);
  const code = sticker.equipoCodigo;
  const position = escapeHtml(sticker.numero.replace(code, "") || sticker.numero);
  const art = stickerArt(sticker);

  // El hueco impreso y el cromo comparten sitio: marcarlo solo cambia de clase
  // y el cromo cae encima sin volver a pintar la página.
  return `
    <article class="${classes}" data-sticker-id="${safeId}" data-group="${escapeHtml(sticker.grupo)}" style="--field:${art.field};--r:${tilt(sticker.id)}deg">
      <button type="button" class="sticker-card__surface" data-action="toggle-sticker" data-sticker-id="${safeId}" aria-pressed="${sticker.obtenido}" aria-label="${escapeHtml(stickerLabel(sticker))}">
        <span class="slot" aria-hidden="true">
          <span class="slot__code">${escapeHtml(code)}</span>
          <b class="slot__num">${position}</b>
          <span class="slot__name">${escapeHtml(stickerName(sticker))}</span>
          <span class="slot__page">${t("page_abbr")} ${escapeHtml(sticker.pagina)}</span>
        </span>
        <span class="cromo ${art.foil ? "is-foil" : ""}" aria-hidden="true">
          <span class="cromo__art">${art.figure}<span class="cromo__num"><small>${escapeHtml(code)}</small> ${position}</span></span>
          <span class="cromo__label">${escapeHtml(stickerName(sticker))}</span>
        </span>
        <span class="sticker-card__badge" aria-hidden="true">${sticker.repetidos > 0 ? `+${escapeHtml(sticker.repetidos)}` : ""}</span>
      </button>
      <button type="button" class="sticker-card__remove" data-action="correct-sticker" data-sticker-id="${safeId}" aria-label="${escapeHtml(t("card.correct"))} ${safeId}"></button>
    </article>
  `;
}

const WC2026_VENUES = [
  { city: "Los Ángeles", cityEn: "Los Angeles", country: "USA", capacity: "93 000" },
  { city: "Nueva York / NJ", cityEn: "New York / NJ", country: "USA", capacity: "82 500" },
  { city: "Dallas", country: "USA", capacity: "80 000" },
  { city: "San Francisco", country: "USA", capacity: "75 000" },
  { city: "Seattle", country: "USA", capacity: "69 000" },
  { city: "Miami", country: "USA", capacity: "65 326" },
  { city: "Atlanta", country: "USA", capacity: "71 000" },
  { city: "Kansas City", country: "USA", capacity: "76 416" },
  { city: "Houston", country: "USA", capacity: "72 220" },
  { city: "Boston", country: "USA", capacity: "65 624" },
  { city: "Philadelphia", country: "USA", capacity: "69 176" },
  { city: "Ciudad de México", cityEn: "Mexico City", country: "MEX", capacity: "87 523" },
  { city: "Guadalajara", country: "MEX", capacity: "48 071" },
  { city: "Monterrey", country: "MEX", capacity: "51 350" },
  { city: "Toronto", country: "CAN", capacity: "45 000" },
  { city: "Vancouver", country: "CAN", capacity: "54 500" },
];

/** Las sedes con nombre en español tienen su nombre inglés para la vista en inglés. */
export function localizeVenues(venues, lang) {
  return venues.map((venue) => ({ ...venue, city: lang === "en" && venue.cityEn ? venue.cityEn : venue.city }));
}

function renderHomeView(stats) {
  document.querySelector("#collection-content").innerHTML = homeMarkup({
    stats,
    stickers: state.stickers,
    lang: state.lang,
    signedIn: Boolean(state.session),
    tCountry: (code) => escapeHtml(tCountry(code)),
    t,
    venues: localizeVenues(WC2026_VENUES, state.lang),
  });
  mountHome();
}

/** Una selección completa se dibuja como en el papel: su doble página, 10 + 10. */
function renderTeamSpread(teamStickers) {
  const sorted = sortStickers(teamStickers);
  const first = sorted[0];
  const color = first.colorGrupo;
  const page = first.paginaInicioSeleccion;
  const cards = sorted.map(renderStickerCard);
  return `
    <section class="team-spread" style="--ink:${color};--on:${inkOn(color)}">
      <div class="page page--l">
        <header class="team-title">
          ${flag(first.equipoCodigo)}
          <h3 class="${tCountry(first.equipoCodigo).length > 11 ? "is-long" : ""}">${escapeHtml(tCountry(first.equipoCodigo))}</h3>
          <p>${t("group_letter")} ${escapeHtml(first.grupo)}</p>
        </header>
        ${cards.slice(0, 10).join("")}
        <span class="folio">${page}</span>
      </div>
      <div class="page page--r">
        ${cards.slice(10).join("")}
        <p class="team-count"><b data-count="equipoCodigo:${escapeHtml(first.equipoCodigo)}">${sorted.filter((s) => s.obtenido).length} / 20</b></p>
        <span class="folio">${page + 1}</span>
      </div>
    </section>
  `;
}

/** Listas parciales (faltan, repetidos, búsquedas): tira densa por selección. */
function renderTeamStrip(teamStickers, title) {
  const sorted = sortStickers(teamStickers);
  const first = sorted[0];
  const color = first.colorGrupo;
  const pages = [...new Set(sorted.map((s) => s.pagina))];
  return `
    <section class="team-strip" data-kind="${escapeHtml(title ? "" : first.equipoCodigo)}" style="--ink:${color};--on:${inkOn(color)}">
      <header>
        ${title ? "" : flag(first.equipoCodigo)}
        <h3>${escapeHtml(title ?? sectionName(first))}</h3>
        <p>${title ? "" : `${t("page_abbr")} ${pages.join(", ")}`}</p>
        <b>${sorted.length}</b>
      </header>
      <div class="sticker-grid">${sorted.map(renderStickerCard).join("")}</div>
    </section>
  `;
}

const isWholeTeam = (teamStickers) => teamStickers.length === 20 && teamStickers[0].tipo === "Escudo";

function renderTeam(teamStickers) {
  return state.section === "all" && isWholeTeam(teamStickers)
    ? renderTeamSpread(teamStickers)
    : renderTeamStrip(teamStickers);
}

function renderGroupedByGroupAndTeam(stickers) {
  const groupMap = new Map();
  sortStickers(stickers).forEach((sticker) => {
    if (!groupMap.has(sticker.grupo)) groupMap.set(sticker.grupo, new Map());
    const teamMap = groupMap.get(sticker.grupo);
    if (!teamMap.has(sticker.pais)) teamMap.set(sticker.pais, []);
    teamMap.get(sticker.pais).push(sticker);
  });

  // Returns an array of section HTML strings (one per group) for progressive rendering
  return [...groupMap.entries()].map(([groupKey, teamMap]) => {
    const teams = [...teamMap.values()];
    // Repetidos y especiales son pocos por selección: una sola tira por grupo
    // evita páginas llenas de cajas casi vacías. Cada cromo lleva su código.
    const sparse = ["repetidos", "especiales"].includes(state.section) ||
      ["repetidos", "especiales", "escudos", "team-photos"].includes(state.filter);
    const merged = sparse && groupKey.length === 1;
    const color = teams[0][0].colorGrupo;
    const isGroup = groupKey.length === 1;
    const all = teams.flat();
    const isWhole = state.section === "all" && all.length === state.stickers.filter((s) => s.grupo === groupKey).length;
    const count = isWhole
      ? `<b data-count="grupo:${escapeHtml(groupKey)}">${all.filter((s) => s.obtenido).length} / ${all.length}</b>`
      : `<b>${all.length}</b>`;
    return `
      <section class="board-section ${merged ? "is-merged" : ""}" data-section-kind="${state.section}" style="--ink:${color};--on:${inkOn(color)}">
        ${isGroup && !merged ? `
          <header class="group-header">
            <h2><span>${t("group_letter")}</span> ${escapeHtml(groupKey)}</h2>
            ${count}
          </header>` : ""}
        <div class="board-section__teams">${merged ? renderTeamStrip(all, `${t("group_letter")} ${groupKey}`) : teams.map(renderTeam).join("")}</div>
      </section>
    `;
  });
}

// Token used to cancel in-flight progressive renders when a new render starts
let _renderToken = 0;

// ─── Concurrency guards ───────────────────────────────────────────────────────
// Prevents overlapping calls to loadRemoteProgress() from corrupting state.
// A new call bumps the generation; the previous call checks it before writing.
let _syncGeneration = 0;

// Prevents bindEvents() from adding duplicate listeners if called more than once.
let _eventsBound = false;

function renderCollectionView(stickers) {
  const content = document.querySelector("#collection-content");
  // Invalidate any previous in-flight render
  const token = ++_renderToken;

  if (!stickers.length) {
    const narrowed = state.query.trim() || state.filter !== "todos" ||
      [state.selectedGroup, state.selectedTeam, state.selectedPage].some((value) => value !== "all");
    const key = narrowed ? "" : state.section === "repetidos" ? "none_duplicates" : state.section === "faltantes" ? "all_done" : "";
    content.innerHTML = `
      <section class="empty-state">
        <div class="empty-state__slots" aria-hidden="true"><i></i><i></i><i></i></div>
        <h3>${t(key ? `empty.${key}` : "empty.title")}</h3>
        <p>${t(key ? `empty.${key}_desc` : "empty.desc")}</p>
        ${narrowed
          ? `<button type="button" class="btn btn--ink" data-action="clear-filters">${t("clear_filters")}</button>`
          : `<button type="button" class="btn btn--ink" data-section="all">${t("see_album")}</button>`}
      </section>
    `;
    return;
  }

  // Build the array of section HTML strings
  let sections;
  if (state.viewMode === "group") {
    sections = renderGroupedByGroupAndTeam(stickers);
  } else {
    const groups = groupStickers(stickers, state.viewMode);
    sections = groups.map((group) => {
      const color = group.accent;
      return `
        <section class="board-section" style="--ink:${color};--on:${inkOn(color)}">
          ${state.viewMode === "page" ? renderTeamStrip(group.stickers, group.label) : renderTeam(group.stickers)}
        </section>
      `;
    });
  }

  if (!sections.length) { content.innerHTML = ""; return; }

  // Paint the first section immediately so the user sees content right away
  content.innerHTML = sections[0];

  if (sections.length === 1) return;

  // Append remaining sections progressively, yielding between each one
  // so the browser stays responsive. Cancel if a newer render started.
  let idx = 1;
  const scheduleNext = () => {
    setTimeout(() => {
      if (token !== _renderToken) return; // stale render — abort
      content.insertAdjacentHTML("beforeend", sections[idx]);
      idx++;
      if (idx < sections.length) scheduleNext();
    }, 0);
  };
  scheduleNext();
}

function renderStatsView(stats) {
  const content = document.querySelector("#collection-content");
  const completionPct = stats.porcentaje.toFixed(1);
  const selectionProgress = [...stats.bySelection]
    .sort((left, right) => right.progress - left.progress)
    .slice(0, 12);
  const bottomSelections = [...stats.bySelection]
    .sort((left, right) => left.progress - right.progress || left.label.localeCompare(right.label))
    .slice(0, 3);

  // especiales already includes Coca-Cola stickers (isSpecialSticker covers tipo "Coca-Cola"),
  // so only subtract especiales.total once — subtracting cocaCola.total again would double-count.
  const teamTotal    = stats.total    - stats.especiales.total;
  const teamObtained = stats.obtenidos - stats.especiales.obtenidos;
  const teamPct      = teamTotal ? (teamObtained / teamTotal * 100) : 0;
  const espPct       = stats.especiales.total ? (stats.especiales.obtenidos / stats.especiales.total * 100) : 0;
  const cokePct      = stats.cocaCola.total   ? (stats.cocaCola.obtenidos   / stats.cocaCola.total   * 100) : 0;

  // La hoja completa: 48 filas de 20 huecos, más especiales y Coca-Cola.
  const byCode = new Map();
  state.stickers.forEach((sticker) => {
    if (!byCode.has(sticker.equipoCodigo)) byCode.set(sticker.equipoCodigo, []);
    byCode.get(sticker.equipoCodigo).push(sticker);
  });
  const cells = (code) => byCode.get(code).map((sticker) => `<i${sticker.obtenido ? ' class="on"' : ""}></i>`).join("");
  const sheetRow = (code, group, team, name) => `
    <button type="button" class="sheet__row" data-action="open-team" data-group="${group}" data-team="${escapeHtml(team)}"
      aria-label="${escapeHtml(name)}: ${byCode.get(code).filter((s) => s.obtenido).length} ${t("stats.of")} ${byCode.get(code).length}">
      <span>${escapeHtml(code)}</span><span class="sheet__cells">${cells(code)}</span>
    </button>`;
  const sheet = GROUPS.map((group, index) => `
    <div class="sheet__group" style="--ink:${group.color};--on:${inkOn(group.color)}">
      <h3>${t("group_letter")} ${group.letter} <small>${stats.byGroup[index].obtenidos} ${t("stats.of")} ${stats.byGroup[index].total}</small></h3>
      ${group.teams.map((team) => sheetRow(team.code, group.letter, team.country, tCountry(team.code))).join("")}
    </div>`).join("") + `
    <div class="sheet__group" style="--ink:#0f4c81;--on:#fdfcf8">
      <h3>${t("especiales")} FWC <small>${byCode.get("FWC").filter((s) => s.obtenido).length} ${t("stats.of")} 20</small></h3>
      ${sheetRow("FWC", "Especiales", "all", `${t("especiales")} FWC`)}
    </div>
    <div class="sheet__group" style="--ink:#cc2b24;--on:#fdfcf8">
      <h3>Coca-Cola <small>${stats.cocaCola.obtenidos} ${t("stats.of")} ${stats.cocaCola.total}</small></h3>
      ${sheetRow("CC", "Coca-Cola", "all", "Coca-Cola")}
    </div>`;

  const categories = [
    [t("stats.team"), teamObtained, teamTotal, teamPct, "#1f4fd8"],
    [t("especiales"), stats.especiales.obtenidos, stats.especiales.total, espPct, "#14121a"],
    ["Coca-Cola", stats.cocaCola.obtenidos, stats.cocaCola.total, cokePct, "#cc2b24"],
  ];

  content.innerHTML = `
    <div class="stats">
      <header class="stats__head">
        <h1>${t("stats")}</h1>
        <p class="stats__pct"><b>${escapeHtml(completionPct)}%</b><span>${t("stats.completed")}<br>${t("stats.edition_label")}: ${t("stats.edition")}</span></p>
        <dl class="stats__line">
          ${[
            [t("obtained"), stats.obtenidos],
            [t("missing"), stats.faltantes],
            [t("duplicates"), stats.repetidos],
            [t("especiales"), `${stats.especiales.obtenidos}/${stats.especiales.total}`],
            ["Coca-Cola", `${stats.cocaCola.obtenidos}/${stats.cocaCola.total}`],
          ].map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
        </dl>
      </header>

      <section class="sheet">
        <h2>${t("stats.sheet")}</h2>
        <p>${t("stats.sheet_desc")}</p>
        <div class="sheet__groups">${sheet}</div>
      </section>

      <div class="stats__cols">
        <section>
          <h2>${t("stats.by_category")}</h2>
          <ul class="ledger">
            ${categories.map(([label, got, total, pct, color]) => `
              <li><span>${escapeHtml(label)}</span><b>${escapeHtml(got)} ${t("stats.of")} ${escapeHtml(total)}</b>
                <span class="strip" style="--ink:${color}"><span style="width:${pct.toFixed(1)}%"></span></span></li>`).join("")}
          </ul>
        </section>
        <section>
          <h2>${t("stats.top_selections")}</h2>
          <ol class="ledger ledger--teams">
            ${selectionProgress.map((team) => `
              <li>${flag(team.key)}<span>${escapeHtml(team.label)} <small>${t("group_letter")} ${escapeHtml(team.group)}, ${t("page_abbr")} ${escapeHtml(team.page)}</small></span><b>${escapeHtml(team.progress.toFixed(0))}%</b></li>`).join("")}
          </ol>
        </section>
        <section>
          <h2>${t("stats.priority")}</h2>
          <ul class="ledger">
            <li><span>${t("stats.selections_100")}</span><b>${stats.bySelection.filter((s) => s.progress === 100).length}</b></li>
            <li><span>${t("stats.groups_100")}</span><b>${stats.byGroup.filter((g) => g.progress === 100).length}</b></li>
            <li><span>${t("stats.especiales_pending")}</span><b>${stats.especiales.faltantes}</b></li>
            <li><span>${t("stats.coke_pending")}</span><b>${stats.cocaCola.faltantes}</b></li>
          </ul>
          <h2>${t("stats.lagging")}</h2>
          <ol class="ledger ledger--teams">
            ${bottomSelections.map((team) => `
              <li>${flag(team.key)}<span>${escapeHtml(team.label)} <small>${escapeHtml(team.obtenidos)} ${t("stats.of")} ${escapeHtml(team.total)}, ${t("group_letter")} ${escapeHtml(team.group)}</small></span><b>${escapeHtml(team.progress.toFixed(1))}%</b></li>`).join("")}
          </ol>
        </section>
      </div>
    </div>
  `;
}

function renderApp() {
  saveViewState();
  applyStaticTranslations();
  renderSectionTabs();
  renderFilters();
  renderSelectOptions();

  const filtered = filterStickers(state.stickers, {
    section: state.section,
    filter: state.filter,
    query: state.query,
    selectedGroup: state.selectedGroup,
    selectedTeam: state.selectedTeam,
    selectedPage: state.selectedPage,
  });

  const stats = computeStats(state.stickers);
  renderOverview(stats);
  renderStatus();
  renderIndexTabs(stats);

  const logoHome = document.querySelector("#logo-home");
  if (logoHome) {
    const isHome = state.section === "inicio";
    logoHome.disabled = isHome;
  }

  document.querySelector("#query-input").value = state.query;
  const mobileInput = document.querySelector("#mobile-query-input");
  if (mobileInput) mobileInput.value = state.query;

  document.querySelector("#view-mode").value = state.viewMode;

  // Hide album chrome on home / stats pages
  const isAlbumSection = !["inicio", "stats", "coca-cola"].includes(state.section);
  const showHeader = !["inicio", "stats"].includes(state.section); // show for album sections + coca-cola
  const showBanner = bannerVisible(state.section, currentLoadFailed());
  
  const albumHeader = document.querySelector("#album-header");
  const readOnlyBanner = document.querySelector("#read-only-banner");
  const controlsPanel = document.querySelector("#controls-panel");
  
  albumHeader.classList.toggle("is-hidden", !showHeader);
  albumHeader.toggleAttribute("hidden", !showHeader);
  
  readOnlyBanner.classList.toggle("is-hidden", !showBanner);
  readOnlyBanner.toggleAttribute("hidden", !showBanner);
  
  controlsPanel.classList.toggle("is-hidden", !isAlbumSection);
  controlsPanel.toggleAttribute("hidden", !isAlbumSection);
  document.querySelector("#index-tabs").toggleAttribute("hidden", !isAlbumSection);
  document.body.dataset.view = state.section;
  if (state.section !== "inicio") unmountHome();

  // La exportación queda a mano justo donde se consulta la lista.
  const exportMode = { faltantes: ["pdf-missing", "pdf_missing"], repetidos: ["pdf-duplicates", "pdf_duplicates"] }[state.section];
  document.querySelector("#header-action").innerHTML = exportMode
    ? `<button type="button" class="btn" data-action="${exportMode[0]}">${icon("pdf")}${t(exportMode[1])}</button>`
    : "";

  if (showHeader) {
    document.querySelector("#section-title").textContent = t(state.section);
    document.querySelector("#results-count").textContent = `${filtered.length} ${t(filtered.length === 1 ? "sticker_visible" : "stickers_visible")}`;
    document.querySelector("#progress-detail").textContent =
      `${stats.obtenidos} / ${stats.total}`;
  }

  if (state.section === "inicio") {
    renderHomeView(stats);
  } else if (state.section === "stats") {
    renderStatsView(stats);
  } else {
    renderCollectionView(filtered);
  }
}

export function mapAuthError(message) {
  const m = (message || "").toLowerCase();
  if (m.includes("already registered") || m.includes("already exists") || m.includes("user already")) return t("auth.error.already_registered");
  if (m.includes("invalid login") || m.includes("invalid credentials") || m.includes("wrong password")) return t("auth.error.invalid_credentials");
  if (m.includes("email not confirmed") || m.includes("not confirmed")) return t("auth.error.email_not_confirmed");
  if (m.includes("password") && (m.includes("least") || m.includes("short") || m.includes("weak"))) return t("auth.error.weak_password");
  if (m.includes("rate limit") || m.includes("rate_limit") || m.includes("too many") || m.includes("429") || m.includes("exceeded") || m.includes("over_email")) return t("auth.error.rate_limit");
  if (m.includes("invalid email") || m.includes("email format") || m.includes("valid email")) return t("auth.error.invalid_email");
  if (m.includes("otp_expired") || m.includes("token has expired") || m.includes("expired or is invalid")) return t("auth.error.link_expired");
  if (m.includes("network_timeout") || m.includes("fetch") || m.includes("failed to fetch") || m.includes("networkerror")) return t("auth.error.network");
  return message;
}

function showAuthError(msg) {
  const el = document.querySelector("#auth-error");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
}

function clearAuthError() {
  const el = document.querySelector("#auth-error");
  if (el) el.classList.add("hidden");
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  clearAuthError();

  const email = document.querySelector("#auth-email").value.trim();
  if (state.authMode !== "update" && !email) {
    showAuthError(t("auth.error.invalid_email"));
    return;
  }

  if (!isAuthRuntimeAvailable()) {
    showAuthError(t("toast.login_server"));
    return;
  }

  const supabase = await ensureSupabaseClient();
  if (!supabase) {
    showAuthError(t(state.cloudUnavailable ? "auth.error.cloud_unavailable" : "toast.login_server"));
    renderStatus();
    return;
  }

  const submitBtn = document.querySelector("#auth-submit");
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "…";

  try {
    // Update password mode
    if (state.authMode === "update") {
      const password = document.querySelector("#auth-password").value;
      const confirmPassword = document.querySelector("#auth-password-confirm").value;
      if (!password || password.length < 6) {
        showAuthError(t("auth.error.weak_password"));
        return;
      }
      if (password !== confirmPassword) {
        showAuthError(t("auth.error.password_mismatch"));
        return;
      }
      // Verify the recovery session is still valid before calling updateUser
      const { data: { session: currentSession } } = await supabase.auth.getSession();
      if (!currentSession) {
        showAuthError(t("toast.password_update_error"));
        return;
      }
      // Race against a 15-second timeout so the button never hangs forever
      let updateResult;
      try {
        updateResult = await Promise.race([
          supabase.auth.updateUser({ password }),
          new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15_000)),
        ]);
      } catch (e) {
        showAuthError(t("toast.password_update_error"));
        return;
      }
      const { error } = updateResult;
      if (error) {
        showAuthError(mapAuthError(error.message) || t("toast.password_update_error"));
        return;
      }
      closeAuthModal();
      showToast(t("toast.password_updated"));
      return;
    }

    // Reset password mode
    if (state.authMode === "reset") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname,
      });
      if (error) {
        showAuthError(mapAuthError(error.message) || t("toast.reset_email_error"));
        return;
      }
      closeAuthModal();
      showToast(t("toast.reset_email_sent"));
      return;
    }

    const password = document.querySelector("#auth-password").value;

    const action =
      state.authMode === "register"
        ? supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: window.location.origin + window.location.pathname },
          })
        : supabase.auth.signInWithPassword({ email, password });

    const { data, error } = await action;
    if (error) {
      showAuthError(mapAuthError(error.message));
      return;
    }

    // Supabase can signal "already registered" in two ways when email enumeration prevention is on:
    // 1. identities:[] — email exists but fake-success returned
    // 2. identities undefined / user null — some project configs return this
    if (state.authMode === "register") {
      const identities = data?.user?.identities;
      if (!identities || identities.length === 0) {
        showAuthError(t("auth.error.already_registered"));
        return;
      }
    }

    closeAuthModal();
    showToast(state.authMode === "register" ? t("toast.account_created") : t("toast.signed_in"));
  } catch (err) {
    console.error("Auth submission error:", err);
    showAuthError(mapAuthError(err?.message || err || "Error de conexión. Inténtalo de nuevo."));
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
}

function switchAuthMode(mode) {
  state.authMode = mode;
  clearAuthError();
  const isReset = mode === "reset";
  const isLogin = mode === "login";
  const isUpdate = mode === "update";

  document.querySelector("#auth-title").textContent =
    t(mode === "login" ? "auth.title.login" : mode === "register" ? "auth.title.register" : mode === "reset" ? "auth.title.reset" : "auth.title.update");
  document.querySelector("#auth-submit").textContent =
    t(mode === "login" ? "auth.submit.login" : mode === "register" ? "auth.submit.register" : mode === "reset" ? "auth.submit.reset" : "auth.submit.update");
  
  const toggleBtn = document.querySelector("#toggle-auth-mode");
  if (toggleBtn) {
    toggleBtn.textContent = t(isReset ? "auth.toggle.back_to_login" : isLogin ? "auth.toggle.to_register" : "auth.toggle.to_login");
    toggleBtn.classList.toggle("hidden", isUpdate);
  }

  // Dynamic required toggle to prevent HTML5 validation errors on hidden fields
  const emailInput = document.querySelector("#auth-email");
  if (emailInput) {
    if (isUpdate) {
      emailInput.removeAttribute("required");
    } else {
      emailInput.setAttribute("required", "required");
    }
  }

  // Show/hide reset or update hint
  const hint = document.querySelector("#auth-reset-hint");
  if (hint) {
    hint.textContent = isReset ? t("auth.reset_hint") : isUpdate ? t("auth.update_hint") : "";
    hint.classList.toggle("hidden", !isReset && !isUpdate);
  }

  // Only advertise OAuth providers confirmed as enabled in Supabase.
  const oauth = document.querySelector("#auth-oauth");
  const divider = document.querySelector("#auth-divider");
  const showGoogle = state.googleAuthEnabled && !isReset && !isUpdate;
  if (oauth) oauth.classList.toggle("hidden", !showGoogle);
  if (divider) divider.classList.toggle("hidden", !showGoogle);

  // Show/hide email label (hidden in update mode)
  const emailLabel = document.querySelector("#auth-email")?.closest("label");
  if (emailLabel) emailLabel.classList.toggle("hidden", isUpdate);

  // Show/hide password field + forgot button (hidden in reset mode)
  const pwLabel = document.querySelector("#auth-password")?.closest("label");
  if (pwLabel) pwLabel.classList.toggle("hidden", isReset);
  const confirmWrap = document.querySelector("#auth-password-confirm-wrap");
  if (confirmWrap) confirmWrap.classList.toggle("hidden", !isUpdate);
  const forgotWrap = document.querySelector("#forgot-password")?.closest("div");
  if (forgotWrap) forgotWrap.classList.toggle("hidden", isReset || !isLogin);

  // Update password required and minlength attributes dynamically to prevent HTML5 validation errors on hidden fields
  const pwInput = document.querySelector("#auth-password");
  if (pwInput) {
    pwInput.setAttribute("autocomplete", isUpdate ? "new-password" : "current-password");
    if (isReset) {
      pwInput.removeAttribute("required");
      pwInput.removeAttribute("minlength");
    } else {
      pwInput.setAttribute("required", "required");
      pwInput.setAttribute("minlength", "6");
    }
  }

  const confirmInput = document.querySelector("#auth-password-confirm");
  if (confirmInput) {
    if (isUpdate) {
      confirmInput.setAttribute("required", "required");
      confirmInput.setAttribute("minlength", "6");
    } else {
      confirmInput.removeAttribute("required");
      confirmInput.removeAttribute("minlength");
      confirmInput.value = "";
    }
  }
}

async function handleForgotPassword() {
  switchAuthMode("reset");
  document.querySelector("#auth-email").focus();
}

async function handleSignOut() {
  if (state.supabase) {
    try {
      await Promise.race([
        state.supabase.auth.signOut(),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 5_000)),
      ]);
    } catch (err) {
      console.warn("Supabase signOut error, proceeding with local sign out:", err);
    }
  }

  // Issue #6: fully reset all auth-related state after sign-out.
  // Do NOT unsubscribe the auth listener here — it must remain active so that
  // subsequent sign-in events are processed correctly. The listener is only
  // torn down if the Supabase client itself is replaced.
  state.session = null;
  state.isSyncing = false;
  state.syncError = false;
  state.loadError = false;
  // Bump generation so any in-flight loadRemoteProgress call is abandoned.
  _syncGeneration++;
  state.stickers = state.catalog;
  // Issue #6: clear the success/sync banner that would otherwise persist.
  setBannerMessage(t("banner.not_signed_in"), "muted");
  renderApp();
}

export async function resetAlbum({ confirm = (message) => window.confirm(message), notify = showToast } = {}) {
  if (!state.session || !state.supabase) {
    notify(t("toast.reset_session"));
    return false;
  }

  // Igual que los cromos y los PDF: sin el álbum cargado no se toca la nube.
  if (state.loadError) {
    notify(t("toast.load_locked"));
    return false;
  }

  if (!confirm(t("confirm.reset"))) {
    return false;
  }

  // Missing error handling: the Supabase call can throw on network errors
  // (not just return {error}). Wrap in try/catch to avoid unhandled rejections.
  let error = null;
  try {
    ({ error } = await state.supabase
      .from("user_sticker_progress")
      .delete()
      .eq("user_id", state.session.user.id));
  } catch (e) {
    error = e;
  }

  if (error) {
    notify(t("toast.reset_error"));
    return false;
  }

  state.stickers = state.catalog;
  renderApp();
  notify(t("toast.reset_success"));
  return true;
}

const loadJsPdf = () => import("https://esm.sh/jspdf@4.2.1");

/**
 * Genera y descarga el PDF de faltantes o repetidos. Si jsPDF no carga (sin red,
 * CDN bloqueado) o falla al generar, avisa con un toast en vez de dejar una
 * promesa rechazada en silencio. Devuelve true solo si el PDF se guardó.
 */
/**
 * Una línea del PDF escrita como frase, sin puntos medios de separador:
 * "MEX3 Edson Álvarez (México, grupo A)" y, en repetidos, ", 2 repetidos".
 */
export function pdfLine(sticker, mode) {
  const group = /^[A-L]$/.test(sticker.grupo) ? `${t("group_letter").toLowerCase()} ${sticker.grupo}` : sticker.grupo;
  const where = sticker.pais === sticker.grupo ? group : `${sticker.pais}, ${group}`;
  const base = `${sticker.numero} ${sticker.nombre} (${where})`;
  if (mode === "faltantes") return base;
  const n = sticker.repetidos;
  return `${base}, ${n} ${t(n === 1 ? "card.dupe" : "card.dupes")}`;
}

export async function exportPdf(mode, { loadLib = loadJsPdf, notify = showToast } = {}) {
  if (!isAuthRuntimeAvailable()) {
    notify(t("toast.export_server"));
    return false;
  }

  if (!state.session) {
    openAuthModal();
    return false;
  }

  // Sin el álbum cargado el PDF diría que faltan todos los cromos.
  if (state.loadError) {
    notify(t("toast.load_locked"));
    return false;
  }

  // Un doble toque no debe lanzar dos descargas a la vez.
  if (exportPdf.busy) return false;
  exportPdf.busy = true;

  try {
    const { jsPDF } = await loadLib();
    const stickers = sortStickers(
      filterStickers(state.stickers, {
        section: mode === "faltantes" ? "faltantes" : "repetidos",
        filter: mode,
        query: "",
        selectedGroup: "all",
        selectedTeam: "all",
        selectedPage: "all",
      }),
    );

    const doc = new jsPDF();
    const dateStamp = new Date().toLocaleString("es-ES");
    let y = 18;

    doc.setFontSize(18);
    doc.text(mode === "faltantes" ? t("pdf.missing_title") : t("pdf.duplicates_title"), 14, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(`${t("pdf.user")}: ${state.session.user.email}`, 14, y);
    y += 6;
    doc.text(`${t("pdf.generated")}: ${dateStamp}`, 14, y);
    y += 8;

    stickers.forEach((sticker, index) => {
      if (y > 280) {
        doc.addPage();
        y = 18;
      }

      const line = pdfLine(sticker, mode);

      const wrapped = doc.splitTextToSize(line, 180);
      if (y + wrapped.length * 6 > 280) {
        doc.addPage();
        y = 18;
      }
      doc.text(wrapped, 14, y);
      y += wrapped.length * 6;

      // (removed dead code: condition `index === stickers.length - 1 && stickers.length === 0`
      //  is logically impossible — the forEach body never executes when length is 0)
    });

    if (stickers.length === 0) {
      doc.text(t("toast.no_stickers"), 14, y);
    }

    doc.save(mode === "faltantes" ? t("pdf.filename_missing") : t("pdf.filename_duplicates"));
    return true;
  } catch (error) {
    console.warn("exportPdf failed:", error);
    notify(t("toast.pdf_error"));
    return false;
  } finally {
    exportPdf.busy = false;
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openAlbumAt(group, team) {
  state.section = "all";
  state.filter = "todos";
  state.query = "";
  state.viewMode = "group";
  state.selectedGroup = group;
  state.selectedTeam = team;
  state.selectedPage = "all";
  renderApp();
  scrollToTop();
}

function bindEvents() {
  // Issue #7: guard against duplicate listener registration if bindEvents() is
  // ever called more than once (e.g. during a hot-reload or re-init).
  if (_eventsBound) return;
  _eventsBound = true;

  document.addEventListener("click", async (event) => {
    const sectionButton = event.target.closest("[data-section]");
    if (sectionButton) {
      state.section = sectionButton.dataset.section;
      // Reset transient UI state on section change so the new view is never
      // contaminated by a search or filter left over from another section.
      state.query = "";
      state.filter = "todos";
      // Issue #10: close and reset the mobile search panel on section navigation.
      const mobilePanel = document.querySelector("#mobile-search-panel");
      if (mobilePanel) mobilePanel.classList.add("hidden");
      const mobileQInput = document.querySelector("#mobile-query-input");
      if (mobileQInput) mobileQInput.value = "";
      renderApp();
      scrollToTop();
      return;
    }

    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
      state.filter = filterButton.dataset.filter;
      renderApp();
      return;
    }

    const indexTab = event.target.closest("[data-index-group]");
    if (indexTab) {
      state.selectedGroup = indexTab.dataset.indexGroup;
      state.selectedTeam = "all";
      state.selectedPage = "all";
      renderApp();
      const nav = document.querySelector("#index-tabs");
      nav.querySelector(".is-active")?.focus({ preventScroll: true });
      // El índice es fijo: al cambiar de grupo se empieza por su primera página.
      const content = document.querySelector("#collection-content").getBoundingClientRect().top + window.scrollY;
      const target = content - nav.getBoundingClientRect().bottom;
      if (window.scrollY > target) window.scrollTo({ top: target, behavior: "instant" });
      return;
    }

    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "open-team") {
      openAlbumAt(action.dataset.group, action.dataset.team);
      return;
    }
    if (action?.dataset.action === "open-auth") {
      openAuthModal();
      return;
    }
    if (action?.dataset.action === "clear-filters") {
      Object.assign(state, { filter: "todos", query: "", selectedGroup: "all", selectedTeam: "all", selectedPage: "all" });
      renderApp();
      return;
    }
    if (action?.dataset.action === "pdf-missing" || action?.dataset.action === "pdf-duplicates") {
      await exportPdf(action.dataset.action === "pdf-missing" ? "faltantes" : "repetidos");
      return;
    }
    if (action?.dataset.action === "toggle-sticker") {
      await updateSticker(action.dataset.stickerId, applyStickerClick);
      return;
    }

    if (action?.dataset.action === "correct-sticker") {
      await updateSticker(action.dataset.stickerId, applyStickerCorrection);
      return;
    }

    if (event.target.closest("[data-lang-toggle]")) {
      state.lang = state.lang === "es" ? "en" : "es";
      // Issue #8: guard against localStorage being unavailable.
      try { localStorage.setItem("panini-lang", state.lang); } catch (_) {}
      renderApp();
      return;
    }

    if (event.target.closest("#auth-trigger")) {
      if (!isAuthRuntimeAvailable()) {
        showToast(t("toast.use_server"));
      } else if (state.session) {
        showToast(`${t("toast.connected_as")} ${state.session.user.email}`);
      } else {
        openAuthModal();
      }
      return;
    }

    if (event.target.closest("#sign-out-button")) {
      await handleSignOut();
      return;
    }

    if (event.target.closest("[data-modal-close]")) {
      const target = event.target.closest("[data-modal-close]").dataset.modalCloseTarget;
      if (target === "#auth-modal") closeAuthModal();
      else closeModal(target);
      return;
    }

    if (event.target.closest("#open-auth")) {
      if (!isAuthRuntimeAvailable()) {
        showToast(t("toast.login_server"));
      } else {
        openAuthModal();
      }
      return;
    }

    if (event.target.closest("#toggle-auth-mode")) {
      const next = state.authMode === "login" ? "register" : "login";
      switchAuthMode(next); // reset→login, register→login, login→register
      return;
    }

    if (event.target.closest("#reset-album")) {
      await resetAlbum();
      return;
    }

    if (event.target.closest("#download-missing-pdf")) {
      await exportPdf("faltantes");
      return;
    }

    if (event.target.closest("#download-repeated-pdf")) {
      await exportPdf("repetidos");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.querySelector("#auth-modal").hidden) closeAuthModal();
  });

  // Logo → home
  document.querySelector("#logo-home")?.addEventListener("click", () => {
    state.section = "inicio";
    renderApp();
    scrollToTop();
  });

  document.querySelector("#query-input").addEventListener("input", (event) => {
    state.query = event.target.value;
    // Auto-navigate to album when searching from home or stats
    if (state.query.trim() && ["inicio", "stats"].includes(state.section)) {
      state.section = "all";
      scrollToTop();
    }
    renderApp();
  });

  // Mobile search panel
  document.querySelector("#mobile-search-toggle")?.addEventListener("click", () => {
    const panel = document.querySelector("#mobile-search-panel");
    panel.classList.remove("hidden");
    document.querySelector("#mobile-query-input").focus();
  });

  document.querySelector("#mobile-search-close")?.addEventListener("click", () => {
    document.querySelector("#mobile-search-panel").classList.add("hidden");
    state.query = "";
    document.querySelector("#mobile-query-input").value = "";
    renderApp();
  });

  document.querySelector("#mobile-query-input")?.addEventListener("input", (event) => {
    state.query = event.target.value;
    if (state.query.trim() && ["inicio", "stats"].includes(state.section)) {
      state.section = "all";
      scrollToTop();
    }
    renderApp();
  });

  document.querySelector("#view-mode").addEventListener("change", (event) => {
    state.viewMode = event.target.value;
    renderApp();
  });

  document.querySelector("#group-select").addEventListener("change", (event) => {
    state.selectedGroup = event.target.value;
    state.selectedTeam = "all";
    renderApp();
  });

  document.querySelector("#team-select").addEventListener("change", (event) => {
    state.selectedTeam = event.target.value;
    renderApp();
  });

  document.querySelector("#page-select").addEventListener("change", (event) => {
    state.selectedPage = event.target.value;
    renderApp();
  });

  document.querySelector("#auth-form").addEventListener("submit", handleAuthSubmit);
  document.querySelector("#forgot-password")?.addEventListener("click", handleForgotPassword);
  document.querySelectorAll("[data-retry-load]").forEach((el) => el.addEventListener("click", retryRemoteLoad));

  document.querySelector("#auth-google")?.addEventListener("click", async () => {
    try {
      if (!state.googleAuthEnabled) {
        showAuthError(t("auth.error.provider_disabled"));
        return;
      }
      const supabase = await ensureSupabaseClient();
      // Missing null check: ensureSupabaseClient() returns null on file:// or
      // missing config. Guard before dereferencing to avoid TypeError.
      if (!supabase) {
        showToast(t(state.cloudUnavailable ? "auth.error.cloud_unavailable" : "toast.login_server"));
        return;
      }
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin + window.location.pathname,
        },
      });
      if (error) throw error;
    } catch (err) {
      console.error("Google OAuth error:", err.message);
    }
  });
}

let _retryingLoad = false;

/**
 * El único camino de reintento, igual que el arranque: primero se conecta con
 * la nube (vuelve a cargar el SDK si "La nube no responde") y después se pide
 * el álbum (si "No pudimos cargar tu álbum"). Devuelve false si ya había un
 * intento en marcha o si este falló.
 */
export async function retryAlbumLoad({ connect = ensureSupabaseClient, load = loadRemoteProgress } = {}) {
  if (state.isSyncing || _retryingLoad) return false;
  _retryingLoad = true;
  try {
    await connect();
    await load();
    return true;
  } catch (error) {
    console.warn("retryAlbumLoad failed:", error?.message);
    return false;
  } finally {
    _retryingLoad = false;
  }
}

/**
 * Cuánto más hay que esperar para que "Sincronizando…" se vea antes de que
 * vuelva el aviso de fallo. Sin conexión el intento falla en milisegundos y,
 * sin esta pausa, el aviso parecería no haber hecho nada.
 */
export const RETRY_FEEDBACK_MS = 700;
export function retryFeedbackDelay(elapsedMs, minMs = RETRY_FEEDBACK_MS) {
  return Math.max(0, minMs - Math.max(0, elapsedMs || 0));
}

// "Reintentar" (en el aviso de arriba y junto al indicador): vuelve a pedir el
// álbum a la nube. Los dos botones se desactivan mientras se reintenta y el
// aviso dice "Sincronizando…"; si falla otra vez, el aviso rojo vuelve y su
// role="alert" lo anuncia de nuevo.
async function retryRemoteLoad() {
  if (state.isSyncing || _retryingLoad) return;
  const buttons = [...document.querySelectorAll("[data-retry-load]")];
  buttons.forEach((button) => { button.disabled = true; });
  state.retryPending = true;
  renderStatus();
  const started = Date.now();
  try {
    await retryAlbumLoad();
    const wait = currentLoadFailed() ? retryFeedbackDelay(Date.now() - started) : 0;
    if (wait) await new Promise((resolve) => { setTimeout(resolve, wait); });
  } finally {
    state.retryPending = false;
    buttons.forEach((button) => { button.disabled = false; });
    renderApp();
  }
}

async function hydrateApp() {
  document.body.insertAdjacentHTML("afterbegin", artSprite());
  document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
  document.querySelector("#sort-panel").open = window.matchMedia("(min-width: 768px)").matches;
  loadViewState();   // always resets section to "inicio"
  bindEvents();
  renderApp();       // instant first paint — home page, no flash of stale HTML

  try {
    // INITIAL_SESSION is intentionally ignored by the auth listener so startup
    // has one deterministic synchronization path, including authenticated reloads.
    await ensureSupabaseClient();
    await loadRemoteProgress();
  } catch (err) {
    console.warn("Supabase not available:", err.message);
  }
  renderApp();       // re-render with remote data (or catalog if offline/logged-out)
}

if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    hydrateApp().catch((error) => {
      console.error(error);
      showToast(t("toast.init_error"));
    });
  });
}
