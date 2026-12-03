/* Alícuota · interfaz. Todo se guarda en el dispositivo. */
(function () {
  "use strict";
  var M = window.Motor, BASICAS = window.ALICUOTA_RECETAS, REFS = window.ALICUOTA_REFS, AREAS_ES = window.ALICUOTA_AREAS, PEND_ES = window.ALICUOTA_PENDIENTES, EN = window.ALICUOTA_EN;
  var VERSION = "1.1.0";
  var AUTOR = "Mauricio Salas-Salinas";
  var CLAVE = "alicuota.v1";

  /* ───────── Idioma ───────── */
  var IDIOMA = "es";
  function T(es, en) { return IDIOMA === "en" ? en : es; }
  var BAS = BASICAS, AREAS = AREAS_ES, PEND = PEND_ES;
  function localizar(r) {
    if (IDIOMA !== "en") return r;
    var t = EN.RECETAS[r.id] || {}, c = JSON.parse(JSON.stringify(r));
    ["nombre", "variante", "ph", "ubicacion", "seguridad", "esterilizacion", "nStock"].forEach(function (k) { if (t[k] !== undefined) c[k] = t[k]; });
    if (t.pasos) c.pasos.forEach(function (p, i) { if (t.pasos[i]) p.t = t.pasos[i]; });
    if (t.notas) c.notas = t.notas.slice();
    c.componentes.forEach(function (x) {
      if (EN.NOMBRES[x.n]) x.n = EN.NOMBRES[x.n];
      if (x.nota && EN.NOTAS_COMP[x.nota]) x.nota = EN.NOTAS_COMP[x.nota];
      if (x.calculado && t.calculado) x.calculado = t.calculado;
    });
    if (c.opciones) { if (t.opcionesEtiqueta) c.opciones.etiqueta = t.opcionesEtiqueta; c.opciones.lista.forEach(function (x) { if (EN.NOMBRES[x.n]) x.n = EN.NOMBRES[x.n]; }); }
    if (c.factores && t.factores) c.factores.forEach(function (f, i) { if (t.factores[i]) f.n = t.factores[i]; });
    if (c.partes && t.partes) Object.keys(c.partes).forEach(function (k) { if (t.partes[k]) c.partes[k].nombre = t.partes[k]; });
    return c;
  }
  function aplicarIdioma() {
    IDIOMA = DB.ajustes.idioma === "en" ? "en" : "es";
    window.ALICUOTA_IDIOMA = IDIOMA;
    window.ALICUOTA_DECIMAL = DB.ajustes.decimal || (IDIOMA === "en" ? "." : ",");
    document.documentElement.lang = IDIOMA;
    try { localStorage.setItem("alicuota.idioma", IDIOMA); } catch (e) {}
    BAS = BASICAS.map(localizar);
    AREAS = AREAS_ES.map(function (a) { return IDIOMA === "en" ? { id: a.id, nombre: EN.AREAS[a.id] || a.nombre, color: a.color } : a; });
    PEND = IDIOMA === "en" ? EN.PENDIENTES : PEND_ES;
    UI.entradas = {};
  }

  /* ───────── Almacenamiento: IndexedDB (principal) + localStorage (copia de seguridad) ───────── */
  var almacenOK = true, idbOK = false, idb = null;
  function nuevoDB() { return { mias: [], registros: [], sesion: null, timers: [], ajustes: { regla: "mayor", operador: "", avisoVisto: false, idioma: "es", decimal: "" } }; }
  function normalizar(d) { var b = nuevoDB(); if (!d || typeof d !== "object") return b; d.ajustes = Object.assign(b.ajustes, d.ajustes || {}); d.mias = d.mias || []; d.registros = d.registros || []; d.timers = d.timers || []; return d; }
  var DB = nuevoDB();
  function abrirIDB() {
    return new Promise(function (ok) {
      try {
        if (!window.indexedDB) return ok(null);
        var req = indexedDB.open("alicuota", 1);
        req.onupgradeneeded = function () { req.result.createObjectStore("datos"); };
        req.onsuccess = function () { ok(req.result); };
        req.onerror = function () { ok(null); };
        req.onblocked = function () { ok(null); };
      } catch (e) { ok(null); }
    });
  }
  function leerIDB() {
    return new Promise(function (ok) {
      try { var tx = idb.transaction("datos", "readonly").objectStore("datos").get("estado"); tx.onsuccess = function () { ok(tx.result || null); }; tx.onerror = function () { ok(null); }; }
      catch (e) { ok(null); }
    });
  }
  function leerLS() { try { var t = localStorage.getItem(CLAVE); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
  function cargar() {
    return abrirIDB().then(function (db) {
      idb = db; idbOK = !!db;
      return idbOK ? leerIDB() : null;
    }).then(function (d) {
      var ls = leerLS();
      DB = normalizar(d || ls);
      if (!d && ls) guardar();
    });
  }
  function guardar() {
    var copia = JSON.parse(JSON.stringify(DB)), escrito = false;
    if (idbOK) { try { idb.transaction("datos", "readwrite").objectStore("datos").put(copia, "estado"); escrito = true; } catch (e) { idbOK = false; } }
    try { localStorage.setItem(CLAVE, JSON.stringify(copia)); escrito = true; } catch (e) {}
    almacenOK = escrito;
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

  /* ───────── Utilidades ───────── */
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(v) { if (v === undefined || v === null || v === "") return NaN; return parseFloat(String(v).replace(",", ".")); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function loc() { return IDIOMA === "en" ? "en-US" : "es-PE"; }
  function hora(d) { d = new Date(d); return d.toLocaleTimeString(loc(), { hour: "2-digit", minute: "2-digit" }); }
  function fecha(d) { d = new Date(d); return d.toLocaleDateString(loc(), { day: "2-digit", month: "2-digit", year: "numeric" }); }
  function area(id) { for (var i = 0; i < AREAS.length; i++) if (AREAS[i].id === id) return AREAS[i]; return { nombre: T("Mis variantes", "My variants"), color: "arena" }; }
  function toast(t) { var d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }
  function aTexto(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent; }
  function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function getReceta(id) {
    for (var i = 0; i < BAS.length; i++) if (BAS[i].id === id) return BAS[i];
    for (var j = 0; j < DB.mias.length; j++) if (DB.mias[j].id === id) return DB.mias[j];
    return null;
  }
  function esMia(r) { return r && String(r.id).indexOf("m-") === 0; }
  function refsApa(r) { return esMia(r) ? (r.refsApa || []) : r.refs.map(function (k) { return REFS[k]; }); }
  function citaCorta(apa) { var m = /^([^,(]+).*?\((\d{4}|s\.f\.)\)/.exec(apa); return m ? m[1].trim() + " (" + m[2] + ")" : apa.slice(0, 40); }
  function tipoTxt(r) { return r.tipo === "reaccion" ? T("Reacción", "Reaction") : r.tipo === "dilucion" ? T("Dilución", "Dilution") : T("Solución / medio", "Solution / medium"); }
  function citaTipoTxt(r) {
    if (esMia(r)) return r.origenNombre ? T("Variante basada en · modificación del usuario, no verificada", "Variant based on · user modification, not verified") : T("Receta del usuario · no verificada", "User recipe · not verified");
    return r.citaTipo === "adaptada de" ? T("Adaptada de", "Adapted from") : (r.manual ? T("Según manual oficial", "According to official manual") : T("Según", "According to"));
  }
  function reglas() { return [["mayor", T("El mayor: 10 % o 1 reacción", "The larger: 10 % or 1 reaction")], ["diez", "10 %"], ["una", T("1 reacción extra", "1 extra reaction")], ["ninguno", T("Sin exceso", "No excess")]]; }
  var esStandalone = window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);

  var ICONOS = {
    inicio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4V15h-5v5.5h-4A1.5 1.5 0 0 1 4 19z"/></svg>',
    recetas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6.5L5.3 18a2 2 0 0 0 1.8 3h9.8a2 2 0 0 0 1.8-3L14 9.5V3"/><path d="M7.5 15h9"/></svg>',
    herramientas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h4"/></svg>',
    registros: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10l1.5 1.5 3-3M8.5 16h7"/></svg>',
    mas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>',
    variante: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="12" r="2.2"/><path d="M6 8.2v7.6M8 6.8c5 .5 7.5 2 8.2 3.6"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  /* ───────── Marco y navegación ───────── */
  function marco(contenido, opts) {
    opts = opts || {};
    var ruta = location.hash || "#/";
    function act(p) {
      if (p === "#/") return (ruta === "#/" || ruta === "#") ? "act" : "";
      if (p === "#/recetas") return (ruta.indexOf("#/recetas") === 0 || ruta.indexOf("#/r/") === 0 || ruta.indexOf("#/editar") === 0 || ruta === "#/checklist" || ruta === "#/variante") ? "act" : "";
      return ruta.indexOf(p) === 0 ? "act" : "";
    }
    return '<div class="app"><header class="barra">' +
      (opts.volver ? '<button class="volver" data-act="volver" aria-label="' + T("Volver", "Back") + '"><span aria-hidden="true">‹</span> ' + esc(opts.volver) + '</button>' :
        '<a class="marca-enlace" href="#/"><img src="icons/icon-192.png" alt="" width="34" height="34"><span class="marca-bloque"><span class="marca">Alícuota</span><span class="marca-sub">LAB SOLUTIONS</span></span></a>') +
      '</header><main>' + contenido + '</main>' +
      '<nav class="inferior no-print"><div class="in">' +
      '<a href="#/" class="' + act("#/") + '">' + ICONOS.inicio + T("Inicio", "Home") + '</a>' +
      '<a href="#/recetas" class="' + act("#/recetas") + '">' + ICONOS.recetas + T("Recetas", "Recipes") + '</a>' +
      '<a href="#/herramientas" class="' + act("#/herramientas") + '">' + ICONOS.herramientas + T("Herramientas", "Tools") + '</a>' +
      '<a href="#/registros" class="' + act("#/registro") + '">' + ICONOS.registros + T("Registros", "Records") + '</a>' +
      '<a href="#/mas" class="' + act("#/mas") + '">' + ICONOS.mas + T("Más", "More") + '</a>' +
      '</div></nav></div>';
  }
  function pintar(html, opts) { document.getElementById("raiz").innerHTML = marco(html, opts); window.scrollTo(0, 0); }

  var UI = { pestana: "basicas", filtro: "todas", busqueda: "", busquedaBase: "", entradas: {}, editor: null, finalizarIgual: false, medio: { modo: "vol", preset: "" } };

  function router() {
    var h = location.hash || "#/";
    var partes = h.slice(2).split("/");
    try {
      if (h === "#/" || h === "#") return vistaInicio();
      if (partes[0] === "recetas") return vistaRecetas();
      if (partes[0] === "variante") return vistaElegirBase();
      if (partes[0] === "r") return vistaReceta(decodeURIComponent(partes[1]));
      if (partes[0] === "editar") return vistaEditor(decodeURIComponent(partes[1] || "nueva"));
      if (partes[0] === "checklist") return vistaChecklist();
      if (partes[0] === "registros") return vistaRegistros();
      if (partes[0] === "registro") return vistaRegistro(decodeURIComponent(partes[1]));
      if (partes[0] === "herramientas") return vistaHerramientas();
      if (partes[0] === "mas") return vistaMas();
      vistaInicio();
    } catch (e) {
      pintar('<div class="aviso err">' + T("Ocurrió un error al mostrar esta pantalla: ", "An error occurred while showing this screen: ") + esc(e.message) + '</div><a class="btn" href="#/">' + T("Ir al inicio", "Go home") + '</a>');
    }
  }
  window.addEventListener("hashchange", router);

  function avisosEnCurso() {
    var h = "";
    if (DB.sesion) h += '<a class="aviso inf enlace" href="#/checklist"><b>' + T("Checklist en curso:", "Checklist in progress:") + '</b> ' + esc(DB.sesion.nombre) + ' · ' + DB.sesion.items.filter(function (i) { return i.hecho; }).length + '/' + DB.sesion.items.length + ' ' + T("pasos. Continuar ›", "steps. Continue ›") + '</a>';
    var activos = DB.timers.filter(function (t) { return t.fin > Date.now(); }).length;
    if (DB.timers.length) h += '<a class="aviso adv enlace" href="' + (DB.sesion ? "#/checklist" : "#/herramientas") + '">⏱ ' + (activos ? activos + T(" temporizador(es) en marcha", " timer(s) running") : T("Temporizador terminado", "Timer finished")) + '. ' + T("Ver ›", "View ›") + '</a>';
    return h;
  }

  /* ───────── INICIO (bienvenida) ───────── */
  function vistaInicio() {
    var h = avisosEnCurso();
    h += '<section class="hero"><img src="img/logo.png" alt="Alícuota · Lab Solutions" class="hero-logo">' +
      '<h1>' + T("Bienvenido a Alícuota", "Welcome to Alícuota") + '</h1>' +
      '<p>' + T("Tu asistente de banco para el laboratorio. Calcula y escala medios de cultivo, reactivos, buffers y mezclas de reacción a tu volumen; sigue cada procedimiento paso a paso con temporizadores y guarda un registro en PDF.",
        "Your lab bench assistant. Calculate and scale culture media, reagents, buffers and reaction mixes to your volume; follow each procedure step by step with timers and keep a PDF record.") + '</p>' +
      '<p class="hero-sub">' + T("Cada receta básica cita su fuente científica o manual oficial.", "Every basic recipe cites its scientific source or official manual.") + '</p></section>';
    if (!DB.ajustes.avisoVisto) h += '<div class="tarjeta aviso-inicial"><h3>' + T("Antes de empezar", "Before you start") + '</h3><p class="sub">' + T("Las cantidades se calculan a partir de las fuentes citadas (APA 7). Contrasta siempre con la fuente original, la ficha técnica y la hoja de seguridad de cada reactivo.", "Amounts are calculated from the cited sources (APA 7). Always check them against the original source, the technical sheet and the safety data sheet of each reagent.") + '</p><div class="acciones" style="margin-bottom:0"><button class="btn prim mini" data-act="aviso-ok">' + T("Entendido", "Got it") + '</button></div></div>';
    h += '<div class="accesos">' +
      acceso("#/recetas", ICONOS.recetas, T("Preparar una receta", "Prepare a recipe"), T(BAS.length + " recetas verificadas", BAS.length + " verified recipes")) +
      acceso("#/herramientas", ICONOS.herramientas, T("Herramientas", "Tools"), T("Medio deshidratado, diluciones, molaridad", "Dehydrated media, dilutions, molarity")) +
      '<a class="acceso" href="#/recetas" data-act="ir-mias">' + ICONOS.variante + '<b>' + T("Mis variantes", "My variants") + '</b><span>' + T("Modifica una receta base", "Modify a base recipe") + '</span></a>' +
      acceso("#/registros", ICONOS.registros, T("Registros", "Records"), DB.registros.length ? T(DB.registros.length + " guardados", DB.registros.length + " saved") : T("Historial en PDF", "PDF history")) +
      '</div>';
    h += '<h2>' + T("Áreas", "Areas") + '</h2><div class="areas">' + AREAS.map(function (a) {
      var n = BAS.filter(function (r) { return r.area === a.id; }).length;
      return '<button class="area-tarjeta c-' + a.color + '" data-act="ir-area" data-v="' + a.id + '"><b>' + esc(a.nombre) + '</b><span>' + n + ' ' + (n === 1 ? T("receta", "recipe") : T("recetas", "recipes")) + ' ›</span></button>';
    }).join("") + '</div>';
    pintar(h);
  }
  function acceso(href, icono, t, s) { return '<a class="acceso" href="' + href + '">' + icono + '<b>' + t + '</b><span>' + s + '</span></a>'; }

  /* ───────── RECETAS ───────── */
  function filtrar(lista, q) {
    return lista.filter(function (r) {
      if (UI.pestana === "basicas" && UI.filtro !== "todas" && r.area !== UI.filtro) return false;
      if (!q) return true;
      return (r.nombre + " " + (r.variante || "") + " " + r.componentes.map(function (c) { return c.n; }).join(" ")).toLowerCase().indexOf(q) >= 0;
    });
  }
  function vistaRecetas() {
    var lista = UI.pestana === "basicas" ? BAS : DB.mias;
    var h = avisosEnCurso();
    h += '<h1>' + T("Recetas", "Recipes") + '</h1>';
    h += '<div class="pestanas" role="tablist"><button data-act="pestana" data-v="basicas" class="' + (UI.pestana === "basicas" ? "act" : "") + '">' + T("Básicas", "Basic") + ' (' + BAS.length + ')</button><button data-act="pestana" data-v="mias" class="' + (UI.pestana === "mias" ? "act" : "") + '">' + T("Mis variantes", "My variants") + ' (' + DB.mias.length + ')</button></div>';
    h += '<input class="buscar" id="buscar" type="search" placeholder="' + T("Buscar por nombre o reactivo", "Search by name or reagent") + '" value="' + esc(UI.busqueda) + '" aria-label="' + T("Buscar recetas", "Search recipes") + '">';
    if (UI.pestana === "basicas") {
      h += '<div class="filtros" style="margin-top:10px"><button data-act="filtro" data-v="todas" class="' + (UI.filtro === "todas" ? "act" : "") + '">' + T("Todas", "All") + '</button>' +
        AREAS.map(function (a) { return '<button data-act="filtro" data-v="' + a.id + '" class="' + (UI.filtro === a.id ? "act" : "") + '">' + esc(a.nombre) + '</button>'; }).join("") + '</div>';
    } else {
      h += '<div class="tarjeta variante-cta"><div><b>' + T("Crea una variante", "Create a variant") + '</b><p class="muted" style="margin:2px 0 0">' + T("Parte de una receta básica (por ejemplo, 9K o PDA) y cambia solo lo que necesites: cantidades, componentes o pasos. La variante conserva la cita de la receta original.", "Start from a basic recipe (e.g. 9K or PDA) and change only what you need: amounts, components or steps. The variant keeps the citation of the original recipe.") + '</p></div>' +
        '<div class="acciones" style="margin:10px 0 0"><a class="btn prim" href="#/variante">' + T("Crear variante", "Create variant") + '</a><a class="btn" href="#/editar/nueva">' + T("Receta desde cero", "Recipe from scratch") + '</a></div></div>';
    }
    h += '<div id="lista-recetas">' + htmlLista(filtrar(lista, UI.busqueda.trim().toLowerCase())) + '</div>';
    if (UI.pestana === "basicas") h += '<p class="muted" style="margin-top:16px">' + PEND.length + T(" receta(s) esperan una fuente verificada. ", " recipe(s) await a verified source. ") + '<a href="#/mas">' + T("Ver cuáles", "See which") + '</a>.</p>';
    pintar(h);
    var fa = $(".filtros button.act"); if (fa && fa.parentNode) fa.parentNode.scrollLeft = fa.offsetLeft - 16;
    var b = $("#buscar");
    b.addEventListener("input", function () { UI.busqueda = b.value; $("#lista-recetas").innerHTML = htmlLista(filtrar(UI.pestana === "basicas" ? BAS : DB.mias, b.value.trim().toLowerCase())); });
  }
  function htmlLista(rs, destino) {
    if (!rs.length) {
      if (UI.pestana === "mias" && !UI.busqueda && !destino) return '<div class="vacio"><h3>' + T("Aún no tienes variantes", "No variants yet") + '</h3><p>' + T("Pulsa «Crear variante» y elige la receta base que quieres modificar.", "Tap “Create variant” and choose the base recipe you want to modify.") + '</p></div>';
      return '<div class="vacio"><p>' + T("No hay recetas que coincidan con la búsqueda.", "No recipes match your search.") + '</p></div>';
    }
    return '<div class="lista">' + rs.map(function (r) {
      var a = area(esMia(r) ? (r.areaOrigen || r.area) : r.area);
      var abrir = destino ? ' data-act="variante-de" data-id="' + esc(r.id) + '" href="#/variante"' : ' href="#/r/' + encodeURIComponent(r.id) + '"';
      return '<a class="item"' + abrir + '><div class="item-txt"><div class="t">' + esc(r.nombre) + '</div><div class="v">' + esc(esMia(r) && r.origenNombre ? T("Basada en ", "Based on ") + r.origenNombre : (r.variante || T("Receta propia", "Own recipe"))) + '</div></div><div class="der"><span class="chip c-' + a.color + '">' + esc(esMia(r) ? (r.origenNombre ? T("Variante", "Variant") : T("Propia", "Own")) : a.nombre) + '</span><span class="muted">' + tipoTxt(r) + (r.manual ? T(" · manual", " · manual") : "") + '</span></div></a>';
    }).join("") + '</div>';
  }

  /* Elegir la receta base de una variante */
  function vistaElegirBase() {
    var h = '<h1>' + T("Crear variante", "Create variant") + '</h1><p class="sub">' + T("Elige la receta base. Se copiará completa y podrás cambiar cantidades, agregar o quitar componentes y anotar la modificación.", "Choose the base recipe. It will be copied in full and you can change amounts, add or remove components and describe the modification.") + '</p>';
    h += '<input class="buscar" id="buscar-base" type="search" style="margin-top:12px" placeholder="' + T("Buscar receta base", "Search base recipe") + '" value="' + esc(UI.busquedaBase) + '">';
    var base = BAS.filter(function (r) { return r.tipo !== "dilucion"; });
    function lista(q) { return htmlLista(base.filter(function (r) { return !q || (r.nombre + " " + (r.variante || "")).toLowerCase().indexOf(q) >= 0; }), true); }
    h += '<div id="lista-base" style="margin-top:12px">' + lista(UI.busquedaBase.trim().toLowerCase()) + '</div>';
    pintar(h, { volver: T("Recetas", "Recipes") });
    var b = $("#buscar-base");
    b.addEventListener("input", function () { UI.busquedaBase = b.value; $("#lista-base").innerHTML = lista(b.value.trim().toLowerCase()); });
  }

  /* ───────── DETALLE Y CÁLCULO ───────── */
  function entradas(r) {
    if (!UI.entradas[r.id]) UI.entradas[r.id] = r.tipo === "reaccion" ? { n: 10, regla: DB.ajustes.regla, params: {} } : r.tipo === "dilucion" ? { vol: r.volDefecto, stock: r.stockDefecto, opcion: 0 } : { vol: r.volDefecto || r.base, opcion: 0, rangos: {} };
    return UI.entradas[r.id];
  }
  function calcular(r) {
    var e = entradas(r);
    if (r.tipo === "reaccion") return M.calcReaccion(r, num(e.n), e.regla, e.params);
    if (r.tipo === "dilucion") return M.calcDilucion(r, num(e.vol), num(e.stock), e.opcion);
    return M.calcSolucion(r, num(e.vol), { opcion: e.opcion, rangos: e.rangos });
  }
  function textoOriginal(c, r) {
    if (!c || !c.orig) return null;
    if (r.tipo === "reaccion") { if (c.orig.v !== undefined && c.orig.v !== c.v) return T("original: ", "original: ") + M.fmt(c.orig.v, "µL"); return null; }
    if (c.orig.c !== undefined && (c.orig.c !== c.c || c.orig.u !== c.u)) return T("original: ", "original: ") + M.fmt(c.orig.c * (r.base / (c.orig.base || r.base)), c.orig.u) + T(" por ", " per ") + M.fmt(r.base, "mL");
    return null;
  }

  function vistaReceta(id) {
    var r = getReceta(id);
    if (!r) return pintar('<div class="vacio"><h3>' + T("No se encontró la receta", "Recipe not found") + '</h3><a class="btn" href="#/recetas">' + T("Volver a recetas", "Back to recipes") + '</a></div>');
    var a = area(esMia(r) ? (r.areaOrigen || r.area) : r.area), e = entradas(r), h = "";
    h += '<span class="chip c-' + a.color + '">' + esc(esMia(r) ? (r.origenNombre ? T("Variante", "Variant") : T("Receta propia", "Own recipe")) : a.nombre) + '</span>' + (r.manual ? ' <span class="chip c-arena">' + T("Manual oficial", "Official manual") + '</span>' : "");
    h += '<h1 style="margin-top:8px">' + esc(r.nombre) + '</h1>';
    if (esMia(r) && r.origenNombre) {
      h += '<div class="basada"><div class="etq">' + T("Basada en", "Based on") + '</div><b>' + esc(r.origenNombre) + '</b>' + (r.modificacion ? '<div style="margin-top:6px"><span class="etq">' + T("Modificación", "Modification") + '</span><p style="margin:2px 0 0">' + esc(r.modificacion) + '</p></div>' : "") + '</div>';
    } else if (r.variante) h += '<p class="sub">' + esc(r.variante) + '</p>';
    h += '<div class="tarjeta" style="margin-top:14px">';
    if (r.tipo === "reaccion") {
      h += '<div class="fila"><div class="campo"><label for="in-n">' + T("Número de reacciones", "Number of reactions") + '</label><input id="in-n" data-in="n" inputmode="numeric" value="' + esc(e.n) + '"></div>' +
        '<div class="campo"><label for="in-regla">' + T("Exceso de mezcla", "Mix excess") + '</label><select id="in-regla" data-in="regla">' +
        reglas().map(function (o) { return '<option value="' + o[0] + '"' + (e.regla === o[0] ? " selected" : "") + '>' + o[1] + '</option>'; }).join("") + '</select></div></div>';
      r.componentes.forEach(function (c, i) {
        var p = e.params[i] || {};
        if (c.modo === "masa") {
          h += '<div class="fila">';
          if (c.ug !== undefined) h += '<div class="campo"><label>' + esc(c.n) + T(": cantidad (µg)", ": amount (µg)") + (c.rango ? T(" · fuente: ", " · source: ") + c.rango[0] + '–' + c.rango[1] : "") + '</label><input data-in="p" data-i="' + i + '" data-k="ug" inputmode="decimal" value="' + esc(p.ug !== undefined ? p.ug : c.ug) + '"></div>';
          h += '<div class="campo"><label>' + esc(c.n) + T(": concentración de tu stock (ng/µL)", ": your stock concentration (ng/µL)") + '</label><input data-in="p" data-i="' + i + '" data-k="conc" inputmode="decimal" value="' + esc(p.conc !== undefined ? p.conc : c.concDefecto) + '"></div></div>';
        } else if (c.modo === "unidades") {
          h += '<div class="fila"><div class="campo"><label>' + esc(c.n) + T(": U por µg de ADN", ": U per µg DNA") + (c.rangoU ? T(" · fuente: ", " · source: ") + c.rangoU[0] + '–' + c.rangoU[1] : "") + '</label><input data-in="p" data-i="' + i + '" data-k="uPorUg" inputmode="decimal" value="' + esc(p.uPorUg !== undefined ? p.uPorUg : c.uPorUg) + '"></div>' +
            '<div class="campo"><label>' + T("Concentración de la enzima (U/µL)", "Enzyme concentration (U/µL)") + '</label><input data-in="p" data-i="' + i + '" data-k="stockU" inputmode="decimal" value="' + esc(p.stockU !== undefined ? p.stockU : c.stockU) + '"></div></div>';
        }
      });
    } else if (r.tipo === "dilucion") {
      h += '<div class="fila"><div class="campo"><label for="in-vol">' + T("Volumen final (mL)", "Final volume (mL)") + '</label><input id="in-vol" data-in="vol" inputmode="decimal" value="' + esc(e.vol) + '"></div>' +
        '<div class="campo"><label for="in-stock">' + T("Tu stock", "Your stock") + ' (' + esc(r.unidad) + ')</label><input id="in-stock" data-in="stock" inputmode="decimal" value="' + esc(e.stock) + '"></div></div>';
      if (r.factores) h += '<div class="campo"><label for="in-op">' + T("Dilución", "Dilution") + '</label><select id="in-op" data-in="opcion">' + r.factores.map(function (o, i) { return '<option value="' + i + '"' + (Number(e.opcion) === i ? " selected" : "") + '>' + esc(o.n) + '</option>'; }).join("") + '</select></div>';
    } else {
      h += '<div class="campo"><label for="in-vol">' + T("Volumen final (mL)", "Final volume (mL)") + '</label><input id="in-vol" data-in="vol" inputmode="decimal" value="' + esc(e.vol) + '"></div>';
      h += '<div class="filtros">' + [100, 250, 500, 1000].map(function (v) { return '<button data-act="vol-rapido" data-v="' + v + '" class="' + (num(e.vol) === v ? "act" : "") + '">' + (v === 1000 ? "1 L" : v + " mL") + '</button>'; }).join("") + '</div>';
      if (r.opciones) h += '<div class="campo"><label for="in-op">' + esc(r.opciones.etiqueta) + '</label><select id="in-op" data-in="opcion">' + r.opciones.lista.map(function (o, i) { return '<option value="' + i + '"' + (Number(e.opcion) === i ? " selected" : "") + '>' + esc(o.n) + '</option>'; }).join("") + '</select></div>';
      r.componentes.forEach(function (c, i) {
        if (c.rango) h += '<div class="campo"><label>' + esc(c.n) + ' (' + c.u + '/L) · ' + T("fuente: ", "source: ") + c.rango[0] + '–' + c.rango[1] + '</label><input data-in="rango" data-i="' + i + '" inputmode="decimal" value="' + esc(e.rangos[i] !== undefined ? e.rangos[i] : c.c * 1000 / r.base) + '"></div>';
      });
    }
    h += '<div id="resultado"></div></div>';
    h += '<div class="acciones"><button class="btn prim" data-act="iniciar">' + T("Iniciar checklist", "Start checklist") + '</button>' +
      (esMia(r) ? '<a class="btn" href="#/editar/' + encodeURIComponent(r.id) + '">' + T("Editar", "Edit") + '</a><button class="btn" data-act="compartir-receta">' + T("Compartir", "Share") + '</button><button class="btn peligro" data-act="borrar-receta">' + T("Eliminar", "Delete") + '</button>' : (r.tipo === "dilucion" ? "" : '<button class="btn" data-act="variante-de" data-id="' + esc(r.id) + '">' + ICONOS.variante + T("Crear variante", "Create variant") + '</button>')) + '</div>';
    h += '<div id="conf-sesion"></div>';
    if (r.seguridad) h += '<div class="aviso adv"><b>' + T("Seguridad:", "Safety:") + '</b> ' + esc(r.seguridad) + '</div>';
    if (r.ph) h += '<p><b>pH:</b> ' + esc(r.ph) + '</p>';
    var pasos = (r.pasos || []);
    if (pasos.length) h += '<h2>' + T("Indicaciones", "Instructions") + '</h2><ul class="notas">' + pasos.map(function (p) { return '<li>' + esc(p.t) + (p.ref ? ' <span class="etq-fuente">' + esc(citaCorta(REFS[p.ref] || "")) + '</span>' : (esMia(r) ? "" : ' <span class="etq-gen">' + T("general", "general") + '</span>')) + '</li>'; }).join("") + '</ul>';
    if (r.notas && r.notas.length) h += '<h2>' + T("Notas de control de calidad", "Quality control notes") + '</h2><ul class="notas">' + r.notas.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join("") + '</ul>';
    var refs = refsApa(r);
    h += '<h2>' + T("Fuente", "Source") + '</h2><div class="fuente"><div class="etq">' + esc(citaTipoTxt(r)) + '</div>' +
      (refs.length ? refs.map(function (x) { return '<p class="apa">' + esc(x) + '</p>'; }).join("") : '<p class="apa">' + T("Sin referencia registrada.", "No reference recorded.") + '</p>') +
      (r.ubicacion ? '<div><b>' + T("Ubicación:", "Location:") + '</b> ' + esc(r.ubicacion) + '</div>' : "") +
      (!esMia(r) ? '<div><b>' + T("Verificado:", "Verified:") + '</b> 21/11/2026 ' + (r.manual ? T("contra el texto del manual oficial.", "against the official manual text.") : T("contra el texto o la tabla del artículo.", "against the article text or table.")) + '</div>' : "") + '</div>';
    pintar(h, { volver: T("Recetas", "Recipes") });
    actualizarResultado(r);
    $$("[data-in]").forEach(function (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function () {
        var k = el.getAttribute("data-in");
        if (k === "p") { var i = el.getAttribute("data-i"); e.params[i] = e.params[i] || {}; e.params[i][el.getAttribute("data-k")] = num(el.value); }
        else if (k === "rango") e.rangos[el.getAttribute("data-i")] = num(el.value);
        else e[k] = el.value;
        if (k === "vol") $$('[data-act="vol-rapido"]').forEach(function (b) { b.classList.toggle("act", Number(b.getAttribute("data-v")) === num(el.value)); });
        actualizarResultado(r);
      });
    });
  }

  function actualizarResultado(r) {
    var res = calcular(r), h = "";
    res.errores.forEach(function (x) { h += '<div class="aviso err">' + esc(x) + '</div>'; });
    (res.avisos || []).forEach(function (x) { h += '<div class="aviso adv">' + esc(x) + '</div>'; });
    var cab = '<table class="res" style="margin-top:8px"><thead><tr><th>' + T("Componente", "Component") + '</th><th style="text-align:right">' + T("Cantidad", "Amount") + '</th></tr></thead><tbody>';
    if (r.tipo === "reaccion") {
      var e = entradas(r);
      h += '<table class="res" style="margin-top:8px"><thead><tr><th>' + T("Componente", "Component") + '</th><th style="text-align:right">1 rxn</th><th style="text-align:right">' + T("Mezcla", "Mix") + ' ×' + M.fmt(res.nEff) + '</th></tr></thead><tbody>';
      res.filas.forEach(function (f) {
        var nota = [];
        if (f.final) nota.push(T("final ", "final ") + M.fmt(f.final.valor, f.final.u));
        if (f.detalle) nota.push(f.detalle);
        if (!f.enMezcla) nota.push(T("se agrega a cada tubo", "added to each tube"));
        var o = textoOriginal(r.componentes[f.i], r); if (o) nota.push(o);
        h += '<tr><td>' + esc(f.n) + (nota.length ? '<span class="nota">' + esc(nota.join(" · ")) + '</span>' : "") + '</td><td class="num">' + M.fmt(f.v, "µL") + '</td><td class="num">' + (f.enMezcla ? M.fmt(f.vTotal, "µL") : "—") + '</td></tr>';
      });
      h += '<tr class="total"><td>Total</td><td class="num">' + M.fmt(res.vol, "µL") + '</td><td class="num">' + M.fmt(res.volMezclaTotal, "µL") + '</td></tr></tbody></table>';
      h += '<p class="muted">' + T("Reparte ", "Dispense ") + M.fmt(res.volMezclaPorTubo, "µL") + T(" de mezcla por tubo. Calculado para ", " of mix per tube. Calculated for ") + esc(num(e.n) || 0) + T(" reacciones + exceso = ", " reactions + excess = ") + M.fmt(res.nEff) + T(" reacciones equivalentes.", " equivalent reactions.") + '</p>';
    } else if (r.tipo === "dilucion") {
      if (!res.errores.length) {
        h += cab;
        res.items.forEach(function (it) { h += '<tr><td>' + esc(it.n) + '</td><td class="num">' + M.fmt(it.cantidad, it.u) + '</td></tr>'; });
        h += '<tr class="total"><td>' + T("Agua destilada", "Distilled water") + '</td><td class="num">' + (res.agua.modo === "hasta" ? T("hasta ", "up to ") + M.fmt(num(entradas(r).vol), "mL") : M.fmt(res.agua.cantidad, "mL")) + '</td></tr></tbody></table>';
        h += '<p class="muted">' + T("Resultado: ", "Result: ") + M.fmt(res.resultante.valor) + ' ' + esc(res.resultante.u) + '.</p>';
      }
    } else if (res.items.length && r.partes) {
      var Vp = num(entradas(r).vol);
      h += cab;
      Object.keys(r.partes).forEach(function (pk) {
        var pt = r.partes[pk];
        h += '<tr><td colspan="2" class="sub-fila">' + esc(pt.nombre) + ' · ' + M.fmt(Vp * pt.frac, "mL") + '</td></tr>';
        res.items.forEach(function (it, i) { if (r.componentes[i] && r.componentes[i].parte === pk) h += '<tr><td>' + esc(it.n) + '</td><td class="num">' + M.fmt(it.cantidad, it.u) + '</td></tr>'; });
      });
      h += '<tr class="total"><td>' + T("Volumen final (A + B)", "Final volume (A + B)") + '</td><td class="num">' + M.fmt(Vp, "mL") + '</td></tr></tbody></table>';
    } else if (res.items.length) {
      var V = num(entradas(r).vol);
      h += cab;
      res.items.forEach(function (it, i) {
        var extra = (it.u === "g" && it.cantidad < 0.1) ? " (" + M.fmt(it.cantidad * 1000, "mg") + ")" : "";
        var notas = [it.nota, textoOriginal(r.componentes[i], r)].filter(Boolean).join(" · ");
        h += '<tr><td>' + esc(it.n) + (notas ? '<span class="nota">' + esc(notas) + '</span>' : "") + '</td><td class="num">' + M.fmt(it.cantidad, it.u) + '<span class="nota">' + esc(extra) + '</span></td></tr>';
      });
      h += '<tr class="total"><td>' + T("Agua destilada", "Distilled water") + '</td><td class="num">' + T("hasta ", "up to ") + M.fmt(V, "mL") + '</td></tr></tbody></table>';
    }
    var d = $("#resultado"); if (d) d.innerHTML = h;
  }

  /* ───────── CHECKLIST ───────── */
  function construirSesion(r) {
    var res = calcular(r), e = entradas(r), items = [];
    if (res.errores.length) return { error: res.errores[0] };
    function add(t, tipo, ref) { items.push({ t: t, tipo: tipo, ref: ref || null, hecho: false, hora: null }); }
    function mg(it) { return it.u === "g" && it.cantidad < 0.1 ? " (" + M.fmt(it.cantidad * 1000, "mg") + ")" : ""; }
    var de = T(" de ", " of ");
    var escala;
    if (r.tipo === "reaccion") {
      escala = num(e.n) + T(" reacciones de ", " reactions of ") + M.fmt(res.vol, "µL") + T(" (exceso: ", " (excess: ") + M.fmt(res.nEff) + T(" reacciones equivalentes)", " equivalent reactions)");
      add(T("Rotular ", "Label ") + num(e.n) + T(" tubos de reacción.", " reaction tubes."), "general");
      var mezcla = res.filas.filter(function (f) { return f.enMezcla; });
      var enz = /taq|polimerasa|polymerase|ligasa|ligase|enzima|enzyme/i;
      var orden = mezcla.filter(function (f) { return f.modo === "relleno"; })
        .concat(mezcla.filter(function (f) { return f.modo !== "relleno" && !enz.test(f.n); }))
        .concat(mezcla.filter(function (f) { return f.modo !== "relleno" && enz.test(f.n); }));
      orden.forEach(function (f) { add(T("Agregar ", "Add ") + "<b>" + M.fmt(f.vTotal, "µL") + "</b>" + de + esc(f.n) + T(" a la mezcla maestra.", " to the master mix."), "comp"); });
      add(T("Mezclar suavemente la mezcla maestra.", "Gently mix the master mix."), "general");
      add(T("Repartir ", "Dispense ") + "<b>" + M.fmt(res.volMezclaPorTubo, "µL") + "</b>" + T(" de mezcla en cada tubo.", " of mix into each tube."), "general");
      res.filas.filter(function (f) { return !f.enMezcla; }).forEach(function (f) { add(T("Agregar ", "Add ") + "<b>" + M.fmt(f.v, "µL") + "</b>" + de + esc(f.n) + T(" a cada tubo", " to each tube") + (f.detalle ? " (" + esc(f.detalle) + ")" : "") + ".", "comp"); });
      (r.pasos || []).forEach(function (p) { add(esc(p.t), p.ref ? "fuente" : "general", p.ref); });
    } else if (r.tipo === "dilucion") {
      var Vd = num(e.vol);
      escala = M.fmt(Vd, "mL") + T(" · stock al ", " · stock at ") + M.fmt(num(e.stock)) + " " + r.unidad + " → " + M.fmt(res.resultante.valor) + " " + res.resultante.u;
      (r.pasos || []).filter(function (p) { return !p.post && p.ref; }).forEach(function (p) { add(esc(p.t), "fuente", p.ref); });
      res.items.forEach(function (it) { add(T("Medir ", "Measure ") + "<b>" + M.fmt(it.cantidad, it.u) + "</b>" + de + esc(it.n) + ".", "comp"); });
      add(res.agua.modo === "hasta" ? T("Completar con agua destilada hasta ", "Bring to ") + "<b>" + M.fmt(Vd, "mL") + "</b>" + T(" y mezclar.", " with distilled water and mix.") : T("Agregar ", "Add ") + "<b>" + M.fmt(res.agua.cantidad, "mL") + "</b>" + T(" de agua y mezclar.", " of water and mix."), "general");
      (r.pasos || []).filter(function (p) { return p.post; }).forEach(function (p) { add(esc(p.t), p.ref ? "fuente" : "general", p.ref); });
      add(T("Rotular con contenido, concentración y fecha.", "Label with contents, concentration and date."), "general");
    } else if (r.partes) {
      var Vq = num(e.vol);
      escala = M.fmt(Vq, "mL") + T(" de volumen final (", " final volume (") + Object.keys(r.partes).map(function (k) { return k + ": " + M.fmt(Vq * r.partes[k].frac, "mL"); }).join(", ") + ")";
      Object.keys(r.partes).forEach(function (pk) {
        res.items.forEach(function (it, i) { if (r.componentes[i] && r.componentes[i].parte === pk) add("[" + pk + "] " + T("Pesar ", "Weigh ") + "<b>" + M.fmt(it.cantidad, it.u) + "</b>" + mg(it) + de + esc(it.n) + ".", "comp"); });
        (r.pasos || []).filter(function (p) { return p.parte === pk; }).forEach(function (p) { add(esc(p.t) + " → <b>" + M.fmt(Vq * r.partes[pk].frac, "mL") + "</b>.", p.ref ? "fuente" : "general", p.ref); });
      });
      (r.pasos || []).filter(function (p) { return !p.parte && !p.post; }).forEach(function (p) { add(esc(p.t), p.ref ? "fuente" : "general", p.ref); });
      (r.pasos || []).filter(function (p) { return p.post; }).forEach(function (p) { add(esc(p.t), p.ref ? "fuente" : "general", p.ref); });
    } else {
      var V = num(e.vol);
      escala = M.fmt(V, "mL") + T(" de volumen final", " final volume");
      res.items.forEach(function (it) { add((it.u === "g" || it.u === "mg" ? T("Pesar ", "Weigh ") : T("Medir ", "Measure ")) + "<b>" + M.fmt(it.cantidad, it.u) + "</b>" + mg(it) + de + esc(it.n) + ".", "comp"); });
      var pre = (r.pasos || []).filter(function (p) { return !p.post; }), post = (r.pasos || []).filter(function (p) { return p.post; });
      if (!r.pasosPropios) add(T("Disolver los componentes en parte del agua destilada.", "Dissolve the components in part of the distilled water."), "general");
      pre.forEach(function (p) { add(esc(p.t), p.ref ? "fuente" : "general", p.ref); });
      if (!r.pasosPropios) add(T("Completar con agua destilada hasta ", "Bring to ") + "<b>" + M.fmt(V, "mL") + "</b>" + T(".", " with distilled water."), "general");
      var tieneEster = (r.pasos || []).some(function (p) { return /utoclav|filtra|filter/i.test(p.t); });
      if (!tieneEster) add(r.esterilizacion ? esc(r.esterilizacion) : T("Esterilizar según el procedimiento de tu laboratorio (la fuente no lo especifica).", "Sterilize according to your lab procedure (the source does not specify it)."), r.esterilizacion && !esMia(r) ? "fuente" : "general", r.esterilizacion ? (r.refs || [])[0] : null);
      post.forEach(function (p) { add(esc(p.t), p.ref ? "fuente" : "general", p.ref); });
    }
    return {
      id: uid(), recetaId: r.id, nombre: r.nombre, variante: esMia(r) && r.origenNombre ? T("Variante de ", "Variant of ") + r.origenNombre : (r.variante || ""), tipo: r.tipo, escala: escala,
      refs: refsApa(r), citaTipo: citaTipoTxt(r), modificacion: r.modificacion || "",
      ph: r.ph || "", items: items, inicio: new Date().toISOString(), operador: DB.ajustes.operador || "", lote: "", phMedido: "", notas: ""
    };
  }

  function vistaChecklist() {
    var s = DB.sesion;
    if (!s) return pintar('<div class="vacio"><h3>' + T("No hay un checklist en curso", "No checklist in progress") + '</h3><p>' + T("Elige una receta y pulsa «Iniciar checklist».", "Choose a recipe and tap “Start checklist”.") + '</p><a class="btn prim" href="#/recetas">' + T("Ir a recetas", "Go to recipes") + '</a></div>', { volver: T("Recetas", "Recipes") });
    var hechos = s.items.filter(function (i) { return i.hecho; }).length, pct = Math.round(hechos * 100 / s.items.length);
    var h = '<h1>' + esc(s.nombre) + '</h1><p class="sub">' + esc(s.variante) + ' · ' + esc(s.escala) + '</p>';
    h += '<div class="progreso" aria-label="' + T("Progreso", "Progress") + '"><i style="width:' + pct + '%"></i></div><p class="muted">' + hechos + T(" de ", " of ") + s.items.length + T(" pasos · iniciado a las ", " steps · started at ") + hora(s.inicio) + '</p>';
    if (s.tipo === "reaccion") h += '<p class="muted">' + T("Orden sugerido por la app: agua primero y enzimas al final.", "Order suggested by the app: water first and enzymes last.") + '</p>';
    h += htmlTimers();
    h += '<div class="tarjeta" style="padding:4px 12px">' + s.items.map(function (it, i) {
      var min = duracionDe(it.t);
      return '<div class="paso' + (it.hecho ? " hecho" : "") + '" data-act="marcar" data-i="' + i + '" role="checkbox" aria-checked="' + it.hecho + '" tabindex="0"><span class="caja">' + (it.hecho ? ICONOS.check : "") + '</span><div><div class="txt">' + it.t + '</div><div class="meta">' + (it.hecho ? T("Hecho a las ", "Done at ") + hora(it.hora) : "") + (it.tipo === "fuente" ? ' <span class="etq-fuente">' + T("fuente", "source") + '</span>' : it.tipo === "general" ? ' <span class="etq-gen">general</span>' : "") + '</div>' +
        (min && !it.hecho ? '<button class="btn mini timer-btn" data-act="timer" data-min="' + min + '" data-label="' + esc((function (x) { return x.length > 42 ? x.slice(0, 40).trim() + "…" : x; })(aTexto(it.t))) + '">⏱ ' + M.fmt(min, "min") + '</button>' : "") + '</div></div>';
    }).join("") + '</div>';
    h += '<h2>' + T("Datos del registro", "Record details") + '</h2><div class="tarjeta">' + camposRegistro(s, "s") + '</div>';
    h += '<div id="fin-aviso"></div><div class="acciones"><button class="btn prim" data-act="finalizar">' + T("Finalizar y generar registro", "Finish and create record") + '</button><button class="btn peligro" data-act="cancelar-sesion">' + T("Descartar", "Discard") + '</button></div>';
    pintar(h, { volver: T("Recetas", "Recipes") });
    $$("[data-s]").forEach(function (el) { el.addEventListener("input", function () { s[el.getAttribute("data-s")] = el.value; guardar(); }); });
  }
  function camposRegistro(g, attr) {
    return '<div class="fila"><div class="campo"><label for="' + attr + '-op">' + T("Operador", "Operator") + '</label><input id="' + attr + '-op" data-' + attr + '="operador" value="' + esc(g.operador) + '" autocomplete="name"></div><div class="campo"><label for="' + attr + '-lote">' + T("Lote(s) de reactivos", "Reagent lot(s)") + '</label><input id="' + attr + '-lote" data-' + attr + '="lote" value="' + esc(g.lote) + '"></div></div>' +
      (g.tipo === "solucion" ? '<div class="campo"><label for="' + attr + '-ph">' + T("pH medido", "Measured pH") + '</label><input id="' + attr + '-ph" data-' + attr + '="phMedido" inputmode="decimal" value="' + esc(g.phMedido) + '" placeholder="' + esc(g.ph ? T("Objetivo: ", "Target: ") + g.ph : T("Opcional", "Optional")) + '"></div>' : "") +
      '<div class="campo"><label for="' + attr + '-notas">' + T("Notas", "Notes") + '</label><textarea id="' + attr + '-notas" data-' + attr + '="notas" placeholder="' + T("Observaciones, desviaciones, equipo usado, n.º de autoclave…", "Observations, deviations, equipment used, autoclave no.…") + '">' + esc(g.notas) + '</textarea></div>';
  }

  /* ───────── REGISTROS ───────── */
  function vistaRegistros() {
    var h = '<h1>' + T("Registros", "Records") + '</h1><p class="sub">' + T("Cada checklist finalizado queda aquí. Puedes añadir notas y descargarlo en PDF.", "Every finished checklist is kept here. You can add notes and download it as PDF.") + '</p>';
    if (!DB.registros.length) h += '<div class="vacio"><h3>' + T("Aún no hay registros", "No records yet") + '</h3><p>' + T("Finaliza un checklist para generar tu primer registro de preparación.", "Finish a checklist to create your first preparation record.") + '</p></div>';
    else h += '<div class="lista" style="margin-top:12px">' + DB.registros.map(function (g) {
      return '<a class="item" href="#/registro/' + encodeURIComponent(g.id) + '"><div class="item-txt"><div class="t">' + esc(g.nombre) + '</div><div class="v">' + esc(g.escala) + '</div>' + (g.notas ? '<div class="v nota-prev">📝 ' + esc(g.notas.slice(0, 70)) + (g.notas.length > 70 ? "…" : "") + '</div>' : "") + '</div><div class="der"><span class="muted">' + fecha(g.fin) + '</span><span class="muted">' + hora(g.fin) + '</span></div></a>';
    }).join("") + '</div>';
    pintar(h);
  }
  function getRegistro(id) { var g = null; DB.registros.forEach(function (x) { if (x.id === id) g = x; }); return g; }
  function vistaRegistro(id) {
    var g = getRegistro(id);
    if (!g) return pintar('<div class="vacio"><h3>' + T("No se encontró el registro", "Record not found") + '</h3><a class="btn" href="#/registros">' + T("Ver registros", "View records") + '</a></div>', { volver: T("Registros", "Records") });
    var h = '<div class="acciones no-print"><button class="btn prim" data-act="pdf" data-id="' + esc(g.id) + '">' + T("Descargar / compartir PDF", "Download / share PDF") + '</button>' +
      (!esStandalone ? '<button class="btn" data-act="imprimir">' + T("Imprimir", "Print") + '</button>' : "") +
      '<button class="btn peligro" data-act="borrar-registro" data-id="' + esc(g.id) + '">' + T("Eliminar", "Delete") + '</button></div>';
    h += '<details class="tarjeta no-print editar-reg"' + (g.notas ? "" : " open") + '><summary>' + T("Notas y datos del registro", "Notes and record details") + '</summary><div style="margin-top:6px">' + camposRegistro(g, "g") + '<p class="muted" style="margin:0">' + T("Se guarda automáticamente y aparece en el PDF.", "Saved automatically and included in the PDF.") + '</p></div></details>';
    h += '<div id="hoja">' + htmlHoja(g) + '</div>';
    pintar(h, { volver: T("Registros", "Records") });
    $$("[data-g]").forEach(function (el) { el.addEventListener("input", function () { g[el.getAttribute("data-g")] = el.value; guardar(); $("#hoja").innerHTML = htmlHoja(g); }); });
  }
  function filasRegistro(g) {
    var hechos = g.items.filter(function (i) { return i.hecho; }).length, linea = "______________________";
    var f = [[T("Fecha", "Date"), fecha(g.inicio)], [T("Inicio · fin", "Start · end"), hora(g.inicio) + " · " + hora(g.fin)], [T("Escala", "Scale"), g.escala], [T("Operador", "Operator"), g.operador || linea], [T("Lote(s)", "Lot(s)"), g.lote || linea]];
    if (g.tipo === "solucion") f.push(["pH", (g.phMedido ? T("medido ", "measured ") + g.phMedido : T("no registrado", "not recorded")) + (g.ph ? T(" (objetivo: ", " (target: ") + g.ph + ")" : "")]);
    if (g.modificacion) f.push([T("Modificación", "Modification"), g.modificacion]);
    f.push([T("Pasos", "Steps"), hechos + T(" de ", " of ") + g.items.length + T(" completados", " completed")]);
    return f;
  }
  var AVISO_REG = function () { return T("Cantidades calculadas por Alícuota a partir de la fuente citada. Contrástelas con la fuente original. Este registro no reemplaza el protocolo del laboratorio ni la hoja de seguridad de los reactivos.", "Amounts calculated by Alícuota from the cited source. Check them against the original source. This record does not replace the laboratory protocol or the reagents' safety data sheets."); };
  function htmlHoja(g) {
    var h = '<article class="registro-hoja"><div class="cab"><div><div class="muted">' + T("Registro de preparación", "Preparation record") + '</div><h1 style="font-size:23px">' + esc(g.nombre) + '</h1><div class="sub">' + esc(g.variante) + '</div></div><div style="text-align:right"><img src="icons/icon-192.png" alt="" width="40" height="40" style="border-radius:9px"><div class="muted">N.º ' + esc(g.id.toUpperCase()) + '</div></div></div>';
    h += '<dl>' + filasRegistro(g).map(function (f) { return '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>'; }).join("") + '</dl>';
    h += '<table class="res"><thead><tr><th style="width:26px"></th><th>' + T("Paso", "Step") + '</th><th style="text-align:right">' + T("Hora", "Time") + '</th></tr></thead><tbody>' + g.items.map(function (it) {
      return '<tr><td class="' + (it.hecho ? "ok" : "no") + '">' + (it.hecho ? "✓" : "✗") + '</td><td>' + it.t + '</td><td class="num" style="font-weight:400">' + (it.hecho ? hora(it.hora) : "—") + '</td></tr>';
    }).join("") + '</tbody></table>';
    h += '<h3 style="margin-top:16px">' + T("Notas", "Notes") + '</h3><p class="notas-reg">' + (esc(g.notas) || '<span class="muted">' + T("Sin notas.", "No notes.") + '</span>') + '</p>';
    h += '<h3 style="margin-top:16px">' + T("Fuente", "Source") + ' (' + esc(g.citaTipo) + ')</h3><ol class="refs-lista">' + (g.refs.length ? g.refs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") : "<li>" + T("Sin referencia registrada.", "No reference recorded.") + "</li>") + '</ol>';
    h += '<p class="muted">' + AVISO_REG() + '</p>';
    h += '<div class="firma"><div>' + T("Firma del operador", "Operator signature") + '</div><div>' + T("Revisado por", "Reviewed by") + '</div></div></article>';
    return h;
  }
  var LOGO_BUF = null;
  function cargarLogo() { try { fetch("img/logo.jpg").then(function (r) { return r.ok ? r.arrayBuffer() : null; }).then(function (b) { LOGO_BUF = b; }).catch(function () {}); } catch (e) {} }
  function pdfRegistro(g) {
    var datos = {
      etiqueta: T("Registro de preparación", "Preparation record"), nombre: g.nombre, variante: g.variante, numero: "N.º " + g.id.toUpperCase(),
      filas: filasRegistro(g), tituloPasos: T("Pasos del procedimiento", "Procedure steps"), colPaso: T("Paso", "Step"), colHora: T("Hora", "Time"),
      pasos: g.items.map(function (it) { return { hecho: it.hecho, texto: aTexto(it.t), hora: it.hecho ? hora(it.hora) : "—" }; }),
      tituloNotas: T("Notas", "Notes"), notas: g.notas || T("Sin notas.", "No notes."), notasVacias: !g.notas,
      tituloFuente: T("Fuente", "Source") + " (" + g.citaTipo + ")", refs: g.refs.length ? g.refs : [T("Sin referencia registrada.", "No reference recorded.")],
      aviso: AVISO_REG(), firmas: [T("Firma del operador", "Operator signature"), T("Revisado por", "Reviewed by")],
      pie: { izq: "Alícuota · Lab Solutions · v" + VERSION, der: T("Página {n} de {t}", "Page {n} of {t}") }
    };
    var blob;
    try { blob = window.AlicuotaPDF.registro(datos, LOGO_BUF); }
    catch (e) { toast(T("No se pudo generar el PDF: ", "Could not create the PDF: ") + e.message); return; }
    var d = new Date(g.inicio), ymd = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    compartirArchivo(blob, T("Registro_", "Record_") + slug(g.nombre) + "_" + ymd + ".pdf", g.nombre);
  }
  function compartirArchivo(blob, nombre, titulo) {
    try {
      var f = new File([blob], nombre, { type: blob.type });
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        navigator.share({ files: [f], title: titulo || nombre }).catch(function (err) { if (!err || err.name !== "AbortError") descargarBlob(blob, nombre); });
        return;
      }
    } catch (e) {}
    descargarBlob(blob, nombre);
  }
  function descargarBlob(blob, nombre) {
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = nombre; a.rel = "noopener";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
    toast(T("Archivo listo: ", "File ready: ") + nombre);
  }

  /* ───────── HERRAMIENTAS ───────── */
  var MEDIOS = [
    ["pda", "Agar papa dextrosa (PDA)", "Potato dextrose agar (PDA)", 39], ["tsa", "Agar tripticasa soya (TSA)", "Tryptic soy agar (TSA)", 40], ["tsb", "Caldo tripticasa soya (TSB)", "Tryptic soy broth (TSB)", 30],
    ["lbm", "Caldo LB (Miller)", "LB broth (Miller)", 25], ["lbl", "Caldo LB (Lennox)", "LB broth (Lennox)", 20], ["lba", "LB agar (Miller)", "LB agar (Miller)", 40],
    ["sda", "Agar Sabouraud dextrosa (SDA)", "Sabouraud dextrose agar (SDA)", 65], ["mac", "Agar MacConkey", "MacConkey agar", 50], ["an", "Agar nutritivo", "Nutrient agar", 23],
    ["cn", "Caldo nutritivo", "Nutrient broth", 8], ["mh", "Agar Mueller-Hinton", "Mueller-Hinton agar", 38], ["bhi", "Caldo BHI", "BHI broth", 37], ["bhia", "Agar BHI", "BHI agar", 52],
    ["pca", "Agar plate count (PCA)", "Plate count agar (PCA)", 23.5], ["r2a", "Agar R2A", "R2A agar", 18.2], ["sim", "Agar citrato de Simmons", "Simmons citrate agar", 24.2],
    ["bpw", "Agua peptonada tamponada (BPW)", "Buffered peptone water (BPW)", 20], ["mea", "Agar extracto de malta (MEA)", "Malt extract agar (MEA)", 33.6], ["xld", "Agar XLD", "XLD agar", 55]
  ];
  function vistaHerramientas() {
    var h = '<h1>' + T("Herramientas", "Tools") + '</h1><p class="sub">' + T("Cálculos de uso diario. Son fórmulas, no recetas: los valores los pones tú según tu protocolo.", "Everyday calculations. These are formulas, not recipes: you enter the values from your protocol.") + '</p>';
    h += htmlTimers();
    h += htmlMedio();
    h += herr("dil", T("Dilución (C₁·V₁ = C₂·V₂)", "Dilution (C₁·V₁ = C₂·V₂)"), T("Por ejemplo, etanol o hipoclorito a la concentración de tu protocolo. Usa la misma unidad en ambas concentraciones.", "For example, ethanol or hypochlorite at your protocol's concentration. Use the same unit for both concentrations."),
      [["c1", T("Stock (C₁)", "Stock (C₁)"), "96"], ["c2", T("Final (C₂)", "Final (C₂)"), "70"], ["v2", T("Volumen final (mL)", "Final volume (mL)"), "500"]]);
    h += herr("mol", T("Masa para una molaridad", "Mass for a molarity"), "m = M × V × PM", [["m", T("Molaridad (mol/L)", "Molarity (mol/L)"), M.fmt(0.1)], ["v", T("Volumen (mL)", "Volume (mL)"), "100"], ["pm", T("Peso molecular (g/mol)", "Molecular weight (g/mol)"), M.fmt(58.44)]]);
    h += herr("pulpa", T("Densidad de pulpa (% p/v)", "Pulp density (% w/v)"), T("Gramos de sólido (mineral) para un volumen de medio.", "Grams of solid (mineral) for a volume of medium."), [["p", T("Pulpa (% p/v)", "Pulp (% w/v)"), "10"], ["v", T("Medio (mL)", "Medium (mL)"), "100"]]);
    h += herr("ino", T("Inóculo (% v/v)", "Inoculum (% v/v)"), T("Volumen de inóculo y de medio para un volumen total.", "Inoculum and medium volume for a total volume."), [["p", T("Inóculo (% v/v)", "Inoculum (% v/v)"), "10"], ["v", T("Volumen total (mL)", "Total volume (mL)"), "100"]]);
    pintar(h);
    $$("[data-h]").forEach(function (el) { el.addEventListener("input", function () { calcHerr(el.getAttribute("data-h")); }); });
    ["dil", "mol", "pulpa", "ino"].forEach(calcHerr);
    enlazarMedio();
  }
  function htmlMedio() {
    var m = UI.medio;
    var h = '<div class="tarjeta herr" id="medio"><h3>' + T("Medio de cultivo deshidratado", "Dehydrated culture medium") + '</h3><p class="muted desc">' + T("Gramos de polvo comercial para el volumen que vas a preparar. La etiqueta indica, por ejemplo, «39 g por 1000 mL».", "Grams of commercial powder for the volume you will prepare. The label states, for example, “39 g per 1000 mL”.") + '</p>';
    h += '<div class="campo"><label for="md-preset">' + T("Medio (opcional)", "Medium (optional)") + '</label><select id="md-preset"><option value="">' + T("Otro / escribir g/L de la etiqueta", "Other / enter label g/L") + '</option>' +
      MEDIOS.map(function (x) { return '<option value="' + x[0] + '"' + (m.preset === x[0] ? " selected" : "") + '>' + esc(T(x[1], x[2])) + ' · ' + M.fmt(x[3]) + ' g/L</option>'; }).join("") + '</select></div>';
    h += '<div class="fila"><div class="campo"><label for="md-gl">' + T("g por litro (etiqueta)", "g per litre (label)") + '</label><input id="md-gl" inputmode="decimal" placeholder="39" value="' + esc(m.gL || "") + '"></div>' +
      '<div class="campo"><label>' + T("Calcular por", "Calculate by") + '</label><div class="segmento"><button data-act="md-modo" data-v="vol" class="' + (m.modo === "vol" ? "act" : "") + '">' + T("Volumen", "Volume") + '</button><button data-act="md-modo" data-v="placas" class="' + (m.modo === "placas" ? "act" : "") + '">' + T("Placas", "Plates") + '</button></div></div></div>';
    if (m.modo === "vol") {
      h += '<div class="campo"><label for="md-v">' + T("Volumen a preparar (mL)", "Volume to prepare (mL)") + '</label><input id="md-v" inputmode="decimal" placeholder="500" value="' + esc(m.V || "") + '"></div>';
      h += '<div class="filtros">' + [100, 250, 500, 1000].map(function (v) { return '<button data-act="md-vol" data-v="' + v + '">' + (v === 1000 ? "1 L" : v + " mL") + '</button>'; }).join("") + '</div>';
    } else {
      h += '<div class="fila"><div class="campo"><label for="md-n">' + T("N.º de placas", "No. of plates") + '</label><input id="md-n" inputmode="numeric" placeholder="20" value="' + esc(m.n || "") + '"></div>' +
        '<div class="campo"><label for="md-mlp">' + T("mL por placa", "mL per plate") + '</label><input id="md-mlp" inputmode="decimal" placeholder="20" value="' + esc(m.mlp !== undefined ? m.mlp : 20) + '"></div>' +
        '<div class="campo"><label for="md-exc">' + T("Exceso (%)", "Excess (%)") + '</label><input id="md-exc" inputmode="decimal" placeholder="10" value="' + esc(m.exc !== undefined ? m.exc : 10) + '"></div></div>';
    }
    h += '<div id="r-medio" class="resultado-herr"></div></div>';
    return h;
  }
  function enlazarMedio() {
    var m = UI.medio;
    function leer() {
      var g = $("#md-gl"); if (g) m.gL = g.value;
      ["v:V", "n:n", "mlp:mlp", "exc:exc"].forEach(function (p) { var k = p.split(":"), el = $("#md-" + k[0]); if (el) m[k[1]] = el.value; });
      calcMedio();
    }
    $$("#medio input").forEach(function (el) { el.addEventListener("input", function () { if (el.id === "md-gl") { m.preset = ""; $("#md-preset").value = ""; } leer(); }); });
    $("#md-preset").addEventListener("change", function () {
      m.preset = this.value; var x = MEDIOS.filter(function (y) { return y[0] === m.preset; })[0];
      if (x) { m.gL = String(x[3]).replace(".", window.ALICUOTA_DECIMAL); $("#md-gl").value = m.gL; }
      calcMedio();
    });
    calcMedio();
  }
  function calcMedio() {
    var m = UI.medio, out = $("#r-medio"); if (!out) return;
    if (!m.gL && !m.V && !m.n) { out.innerHTML = '<span class="muted">' + T("Elige un medio o escribe los g/L de la etiqueta.", "Choose a medium or enter the label g/L.") + '</span>'; return; }
    var V, extra = "";
    if (m.modo === "placas") {
      var p = M.volumenPlacas(num(m.n), num(m.mlp), num(m.exc) || 0);
      if (p.error) { out.innerHTML = '<div class="aviso err">' + esc(p.error) + '</div>'; return; }
      V = Math.ceil(p.V);
      extra = '<p class="muted" style="margin:4px 0 0">' + esc(m.n) + T(" placas × ", " plates × ") + M.fmt(num(m.mlp), "mL") + " + " + M.fmt(num(m.exc) || 0) + T(" % de exceso = ", " % excess = ") + M.fmt(p.V, "mL") + (V !== p.V ? T(" → se redondea a ", " → rounded to ") + M.fmt(V, "mL") : "") + '.</p>';
    } else V = num(m.V);
    var r = M.medioDeshidratado(num(m.gL), V);
    if (r.error) { out.innerHTML = '<div class="aviso err">' + esc(r.error) + '</div>'; return; }
    out.innerHTML = '<div class="resaltado">' + T("Pesa ", "Weigh ") + '<b>' + M.fmt(r.g, "g") + '</b>' + T(" de medio y disuelve en ", " of medium and dissolve in ") + '<b>' + M.fmt(V, "mL") + '</b>' + T(" de agua destilada.", " of distilled water.") + '</div>' + extra +
      (m.preset ? '<div class="aviso adv" style="margin-bottom:0">' + T("Valor típico de referencia. Verifica la etiqueta de tu lote: los g/L cambian según el fabricante.", "Typical reference value. Check your lot's label: g/L varies by manufacturer.") + '</div>' : "");
  }
  function herr(id, titulo, desc, campos) {
    return '<div class="tarjeta herr"><h3>' + titulo + '</h3><p class="muted desc">' + esc(desc) + '</p><div class="fila">' +
      campos.map(function (c) { return '<div class="campo"><label for="' + id + '-' + c[0] + '">' + c[1] + '</label><input id="' + id + '-' + c[0] + '" data-h="' + id + '" inputmode="decimal" placeholder="' + esc(c[2] || "") + '"></div>'; }).join("") +
      '</div><div id="r-' + id + '" class="resultado-herr"></div></div>';
  }
  function calcHerr(id) {
    function v(k) { return num(($("#" + id + "-" + k) || {}).value); }
    var out = $("#r-" + id), r, t;
    var vacio = $$('[data-h="' + id + '"]').every(function (x) { return !x.value; });
    if (vacio) { out.innerHTML = '<span class="muted">' + T("Completa los campos para ver el resultado.", "Fill in the fields to see the result.") + '</span>'; return; }
    if (id === "dil") { r = M.dilucion(v("c1"), v("c2"), v("v2")); t = r.error || (T("Toma ", "Take ") + "<b>" + M.fmt(r.V1, "mL") + "</b>" + T(" del stock y completa con ", " of stock and add ") + "<b>" + M.fmt(r.solvente, "mL") + "</b>" + T(" de solvente.", " of solvent.")); }
    if (id === "mol") { r = M.masaParaMolaridad(v("m"), v("v"), v("pm")); t = r.error || (T("Pesa ", "Weigh ") + "<b>" + M.fmt(r.g, "g") + "</b>."); }
    if (id === "pulpa") { r = M.densidadPulpa(v("p"), v("v")); t = r.error || (T("Agrega ", "Add ") + "<b>" + M.fmt(r.g, "g") + "</b>" + T(" de sólido.", " of solid.")); }
    if (id === "ino") { r = M.inoculo(v("p"), v("v")); t = r.error || (T("Usa ", "Use ") + "<b>" + M.fmt(r.inoculo, "mL") + "</b>" + T(" de inóculo y ", " of inoculum and ") + "<b>" + M.fmt(r.medio, "mL") + "</b>" + T(" de medio.", " of medium.")); }
    out.innerHTML = r.error ? '<div class="aviso err">' + esc(r.error) + '</div>' : '<div class="resaltado">' + t + '</div>';
  }

  /* ───────── MÁS ───────── */
  function estadoNotif() {
    if (!("Notification" in window)) return "no";
    return Notification.permission;
  }
  function vistaMas() {
    var h = '<h1>' + T("Más", "More") + '</h1>';
    if (!almacenOK) h += '<div class="aviso err">' + T("Este navegador no permite guardar datos. Tus recetas y registros se perderán al cerrar la app.", "This browser cannot save data. Your recipes and records will be lost when you close the app.") + '</div>';
    h += '<h2>' + T("Ajustes", "Settings") + '</h2><div class="tarjeta">' +
      '<div class="campo"><label for="aj-idioma">' + T("Idioma", "Language") + '</label><select id="aj-idioma" data-aj="idioma"><option value="es"' + (IDIOMA === "es" ? " selected" : "") + '>Español</option><option value="en"' + (IDIOMA === "en" ? " selected" : "") + '>English</option></select></div>' +
      '<div class="campo"><label for="aj-op">' + T("Operador por defecto", "Default operator") + '</label><input id="aj-op" data-aj="operador" value="' + esc(DB.ajustes.operador) + '" placeholder="' + T("Tu nombre", "Your name") + '" autocomplete="name"></div>' +
      '<div class="fila"><div class="campo"><label for="aj-regla">' + T("Exceso de mezcla por defecto", "Default mix excess") + '</label><select id="aj-regla" data-aj="regla">' + reglas().map(function (o) { return '<option value="' + o[0] + '"' + (DB.ajustes.regla === o[0] ? " selected" : "") + '>' + o[1] + '</option>'; }).join("") + '</select></div>' +
      '<div class="campo"><label for="aj-dec">' + T("Separador decimal", "Decimal separator") + '</label><select id="aj-dec" data-aj="decimal"><option value=""' + (!DB.ajustes.decimal ? " selected" : "") + '>' + T("Automático (según idioma)", "Automatic (by language)") + '</option><option value=","' + (DB.ajustes.decimal === "," ? " selected" : "") + '>' + T("Coma (2,5 g)", "Comma (2,5 g)") + '</option><option value="."' + (DB.ajustes.decimal === "." ? " selected" : "") + '>' + T("Punto (2.5 g)", "Point (2.5 g)") + '</option></select></div></div></div>';
    var en = estadoNotif();
    h += '<h2>' + T("Alarma y notificaciones", "Alarm and notifications") + '</h2><div class="tarjeta">' +
      '<p style="margin-top:0">' + T("Notificaciones: ", "Notifications: ") + '<b>' + (en === "granted" ? T("activadas", "enabled") : en === "denied" ? T("bloqueadas", "blocked") : en === "no" ? T("no disponibles aquí", "not available here") : T("sin activar", "not enabled")) + '</b></p>' +
      (en === "default" ? '<div class="acciones" style="margin-top:0"><button class="btn prim" data-act="notif">' + T("Activar notificaciones", "Enable notifications") + '</button></div>' : "") +
      (en === "denied" ? '<p class="muted">' + T("Actívalas en los ajustes del celular: Ajustes › Notificaciones › Alícuota.", "Enable them in your phone settings: Settings › Notifications › Alícuota.") + '</p>' : "") +
      (en === "no" ? '<p class="muted">' + T("En iPhone, las notificaciones solo funcionan con la app instalada en la pantalla de inicio (iOS 16.4 o superior).", "On iPhone, notifications only work with the app installed on the home screen (iOS 16.4 or later).") + '</p>' : "") +
      '<div class="acciones" style="margin-bottom:0"><button class="btn" data-act="probar-alarma">🔔 ' + T("Probar alarma", "Test alarm") + '</button></div>' +
      '<p class="muted" style="margin-bottom:0">' + T("Sube el volumen del celular. La alarma suena hasta que la detienes y la pantalla no se apaga mientras haya un temporizador activo.", "Turn up your phone volume. The alarm rings until you stop it and the screen stays on while a timer is running.") + '</p></div>';
    h += '<h2>' + T("Respaldo", "Backup") + '</h2><div class="tarjeta"><p style="margin-top:0">' + T("Tus variantes y registros viven solo en este dispositivo. Exporta un respaldo con frecuencia; si borras los datos del navegador, se pierden.", "Your variants and records live only on this device. Export a backup often; if you clear the browser data, they are lost.") + '</p><div class="acciones" style="margin-bottom:0"><button class="btn prim" data-act="exportar">' + T("Exportar respaldo", "Export backup") + '</button><label class="btn">' + T("Importar respaldo o receta", "Import backup or recipe") + '<input type="file" accept="application/json,.json" id="importar" hidden></label></div></div>';
    var todas = []; Object.keys(REFS).forEach(function (k) { todas.push(REFS[k]); });
    todas.sort(function (a, b) { return a.localeCompare(b, "es"); });
    h += '<h2>' + T("Información", "Information") + '</h2>';
    h += '<details class="tarjeta plegable"><summary>' + T("Referencias", "References") + ' (' + todas.length + ')</summary><ol class="refs-lista">' + todas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ol></details>';
    h += '<details class="tarjeta plegable"><summary>' + T("Recetas en espera de fuente", "Recipes awaiting a source") + '</summary><ul class="notas">' + PEND.map(function (p) { return '<li><b>' + esc(p.n) + ':</b> ' + esc(p.motivo) + '</li>'; }).join("") + '</ul></details>';
    h += '<details class="tarjeta plegable"><summary>' + T("Aviso de uso", "Terms of use") + '</summary><p>' + T("Alícuota es una herramienta de apoyo para el trabajo de laboratorio. Las cantidades se calculan a partir de las fuentes citadas y deben contrastarse con ellas, con la ficha técnica del fabricante y con la hoja de seguridad de cada reactivo. No reemplaza el protocolo de tu laboratorio, el criterio del responsable técnico ni las normas de bioseguridad. El uso de la app es responsabilidad de quien la usa.", "Alícuota is a support tool for laboratory work. Amounts are calculated from the cited sources and must be checked against them, the manufacturer's technical sheet and each reagent's safety data sheet. It does not replace your laboratory protocol, the technical supervisor's judgement or biosafety rules. Use of the app is the user's responsibility.") + '</p></details>';
    h += '<details class="tarjeta plegable"><summary>' + T("Privacidad", "Privacy") + '</summary><p>' + T("Alícuota no tiene servidores ni cuentas. Tus variantes, registros y ajustes se guardan solo en este dispositivo y no se envían a ningún lugar. Solo salen del celular cuando tú exportas un respaldo o compartes un PDF o una receta.", "Alícuota has no servers or accounts. Your variants, records and settings are stored only on this device and are not sent anywhere. They only leave your phone when you export a backup or share a PDF or recipe.") + '</p></details>';
    h += '<details class="tarjeta plegable"><summary>' + T("Novedades de la versión ", "What's new in version ") + VERSION + '</summary><ul class="notas">' +
      [T("Pantalla de bienvenida e inicio con accesos rápidos y áreas.", "Welcome screen and home with shortcuts and areas."), T("Nuevo logo, ícono y tipografía.", "New logo, icon and typography."), T("Variantes: modifica una receta básica conservando su cita.", "Variants: modify a basic recipe while keeping its citation."), T("Calculadora de medio de cultivo deshidratado (por volumen o por placas).", "Dehydrated culture medium calculator (by volume or by plates)."), T("Alarma fuerte y repetida, pantalla encendida y notificaciones.", "Loud repeating alarm, screen kept on and notifications."), T("PDF del registro generado en el celular, para compartir o guardar.", "Record PDF generated on the phone, to share or save."), T("Notas editables en los registros.", "Editable notes in records."), T("Idioma español / inglés y separador decimal.", "Spanish / English language and decimal separator.")].map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></details>';
    h += '<div class="acerca"><img src="img/logo.png" alt="Alícuota · Lab Solutions"><p><b>Alícuota · Lab Solutions</b><br>' + T("Versión ", "Version ") + VERSION + '</p><p>' + T("Responsable técnico: ", "Technical supervisor: ") + esc(AUTOR) + '</p><p class="muted">© 2026 ' + esc(AUTOR) + '. ' + T("Todos los derechos reservados.", "All rights reserved.") + '<br>' + T("Almacenamiento: ", "Storage: ") + (idbOK ? "IndexedDB + localStorage" : "localStorage") + '</p></div>';
    pintar(h);
    $$("[data-aj]").forEach(function (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function () {
        var k = el.getAttribute("data-aj"); DB.ajustes[k] = el.value; guardar();
        if (k === "idioma" || k === "decimal") { aplicarIdioma(); vistaMas(); toast(k === "idioma" ? T("Idioma: español", "Language: English") : T("Ajuste guardado", "Setting saved")); }
      });
    });
    var imp = $("#importar"); if (imp) imp.addEventListener("change", importar);
  }
  function exportar() {
    var datos = { app: "Alícuota", tipo: "respaldo", version: VERSION, exportado: new Date().toISOString(), mias: DB.mias, registros: DB.registros, ajustes: DB.ajustes };
    compartirArchivo(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }), "alicuota-respaldo-" + new Date().toISOString().slice(0, 10) + ".json", T("Respaldo de Alícuota", "Alícuota backup"));
  }
  function importar(ev) {
    var f = ev.target.files[0]; if (!f) return;
    var lector = new FileReader();
    lector.onload = function () {
      try {
        var d = JSON.parse(lector.result);
        if (d.app === "Alícuota" && d.tipo === "receta" && recetaValida(d.receta)) { var n = importarRecetaObj(d.receta); guardar(); toast(T("Receta importada en «Mis variantes»", "Recipe imported into “My variants”")); location.hash = "#/r/" + encodeURIComponent(n.id); return; }
        if (d.app !== "Alícuota" || !Array.isArray(d.mias) || !Array.isArray(d.registros)) throw new Error("formato");
        var nR = 0, nG = 0;
        d.mias.forEach(function (r) { if (!r.id || String(r.id).indexOf("m-") !== 0 || !Array.isArray(r.componentes)) return; DB.mias = DB.mias.filter(function (x) { return x.id !== r.id; }); DB.mias.push(r); nR++; });
        d.registros.forEach(function (g) { if (!g.id || !Array.isArray(g.items)) return; DB.registros = DB.registros.filter(function (x) { return x.id !== g.id; }); DB.registros.push(g); nG++; });
        DB.registros.sort(function (a, b) { return String(b.fin).localeCompare(String(a.fin)); });
        guardar(); toast(T("Importado: ", "Imported: ") + nR + T(" recetas y ", " recipes and ") + nG + T(" registros", " records"));
      } catch (e) { toast(T("El archivo no es un respaldo ni una receta válida de Alícuota", "The file is not a valid Alícuota backup or recipe")); }
    };
    lector.readAsText(f); ev.target.value = "";
  }

  /* ───────── EDITOR DE VARIANTES Y RECETAS PROPIAS ───────── */
  function nuevaMia(tipo) { return { id: "m-" + uid(), nombre: "", variante: "", area: "mias", tipo: tipo, base: 1000, volDefecto: 1000, volRxn: 25, componentes: tipo === "reaccion" ? [{ n: T("Agua", "Water"), modo: "relleno" }] : [], pasos: [], ph: "", notas: [], refsApa: [], modificacion: "" }; }
  function crearVariante(r) {
    var c = JSON.parse(JSON.stringify(r));
    c.id = "m-" + uid(); c.origenId = r.id; c.origenNombre = r.nombre + (r.variante ? " · " + r.variante : "");
    c.refsApa = refsApa(r); delete c.refs; c.areaOrigen = r.area; c.area = "mias"; c.nombre = r.nombre + T(" (variante)", " (variant)"); c.modificacion = "";
    c.componentes.forEach(function (x) {
      if (x.modo === "masa" && x.ug !== undefined) { x.ng = x.ug * 1000; delete x.ug; delete x.rango; }
      if (x.rango) delete x.rango;
      delete x.k;
      x.orig = r.tipo === "reaccion" ? { v: x.v } : { c: x.c, u: x.u, base: r.base };
    });
    if (c.opciones) { var op = c.opciones.lista[Number(entradas(r).opcion) || 0]; op = JSON.parse(JSON.stringify(op)); delete op.k; op.orig = { c: op.c, u: op.u, base: r.base }; c.componentes.push(op); delete c.opciones; }
    if (c.partes) { delete c.partes; c.componentes.forEach(function (x) { delete x.parte; }); c.pasos.forEach(function (p) { delete p.parte; }); }
    c.notas = [T("Variante de: ", "Variant of: ") + c.origenNombre + T(". La modificación es del usuario y no está verificada.", ". The modification is the user's and is not verified.")].concat(c.notas || []);
    return c;
  }
  function vistaEditor(id) {
    if (!UI.editor || UI.editor.ref !== id) {
      var base = id === "nueva" ? nuevaMia("solucion") : JSON.parse(JSON.stringify(getReceta(id) || nuevaMia("solucion")));
      UI.editor = { ref: id, r: base, errores: [] };
    }
    var r = UI.editor.r, esVar = !!r.origenNombre;
    var h = '<h1>' + (id === "nueva" ? T("Receta desde cero", "Recipe from scratch") : esVar ? T("Editar variante", "Edit variant") : T("Editar receta", "Edit recipe")) + '</h1>';
    if (esVar) h += '<div class="basada"><div class="etq">' + T("Basada en", "Based on") + '</div><b>' + esc(r.origenNombre) + '</b><p class="muted" style="margin:4px 0 0">' + T("Cambia solo lo necesario. Debajo de cada cantidad verás el valor original.", "Change only what you need. Below each amount you will see the original value.") + '</p></div>';
    UI.editor.errores.forEach(function (x) { h += '<div class="aviso err">' + esc(x) + '</div>'; });
    h += '<div class="tarjeta" style="margin-top:12px"><div class="campo"><label for="e-nombre">' + T("Nombre", "Name") + '</label><input id="e-nombre" data-e="nombre" value="' + esc(r.nombre) + '"></div>';
    if (esVar) h += '<div class="campo"><label for="e-mod">' + T("¿Qué modificaste?", "What did you modify?") + '</label><textarea id="e-mod" data-e="modificacion" style="min-height:64px" placeholder="' + T("Ej.: FeSO₄·7H₂O reducido a 20 g/L; pH 2,0", "E.g. FeSO₄·7H₂O reduced to 20 g/L; pH 2.0") + '">' + esc(r.modificacion || "") + '</textarea></div>';
    else h += '<div class="campo"><label for="e-var">' + T("Descripción breve", "Short description") + '</label><input id="e-var" data-e="variante" value="' + esc(r.variante) + '"></div>';
    if (id === "nueva") h += '<div class="campo"><label for="e-tipo">' + T("Tipo", "Type") + '</label><select id="e-tipo"><option value="solucion"' + (r.tipo === "solucion" ? " selected" : "") + '>' + T("Solución o medio (cantidades por volumen)", "Solution or medium (amounts per volume)") + '</option><option value="reaccion"' + (r.tipo === "reaccion" ? " selected" : "") + '>' + T("Reacción (µL por reacción)", "Reaction (µL per reaction)") + '</option></select></div>';
    if (r.tipo === "solucion") h += '<div class="campo"><label for="e-base">' + T("Las cantidades corresponden a (mL)", "Amounts correspond to (mL)") + '</label><input id="e-base" data-e="base" inputmode="decimal" value="' + esc(r.base) + '"></div>';
    else h += '<div class="campo"><label for="e-volrxn">' + T("Volumen de cada reacción (µL)", "Volume of each reaction (µL)") + '</label><input id="e-volrxn" data-e="volRxn" inputmode="decimal" value="' + esc(r.volRxn) + '"></div>';
    h += '</div><h2>' + T("Componentes", "Components") + '</h2>';
    r.componentes.forEach(function (c, i) { h += editorComp(r, c, i); });
    h += '<button class="btn" data-act="add-comp">+ ' + T("Agregar componente", "Add component") + '</button>';
    h += '<h2>' + T("Pasos e indicaciones", "Steps and instructions") + '</h2><div class="tarjeta"><div class="campo"><label for="e-pasos">' + T("Un paso por línea", "One step per line") + '</label><textarea id="e-pasos" data-e="pasosTxt">' + esc((r.pasos || []).map(function (p) { return p.t; }).join("\n")) + '</textarea></div>' +
      (r.tipo === "solucion" ? '<div class="campo"><label for="e-ph">' + T("pH objetivo", "Target pH") + '</label><input id="e-ph" data-e="ph" value="' + esc(r.ph || "") + '"></div>' : "") +
      '<div class="campo"><label for="e-notas">' + T("Notas (una por línea)", "Notes (one per line)") + '</label><textarea id="e-notas" data-e="notasTxt">' + esc((r.notas || []).join("\n")) + '</textarea></div>' +
      '<div class="campo"><label for="e-refs">' + T("Referencias en APA 7 (una por línea)", "APA 7 references (one per line)") + '</label><textarea id="e-refs" data-e="refsTxt" placeholder="Autor, A. A. (Año). Título. Revista, vol(n), pp. https://doi.org/...">' + esc((r.refsApa || []).join("\n")) + '</textarea></div></div>';
    h += '<div class="acciones"><button class="btn prim" data-act="guardar-receta">' + T("Guardar", "Save") + '</button><button class="btn" data-act="cancelar-editor">' + T("Cancelar", "Cancel") + '</button></div>';
    pintar(h, { volver: T("Cancelar", "Cancel") });
    $$("[data-e]").forEach(function (el) {
      el.addEventListener("input", function () {
        var k = el.getAttribute("data-e");
        if (k === "pasosTxt") {
          var previos = r.pasos || [];
          r.pasos = el.value.split("\n").map(function (t) { return t.trim(); }).filter(Boolean).map(function (t) { var p = previos.filter(function (x) { return x.t === t; })[0]; return p ? p : { t: t, ref: null }; });
        }
        else if (k === "notasTxt") r.notas = el.value.split("\n").map(function (t) { return t.trim(); }).filter(Boolean);
        else if (k === "refsTxt") r.refsApa = el.value.split("\n").map(function (t) { return t.trim(); }).filter(Boolean);
        else if (k === "base" || k === "volRxn") r[k] = num(el.value);
        else r[k] = el.value;
      });
    });
    $$("[data-c]").forEach(function (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function () {
        var i = Number(el.getAttribute("data-i")), k = el.getAttribute("data-c"), c = r.componentes[i];
        var esNum = ["c", "v", "ng", "concDefecto", "uPorUg", "stockU", "stock"].indexOf(k) >= 0;
        c[k] = esNum ? num(el.value) : el.value;
        if (k === "modo") vistaEditor(id);
      });
    });
    var sel = $("#e-tipo"); if (sel) sel.addEventListener("change", function () { var n = nuevaMia(sel.value); n.nombre = r.nombre; n.variante = r.variante; UI.editor.r = n; vistaEditor(id); });
  }
  function editorComp(r, c, i) {
    var o = c.orig ? (r.tipo === "reaccion" ? (c.orig.v !== undefined ? M.fmt(c.orig.v, "µL") : null) : M.fmt(c.orig.c * (r.base / (c.orig.base || r.base)), c.orig.u)) : null;
    var h = '<div class="compo' + (c.orig ? "" : " nuevo") + '">' + (!c.orig && r.origenNombre ? '<span class="chip c-menta" style="margin-bottom:4px">' + T("Nuevo", "New") + '</span>' : "") + '<div class="fila"><div class="campo" style="flex:2 1 180px"><label>' + T("Componente", "Component") + '</label><input data-c="n" data-i="' + i + '" value="' + esc(c.n) + '"></div>';
    if (r.tipo === "solucion") {
      h += '<div class="campo"><label>' + T("Cantidad", "Amount") + '</label><input data-c="c" data-i="' + i + '" inputmode="decimal" value="' + esc(isNaN(c.c) ? "" : c.c) + '">' + (o ? '<small class="orig">' + T("Original: ", "Original: ") + esc(o) + '</small>' : "") + '</div><div class="campo" style="flex:0 1 90px"><label>' + T("Unidad", "Unit") + '</label><select data-c="u" data-i="' + i + '">' + ["g", "mg", "mL", "µL"].map(function (u) { return '<option' + (c.u === u ? " selected" : "") + '>' + u + '</option>'; }).join("") + '</select></div>';
    } else {
      var modos = [["vol", T("Volumen por reacción", "Volume per reaction")], ["tubo", T("Se agrega a cada tubo", "Added to each tube")], ["relleno", T("Agua (completa el volumen)", "Water (fills the volume)")], ["masa", T("ADN por masa (ng)", "DNA by mass (ng)")], ["unidades", T("Enzima por unidades", "Enzyme by units")]];
      h += '<div class="campo"><label>' + T("Tipo", "Type") + '</label><select data-c="modo" data-i="' + i + '">' + modos.map(function (m) { return '<option value="' + m[0] + '"' + (c.modo === m[0] ? " selected" : "") + '>' + m[1] + '</option>'; }).join("") + '</select></div></div><div class="fila">';
      if (c.modo === "vol" || c.modo === "tubo") h += '<div class="campo"><label>' + T("µL por reacción", "µL per reaction") + '</label><input data-c="v" data-i="' + i + '" inputmode="decimal" value="' + esc(c.v === undefined || isNaN(c.v) ? "" : c.v) + '">' + (o ? '<small class="orig">' + T("Original: ", "Original: ") + esc(o) + '</small>' : "") + '</div>';
      if (c.modo === "vol") h += '<div class="campo"><label>' + T("Conc. del stock (opcional)", "Stock conc. (optional)") + '</label><input data-c="stock" data-i="' + i + '" inputmode="decimal" value="' + esc(c.stock === undefined || isNaN(c.stock) ? "" : c.stock) + '"></div><div class="campo" style="flex:0 1 90px"><label>' + T("Unidad", "Unit") + '</label><select data-c="su" data-i="' + i + '">' + ["", "×", "M", "mM", "µM", "nM", "ng/µL", "U/µL", "%"].map(function (u) { return '<option' + ((c.su || "") === u ? " selected" : "") + '>' + u + '</option>'; }).join("") + '</select></div>';
      if (c.modo === "masa") h += '<div class="campo"><label>' + T("ng por reacción", "ng per reaction") + '</label><input data-c="ng" data-i="' + i + '" inputmode="decimal" value="' + esc(c.ng === undefined || isNaN(c.ng) ? "" : c.ng) + '"></div><div class="campo"><label>' + T("Conc. habitual (ng/µL)", "Usual conc. (ng/µL)") + '</label><input data-c="concDefecto" data-i="' + i + '" inputmode="decimal" value="' + esc(c.concDefecto === undefined ? "" : c.concDefecto) + '"></div>';
      if (c.modo === "unidades") h += '<div class="campo"><label>' + T("U por µg de ADN", "U per µg DNA") + '</label><input data-c="uPorUg" data-i="' + i + '" inputmode="decimal" value="' + esc(c.uPorUg === undefined ? "" : c.uPorUg) + '"></div><div class="campo"><label>' + T("Enzima (U/µL)", "Enzyme (U/µL)") + '</label><input data-c="stockU" data-i="' + i + '" inputmode="decimal" value="' + esc(c.stockU === undefined ? "" : c.stockU) + '"></div>';
    }
    h += '</div><button class="btn peligro mini" data-act="del-comp" data-i="' + i + '">' + T("Quitar", "Remove") + '</button></div>';
    return h;
  }
  function validarMia(r) {
    var err = [];
    if (!r.nombre || !r.nombre.trim()) err.push(T("Escribe un nombre para la receta.", "Enter a name for the recipe."));
    if (!r.componentes.length) err.push(T("Agrega al menos un componente.", "Add at least one component."));
    r.componentes.forEach(function (c, i) {
      var et = T("Componente ", "Component ") + (i + 1) + (c.n ? " (" + c.n + ")" : "");
      if (!c.n || !String(c.n).trim()) err.push(et + T(": falta el nombre.", ": name missing."));
      if (r.tipo === "solucion" && !(c.c > 0)) err.push(et + T(": la cantidad debe ser mayor que cero.", ": amount must be greater than zero."));
      if (r.tipo === "reaccion") {
        if ((c.modo === "vol" || c.modo === "tubo") && !(c.v > 0)) err.push(et + T(": el volumen debe ser mayor que cero.", ": volume must be greater than zero."));
        if (c.modo === "masa" && !(c.ng > 0 && c.concDefecto > 0)) err.push(et + T(": indica ng y concentración.", ": enter ng and concentration."));
        if (c.modo === "unidades" && !(c.uPorUg > 0 && c.stockU > 0)) err.push(et + T(": indica U por µg y U/µL.", ": enter U per µg and U/µL."));
      }
    });
    if (r.tipo === "solucion" && !(r.base > 0)) err.push(T("El volumen de referencia debe ser mayor que cero.", "The reference volume must be greater than zero."));
    if (r.tipo === "reaccion") {
      if (!(r.volRxn > 0)) err.push(T("El volumen de reacción debe ser mayor que cero.", "The reaction volume must be greater than zero."));
      if (r.componentes.filter(function (c) { return c.modo === "relleno"; }).length > 1) err.push(T("Solo puede haber un componente de agua que complete el volumen.", "Only one water component can fill the volume."));
      if (r.componentes.some(function (c) { return c.modo === "unidades"; }) && !r.componentes.some(function (c) { return c.modo === "masa"; })) err.push(T("La enzima por unidades necesita un componente de ADN por masa.", "The enzyme by units needs a DNA-by-mass component."));
      if (!err.length) { var t = M.calcReaccion(r, 1, "ninguno", {}); err = err.concat(t.errores); }
    }
    return err;
  }

  /* ───────── TEMPORIZADORES, ALARMA Y PANTALLA ENCENDIDA ───────── */
  var audioCtx = null, alarmaActiva = null, wakeLock = null;
  function prepararAudio() {
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} /* iOS 17+: suena aunque el interruptor esté en silencio */
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var b = audioCtx.createBuffer(1, 1, 22050), s = audioCtx.createBufferSource(); s.buffer = b; s.connect(audioCtx.destination); s.start(0);
    } catch (e) {}
  }
  function pitido() {
    if (!audioCtx) return;
    try {
      if (audioCtx.state === "suspended") audioCtx.resume();
      var t0 = audioCtx.currentTime + 0.02, comp = audioCtx.createDynamicsCompressor(), master = audioCtx.createGain();
      master.gain.value = 1; comp.connect(master); master.connect(audioCtx.destination);
      [0, 0.17, 0.34, 0.51].forEach(function (d, i) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = "square"; o.frequency.value = i % 2 ? 1568 : 1175; o.connect(g); g.connect(comp);
        g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(0.95, t0 + d + 0.01);
        g.gain.setValueAtTime(0.95, t0 + d + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.15);
        o.start(t0 + d); o.stop(t0 + d + 0.16);
      });
    } catch (e) {}
  }
  function vibrar() { try { if (navigator.vibrate) navigator.vibrate([500, 150, 500, 150, 500]); } catch (e) {} }
  function sonarAlarma(t) {
    detenerAlarma(true);
    pitido(); vibrar();
    alarmaActiva = { t: t, int: setInterval(function () { pitido(); vibrar(); }, 1100), fin: setTimeout(function () { detenerAlarma(); }, 180000) };
    var m = document.createElement("div"); m.id = "modal-alarma"; m.setAttribute("role", "alertdialog");
    m.innerHTML = '<div class="modal-caja"><div class="campana">' + ICONOS.reloj + '</div><h2>' + T("¡Tiempo cumplido!", "Time's up!") + '</h2><p>' + esc(t.etiqueta) + '</p><button class="btn prim grande" data-act="alarma-detener">' + T("Detener alarma", "Stop alarm") + '</button></div>';
    document.body.appendChild(m);
    try {
      if (window.Notification && Notification.permission === "granted") {
        var msg = { body: t.etiqueta, icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: t.id, requireInteraction: true, vibrate: [500, 150, 500] };
        if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.showNotification(T("Temporizador terminado", "Timer finished"), msg); else new Notification(T("Temporizador terminado", "Timer finished"), msg); });
        else new Notification(T("Temporizador terminado", "Timer finished"), msg);
      }
    } catch (e) {}
  }
  function detenerAlarma(silencioso) {
    if (alarmaActiva) { clearInterval(alarmaActiva.int); clearTimeout(alarmaActiva.fin); alarmaActiva = null; }
    try { if (navigator.vibrate) navigator.vibrate(0); } catch (e) {}
    var m = document.getElementById("modal-alarma"); if (m) m.remove();
  }
  function actualizarWakeLock() {
    var activos = (DB.timers || []).some(function (t) { return t.fin > Date.now(); });
    if (!("wakeLock" in navigator)) return;
    if (activos && !wakeLock && document.visibilityState === "visible") {
      wakeLock = "pidiendo";
      navigator.wakeLock.request("screen").then(function (w) { wakeLock = w; w.addEventListener("release", function () { wakeLock = null; }); }).catch(function () { wakeLock = null; });
    } else if (!activos && wakeLock && wakeLock !== "pidiendo") { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
  }
  function pedirNotificaciones(despues) {
    if (!("Notification" in window)) { toast(T("En iPhone instala la app en la pantalla de inicio para recibir notificaciones (iOS 16.4+).", "On iPhone, install the app on the home screen to get notifications (iOS 16.4+).")); return; }
    try { Notification.requestPermission().then(function (p) { toast(p === "granted" ? T("Notificaciones activadas", "Notifications enabled") : T("Notificaciones no activadas", "Notifications not enabled")); if (despues) despues(); }); } catch (e) {}
  }
  function duracionDe(html) {
    var t = String(html).replace(/<[^>]+>/g, "");
    var m = /(?:^|[\s(])(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?\s+(min|h)(?![A-Za-zÀ-ÿ₀-₉])/.exec(t);
    if (!m) return null;
    var v = num(m[1]); return m[2] === "h" ? v * 60 : v;
  }
  function fmtRestante(ms) {
    if (ms <= 0) return T("Terminado", "Done");
    var s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), mi = Math.floor((s % 3600) / 60), se = s % 60;
    function d(x) { return (x < 10 ? "0" : "") + x; }
    return (h ? h + ":" + d(mi) : mi) + ":" + d(se);
  }
  function iniciarTimer(etiqueta, minutos) {
    minutos = num(minutos);
    if (!(minutos > 0)) { toast(T("Escribe los minutos del temporizador", "Enter the timer minutes")); return; }
    prepararAudio();
    DB.timers.push({ id: uid(), etiqueta: etiqueta || T("Temporizador", "Timer"), fin: Date.now() + minutos * 60000, min: minutos, avisado: false });
    guardar(); actualizarWakeLock(); toast(T("Temporizador iniciado: ", "Timer started: ") + M.fmt(minutos, "min"));
  }
  function tickTimers() {
    var ahora = Date.now(), cambio = false;
    (DB.timers || []).forEach(function (t) {
      var rest = t.fin - ahora;
      $$('[data-timer="' + t.id + '"]').forEach(function (el) { el.textContent = fmtRestante(rest); el.classList.toggle("fin", rest <= 0); });
      if (rest <= 0 && !t.avisado) { t.avisado = true; cambio = true; sonarAlarma(t); }
    });
    if (cambio) guardar();
    actualizarWakeLock();
  }
  function htmlTimers() {
    var h = '<div class="tarjeta timers no-print"><h3>' + T("Temporizadores", "Timers") + '</h3>';
    if (DB.timers.length) h += '<div class="lista" style="margin:8px 0">' + DB.timers.map(function (t) {
      return '<div class="timer"><div><div style="font-weight:600">' + esc(t.etiqueta) + '</div><div class="muted">' + M.fmt(t.min, "min") + '</div></div><span class="reloj" data-timer="' + t.id + '">' + fmtRestante(t.fin - Date.now()) + '</span><button class="btn mini" data-act="timer-quitar" data-id="' + t.id + '">' + T("Quitar", "Remove") + '</button></div>';
    }).join("") + '</div>';
    else h += '<p class="muted" style="margin:4px 0">' + T("Inicia uno desde un paso con tiempo (⏱) o escribe los minutos.", "Start one from a step with a time (⏱) or enter the minutes.") + '</p>';
    h += '<div class="fila"><div class="campo" style="flex:2 1 160px"><label for="tm-et">' + T("Etiqueta", "Label") + '</label><input id="tm-et" placeholder="' + T("Ej.: autoclave", "E.g. autoclave") + '"></div><div class="campo" style="flex:1 1 90px"><label for="tm-min">' + T("Minutos", "Minutes") + '</label><input id="tm-min" inputmode="decimal" placeholder="15"></div></div>' +
      '<div class="acciones" style="margin:4px 0 0"><button class="btn prim" data-act="timer-custom">' + T("Iniciar temporizador", "Start timer") + '</button>' + (estadoNotif() === "default" ? '<button class="btn" data-act="notif">🔔 ' + T("Activar notificaciones", "Enable notifications") + '</button>' : "") + '</div>';
    h += '<p class="muted" style="margin:10px 0 0">' + T("La alarma suena fuerte y se repite hasta que la detengas. Con un temporizador activo la pantalla no se apaga. Si sales de la app, el celular la pausa: al volver, la alarma sonará", "The alarm rings loudly and repeats until you stop it. While a timer runs, the screen stays on. If you leave the app, the phone pauses it: when you return, the alarm will ring") + (estadoNotif() === "granted" ? T(" y recibirás una notificación.", " and you will get a notification.") : ".") + '</p></div>';
    return h;
  }

  /* ───────── COMPARTIR UNA VARIANTE ───────── */
  function compartirReceta(r) {
    var datos = { app: "Alícuota", tipo: "receta", version: VERSION, exportado: new Date().toISOString(), receta: r };
    compartirArchivo(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }), T("receta-", "recipe-") + slug(r.nombre) + ".json", r.nombre);
  }
  function recetaValida(r) {
    return r && typeof r.nombre === "string" && Array.isArray(r.componentes) && (r.tipo === "solucion" || r.tipo === "reaccion") &&
      r.componentes.every(function (c) { return c && typeof c.n === "string"; });
  }
  function importarRecetaObj(r) {
    var nueva = JSON.parse(JSON.stringify(r));
    nueva.id = "m-" + uid(); nueva.area = "mias"; nueva.importada = new Date().toISOString();
    nueva.notas = (nueva.notas || []).concat([T("Importada el ", "Imported on ") + fecha(nueva.importada) + T(". Verifica la fuente antes de usarla.", ". Check the source before using it.")]);
    DB.mias.unshift(nueva); return nueva;
  }

  /* ───────── Acciones (delegación de eventos) ───────── */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-act]"); if (!el) return;
    var act = el.getAttribute("data-act"), h = location.hash, id = decodeURIComponent((h.split("/")[2] || ""));
    if (act === "volver") {
      if (h.indexOf("#/editar") === 0) { var ref = UI.editor && UI.editor.ref; UI.editor = null; location.hash = ref && ref !== "nueva" && getReceta(ref) ? "#/r/" + encodeURIComponent(ref) : "#/recetas"; }
      else if (h.indexOf("#/registro/") === 0) location.hash = "#/registros";
      else location.hash = "#/recetas";
      return;
    }
    if (act === "aviso-ok") { DB.ajustes.avisoVisto = true; guardar(); vistaInicio(); }
    if (act === "ir-area") { UI.pestana = "basicas"; UI.filtro = el.getAttribute("data-v"); UI.busqueda = ""; location.hash = "#/recetas"; }
    if (act === "ir-mias") { UI.pestana = "mias"; UI.busqueda = ""; }
    if (act === "pestana") { UI.pestana = el.getAttribute("data-v"); vistaRecetas(); }
    if (act === "filtro") { UI.filtro = el.getAttribute("data-v"); vistaRecetas(); }
    if (act === "vol-rapido") { var r1 = getReceta(id); entradas(r1).vol = el.getAttribute("data-v"); $("#in-vol").value = el.getAttribute("data-v"); $$('[data-act="vol-rapido"]').forEach(function (b) { b.classList.toggle("act", b === el); }); actualizarResultado(r1); }
    if (act === "variante-de") {
      ev.preventDefault();
      var base = getReceta(el.getAttribute("data-id")); if (!base) return;
      var c = crearVariante(base); UI.editor = { ref: c.id, r: c, errores: [] }; UI.busquedaBase = ""; location.hash = "#/editar/" + encodeURIComponent(c.id);
    }
    if (act === "iniciar") {
      var r2 = getReceta(id), box = $("#conf-sesion");
      if (DB.sesion && !el.hasAttribute("data-forzar")) { box.innerHTML = '<div class="aviso adv">' + T("Tienes un checklist en curso de ", "You have a checklist in progress for ") + '<b>' + esc(DB.sesion.nombre) + '</b>. <div class="acciones" style="margin:8px 0 0"><a class="btn mini" href="#/checklist">' + T("Continuar ese", "Continue that one") + '</a><button class="btn prim mini" data-act="iniciar" data-forzar="1">' + T("Reemplazarlo", "Replace it") + '</button></div></div>'; return; }
      var s = construirSesion(r2);
      if (s.error) { box.innerHTML = '<div class="aviso err">' + esc(s.error) + '</div>'; return; }
      DB.sesion = s; guardar(); UI.finalizarIgual = false; prepararAudio(); location.hash = "#/checklist";
    }
    if (act === "borrar-receta") {
      if (!el.hasAttribute("data-ok")) { el.textContent = T("Pulsa otra vez para eliminar", "Tap again to delete"); el.setAttribute("data-ok", "1"); return; }
      DB.mias = DB.mias.filter(function (x) { return x.id !== id; }); guardar(); toast(T("Receta eliminada", "Recipe deleted")); UI.pestana = "mias"; location.hash = "#/recetas";
    }
    if (act === "marcar") { var it = DB.sesion.items[Number(el.getAttribute("data-i"))]; it.hecho = !it.hecho; it.hora = it.hecho ? new Date().toISOString() : null; guardar(); var y = window.scrollY; vistaChecklist(); window.scrollTo(0, y); }
    if (act === "finalizar") {
      var pend = DB.sesion.items.filter(function (i) { return !i.hecho; }).length;
      if (pend && !UI.finalizarIgual) { UI.finalizarIgual = true; $("#fin-aviso").innerHTML = '<div class="aviso adv">' + T("Quedan ", "There are ") + pend + T(" pasos sin marcar; el registro los mostrará como no realizados. Pulsa «Finalizar» otra vez para confirmar.", " unchecked steps; the record will show them as not done. Tap “Finish” again to confirm.") + '</div>'; return; }
      var g = DB.sesion; g.fin = new Date().toISOString(); DB.registros.unshift(g); DB.sesion = null; guardar(); UI.finalizarIgual = false; location.hash = "#/registro/" + encodeURIComponent(g.id);
    }
    if (act === "cancelar-sesion") {
      if (!el.hasAttribute("data-ok")) { el.textContent = T("Pulsa otra vez para descartar", "Tap again to discard"); el.setAttribute("data-ok", "1"); return; }
      DB.sesion = null; guardar(); location.hash = "#/recetas";
    }
    if (act === "pdf") { var gr = getRegistro(el.getAttribute("data-id")); if (gr) pdfRegistro(gr); }
    if (act === "imprimir") window.print();
    if (act === "borrar-registro") {
      if (!el.hasAttribute("data-ok")) { el.textContent = T("Pulsa otra vez para eliminar", "Tap again to delete"); el.setAttribute("data-ok", "1"); return; }
      DB.registros = DB.registros.filter(function (x) { return x.id !== el.getAttribute("data-id"); }); guardar(); location.hash = "#/registros";
    }
    if (act === "exportar") exportar();
    if (act === "compartir-receta") compartirReceta(getReceta(id));
    if (act === "timer") { iniciarTimer(el.getAttribute("data-label"), el.getAttribute("data-min")); ev.stopPropagation(); refrescarVista(); return; }
    if (act === "timer-custom") { iniciarTimer(($("#tm-et") || {}).value, ($("#tm-min") || {}).value); refrescarVista(); }
    if (act === "timer-quitar") { DB.timers = DB.timers.filter(function (t) { return t.id !== el.getAttribute("data-id"); }); guardar(); actualizarWakeLock(); refrescarVista(); }
    if (act === "alarma-detener") detenerAlarma();
    if (act === "probar-alarma") { prepararAudio(); sonarAlarma({ id: "prueba", etiqueta: T("Prueba de alarma", "Alarm test") }); }
    if (act === "notif") pedirNotificaciones(refrescarVista);
    if (act === "md-modo") { UI.medio.modo = el.getAttribute("data-v"); var y2 = window.scrollY; vistaHerramientas(); window.scrollTo(0, y2); }
    if (act === "md-vol") { UI.medio.V = el.getAttribute("data-v"); $("#md-v").value = UI.medio.V; calcMedio(); }
    if (act === "add-comp") { var rr = UI.editor.r; rr.componentes.push(rr.tipo === "reaccion" ? { n: "", modo: "vol", v: NaN } : { n: "", c: NaN, u: "g" }); vistaEditor(UI.editor.ref); }
    if (act === "del-comp") { UI.editor.r.componentes.splice(Number(el.getAttribute("data-i")), 1); vistaEditor(UI.editor.ref); }
    if (act === "cancelar-editor") { var rf = UI.editor.ref; UI.editor = null; location.hash = rf !== "nueva" && getReceta(rf) ? "#/r/" + encodeURIComponent(rf) : "#/recetas"; }
    if (act === "guardar-receta") {
      var re = UI.editor.r, errs = validarMia(re);
      if (errs.length) { UI.editor.errores = errs; vistaEditor(UI.editor.ref); window.scrollTo(0, 0); return; }
      re.volDefecto = re.base; re.nombre = re.nombre.trim();
      DB.mias = DB.mias.filter(function (x) { return x.id !== re.id; }); DB.mias.unshift(re); guardar();
      delete UI.entradas[re.id]; UI.editor = null; UI.pestana = "mias"; toast(T("Guardado en «Mis variantes»", "Saved to “My variants”")); location.hash = "#/r/" + encodeURIComponent(re.id);
    }
  });
  function refrescarVista() { var y = window.scrollY; router(); window.scrollTo(0, y); }
  document.addEventListener("keydown", function (ev) { if ((ev.key === "Enter" || ev.key === " ") && ev.target.getAttribute && ev.target.getAttribute("data-act") === "marcar") { ev.preventDefault(); ev.target.click(); } });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { try { if (audioCtx && audioCtx.state === "suspended") audioCtx.resume(); } catch (e) {} tickTimers(); }
  });

  /* ───────── Arranque ───────── */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    try { navigator.serviceWorker.register("sw.js").catch(function () {}); } catch (e) {}
  }
  function ocultarSplash() {
    var s = document.getElementById("splash"); if (!s) return;
    var espera = Math.max(0, 1500 - (Date.now() - (window.__t0 || 0)));
    setTimeout(function () { s.classList.add("fuera"); setTimeout(function () { s.remove(); }, 450); }, espera);
  }
  cargar().then(function () {
    aplicarIdioma(); cargarLogo();
    router(); setInterval(tickTimers, 1000); tickTimers(); ocultarSplash();
  }).catch(function () { ocultarSplash(); });
})();
