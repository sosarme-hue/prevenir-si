/* prevenir.si · interacción. Todo funciona en el navegador: no se envía ningún dato. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  var fmt = function (n, cur) { return new Intl.NumberFormat("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + " " + (cur || "€"); };
  var num = function (el) { if (!el) return null; var s = String(el.value).replace(",", ".").trim(); if (!s) return null; var n = Number(s); return isFinite(n) && n >= 0 ? n : NaN; };

  /* Menú móvil */
  var menu = $("#menu"), nav = $("#nav");
  if (menu && nav) menu.addEventListener("click", function () { var o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(o)); });

  /* ---------- Portada: mapa de seguros ---------- */
  var grid = $("#productGrid");
  if (grid && window.SEGUROS) {
    var active = "all";
    var labels = { all: "Todos", personas: "Personas y familia", hogar: "Vivienda y patrimonio", movilidad: "Movilidad y viajes", negocio: "Profesionales y negocios" };
    var filters = function () {
      $("#filters").innerHTML = Object.keys(labels).map(function (id) { return '<button class="chip" data-filter="' + id + '" aria-pressed="' + (active === id) + '">' + labels[id] + "</button>"; }).join("");
    };
    var products = function () {
      var q = norm($("#search").value.trim());
      var items = window.SEGUROS.filter(function (p) { return (active === "all" || p[3] === active) && norm(p.join(" ")).indexOf(q) > -1; });
      $("#searchCount").textContent = items.length + (items.length === 1 ? " tipo de seguro" : " tipos de seguro");
      grid.innerHTML = items.length ? items.map(function (p) {
        return '<a class="card category-card link-card" href="seguros/' + p[0] + '/"><div class="symbol">' + labels[p[3]] + "</div><h3>" + esc(p[1]) + "</h3><p>" + esc(p[2]) + '</p><span class="open">Qué cubre y qué revisar</span></a>';
      }).join("") : '<p class="empty">No hay coincidencias. Prueba otro término o selecciona «Todos».</p>';
    };
    $("#search").addEventListener("input", products);
    document.addEventListener("click", function (e) { var b = e.target.closest("[data-filter]"); if (b) { active = b.dataset.filter; filters(); products(); } });
    filters(); products();
  }

  /* ---------- Portada: orientación por situación ---------- */
  var LIFE = {
    vivienda: ["Empieza por la vivienda y tu papel en ella.", ["¿Eres propietario, inquilino o arrendador?", "¿Tienes hipoteca? El banco puede exigir el seguro de daños, pero no que lo contrates con él.", "¿Vives en un piso? Revisa qué cubre el seguro de la comunidad."], [["hogar", "Hogar"], ["comunidad-de-propietarios", "Comunidad"], ["alquiler-e-impago", "Alquiler e impago"]]],
    familia: ["Ordena qué protección existe y qué quieres comprender.", ["¿Qué pólizas y prestaciones tenéis ya, también por el trabajo o la hipoteca?", "¿Quién es la persona asegurada y quién la beneficiaria?", "¿Hay seguro de decesos? Muchas familias lo tienen sin saber qué cubre."], [["vida", "Vida"], ["decesos", "Decesos"], ["accidentes", "Accidentes"], ["dependencia", "Dependencia"]]],
    salud: ["Compara acceso y condiciones, además del precio.", ["¿Qué servicios y centros se incluyen?", "¿Qué copagos, carencias y límites se aplican?", "¿Qué preguntas del cuestionario de salud debes responder y cómo?"], [["salud", "Salud"], ["dental", "Dental"]]],
    viaje: ["Revisa el viaje concreto y el alcance territorial.", ["¿Qué destinos, fechas y actividades contempla la póliza?", "¿Qué causas de cancelación están incluidas?", "¿Tienes ya cobertura por la tarjeta sanitaria europea o la tarjeta de crédito?"], [["viaje", "Viaje"], ["coche-y-moto", "Coche y moto"]]],
    negocio: ["Describe la actividad real antes de comparar.", ["¿Qué actividad, instalaciones y bienes declaras?", "¿Tu colegio profesional o tu actividad exigen un seguro de responsabilidad civil?", "¿Qué pasaría con tus ingresos si el local tuviera que cerrar?"], [["negocio-y-comercio", "Negocio"], ["responsabilidad-civil-profesional", "RC profesional"], ["ciberriesgos", "Ciberriesgos"]]],
    mascota: ["Separa la responsabilidad civil de la asistencia veterinaria.", ["¿Tu perro necesita seguro de responsabilidad civil por ley?", "¿Lo cubre ya tu seguro de hogar?", "¿Qué límites anuales tiene la asistencia veterinaria?"], [["mascotas", "Mascotas"], ["responsabilidad-civil-familiar-perros-y-caza", "RC de perros y caza"]]],
    renovar: ["Reúne las condiciones actuales y la nueva propuesta.", ["¿Qué cambia en el precio y en las coberturas?", "Para no renovar, avisa por escrito al menos un mes antes del vencimiento.", "¿Tienes pólizas que cubren lo mismo?"], [["guias/antes-de-renovar", "Antes de renovar"], ["derechos/dar-de-baja-un-seguro", "Dar de baja un seguro"]]]
  };
  var life = $("#life");
  var lifeRender = function () {
    var x = LIFE[life.value];
    $("#lifeResult").innerHTML = "<strong>" + x[0] + "</strong><ul>" + x[1].map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ul><div class="path-links">' +
      x[2].map(function (p) { var href = p[0].indexOf("/") > -1 ? p[0] + "/" : "seguros/" + p[0] + "/"; return '<a class="btn secondary btn-sm" style="background:transparent;color:#e0eee8;border-color:#71948b" href="' + href + '">' + p[1] + "</a>"; }).join("") + "</div>";
  };
  if (life) {
    life.addEventListener("change", lifeRender);
    $$("[data-life]").forEach(function (b) { b.addEventListener("click", function () { life.value = b.dataset.life; lifeRender(); }); });
    lifeRender();
  }

  /* ---------- Portada: país ---------- */
  var COUNTRIES = {
    ES: ["España", "DGSFP · Servicio de Reclamaciones", "paises/espana/", "Supervisor de seguros. Su Servicio de Reclamaciones atiende quejas cuando la aseguradora no responde o no te da la razón."],
    MX: ["México", "CONDUSEF", "paises/mexico/", "Protege a los usuarios de servicios financieros, incluidos los seguros, y permite consultar los contratos registrados."],
    CL: ["Chile", "CMF", "paises/chile/", "La Comisión para el Mercado Financiero supervisa a las aseguradoras y recibe reclamos."],
    AR: ["Argentina", "Superintendencia de Seguros de la Nación", "paises/argentina/", "Supervisa el mercado asegurador y atiende denuncias de asegurados."],
    CO: ["Colombia", "Superintendencia Financiera", "paises/colombia/", "Supervisa las aseguradoras; cada entidad tiene además un defensor del consumidor financiero."],
    PE: ["Perú", "SBS", "paises/peru/", "La Superintendencia de Banca, Seguros y AFP supervisa las aseguradoras y orienta a los usuarios."]
  };
  var country = $("#country");
  if (country) {
    var cRender = function () {
      var c = COUNTRIES[country.value];
      $("#countryInfo").innerHTML = '<span class="pill">' + c[0] + "</span><h3>" + esc(c[1]) + "</h3><p>" + esc(c[3]) + '</p><a href="' + c[2] + '">Ver los recursos de ' + c[0] + "</a>";
    };
    country.addEventListener("change", cRender); cRender();
  }

  /* ---------- Herramienta: comparar dos presupuestos ---------- */
  if ($("#cmp")) {
    var cost = function (q) {
      var a = num($("#amount-" + q)), f = num($("#fees-" + q)), d = num($("#ded-" + q));
      if (a === null) return null;
      if (isNaN(a) || isNaN(f) || isNaN(d)) return NaN;
      return { y: a * Number($("#period-" + q).value) + (f || 0), d: d };
    };
    var cmp = function () {
      var cur = $("#currency").value, A = cost("a"), B = cost("b"), out = "";
      if ((A !== null && isNaN(A)) || (B !== null && isNaN(B))) { $("#costResult").innerHTML = "<p>Revisa los importes: deben ser números iguales o mayores que cero.</p>"; return; }
      [["a", A], ["b", B]].forEach(function (x) {
        if (x[1]) { var l = $("#name-" + x[0]).value.trim() || "Presupuesto " + x[0].toUpperCase(); out += "<div><small>" + esc(l) + "</small><strong>" + fmt(x[1].y, cur) + "</strong><p>Coste anual" + (x[1].d !== null ? " · franquicia " + fmt(x[1].d, cur) : "") + "</p></div>"; }
      });
      if (A && B) out += "<div><small>Diferencia anual</small><strong>" + fmt(Math.abs(A.y - B.y), cur) + "</strong><p>No dice qué cobertura es mejor.</p></div>";
      $("#costResult").innerHTML = out || "<p>Introduce los importes para calcular el coste anual.</p>";
      var rows = $$("[data-cmp-row]"), diff = 0;
      rows.forEach(function (r) { var s = $$("select", r); if (s[0].value && s[1].value && s[0].value !== s[1].value) diff++; });
      $("#cmpDiff").textContent = diff ? diff + (diff === 1 ? " punto distinto" : " puntos distintos") + " entre las dos ofertas: pide que te lo confirmen por escrito." : "";
    };
    $$("#cmp input, #cmp select, #cmp textarea").forEach(function (e) { e.addEventListener("input", cmp); e.addEventListener("change", cmp); });
    $("#resetQuotes").addEventListener("click", function () { $$("#cmp input, #cmp textarea").forEach(function (e) { e.value = ""; }); $$("#cmp select").forEach(function (e) { e.selectedIndex = 0; }); cmp(); });
    cmp();
  }

  /* ---------- Herramienta: calculadora de capitales del hogar ---------- */
  if ($("#calcHogar")) {
    var calc = function () {
      var m2 = num($("#m2")), eur = num($("#eurm2")), rooms = $$("[data-cont]"), cont = 0, bad = false;
      rooms.forEach(function (i) { var v = num(i); if (isNaN(v)) bad = true; else cont += v || 0; });
      var joyas = num($("#joyas")) || 0, cap = num($("#capCont")), capC = num($("#capContinente"));
      if (bad || isNaN(m2) || isNaN(eur) || isNaN(cap) || isNaN(capC) || isNaN(joyas)) { $("#hogarResult").innerHTML = "<p>Revisa los importes.</p>"; return; }
      var html = "";
      if (m2 && eur) {
        var reb = m2 * eur;
        html += "<p>Coste orientativo de reconstruir la vivienda: <strong>" + fmt(reb) + "</strong></p>";
        if (capC) {
          var r = capC / reb;
          html += r < 0.95 ? "<p>Tu capital de continente cubre alrededor del " + Math.round(r * 100) + " % del valor estimado. Si hubiera infraseguro, la aseguradora podría pagar solo esa proporción del daño (regla proporcional).</p>" : "<p>Tu capital de continente está en línea con la estimación.</p>";
        }
      }
      if (cont || joyas) {
        html += "<p>Valor estimado del contenido: <strong>" + fmt(cont + joyas) + "</strong>" + (joyas ? " (de ellos, " + fmt(joyas) + " en joyas y objetos de valor, que suelen tener un límite propio)" : "") + "</p>";
        if (cap) { var rc = cap / (cont + joyas); html += rc < 0.95 ? "<p>Tu capital de contenido cubre alrededor del " + Math.round(rc * 100) + " % de lo que has sumado.</p>" : "<p>Tu capital de contenido está en línea con lo que has sumado.</p>"; }
      }
      $("#hogarResult").innerHTML = html || "<p>Rellena los datos para ver la estimación.</p>";
    };
    $$("#calcHogar input").forEach(function (e) { e.addEventListener("input", calc); });
    calc();
  }

  /* ---------- Herramienta: inventario del hogar ---------- */
  if ($("#inv")) {
    var body = $("#invBody");
    var addRow = function () {
      var tr = document.createElement("tr");
      tr.innerHTML = '<td><input aria-label="Objeto" placeholder="Ej.: televisor"></td><td><input aria-label="Estancia" placeholder="Salón"></td><td><input aria-label="Año de compra" inputmode="numeric" placeholder="2023"></td><td><input aria-label="Valor" inputmode="decimal" placeholder="0" data-val></td><td><input aria-label="¿Tienes factura o foto?" placeholder="Factura y foto"></td><td><button class="close" type="button" aria-label="Quitar fila">×</button></td>';
      body.appendChild(tr);
    };
    var total = function () { var t = 0; $$("[data-val]", body).forEach(function (i) { var v = num(i); if (v && !isNaN(v)) t += v; }); $("#invTotal").textContent = fmt(t); };
    $("#invAdd").addEventListener("click", function () { addRow(); total(); });
    body.addEventListener("input", total);
    body.addEventListener("click", function (e) { if (e.target.closest(".close")) { e.target.closest("tr").remove(); total(); } });
    $("#invCsv").addEventListener("click", function () {
      var rows = [["Objeto", "Estancia", "Año", "Valor (EUR)", "Justificante"]];
      $$("tr", body).forEach(function (tr) { rows.push($$("input", tr).map(function (i) { return i.value; })); });
      var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(";"); }).join("\r\n");
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" })); a.download = "inventario-hogar.csv"; a.click();
    });
    for (var i = 0; i < 6; i++) addRow();
    total();
  }

  /* ---------- Herramienta: calendario de renovaciones ---------- */
  if ($("#ren")) {
    var rb = $("#renBody");
    var addR = function () {
      var tr = document.createElement("tr");
      tr.innerHTML = '<td><input aria-label="Seguro" placeholder="Hogar"></td><td><input aria-label="Entidad" placeholder="Aseguradora"></td><td><input type="date" aria-label="Fecha de vencimiento"></td><td><input aria-label="Prima anual" inputmode="decimal" placeholder="0" data-prima></td><td data-aviso></td><td><button class="close" type="button" aria-label="Quitar fila">×</button></td>';
      rb.appendChild(tr);
    };
    var upd = function () {
      var t = 0, today = new Date(); today.setHours(0, 0, 0, 0);
      $$("tr", rb).forEach(function (tr) {
        var d = $("input[type=date]", tr).value, cell = $("[data-aviso]", tr), p = num($("[data-prima]", tr));
        if (p && !isNaN(p)) t += p;
        if (!d) { cell.textContent = ""; return; }
        var v = new Date(d + "T00:00:00"), lim = new Date(v); lim.setMonth(lim.getMonth() - 1);
        var dias = Math.round((lim - today) / 86400000);
        cell.innerHTML = "Avisar antes del <strong>" + lim.toLocaleDateString("es-ES") + "</strong>" + (dias < 0 ? " <br><small>(ya ha pasado: revisa tu contrato)</small>" : dias <= 30 ? " <br><small>(quedan " + dias + " días)</small>" : "");
      });
      $("#renTotal").textContent = fmt(t);
    };
    $("#renAdd").addEventListener("click", function () { addR(); upd(); });
    rb.addEventListener("input", upd); rb.addEventListener("change", upd);
    rb.addEventListener("click", function (e) { if (e.target.closest(".close")) { e.target.closest("tr").remove(); upd(); } });
    $("#renIcs").addEventListener("click", function () {
      var ev = [];
      $$("tr", rb).forEach(function (tr, i) {
        var d = $("input[type=date]", tr).value, name = $("input", tr).value || "seguro"; if (!d) return;
        var v = new Date(d + "T00:00:00"); v.setMonth(v.getMonth() - 1); v.setDate(v.getDate() - 7);
        var ds = v.getFullYear() + String(v.getMonth() + 1).padStart(2, "0") + String(v.getDate()).padStart(2, "0");
        ev.push("BEGIN:VEVENT\r\nUID:prevenir-" + i + "-" + ds + "@prevenir.si\r\nDTSTAMP:" + ds + "T090000\r\nDTSTART;VALUE=DATE:" + ds + "\r\nSUMMARY:Revisar la renovación del seguro de " + name.replace(/[,;\\]/g, " ") + "\r\nDESCRIPTION:Si no quieres renovar\\, avisa por escrito a la aseguradora al menos un mes antes del vencimiento.\r\nEND:VEVENT");
      });
      if (!ev.length) return;
      var ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//prevenir.si//renovaciones//ES\r\n" + ev.join("\r\n") + "\r\nEND:VCALENDAR\r\n";
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "renovaciones-seguros.ics"; a.click();
    });
    for (var j = 0; j < 4; j++) addR();
    upd();
  }

  /* ---------- Herramienta: modelos de carta ---------- */
  if ($("#cartas")) {
    var T = {
      baja: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Comunicación de oposición a la prórroga del contrato de seguro\n\nDatos del tomador: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}, con vencimiento el {venc}.\n\nPor medio de este escrito, y de acuerdo con el artículo 22 de la Ley 50/1980, de Contrato de Seguro, les comunico mi voluntad de no prorrogar el contrato de seguro indicado, que quedará extinguido en su fecha de vencimiento.\n\nLes ruego que no emitan ni carguen ningún recibo posterior a esa fecha y que me confirmen por escrito la recepción de esta comunicación.\n\nAtentamente,\n\n\nFirma: {nombre}",
      reclamacion: "{lugar}, a {fecha}\n\nAl Servicio de Atención al Cliente (o Defensor del Cliente) de {entidad}\nAsunto: Reclamación\n\nDatos del reclamante: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}. Referencia del siniestro o expediente: {exp}.\n\nHechos:\n{hechos}\n\nPor todo ello, SOLICITO:\n{pide}\n\nAdjunto copia de la documentación relacionada. Les ruego que me respondan por escrito en el plazo que establece la normativa. Si la respuesta no es satisfactoria o no se produce en plazo, podré acudir al Servicio de Reclamaciones de la Dirección General de Seguros y Fondos de Pensiones.\n\nAtentamente,\n\n\nFirma: {nombre}",
      siniestro: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Comunicación de siniestro\n\nTomador / asegurado: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}.\n\nLes comunico que el día {venc} se produjo el siguiente hecho:\n{hechos}\n\nDaños o consecuencias conocidos hasta ahora:\n{pide}\n\nQuedo a su disposición para facilitar la información y documentación que necesiten. Les ruego que me indiquen la referencia del expediente y los pasos siguientes.\n\nAtentamente,\n\n\nFirma: {nombre}"
    };
    var labelsC = { baja: ["Fecha de vencimiento", "", ""], reclamacion: ["", "Hechos (qué pasó, fechas, qué te respondieron)", "Qué pides (pago, revisión, explicación…)"], siniestro: ["Fecha del siniestro", "Qué ocurrió", "Daños conocidos"] };
    var renderC = function () {
      var k = $("#tipo").value, L = labelsC[k];
      $("#fVencL").hidden = !L[0]; $("#fVencL").firstChild.textContent = L[0] || "Fecha";
      $("#fHechosL").hidden = !L[1]; $("#fHechosL").firstChild.textContent = L[1] || "Hechos";
      $("#fPideL").hidden = !L[2]; $("#fPideL").firstChild.textContent = L[2] || "Petición";
      $("#fExp").hidden = k !== "reclamacion";
      var v = function (id, ph) { var x = $("#" + id).value.trim(); return x || "[" + ph + "]"; };
      var d = $("#venc").value ? new Date($("#venc").value + "T00:00:00").toLocaleDateString("es-ES") : "[fecha]";
      var txt = T[k].replace(/{lugar}/g, v("lugar", "localidad")).replace(/{fecha}/g, new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }))
        .replace(/{entidad}/g, v("entidad", "nombre de la aseguradora")).replace(/{nombre}/g, v("nombre", "nombre y apellidos")).replace(/{dni}/g, v("dni", "DNI"))
        .replace(/{poliza}/g, v("poliza", "número de póliza")).replace(/{venc}/g, d).replace(/{exp}/g, v("exp", "referencia")).replace(/{hechos}/g, v("hechos", "describe los hechos")).replace(/{pide}/g, v("pide", "detalla tu petición"));
      $("#carta").textContent = txt;
    };
    $$("#cartas input, #cartas select, #cartas textarea").forEach(function (e) { e.addEventListener("input", renderC); e.addEventListener("change", renderC); });
    $("#copiar").addEventListener("click", function () { navigator.clipboard && navigator.clipboard.writeText($("#carta").textContent).then(function () { $("#copiar").textContent = "Copiada"; setTimeout(function () { $("#copiar").textContent = "Copiar la carta"; }, 1800); }); });
    $("#imprimir").addEventListener("click", function () { window.print(); });
    var q = location.hash.replace("#", ""); if (T[q]) $("#tipo").value = q;
    renderC();
  }

  /* ---------- Listas de comprobación ---------- */
  $$("[data-checklist]").forEach(function (box) {
    var out = $("[data-count]", box), all = $$("input[type=checkbox]", box);
    var upd = function () { if (out) out.textContent = all.filter(function (c) { return c.checked; }).length + " de " + all.length + " puntos preparados. Lista local: se borra al recargar."; };
    box.addEventListener("change", upd); upd();
  });
  $$("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

  /* ---------- Cookies y Analytics (solo si hay identificador) ---------- */
  var GA = window.GA_ID, KEY = "aviso-cookies";
  var loadGA = function () {
    if (!GA || window.gtag) return;
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date()); window.gtag("config", GA, { anonymize_ip: true });
  };
  var get = function () { try { var v = JSON.parse(localStorage.getItem(KEY)); if (v && Date.now() - v.t < 365 * 864e5) return v.ok; } catch (e) {} return null; };
  var set = function (ok) { try { localStorage.setItem(KEY, JSON.stringify({ ok: ok, t: Date.now() })); } catch (e) {} };
  var banner = function () {
    if ($(".cookie")) return;
    var d = document.createElement("div"); d.className = "cookie"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Aviso de cookies");
    d.innerHTML = '<p><strong>Cookies de estadística.</strong> Con tu permiso usamos Google Analytics para saber qué páginas se leen. No usamos cookies de publicidad. <a href="/cookies/">Más información</a>.</p><div class="btn-row"><button class="btn btn-sm" data-ck="1">Aceptar</button><button class="btn secondary btn-sm" data-ck="0">Rechazar</button></div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ck]"); if (!b) return;
      var ok = b.dataset.ck === "1"; set(ok); d.remove();
      if (ok) loadGA(); else document.cookie.split(";").forEach(function (c) { var n = c.split("=")[0].trim(); if (/^_ga/.test(n)) document.cookie = n + "=; Max-Age=0; path=/; domain=." + location.hostname.replace(/^www\./, ""); });
    });
  };
  if (GA) {
    var st = get();
    if (st === true) loadGA(); else if (st === null) banner();
    $$("[data-cookies]").forEach(function (b) { b.addEventListener("click", banner); });
  }
})();
