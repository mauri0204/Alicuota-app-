/* Alícuota · motor de cálculo (funciones puras, sin acceso al DOM).
   Idioma: window.ALICUOTA_IDIOMA ("es" | "en"). Separador decimal: window.ALICUOTA_DECIMAL ("," | "."). */
(function (global) {
  "use strict";

  function T(es, en) { return global.ALICUOTA_IDIOMA === "en" ? en : es; }

  function redondear(x, dec) {
    var f = Math.pow(10, dec);
    return Math.round((x + Number.EPSILON) * f) / f;
  }

  /* Formato legible según magnitud. */
  function fmt(x, unidad) {
    if (x === null || x === undefined || isNaN(x)) return "—";
    var a = Math.abs(x), dec;
    if (unidad === "µL") dec = a < 10 ? 2 : 1;
    else if (a === 0) dec = 0;
    else if (a < 0.01) dec = 4;
    else if (a < 1) dec = 3;
    else if (a < 100) dec = 2;
    else dec = 1;
    var s = redondear(x, dec).toFixed(dec);
    s = s.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
    var sep = global.ALICUOTA_DECIMAL || ",";
    return s.replace(".", sep) + (unidad ? " " + unidad : "");
  }

  /* Regla de exceso para mezclas: devuelve número de reacciones equivalentes. */
  function reaccionesEfectivas(n, regla) {
    n = Number(n);
    if (!(n > 0)) return 0;
    switch (regla) {
      case "ninguno": return n;
      case "diez": return n * 1.1;
      case "una": return n + 1;
      case "mayor":
      default: return Math.max(n * 1.1, n + 1);
    }
  }

  /* SOLUCIONES Y MEDIOS: escala lineal desde el volumen base de la fuente. */
  function calcSolucion(receta, volFinalmL, opts) {
    opts = opts || {};
    var errores = [];
    var V = Number(volFinalmL);
    if (!(V > 0)) { errores.push(T("Escribe un volumen final mayor que cero.", "Enter a final volume greater than zero.")); return { items: [], factor: 0, errores: errores }; }
    var factor = V / receta.base;
    var comps = receta.componentes.slice();
    if (receta.opciones && receta.opciones.lista && receta.opciones.lista.length) {
      var idx = Math.max(0, Math.min(receta.opciones.lista.length - 1, Number(opts.opcion || 0)));
      comps.push(receta.opciones.lista[idx]);
    }
    var items = comps.map(function (c, i) {
      var cBase = c.c;
      if (c.rango && opts.rangos && opts.rangos[i] !== undefined) {
        var r = Number(opts.rangos[i]);
        if (r < c.rango[0] || r > c.rango[1] || isNaN(r)) {
          errores.push(c.n + T(": el valor debe estar entre ", ": the value must be between ") + c.rango[0] + T(" y ", " and ") + c.rango[1] + " " + c.u + T("/L según la fuente.", "/L according to the source."));
          r = Math.min(c.rango[1], Math.max(c.rango[0], isNaN(r) ? c.rango[0] : r));
        }
        cBase = r * receta.base / 1000;
      }
      var cant = cBase * factor;
      return { n: c.n, k: c.k, cantidad: cant, u: c.u, nota: c.nota || c.calculado || null, parte: c.parte };
    });
    return { items: items, factor: factor, errores: errores };
  }

  /* REACCIONES: volúmenes por reacción y mezcla maestra. */
  function calcReaccion(receta, nRxn, regla, params) {
    params = params || {};
    var errores = [], avisos = [];
    var nEff = reaccionesEfectivas(nRxn, regla);
    if (!(Number(nRxn) >= 1)) errores.push(T("Escribe al menos 1 reacción.", "Enter at least 1 reaction."));
    var vol = receta.volRxn;
    var filas = [];
    var suma = 0, relleno = null;

    receta.componentes.forEach(function (c, i) {
      var p = params[i] || {};
      var fila = { i: i, n: c.n, k: c.k, modo: c.modo, v: 0, enMezcla: true, final: null, detalle: null };
      if (c.modo === "vol") {
        fila.v = c.v;
        if (c.stock) fila.final = { valor: c.stock * c.v / vol, u: c.su };
      } else if (c.modo === "tubo") {
        fila.v = p.v !== undefined ? Number(p.v) : c.v;
        fila.enMezcla = false;
      } else if (c.modo === "masa") {
        var conc = Number(p.conc !== undefined ? p.conc : c.concDefecto); // ng/µL
        var ng = c.ng !== undefined ? c.ng : (Number(p.ug !== undefined ? p.ug : c.ug) * 1000);
        if (c.rango && p.ug !== undefined) {
          var ug = Number(p.ug);
          if (!(ug >= c.rango[0] && ug <= c.rango[1])) errores.push(c.n + T(": usa entre ", ": use between ") + c.rango[0] + T(" y ", " and ") + c.rango[1] + T(" µg según la fuente.", " µg according to the source."));
        }
        if (!(conc > 0)) { errores.push(c.n + T(": escribe la concentración de tu stock (ng/µL).", ": enter your stock concentration (ng/µL).")); conc = NaN; }
        fila.v = ng / conc;
        fila.enMezcla = false;
        fila.detalle = fmt(ng, "ng") + T(" a ", " at ") + fmt(conc, "ng/µL");
      } else if (c.modo === "unidades") {
        var uPorUg = Number(p.uPorUg !== undefined ? p.uPorUg : c.uPorUg);
        var stockU = Number(p.stockU !== undefined ? p.stockU : c.stockU);
        var masaComp = receta.componentes.filter(function (x) { return x.modo === "masa"; })[0];
        var idxMasa = receta.componentes.indexOf(masaComp);
        var pm = params[idxMasa] || {};
        var ugADN = !masaComp ? 1 : (pm.ug !== undefined ? Number(pm.ug) : (masaComp.ug !== undefined ? Number(masaComp.ug) : Number(masaComp.ng) / 1000));
        if (c.rangoU && !(uPorUg >= c.rangoU[0] && uPorUg <= c.rangoU[1])) errores.push(c.n + T(": usa entre ", ": use between ") + c.rangoU[0] + T(" y ", " and ") + c.rangoU[1] + T(" U por µg según la fuente.", " U per µg according to the source."));
        if (c.rangoStock && !(stockU >= c.rangoStock[0] && stockU <= c.rangoStock[1])) avisos.push(c.n + T(": la fuente usa enzimas de ", ": the source uses enzymes at ") + c.rangoStock[0] + "–" + c.rangoStock[1] + " U/µL.");
        var U = uPorUg * ugADN;
        fila.v = U / stockU;
        fila.detalle = fmt(U, "U") + " (" + fmt(uPorUg, "U/µg") + " × " + fmt(ugADN, "µg") + ")";
        if (fila.v > vol * 0.1) avisos.push(T("La enzima supera el 10 % del volumen de reacción; considera un stock más concentrado.", "The enzyme exceeds 10 % of the reaction volume; consider a more concentrated stock."));
      } else if (c.modo === "relleno") {
        relleno = fila;
      }
      if (c.modo !== "relleno") suma += fila.v;
      filas.push(fila);
    });

    if (relleno) {
      relleno.v = vol - suma;
      if (relleno.v < -1e-9) errores.push(T("Los volúmenes superan el volumen de reacción (", "Volumes exceed the reaction volume (") + fmt(vol, "µL") + T("). Usa stocks más concentrados.", "). Use more concentrated stocks."));
    }
    filas.forEach(function (f) { f.vTotal = f.enMezcla ? f.v * nEff : null; });
    var volMezclaPorTubo = filas.filter(function (f) { return f.enMezcla; }).reduce(function (s, f) { return s + f.v; }, 0);
    return {
      nEff: nEff, vol: vol, filas: filas, errores: errores, avisos: avisos,
      volMezclaPorTubo: volMezclaPorTubo,
      volMezclaTotal: volMezclaPorTubo * nEff
    };
  }

  /* DILUCIONES DE STOCK: concentración final fija (etanol) o factor de dilución (hipoclorito). */
  function calcDilucion(receta, volFinalmL, stock, opcion) {
    var errores = [], V = Number(volFinalmL), C1 = Number(stock), out = { items: [], errores: errores, agua: null, resultante: null };
    if (!(V > 0)) errores.push(T("Escribe un volumen final mayor que cero.", "Enter a final volume greater than zero."));
    if (!(C1 > 0)) errores.push(T("Escribe la concentración de tu stock.", "Enter your stock concentration."));
    if (errores.length) return out;
    var Vs;
    if (receta.factores) {
      var idx = Math.max(0, Math.min(receta.factores.length - 1, Number(opcion || 0)));
      var f = receta.factores[idx].f;
      Vs = V / f;
      out.resultante = { valor: C1 * 10000 / f, u: T("ppm de cloro disponible", "ppm available chlorine") };
      out.agua = { cantidad: V - Vs, u: "mL", modo: "exacto" };
    } else {
      if (C1 <= receta.final) { errores.push(T("El stock debe estar más concentrado que ", "The stock must be more concentrated than ") + receta.final + " " + receta.unidad + "."); return out; }
      Vs = receta.final * V / C1;
      out.resultante = { valor: receta.final, u: receta.unidad };
      out.agua = { cantidad: V, u: "mL", modo: "hasta" };
    }
    out.items.push({ n: receta.nStock + " (" + fmt(C1) + " " + receta.unidad + ")", cantidad: Vs, u: "mL" });
    return out;
  }

  /* HERRAMIENTAS */
  var E3 = function () { return T("Completa los tres valores con números mayores que cero.", "Fill in the three values with numbers greater than zero."); };
  function dilucion(C1, C2, V2) {
    C1 = Number(C1); C2 = Number(C2); V2 = Number(V2);
    if (!(C1 > 0 && C2 > 0 && V2 > 0)) return { error: E3() };
    if (C2 > C1) return { error: T("La concentración final no puede ser mayor que la del stock.", "The final concentration cannot be higher than the stock.") };
    var V1 = C2 * V2 / C1;
    return { V1: V1, solvente: V2 - V1 };
  }
  function masaParaMolaridad(M, VmL, MW) {
    M = Number(M); VmL = Number(VmL); MW = Number(MW);
    if (!(M > 0 && VmL > 0 && MW > 0)) return { error: E3() };
    return { g: M * (VmL / 1000) * MW };
  }
  function densidadPulpa(pct, VmL) {
    pct = Number(pct); VmL = Number(VmL);
    if (!(pct > 0 && VmL > 0)) return { error: T("Completa ambos valores con números mayores que cero.", "Fill in both values with numbers greater than zero.") };
    return { g: pct * VmL / 100 };
  }
  function inoculo(pct, VmL) {
    pct = Number(pct); VmL = Number(VmL);
    if (!(pct > 0 && pct < 100 && VmL > 0)) return { error: T("El porcentaje debe estar entre 0 y 100 y el volumen ser mayor que cero.", "The percentage must be between 0 and 100 and the volume greater than zero.") };
    var vi = pct * VmL / 100;
    return { inoculo: vi, medio: VmL - vi };
  }
  /* Medio de cultivo deshidratado: g/L de la etiqueta × volumen.
     Modo placas: volumen = placas × mL por placa × (1 + exceso %). */
  function medioDeshidratado(gL, VmL) {
    gL = Number(gL); VmL = Number(VmL);
    if (!(gL > 0)) return { error: T("Escribe los g/L que indica la etiqueta del medio.", "Enter the g/L shown on the medium label.") };
    if (!(VmL > 0)) return { error: T("Escribe un volumen mayor que cero.", "Enter a volume greater than zero.") };
    if (gL > 500) return { error: T("Revisa el valor: más de 500 g/L no es un medio deshidratado habitual.", "Check the value: more than 500 g/L is not a usual dehydrated medium.") };
    return { g: gL * VmL / 1000, V: VmL };
  }
  function volumenPlacas(n, mLPlaca, excesoPct) {
    n = Number(n); mLPlaca = Number(mLPlaca); excesoPct = Number(excesoPct || 0);
    if (!(n >= 1)) return { error: T("Escribe al menos 1 placa.", "Enter at least 1 plate.") };
    if (!(mLPlaca > 0)) return { error: T("Escribe los mL por placa (habitual: 20–25 mL).", "Enter the mL per plate (usually 20–25 mL).") };
    if (excesoPct < 0 || excesoPct > 100) return { error: T("El exceso debe estar entre 0 y 100 %.", "Excess must be between 0 and 100 %.") };
    return { V: n * mLPlaca * (1 + excesoPct / 100) };
  }

  var api = { fmt: fmt, redondear: redondear, reaccionesEfectivas: reaccionesEfectivas, calcSolucion: calcSolucion, calcReaccion: calcReaccion, calcDilucion: calcDilucion, dilucion: dilucion, masaParaMolaridad: masaParaMolaridad, densidadPulpa: densidadPulpa, inoculo: inoculo, medioDeshidratado: medioDeshidratado, volumenPlacas: volumenPlacas };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.Motor = api;
})(typeof window !== "undefined" ? window : globalThis);
