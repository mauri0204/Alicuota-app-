/* Alícuota · generador de PDF propio (sin librerías externas, funciona sin internet).
   Usa las fuentes estándar del PDF (Helvetica, ZapfDingbats) con codificación WinAnsi.
   window.AlicuotaPDF.registro(datos, logoBytes) → Blob "application/pdf". */
(function (global) {
  "use strict";
  var PW = 595.28, PH = 841.89, MX = 50, MT = 46, MB = 60, ANCHO = PW - 2 * MX;

  var W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  var CP1252 = { 0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F };
  var REEMPLAZOS = { "→": "->", "←": "<-", "≈": "~", "≤": "<=", "≥": ">=", "✓": "OK", "✗": "x", "⏱": "", " ": " ", " ": " ", "⁰": "0", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-", "‑": "-", "−": "-" };

  /* Texto Unicode → cadena binaria WinAnsi (un carácter = un byte). */
  function enc(s) {
    s = String(s == null ? "" : s);
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i), c = s.charCodeAt(i);
      if (c >= 0x2080 && c <= 0x2089) { out += String.fromCharCode(48 + c - 0x2080); continue; }
      if (REEMPLAZOS[ch] !== undefined) { out += REEMPLAZOS[ch]; continue; }
      if (c < 0x80 || (c >= 0xA0 && c <= 0xFF)) { out += ch; continue; }
      if (CP1252[c]) { out += String.fromCharCode(CP1252[c]); continue; }
      if (c >= 0xD800 && c <= 0xDBFF) i++;
      out += "?";
    }
    return out;
  }
  function anchoChar(b) {
    if (b >= 32 && b <= 126) return W[b - 32];
    if (b === 0x96) return 556; if (b === 0x97) return 1000; if (b === 0x85) return 1000;
    if (b === 0xB7 || b === 0xA0) return 278; if (b === 0xB0) return 400; if (b === 0xD7 || b === 0xB1) return 584;
    if (b >= 0xC0) { var base = String.fromCharCode(b).normalize("NFD").charCodeAt(0); if (base >= 32 && base <= 126) return W[base - 32]; }
    return 556;
  }
  function anchoTexto(bin, size, bold) {
    var w = 0; for (var i = 0; i < bin.length; i++) w += anchoChar(bin.charCodeAt(i));
    return w * size / 1000 * (bold ? 1.07 : 1);
  }
  function lineas(texto, size, bold, max) {
    var res = [];
    String(texto == null ? "" : texto).split("\n").forEach(function (parrafo) {
      var palabras = enc(parrafo).split(" "), linea = "";
      palabras.forEach(function (p) {
        var prueba = linea ? linea + " " + p : p;
        if (anchoTexto(prueba, size, bold) <= max || !linea) {
          /* palabra larguísima: cortarla */
          while (anchoTexto(prueba, size, bold) > max && prueba.length > 1 && !linea) {
            var k = prueba.length; while (k > 1 && anchoTexto(prueba.slice(0, k), size, bold) > max) k--;
            res.push(prueba.slice(0, k)); prueba = prueba.slice(k);
          }
          linea = prueba;
        } else { res.push(linea); linea = p; }
      });
      res.push(linea);
    });
    return res;
  }
  function pdfStr(bin) {
    var o = "(";
    for (var i = 0; i < bin.length; i++) {
      var c = bin.charCodeAt(i), ch = bin.charAt(i);
      if (ch === "(" || ch === ")" || ch === "\\") o += "\\" + ch;
      else if (c < 32 || c > 126) o += "\\" + ("00" + c.toString(8)).slice(-3);
      else o += ch;
    }
    return o + ")";
  }
  function n(x) { return (Math.round(x * 100) / 100).toString(); }
  function color(hex) { var v = parseInt(hex.slice(1), 16); return n(((v >> 16) & 255) / 255) + " " + n(((v >> 8) & 255) / 255) + " " + n((v & 255) / 255); }

  function Documento() {
    this.paginas = []; this.ops = null; this.y = 0; this.nueva();
  }
  Documento.prototype.nueva = function () { this.ops = []; this.paginas.push(this.ops); this.y = MT; };
  Documento.prototype.asegurar = function (h) { if (this.y + h > PH - MB) { this.nueva(); return true; } return false; };
  /* texto con la línea base en y (medido desde arriba) */
  Documento.prototype.texto = function (x, y, bin, size, bold, col, alinear) {
    var xx = x; if (alinear === "der") xx = x - anchoTexto(bin, size, bold);
    this.ops.push("BT /" + (bold ? "F2" : "F1") + " " + n(size) + " Tf " + color(col || "#28323A") + " rg " + n(xx) + " " + n(PH - y) + " Td " + pdfStr(bin) + " Tj ET");
  };
  Documento.prototype.simbolo = function (x, y, ch, size, col) {
    this.ops.push("BT /F3 " + n(size) + " Tf " + color(col) + " rg " + n(x) + " " + n(PH - y) + " Td (" + ch + ") Tj ET");
  };
  Documento.prototype.linea = function (x1, y1, x2, y2, grosor, col) {
    this.ops.push(n(grosor) + " w " + color(col || "#28323A") + " RG " + n(x1) + " " + n(PH - y1) + " m " + n(x2) + " " + n(PH - y2) + " l S");
  };
  Documento.prototype.imagen = function (x, y, w, h) {
    this.ops.push("q " + n(w) + " 0 0 " + n(h) + " " + n(x) + " " + n(PH - y - h) + " cm /Im1 Do Q");
  };
  /* párrafo envuelto; devuelve alto usado */
  Documento.prototype.parrafo = function (x, texto, size, bold, col, max, interlinea) {
    var ls = lineas(texto, size, bold, max), lh = interlinea || size * 1.35, self = this;
    ls.forEach(function (l) { self.asegurar(lh); self.y += lh; self.texto(x, self.y - lh * 0.25, l, size, bold, col); });
  };

  Documento.prototype.construir = function (logo, pie) {
    var objs = [], self = this;
    function add(s) { objs.push(s); return objs.length; }
    var catalogo = add(null), paginasId = add(null);
    var f1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    var f2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    var f3 = add("<< /Type /Font /Subtype /Type1 /BaseFont /ZapfDingbats >>");
    var img = null;
    if (logo) img = add("<< /Type /XObject /Subtype /Image /Width " + logo.w + " /Height " + logo.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + logo.bin.length + " >>\nstream\n" + logo.bin + "\nendstream");
    var recursos = "<< /Font << /F1 " + f1 + " 0 R /F2 " + f2 + " 0 R /F3 " + f3 + " 0 R >>" + (img ? " /XObject << /Im1 " + img + " 0 R >>" : "") + " >>";
    var total = this.paginas.length, kids = [];
    this.paginas.forEach(function (ops, i) {
      self.ops = ops;
      self.linea(MX, PH - 40, PW - MX, PH - 40, 0.5, "#C9D0CC");
      self.texto(MX, PH - 26, enc(pie.izq), 8, false, "#7A8580");
      self.texto(PW - MX, PH - 26, enc(pie.der.replace("{n}", i + 1).replace("{t}", total)), 8, false, "#7A8580", "der");
      var cont = ops.join("\n");
      var c = add("<< /Length " + cont.length + " >>\nstream\n" + cont + "\nendstream");
      kids.push(add("<< /Type /Page /Parent " + paginasId + " 0 R /MediaBox [0 0 " + n(PW) + " " + n(PH) + "] /Resources " + recursos + " /Contents " + c + " 0 R >>"));
    });
    objs[catalogo - 1] = "<< /Type /Catalog /Pages " + paginasId + " 0 R >>";
    objs[paginasId - 1] = "<< /Type /Pages /Kids [" + kids.map(function (k) { return k + " 0 R"; }).join(" ") + "] /Count " + kids.length + " >>";
    var out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n", offs = [];
    objs.forEach(function (o, i) { offs.push(out.length); out += (i + 1) + " 0 obj\n" + o + "\nendobj\n"; });
    var xref = out.length;
    out += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n" + offs.map(function (o) { return ("0000000000" + o).slice(-10) + " 00000 n \n"; }).join("");
    out += "trailer\n<< /Size " + (objs.length + 1) + " /Root " + catalogo + " 0 R >>\nstartxref\n" + xref + "\n%%EOF";
    var bytes = new Uint8Array(out.length);
    for (var i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return new Blob([bytes], { type: "application/pdf" });
  };

  /* Lee ancho y alto de un JPEG (marcador SOF). */
  function medidasJPEG(u8) {
    var i = 2;
    while (i < u8.length) {
      if (u8[i] !== 0xFF) return null;
      var m = u8[i + 1], len = (u8[i + 2] << 8) + u8[i + 3];
      if (m >= 0xC0 && m <= 0xC3) return { h: (u8[i + 5] << 8) + u8[i + 6], w: (u8[i + 7] << 8) + u8[i + 8] };
      i += 2 + len;
    }
    return null;
  }

  /* d = { etiqueta, nombre, variante, numero, filas:[[k,v]], tituloPasos, colPaso, colHora, pasos:[{hecho,texto,hora}],
          tituloNotas, notas, tituloFuente, refs:[], aviso, firmas:[a,b], pie:{izq,der} } */
  function registro(d, logoBuf) {
    var doc = new Documento(), logo = null;
    if (logoBuf) {
      var u8 = new Uint8Array(logoBuf), med = medidasJPEG(u8);
      if (med) { var bin = ""; for (var i = 0; i < u8.length; i += 8192) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); logo = { bin: bin, w: med.w, h: med.h }; }
    }
    var x0 = MX;
    if (logo) { var lh = 54, lw = lh * logo.w / logo.h; doc.imagen(MX, doc.y, lw, lh); x0 = MX + lw + 14; }
    doc.texto(x0, doc.y + 12, enc(d.etiqueta), 9, false, "#7A8580");
    doc.texto(PW - MX, doc.y + 12, enc(d.numero), 9, false, "#7A8580", "der");
    var tl = lineas(d.nombre, 18, true, PW - MX - x0);
    tl.forEach(function (l, i) { doc.texto(x0, doc.y + 33 + i * 21, l, 18, true, "#28323A"); });
    if (d.variante) doc.texto(x0, doc.y + 33 + tl.length * 21 - 2, enc(d.variante), 10.5, false, "#53615C");
    doc.y += Math.max(62, 40 + tl.length * 21);
    doc.linea(MX, doc.y, PW - MX, doc.y, 1.4, "#28323A");
    doc.y += 8;

    /* datos */
    d.filas.forEach(function (f) {
      var ls = lineas(f[1], 10, false, ANCHO - 115);
      doc.asegurar(ls.length * 14 + 2);
      doc.texto(MX, doc.y + 11, enc(f[0]), 9.5, false, "#7A8580");
      ls.forEach(function (l, i) { doc.texto(MX + 115, doc.y + 11 + i * 14, l, 10, false, "#28323A"); });
      doc.y += ls.length * 14 + 3;
    });

    /* pasos */
    doc.y += 10; doc.asegurar(40);
    doc.texto(MX, doc.y + 12, enc(d.tituloPasos), 12, true); doc.y += 20;
    doc.texto(MX + 20, doc.y + 9, enc(d.colPaso), 8.5, true, "#7A8580");
    doc.texto(PW - MX, doc.y + 9, enc(d.colHora), 8.5, true, "#7A8580", "der");
    doc.y += 14; doc.linea(MX, doc.y, PW - MX, doc.y, 0.6, "#C9D0CC");
    d.pasos.forEach(function (p) {
      var ls = lineas(p.texto, 10, false, ANCHO - 20 - 70);
      var h = ls.length * 13.5 + 9;
      if (doc.asegurar(h)) doc.linea(MX, doc.y, PW - MX, doc.y, 0.6, "#C9D0CC");
      doc.simbolo(MX + 2, doc.y + 14, p.hecho ? "4" : "8", 10, p.hecho ? "#2E6B4E" : "#9B3B2E");
      ls.forEach(function (l, i) { doc.texto(MX + 20, doc.y + 14 + i * 13.5, l, 10, false, "#28323A"); });
      doc.texto(PW - MX, doc.y + 14, enc(p.hora), 9.5, false, "#53615C", "der");
      doc.y += h;
      doc.linea(MX, doc.y, PW - MX, doc.y, 0.4, "#E1E5DF");
    });

    /* notas */
    doc.y += 14; doc.asegurar(34);
    doc.texto(MX, doc.y + 12, enc(d.tituloNotas), 12, true); doc.y += 16;
    doc.parrafo(MX, d.notas, 10, false, d.notasVacias ? "#7A8580" : "#28323A", ANCHO, 14);

    /* fuente */
    doc.y += 14; doc.asegurar(34);
    doc.texto(MX, doc.y + 12, enc(d.tituloFuente), 12, true); doc.y += 16;
    d.refs.forEach(function (r, i) {
      var ls = lineas(r, 9.5, false, ANCHO - 16);
      ls.forEach(function (l, j) { doc.asegurar(13); if (j === 0) doc.texto(MX, doc.y + 11, enc((i + 1) + "."), 9.5, false); doc.texto(MX + 16, doc.y + 11, l, 9.5, false, "#3E331B"); doc.y += 13; });
      doc.y += 3;
    });

    /* aviso y firmas */
    doc.y += 8;
    doc.parrafo(MX, d.aviso, 8.5, false, "#7A8580", ANCHO, 11.5);
    doc.asegurar(70); doc.y += 50;
    var wf = (ANCHO - 30) / 2;
    d.firmas.forEach(function (f, i) {
      var x = MX + i * (wf + 30);
      doc.linea(x, doc.y, x + wf, doc.y, 0.7, "#53615C");
      doc.texto(x, doc.y + 12, enc(f), 9, false, "#53615C");
    });
    return doc.construir(logo, d.pie);
  }

  global.AlicuotaPDF = { registro: registro, _enc: enc, _lineas: lineas };
})(window);
