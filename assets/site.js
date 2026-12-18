/* prevenir.si · interacción. Todo funciona en el navegador: no se envía ningún dato. */
/* Lectura única de importes para todas las herramientas.
   Castellano: 1500 · 1.500 · 1500,50 · 1.500,50 · 1.250.000,75   Inglés: 1500 · 1,500 · 1500.50 · 1,500.50
   Devuelve null si está vacío y NaN si el formato es ambiguo o no válido (por ejemplo 1.5 en castellano o 1,5 en inglés). */
window.PSNum = (function () {
  var EN = document.documentElement.lang === "en";
  var parse = function (raw) {
    var v = String(raw == null ? "" : raw).replace(/[\s\u00a0\u202f€$£]/g, "");
    if (v === "") return null;
    var th = EN ? "," : ".", dec = EN ? "." : ",";
    var T = th === "." ? "\\." : ",", D = dec === "." ? "\\." : ",";
    var re = new RegExp("^(\\d+|\\d{1,3}(" + T + "\\d{3})+)(" + D + "\\d+)?$");
    if (!re.test(v)) return NaN;
    return Number(v.split(th).join("").replace(dec, "."));
  };
  var show = function (n) { return new Intl.NumberFormat(EN ? "en-GB" : "es-ES", { maximumFractionDigits: 2, useGrouping: "always" }).format(n); };
  return { parse: parse, show: show, EN: EN };
})();
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  var fmt = function (n, cur) { return new Intl.NumberFormat(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" }).format(n) + " " + (cur || "€"); };
  var EN = document.documentElement.lang === "en", L = function (es, en) { return EN ? en : es; };
  var LOC = EN ? "en-GB" : "es-ES";
  var num = function (el) { if (!el) return null; var n = PSNum.parse(el.value); if (n === null) return null; return isFinite(n) && n >= 0 ? n : NaN; };

  /* Menú móvil */
  var menu = $("#menu"), nav = $("#nav");
  if (menu && nav) menu.addEventListener("click", function () { var o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(o)); });

  /* ---------- Portada: mapa de seguros ---------- */
  var grid = $("#productGrid");
  if (grid && window.SEGUROS) {
    var active = "all";
    var labels = EN ? { all: "All", personas: "People and family", hogar: "Home and property", movilidad: "Vehicles and travel", negocio: "Professionals and business" } : { all: "Todos", personas: "Personas y familia", hogar: "Vivienda y patrimonio", movilidad: "Movilidad y viajes", negocio: "Profesionales y negocios" };
    var filters = function () {
      $("#filters").innerHTML = Object.keys(labels).map(function (id) { return '<button class="chip" data-filter="' + id + '" aria-pressed="' + (active === id) + '">' + labels[id] + "</button>"; }).join("");
    };
    var products = function () {
      var q = norm($("#search").value.trim());
      var items = window.SEGUROS.filter(function (p) { return (active === "all" || p[3] === active) && norm(p.join(" ")).indexOf(q) > -1; });
      $("#searchCount").textContent = items.length + (EN ? (items.length === 1 ? " type of insurance" : " types of insurance") : (items.length === 1 ? " tipo de seguro" : " tipos de seguro"));
      grid.innerHTML = items.length ? items.map(function (p) {
        return '<a class="card category-card link-card' + (p[4] ? " has-img" : "") + '" href="' + (window.INS_BASE || "seguros/") + p[0] + '/">' + (p[4] ? '<img class="card-img" src="' + p[4] + '" alt="" loading="lazy" width="600" height="300">' : "") + '<div class="symbol">' + labels[p[3]] + "</div><h3>" + esc(p[1]) + "</h3><p>" + esc(p[2]) + '</p><span class="open">' + L("Qué cubre y qué revisar", "What it covers and what to check") + '</span></a>';
      }).join("") : '<p class="empty">' + L("No hay coincidencias. Prueba otro término o selecciona «Todos».", "No matches. Try another word or select “All”.") + '</p>';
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
  if (EN) LIFE = {
    vivienda: ["Start with the home and your role in it.", ["Do you own, rent or let out the property?", "Do you have a mortgage? The bank can require buildings insurance, but not that you buy it from them.", "Do you live in a flat? Check what the building's insurance covers."], [["home-insurance", "Home"], ["building-insurance-for-owners-associations", "Building"], ["rental-and-rent-guarantee-insurance", "Renting"]]],
    familia: ["Work out what cover you already have and what you need to understand.", ["Which policies and benefits do you already have, including through work or your mortgage?", "Who is the insured person and who is the beneficiary?", "Do you have funeral insurance? Many families in Spain have it without knowing what it covers."], [["life-insurance", "Life"], ["funeral-insurance", "Funeral"], ["personal-accident-insurance", "Accident"], ["long-term-care-insurance", "Long-term care"]]],
    salud: ["Compare access and conditions, not just the price.", ["Which services and hospitals are included?", "What co-payments, waiting periods and limits apply?", "Which questions in the health questionnaire must you answer, and how?"], [["health-insurance", "Health"], ["dental-insurance", "Dental"]]],
    viaje: ["Check the specific trip and the territorial scope.", ["Which destinations, dates and activities does the policy include?", "Which cancellation reasons are covered?", "Do you already have cover through the European Health Insurance Card or your credit card?"], [["travel-insurance", "Travel"], ["car-and-motorbike-insurance", "Car and motorbike"]]],
    negocio: ["Describe the real activity before comparing.", ["Which activity, premises and assets do you declare?", "Does your professional body or your activity require liability insurance?", "What would happen to your income if the premises had to close?"], [["business-insurance", "Business"], ["professional-indemnity-insurance", "Professional indemnity"], ["cyber-insurance", "Cyber"]]],
    mascota: ["Separate liability from vet bills.", ["Does the law require liability insurance for your dog?", "Is it already covered by your home insurance?", "What annual limits apply to vet bills?"], [["pet-insurance", "Pets"], ["personal-liability-dogs-and-hunting", "Dog and hunting liability"]]],
    renovar: ["Gather your current terms and the new offer.", ["What changes in price and cover?", "To cancel, give written notice at least one month before the renewal date.", "Do you have policies that cover the same thing?"], [["guides/before-you-renew", "Before you renew"], ["rights/cancelling-a-policy", "Cancelling a policy"]]]
  };
  var life = $("#life");
  var lifeRender = function () {
    var x = LIFE[life.value];
    $("#lifeResult").innerHTML = "<strong>" + x[0] + "</strong><ul>" + x[1].map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ul><div class="path-links">' +
      x[2].map(function (p) { var href = p[0].indexOf("/") > -1 ? p[0] + "/" : (window.INS_BASE || "seguros/") + p[0] + "/"; return '<a class="btn secondary btn-sm" style="background:transparent;color:#e0eee8;border-color:#71948b" href="' + href + '">' + p[1] + "</a>"; }).join("") + "</div>";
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
  if (EN) COUNTRIES = {
    ES: ["Spain", "DGSFP · Complaints Service", "countries/spain/", "The insurance supervisor. Its Complaints Service handles complaints when your insurer does not reply or rejects your claim."],
    MX: ["Mexico", "CONDUSEF", "countries/mexico/", "Protects users of financial services, including insurance, and lets you look up registered contracts."],
    CL: ["Chile", "CMF", "countries/chile/", "The Financial Market Commission supervises insurers and receives complaints."],
    AR: ["Argentina", "National Insurance Superintendency", "countries/argentina/", "Supervises the insurance market and handles complaints from policyholders."],
    CO: ["Colombia", "Financial Superintendency", "countries/colombia/", "Supervises insurers; each company must also have a financial consumer ombudsman."],
    PE: ["Peru", "SBS", "countries/peru/", "The Superintendency of Banking, Insurance and Pension Funds supervises insurers and guides users."]
  };
  var country = $("#country");
  if (country) {
    var cRender = function () {
      var c = COUNTRIES[country.value];
      $("#countryInfo").innerHTML = '<span class="pill">' + c[0] + "</span><h3>" + esc(c[1]) + "</h3><p>" + esc(c[3]) + '</p><a href="' + c[2] + '">' + L("Ver los recursos de ", "See the resources for ") + c[0] + "</a>";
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
      if ((A !== null && Number.isNaN(A)) || (B !== null && Number.isNaN(B))) { $("#costResult").innerHTML = "<p>" + L("Revisa los importes: deben ser números iguales o mayores que cero.", "Check the amounts: they must be numbers equal to or greater than zero.") + "</p>"; return; }
      [["a", A], ["b", B]].forEach(function (x) {
        if (x[1]) { var l = $("#name-" + x[0]).value.trim() || L("Presupuesto ", "Quote ") + x[0].toUpperCase(); out += "<div><small>" + esc(l) + "</small><strong>" + fmt(x[1].y, cur) + "</strong><p>" + L("Coste anual", "Annual cost") + (x[1].d !== null ? L(" · franquicia ", " · excess ") + fmt(x[1].d, cur) : "") + "</p></div>"; }
      });
      if (A && B) out += "<div><small>" + L("Diferencia anual", "Annual difference") + "</small><strong>" + fmt(Math.abs(A.y - B.y), cur) + "</strong><p>" + L("No dice qué cobertura es mejor.", "It does not tell you which cover is better.") + "</p></div>";
      $("#costResult").innerHTML = out || "<p>" + L("Introduce los importes para calcular el coste anual.", "Enter the amounts to work out the annual cost.") + "</p>";
      var rows = $$("[data-cmp-row]"), diff = 0;
      rows.forEach(function (r) { var s = $$("select", r); if (s[0].value && s[1].value && s[0].value !== s[1].value) diff++; });
      $("#cmpDiff").textContent = diff ? (EN ? diff + (diff === 1 ? " point differs" : " points differ") + " between the two offers: ask for written confirmation." : diff + (diff === 1 ? " punto distinto" : " puntos distintos") + " entre las dos ofertas: pide que te lo confirmen por escrito.") : "";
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
      if (bad || isNaN(m2) || isNaN(eur) || isNaN(cap) || isNaN(capC) || isNaN(joyas)) { $("#hogarResult").innerHTML = "<p>" + L("Revisa los importes.", "Check the amounts.") + "</p>"; return; }
      var html = "";
      if (m2 && eur) {
        var reb = m2 * eur;
        html += "<p>" + L("Coste orientativo de reconstruir la vivienda: ", "Approximate rebuild cost: ") + "<strong>" + fmt(reb) + "</strong></p>";
        if (capC) {
          var r = capC / reb;
          html += r < 0.95 ? L("<p>Tu capital de continente cubre alrededor del " + Math.round(r * 100) + " % del valor estimado. Si hubiera infraseguro, la aseguradora podría pagar solo esa proporción del daño (regla proporcional).</p>", "<p>Your buildings sum insured covers about " + Math.round(r * 100) + "% of the estimate. If you are underinsured, the insurer may pay only that proportion of a loss (the average rule).</p>") : L("<p>Tu capital de continente está en línea con la estimación.</p>", "<p>Your buildings sum insured is in line with the estimate.</p>");
        }
      }
      if (cont || joyas) {
        html += "<p>" + L("Valor estimado del contenido: ", "Estimated contents value: ") + "<strong>" + fmt(cont + joyas) + "</strong>" + (joyas ? L(" (de ellos, " + fmt(joyas) + " en joyas y objetos de valor, que suelen tener un límite propio)", " (of which " + fmt(joyas) + " in jewellery and valuables, which usually have their own limit)") : "") + "</p>";
        if (cap) { var rc = cap / (cont + joyas); html += rc < 0.95 ? L("<p>Tu capital de contenido cubre alrededor del " + Math.round(rc * 100) + " % de lo que has sumado.</p>", "<p>Your contents sum insured covers about " + Math.round(rc * 100) + "% of your total.</p>") : L("<p>Tu capital de contenido está en línea con lo que has sumado.</p>", "<p>Your contents sum insured is in line with your total.</p>"); }
      }
      $("#hogarResult").innerHTML = html || "<p>" + L("Rellena los datos para ver la estimación.", "Fill in the details to see the estimate.") + "</p>";
    };
    $$("#calcHogar input").forEach(function (e) { e.addEventListener("input", calc); });
    calc();
  }

  /* ---------- Herramienta: inventario del hogar ---------- */
  if ($("#inv")) {
    var body = $("#invBody");
    var addRow = function () {
      var tr = document.createElement("tr");
      tr.innerHTML = EN ? '<td><input aria-label="Item" placeholder="e.g. television"></td><td><input aria-label="Room" placeholder="Living room"></td><td><input aria-label="Year bought" inputmode="numeric" placeholder="2023"></td><td><input aria-label="Value" inputmode="decimal" placeholder="0" data-val></td><td><input aria-label="Receipt or photo?" placeholder="Receipt and photo"></td><td><button class="close" type="button" aria-label="Remove row">×</button></td>' : '<td><input aria-label="Objeto" placeholder="Ej.: televisor"></td><td><input aria-label="Estancia" placeholder="Salón"></td><td><input aria-label="Año de compra" inputmode="numeric" placeholder="2023"></td><td><input aria-label="Valor" inputmode="decimal" placeholder="0" data-val></td><td><input aria-label="¿Tienes factura o foto?" placeholder="Factura y foto"></td><td><button class="close" type="button" aria-label="Quitar fila">×</button></td>';
      body.appendChild(tr);
    };
    var total = function () { var t = 0; $$("[data-val]", body).forEach(function (i) { var v = num(i); if (v && !isNaN(v)) t += v; }); $("#invTotal").textContent = fmt(t); };
    $("#invAdd").addEventListener("click", function () { addRow(); total(); });
    body.addEventListener("input", total);
    body.addEventListener("click", function (e) { if (e.target.closest(".close")) { e.target.closest("tr").remove(); total(); } });
    $("#invCsv").addEventListener("click", function () {
      var rows = [EN ? ["Item", "Room", "Year", "Value (EUR)", "Proof"] : ["Objeto", "Estancia", "Año", "Valor (EUR)", "Justificante"]];
      $$("tr", body).forEach(function (tr) { rows.push($$("input", tr).map(function (i) { return i.value; })); });
      var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(";"); }).join("\r\n");
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" })); a.download = L("inventario-hogar.csv", "home-inventory.csv"); a.click();
    });
    for (var i = 0; i < 6; i++) addRow();
    total();
  }

  /* ---------- Herramienta: calendario de renovaciones ---------- */
  if ($("#ren")) {
    var rb = $("#renBody");
    /* Resta meses sin desbordar: si el día no existe en el mes destino, se usa el último día de ese mes (31/03 -> 28/02) */
    var minusMonths = function (d, m) {
      var y = d.getFullYear(), mo = d.getMonth() - m, day = d.getDate();
      var last = new Date(y, mo + 1, 0).getDate();
      return new Date(y, mo, Math.min(day, last));
    };
    var minusDays = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() - n); };
    var parseD = function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
    var icsD = function (v) { return v.getFullYear() + String(v.getMonth() + 1).padStart(2, "0") + String(v.getDate()).padStart(2, "0"); };
    var addR = function () {
      var tr = document.createElement("tr");
      tr.innerHTML = EN ? '<td><input aria-label="Policy" placeholder="Home"></td><td><input aria-label="Insurer" placeholder="Insurer"></td><td><input type="date" aria-label="Renewal date"></td><td><input aria-label="Annual premium" inputmode="decimal" placeholder="0" data-prima></td><td data-aviso></td><td><button class="close" type="button" aria-label="Remove row">×</button></td>' : '<td><input aria-label="Seguro" placeholder="Hogar"></td><td><input aria-label="Entidad" placeholder="Aseguradora"></td><td><input type="date" aria-label="Fecha de vencimiento"></td><td><input aria-label="Prima anual" inputmode="decimal" placeholder="0" data-prima></td><td data-aviso></td><td><button class="close" type="button" aria-label="Quitar fila">×</button></td>';
      rb.appendChild(tr);
    };
    var upd = function () {
      var t = 0, today = new Date(); today.setHours(0, 0, 0, 0);
      $$("tr", rb).forEach(function (tr) {
        var d = $("input[type=date]", tr).value, cell = $("[data-aviso]", tr), p = num($("[data-prima]", tr));
        if (p && !isNaN(p)) t += p;
        if (!d) { cell.textContent = ""; return; }
        var v = parseD(d), lim = minusMonths(v, 1);
        var dias = Math.round((lim - today) / 86400000);
        cell.innerHTML = L("Como muy tarde, el ", "At the latest by ") + "<strong>" + lim.toLocaleDateString(LOC) + "</strong>" + (dias < 0 ? L(" <br><small>(ya ha pasado: revisa tu contrato)</small>", " <br><small>(already passed: check your contract)</small>") : dias <= 30 ? (EN ? " <br><small>(" + dias + " days left)</small>" : " <br><small>(quedan " + dias + " días)</small>") : "");
      });
      $("#renTotal").textContent = fmt(t);
    };
    $("#renAdd").addEventListener("click", function () { addR(); upd(); });
    rb.addEventListener("input", upd); rb.addEventListener("change", upd);
    rb.addEventListener("click", function (e) { if (e.target.closest(".close")) { e.target.closest("tr").remove(); upd(); } });
    $("#renIcs").addEventListener("click", function () {
      var ev = [], now = new Date(), stamp = icsD(now) + "T" + String(now.getHours()).padStart(2, "0") + String(now.getMinutes()).padStart(2, "0") + "00";
      $$("tr", rb).forEach(function (tr, i) {
        var d = $("input[type=date]", tr).value, name = $("input", tr).value || L("seguro", "insurance"); if (!d) return;
        var v = parseD(d), lim = minusMonths(v, 1), clean = name.replace(/[,;\\]/g, " ");
        var limTxt = lim.toLocaleDateString(LOC), venTxt = v.toLocaleDateString(LOC);
        var desc = L("Vencimiento: " + venTxt + ". Si no quieres renovar\\, avisa por escrito a la aseguradora como muy tarde el " + limTxt + " (un mes antes\\, art. 22 de la Ley de Contrato de Seguro). Revisa las condiciones de tu póliza: pueden fijar otro plazo.", "Renewal date: " + venTxt + ". If you do not want to renew\\, give the insurer written notice by " + limTxt + " at the latest (one month before\\, article 22 of the Spanish Insurance Contract Act). Check your policy terms: they may set a different period.");
        [[minusDays(v, 60), L("Faltan 60 días para la renovación: ", "60 days to renewal: ")], [minusDays(v, 45), L("Faltan 45 días para la renovación: ", "45 days to renewal: ")], [minusDays(lim, 7), L("Una semana para el último día de aviso: ", "One week to the notice deadline: ")]].forEach(function (r, k) {
          var ds = icsD(r[0]);
          ev.push("BEGIN:VEVENT\r\nUID:prevenir-" + i + "-" + k + "-" + ds + "@prevenir.si\r\nDTSTAMP:" + stamp + "\r\nDTSTART;VALUE=DATE:" + ds + "\r\nSUMMARY:" + r[1] + clean + "\r\nDESCRIPTION:" + desc + "\r\nEND:VEVENT");
        });
      });
      if (!ev.length) return;
      var ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//prevenir.si//renovaciones//ES\r\n" + ev.join("\r\n") + "\r\nEND:VCALENDAR\r\n";
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = L("renovaciones-seguros.ics", "insurance-renewals.ics"); a.click();
    });
    for (var j = 0; j < 4; j++) addR();
    upd();
  }

  /* ---------- Herramienta: modelos de carta ---------- */
  if ($("#cartas")) {
    var T = {
      baja: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Comunicación de oposición a la prórroga del contrato de seguro\n\nDatos del tomador: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}, con vencimiento el {venc}.\n\nPor medio de este escrito, y de acuerdo con el artículo 22 de la Ley 50/1980, de Contrato de Seguro, les comunico mi voluntad de no prorrogar el contrato de seguro indicado, que quedará extinguido en su fecha de vencimiento.\n\nLes ruego que no emitan ni carguen ningún recibo posterior a esa fecha y que me confirmen por escrito la recepción de esta comunicación.\n\nAtentamente,\n\n\nFirma: {nombre}",
      reclamacion: "{lugar}, a {fecha}\n\nAl Servicio de Atención al Cliente (o Defensor del Cliente) de {entidad}\nAsunto: Reclamación\n\nDatos del reclamante: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}. Referencia del siniestro o expediente: {exp}.\n\nHechos:\n{hechos}\n\nPor todo ello, SOLICITO:\n{pide}\n\nAdjunto copia de la documentación relacionada. Les ruego que me respondan por escrito en el plazo que establece la normativa. Si la respuesta no es satisfactoria o no se produce en plazo, podré acudir al Servicio de Reclamaciones de la Dirección General de Seguros y Fondos de Pensiones.\n\nAtentamente,\n\n\nFirma: {nombre}",
      siniestro: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Comunicación de siniestro\n\nTomador / asegurado: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}.\n\nLes comunico que el día {venc} se produjo el siguiente hecho:\n{hechos}\n\nDaños o consecuencias conocidos hasta ahora:\n{pide}\n\nQuedo a su disposición para facilitar la información y documentación que necesiten. Les ruego que me indiquen la referencia del expediente y los pasos siguientes.\n\nAtentamente,\n\n\nFirma: {nombre}",
      copia: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Solicitud de copia de la póliza\n\nTomador: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}.\n\nDe acuerdo con el artículo 5 de la Ley 50/1980, de Contrato de Seguro, que obliga al asegurador a entregar la póliza al tomador, les solicito una copia completa y actualizada de mi contrato de seguro, que incluya:\n\n- Las condiciones generales, particulares y especiales.\n- Los suplementos o modificaciones firmados.\n- El detalle de los capitales asegurados, franquicias y coberturas contratadas.\n- Los recibos emitidos en el último año.\n\nLes ruego que me la envíen a la dirección o al correo electrónico que constan en la póliza.\n\nAtentamente,\n\n\nFirma: {nombre}",
      capitales: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Solicitud de modificación de capitales asegurados\n\nTomador: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}.\n\nSituación actual y motivo del cambio:\n{hechos}\n\nPor ello, SOLICITO que se modifiquen los capitales asegurados de la póliza de la siguiente forma, con efecto desde el {venc}:\n{pide}\n\nLes ruego que me envíen el suplemento con los nuevos capitales y el importe de la prima resultante antes de que el cambio entre en vigor, para poder revisarlo.\n\nAtentamente,\n\n\nFirma: {nombre}",
      devolucion: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Solicitud de devolución de prima\n\nTomador: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}.\n\nHechos:\n{hechos}\n\nFecha de referencia (baja, venta, cobro indebido u otra): {venc}.\n\nPor todo ello, SOLICITO la devolución de la parte de prima que corresponda, según las condiciones de la póliza y la normativa aplicable:\n{pide}\n\nLes ruego que me indiquen por escrito el importe y la fecha de la devolución, o los motivos si consideran que no procede.\n\nAtentamente,\n\n\nFirma: {nombre}",
      insuficiente: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Disconformidad con la indemnización propuesta\n\nAsegurado: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}. Referencia del siniestro: {exp}. Fecha del siniestro: {venc}.\n\nHechos:\n{hechos}\n\nNo estoy conforme con la valoración realizada, por los motivos expuestos y la documentación que adjunto (presupuestos, facturas, fotografías).\n\nPor todo ello, SOLICITO:\n{pide}\n\nSi no llegamos a un acuerdo, les comunico que haré uso del procedimiento de peritos previsto en el artículo 38 de la Ley 50/1980, de Contrato de Seguro. Recuerdo además que el artículo 18 de la misma ley obliga a pagar o consignar el importe mínimo que se pueda deber dentro de los cuarenta días siguientes a la declaración del siniestro, y que el artículo 20 regula los intereses por demora.\n\nAtentamente,\n\n\nFirma: {nombre}",
      informe: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Solicitud de copia del informe pericial\n\nAsegurado: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}. Referencia del siniestro: {exp}. Fecha del siniestro: {venc}.\n\nEn relación con el siniestro indicado, les solicito una copia del informe del perito y de la valoración de los daños, con el detalle de las partidas, los precios aplicados y, en su caso, las deducciones por depreciación, franquicia o regla proporcional.\n\nNecesito esta información para poder valorar la propuesta de indemnización y, si fuera necesario, contrastarla con un perito propio.\n{pide}\n\nAtentamente,\n\n\nFirma: {nombre}",
      cambios: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Disconformidad con la modificación del contrato de seguro\n\nTomador: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}, con vencimiento el {venc}.\n\nHe recibido su comunicación sobre los siguientes cambios en mi póliza:\n{hechos}\n\nLes comunico que no acepto dichas modificaciones. El artículo 22.3 de la Ley 50/1980, de Contrato de Seguro, obliga al asegurador a comunicar cualquier modificación del contrato con al menos dos meses de antelación al final del periodo en curso.\n\nSi no es posible mantener las condiciones actuales, este escrito vale también como oposición a la prórroga, de acuerdo con el artículo 22.2 de la misma ley, y el contrato quedará extinguido en su fecha de vencimiento.\n{pide}\n\nLes ruego que me confirmen por escrito la recepción de esta comunicación.\n\nAtentamente,\n\n\nFirma: {nombre}",
      certificado: "{lugar}, a {fecha}\n\nA la atención de {entidad}\nAsunto: Solicitud de certificado de siniestralidad\n\nTomador / propietario: {nombre}, con DNI/NIE {dni}.\nPóliza n.º {poliza}. Vehículo o bien asegurado: {hechos}.\n\nLes solicito un certificado de los siniestros declarados en esta póliza durante los últimos cinco años o, si no los hubiera, un certificado de ausencia de siniestros.\n\nEn el seguro de automóvil, el artículo 2.7 del texto refundido de la Ley sobre responsabilidad civil y seguro en la circulación de vehículos a motor (Real Decreto Legislativo 8/2004) obliga a expedirlo en los quince días hábiles siguientes a la solicitud.\n{pide}\n\nLes ruego que me lo envíen a la dirección o al correo electrónico que constan en la póliza.\n\nAtentamente,\n\n\nFirma: {nombre}"
    };
    var labelsC = EN ? {
      baja: ["Renewal date", "", ""], reclamacion: ["", "Facts (in Spanish if you can: what happened, dates, what they replied)", "What you ask for (payment, review, explanation…)"], siniestro: ["Date of the incident", "What happened (in Spanish if you can)", "Damage known so far"],
      copia: ["", "", ""], capitales: ["Date the change should start", "Current sums insured and reason (renovation, purchases…)", "New sums insured you want"],
      devolucion: ["Reference date (cancellation, sale, wrong charge)", "Why you are owed a refund", "Amount or detail (optional)"],
      insuficiente: ["Date of the incident", "Damage, amount offered and why it falls short", "What you ask for (new valuation, full payment…)"],
      informe: ["Date of the incident", "", "Anything else you need (optional)"], cambios: ["Renewal date", "Changes they announced (price, exclusions, excess…)", "Additional comments (optional)"],
      certificado: ["", "Vehicle (registration) or insured item", "Additional comments (optional)"]
    } : {
      baja: ["Fecha de vencimiento", "", ""], reclamacion: ["", "Hechos (qué pasó, fechas, qué te respondieron)", "Qué pides (pago, revisión, explicación…)"], siniestro: ["Fecha del siniestro", "Qué ocurrió", "Daños conocidos"],
      copia: ["", "", ""], capitales: ["Fecha desde la que quieres el cambio", "Capitales actuales y motivo (obras, compras…)", "Nuevos capitales que pides"],
      devolucion: ["Fecha de referencia (baja, venta, cobro indebido)", "Por qué te corresponde la devolución", "Importe o detalle (opcional)"],
      insuficiente: ["Fecha del siniestro", "Daño, importe ofrecido y por qué es insuficiente", "Qué pides (nueva valoración, pago completo…)"],
      informe: ["Fecha del siniestro", "", "Algo más que necesites (opcional)"], cambios: ["Fecha de vencimiento", "Cambios que te han comunicado (precio, exclusiones, franquicia…)", "Comentarios adicionales (opcional)"],
      certificado: ["", "Vehículo (matrícula) o bien asegurado", "Comentarios adicionales (opcional)"]
    };
    var OPTIONAL = { devolucion: 1, informe: 1, cambios: 1, certificado: 1 };
    var renderC = function () {
      var k = $("#tipo").value, L = labelsC[k];
      $("#fVencL").hidden = !L[0]; $("#fVencL").firstChild.textContent = L[0] || "Fecha";
      $("#fHechosL").hidden = !L[1]; $("#fHechosL").firstChild.textContent = L[1] || "Hechos";
      $("#fPideL").hidden = !L[2]; $("#fPideL").firstChild.textContent = L[2] || "Petición";
      $("#fExp").hidden = ["reclamacion", "insuficiente", "informe"].indexOf(k) < 0;
      var v = function (id, ph) { var x = $("#" + id).value.trim(); return x || "[" + ph + "]"; };
      var d = $("#venc").value ? new Date($("#venc").value + "T00:00:00").toLocaleDateString("es-ES") : "[fecha]";
      var txt = T[k].replace(/{lugar}/g, v("lugar", "localidad")).replace(/{fecha}/g, new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }))
        .replace(/{entidad}/g, v("entidad", "nombre de la aseguradora")).replace(/{nombre}/g, v("nombre", "nombre y apellidos")).replace(/{dni}/g, v("dni", "DNI"))
        .replace(/{poliza}/g, v("poliza", "número de póliza")).replace(/{venc}/g, d).replace(/{exp}/g, v("exp", "referencia")).replace(/{hechos}/g, v("hechos", "describe los hechos")).replace(/{pide}/g, OPTIONAL[k] ? ($("#pide").value.trim() ? "\n" + $("#pide").value.trim() + "\n" : "") : v("pide", "detalla tu petición")).replace(/\n{3,}/g, "\n\n");
      $("#carta").textContent = txt;
    };
    $$("#cartas input, #cartas select, #cartas textarea").forEach(function (e) { e.addEventListener("input", renderC); e.addEventListener("change", renderC); });
    $("#copiar").addEventListener("click", function () { navigator.clipboard && navigator.clipboard.writeText($("#carta").textContent).then(function () { var o = $("#copiar").textContent; $("#copiar").textContent = L("Copiada", "Copied"); setTimeout(function () { $("#copiar").textContent = o; }, 1800); }); });
    $("#imprimir").addEventListener("click", function () { window.print(); });
    var q = location.hash.replace("#", ""); if (T[q]) $("#tipo").value = q;
    renderC();
  }

  /* ---------- Listas de comprobación ---------- */
  $$("[data-checklist]").forEach(function (box) {
    var out = $("[data-count]", box), all = $$("input[type=checkbox]", box);
    var upd = function () { if (out) out.textContent = all.filter(function (c) { return c.checked; }).length + L(" de ", " of ") + all.length + L(" puntos preparados. Lista local: se borra al recargar.", " items ready. Stored only on this page: cleared when you reload."); };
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
    d.innerHTML = EN ? '<p><strong>Statistics cookies.</strong> With your permission we use Google Analytics to see which pages are read. We do not use advertising cookies. <a href="/en/cookies/">More information</a>.</p><div class="btn-row"><button class="btn btn-sm" data-ck="1">Accept</button><button class="btn secondary btn-sm" data-ck="0">Reject</button></div>' : '<p><strong>Cookies de estadística.</strong> Con tu permiso usamos Google Analytics para saber qué páginas se leen. No usamos cookies de publicidad. <a href="/cookies/">Más información</a>.</p><div class="btn-row"><button class="btn btn-sm" data-ck="1">Aceptar</button><button class="btn secondary btn-sm" data-ck="0">Rechazar</button></div>';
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

/* Portada: carrusel de fotos por tipo de seguro y cinta animada */
(function () {
  var S = window.SEGUROS, box = document.getElementById("heroSlides");
  if (!S || !box) return;
  var EN = document.documentElement.lang === "en", base = window.INS_BASE || "seguros/";
  var pick = ["hogar", "salud", "coche", "viaje", "mascotas", "decesos", "negocio", "vida"];
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var list = pick.map(function (k) { return S.filter(function (p) { return p[4] && p[4].indexOf("/" + k + ".webp") > -1; })[0]; }).filter(Boolean);
  if (list.length < 2) return;
  box.innerHTML = list.map(function (p, i) {
    return '<a class="slide' + (i ? "" : " on") + '" href="' + base + p[0] + '/" aria-hidden="' + (i ? "true" : "false") + '" tabindex="' + (i ? "-1" : "0") + '"><img src="' + p[4] + '" alt="" width="1200" height="600"' + (i ? ' loading="lazy"' : "") + '><span class="slide-cap"><small>' + (EN ? "Insurance explained" : "Seguro explicado") + "</small>" + esc(p[1]) + "</span></a>";
  }).join("") + '<div class="dots">' + list.map(function (p, i) { return '<button type="button" aria-label="' + esc(p[1]) + '"' + (i ? "" : ' aria-current="true"') + "></button>"; }).join("") + "</div>";
  var slides = box.querySelectorAll(".slide"), dots = box.querySelectorAll(".dots button"), n = 0, timer;
  function go(k) {
    slides[n].classList.remove("on"); slides[n].setAttribute("aria-hidden", "true"); slides[n].tabIndex = -1; dots[n].removeAttribute("aria-current");
    n = (k + slides.length) % slides.length;
    slides[n].classList.add("on"); slides[n].setAttribute("aria-hidden", "false"); slides[n].tabIndex = 0; dots[n].setAttribute("aria-current", "true");
  }
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function play() { if (!still) { clearInterval(timer); timer = setInterval(function () { go(n + 1); }, 4500); } }
  dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); play(); }); });
  box.addEventListener("mouseenter", function () { clearInterval(timer); });
  box.addEventListener("mouseleave", play);
  box.addEventListener("focusin", function () { clearInterval(timer); });
  play();
  var t = document.getElementById("ticker");
  if (t) {
    var row = S.map(function (p) { return '<a href="' + base + p[0] + '/">' + esc(p[1]) + "</a>"; }).join('<span aria-hidden="true">·</span>');
    t.innerHTML = '<div class="ticker-run">' + row + '<span aria-hidden="true">·</span></div><div class="ticker-run" aria-hidden="true">' + row.replace(/<a /g, '<a tabindex="-1" ') + '<span>·</span></div>';
  }
})();

/* Aparición suave de tarjetas al hacer scroll */
(function () {
  if (!("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  var els = document.querySelectorAll(".section .card, .section .step, .section .model, .index-grid .card, .feature-guide, .banner-ccs");
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -40px 0px" });
  els.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  var grid = document.getElementById("productGrid");
  if (grid) new MutationObserver(function () { grid.querySelectorAll(".card:not(.reveal)").forEach(function (el) { el.classList.add("reveal", "in"); }); }).observe(grid, { childList: true });
})();

/* Buscador de toda la web */
(function () {
  var btn = document.getElementById("searchOpen");
  if (!btn) return;
  var EN = document.documentElement.lang === "en", pre = btn.getAttribute("data-pre") || "";
  var idx = null, loading = null, vocab = [];
  var preview = !/prevenir\.si$/.test(location.hostname) && /index\.html$/.test(location.pathname);
  /* Sinónimos: cada grupo se expande en ambos sentidos */
  var GROUPS = EN ? [
    ["car", "motor", "vehicle", "motorbike", "motorcycle", "driving", "road"], ["cancel", "cancelling", "cancellation", "terminate", "renewal", "renew", "notice"],
    ["home", "house", "flat", "apartment", "household", "buildings", "contents"], ["flood", "floods", "dana", "storm", "storms", "consortium", "catastrophe"],
    ["dog", "dogs", "pet", "pets", "cat", "cats", "animal"], ["health", "medical", "doctor", "hospital", "private"], ["funeral", "death", "burial"],
    ["life", "death", "beneficiary", "beneficiaries"], ["complaint", "complain", "complaining", "ombudsman", "claim", "dispute"], ["burglary", "theft", "robbery", "stolen", "break-in"],
    ["mortgage", "bank", "loan", "linked"], ["excess", "deductible"], ["freelance", "self-employed", "business", "professional", "sole"], ["travel", "trip", "holiday", "abroad", "flight"],
    ["payout", "compensation", "indemnity", "settlement", "payment"], ["adjuster", "assessor", "surveyor", "expert"], ["premium", "price", "cost", "increase"],
    ["underinsurance", "average", "underinsured"], ["cooling-off", "withdrawal", "distance", "online"], ["unpaid", "premium", "missed", "debt"], ["cancer", "oncological", "forgotten", "questionnaire"],
    ["scam", "scams", "fraud", "phishing", "cyber"], ["leak", "water", "pipe", "damp"], ["fire", "smoke", "burn"], ["scooter", "e-scooter", "bike", "bicycle", "vmp"], ["expat", "foreigner", "resident", "nie"], ["squatter", "squatters", "squatting", "occupation"]
  ] : [
    ["coche", "auto", "automovil", "vehiculo", "moto", "trafico", "conducir", "carretera"], ["baja", "cancelar", "anular", "renovacion", "renovar", "prorroga", "darse", "oposicion"],
    ["casa", "hogar", "vivienda", "piso", "continente", "contenido"], ["dana", "inundacion", "riada", "temporal", "consorcio", "catastrofe", "granizo"],
    ["perro", "perros", "mascota", "mascotas", "gato", "gatos", "animal", "ppp"], ["salud", "medico", "sanitario", "hospital", "privado"], ["decesos", "muerte", "entierro", "funeral", "fallecimiento", "sepelio"],
    ["vida", "fallecimiento", "beneficiario", "beneficiarios"], ["reclamar", "reclamacion", "queja", "dgsfp", "defensor", "denunciar", "pagar", "paga", "rechazo", "rechaza", "deniega", "indemnizacion"], ["robo", "hurto", "ladron", "ladrones", "allanamiento", "okupa"],
    ["hipoteca", "banco", "vinculado", "vinculados", "prestamo", "bonificacion"], ["franquicia", "deducible"], ["autonomo", "negocio", "profesional", "empresa", "comercio"], ["viaje", "viajar", "vacaciones", "extranjero", "vuelo", "cancelacion"],
    ["indemnizacion", "pago", "cobrar", "compensacion", "pagar"], ["perito", "peritaje", "tasacion", "valoracion"], ["prima", "precio", "recibo", "subida", "cuota"],
    ["infraseguro", "proporcional", "capital", "infravalorado"], ["desistimiento", "distancia", "internet", "online", "telefono"], ["impago", "devolver", "devuelvo", "recibo", "deuda"],
    ["cancer", "oncologico", "olvido", "cuestionario", "preexistente", "enfermedad"], ["estafa", "estafas", "fraude", "phishing", "ciber", "ciberriesgo"], ["fuga", "agua", "tuberia", "humedad", "goteras"],
    ["incendio", "fuego", "humo", "quemar"], ["patinete", "bicicleta", "bici", "vmp", "movilidad"], ["jubilado", "jubilacion", "mayor", "mayores", "edad"], ["dependencia", "cuidados", "residencia", "ley"],
    ["obligatorio", "obligatorios", "obligacion", "ley"], ["okupa", "okupas", "ocupa", "ocupacion", "okupacion", "ocupantes"], ["alquiler", "inquilino", "arrendador", "casero", "impago"], ["comunidad", "propietarios", "vecino", "vecinos", "edificio"]
  ];
  var SYN = {};
  GROUPS.forEach(function (g) { g.forEach(function (w) { SYN[w] = (SYN[w] || []).concat(g.filter(function (x) { return x !== w; })); }); });
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function canon(s) { return s.replace(/\bv[\s\-_.]?16\b/g, "v16"); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function load() {
    if (idx) return Promise.resolve(idx);
    if (!loading) loading = fetch(pre + "assets/search-" + (EN ? "en" : "es") + ".json").then(function (r) { return r.json(); }).then(function (d) {
      idx = d.map(function (p) { return { p: p, t: canon(norm(p[1])), d: canon(norm(p[2])), s: canon(norm(p[3])), h: canon(norm(p[4])), x: canon(norm(p[5])) }; });
      var seen = {};
      idx.forEach(function (it) { (it.t + " " + it.h + " " + it.d + " " + it.x).split(/[^a-z0-9ñ]+/).forEach(function (w) { if (w.length > 3) seen[w] = (seen[w] || 0) + 1; }); });
      vocab = Object.keys(seen).map(function (w) { return [w, seen[w]]; });
      return idx;
    });
    return loading;
  }
  var DF = {};
  function idf(w) {
    /* las palabras que salen en casi todas las páginas (p. ej. «seguro») pesan menos */
    if (!(w in DF)) { var n = 0; idx.forEach(function (it) { if (it.t.indexOf(w) > -1 || it.x.indexOf(w) > -1) n++; }); DF[w] = n; }
    return 0.35 + Math.log(1 + idx.length / (1 + DF[w]));
  }
  function score(it, terms) {
    var total = 0;
    for (var i = 0; i < terms.length; i++) {
      var alts = terms[i], best = 0;
      for (var j = 0; j < alts.length; j++) {
        var w = alts[j], k = j ? 0.6 : 1, sc = 0;
        if (it.t.indexOf(w) > -1) sc += (new RegExp("(^|\\W)" + w).test(it.t) ? 14 : 9);
        if (it.h.indexOf(w) > -1) sc += 5;
        if (it.d.indexOf(w) > -1) sc += 4;
        if (it.s.indexOf(w) > -1) sc += 2;
        var c = it.x.split(w).length - 1; if (c) sc += Math.min(6, 1 + c * 0.7);
        if (sc && new RegExp("(^|\\W)" + w + "(s|es)?(\\W|$)").test(it.t)) sc += 6;
        best = Math.max(best, sc * k * idf(w));
      }
      if (!best) return 0;
      total += best;
    }
    return total;
  }
  function snippet(it, terms) {
    var raw = it.p[5], n = it.x, pos = -1;
    for (var i = 0; i < terms.length && pos < 0; i++) for (var j = 0; j < terms[i].length && pos < 0; j++) pos = n.indexOf(terms[i][j]);
    if (pos < 0) return esc(it.p[2]);
    var a = Math.max(0, pos - 70), b = Math.min(raw.length, pos + 150);
    return (a ? "…" : "") + mark(raw.slice(a, b), terms) + (b < raw.length ? "…" : "");
  }
  function mark(text, terms) {
    var n = norm(text), out = "", i = 0, words = [];
    terms.forEach(function (t) { t.forEach(function (w) { if (w.length > 1) words.push(w); }); });
    while (i < text.length) {
      var hit = 0;
      var st = !i || !/[a-z0-9ñ]/.test(n[i - 1]);
      if (st) for (var k = 0; k < words.length; k++) if (n.substr(i, words[k].length) === words[k]) { hit = Math.max(hit, words[k].length); }
      if (hit) { out += "<mark>" + esc(text.substr(i, hit)) + "</mark>"; i += hit; } else { out += esc(text[i]); i++; }
    }
    return out;
  }
  function href(u) { return pre + u + (preview ? "index.html" : ""); }
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], pp = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i], low = i;
      for (j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], pp[j - 2] + 1); if (cur[j] < low) low = cur[j]; }
      if (low > max) return max + 1;
      pp = prev; prev = cur;
    }
    return prev[b.length];
  }
  function fix(w) {
    /* ¿existe alguna palabra que empiece así? Si no, busca la más parecida (erratas) */
    if (w.length < 4) return null;
    for (var i = 0; i < vocab.length; i++) if (vocab[i][0].indexOf(w) === 0) return null;
    var max = w.length >= 8 ? 2 : 1, best = null, bd = 9, bf = 0;
    vocab.forEach(function (v) { var d = lev(w, v[0], max); if (d <= max && (d < bd || (d === bd && v[1] > bf))) { best = v[0]; bd = d; bf = v[1]; } });
    return best;
  }
  function stem(w) {
    if (w.length <= 4) return w;
    if (EN) return w.replace(/(ies)$/, "y").replace(/(es|s)$/, "");
    return w.replace(/ciones$/, "cion").replace(/(es|s)$/, "");
  }
  function compute(raw) {
    var v = canon(norm(raw)).replace(/[^a-z0-9ñ\s-]/g, " ").trim();
    if (!v) return Promise.resolve(null);
    return load().then(function (list) {
      var stop = EN ? /^(the|a|an|of|to|in|on|for|and|or|my|is|what|how|do|does|i|if|can|it|with|me|want|wants|happens|should|not|no)$/ : /^(el|la|los|las|de|del|un|una|unos|unas|y|o|en|a|al|mi|mis|que|como|por|para|se|es|lo|le|me|si|con|su|sus|hay|puede|pueden|debo|tengo|qué|cuando|hago|hacer|quiere|quieren|tiene|tienen|ocurre|esta|estoy|muy|mas|no)$/;
      var fixed = [], words = v.split(/\s+/).filter(function (w) { return w && !stop.test(w); });
      if (!words.length) words = v.split(/\s+/);
      var terms = words.map(function (w) {
        var base = stem(w), alt = SYN[w] || SYN[base] || [], f = alt.length ? null : fix(base);
        if (f) { fixed.push([w, f]); return [f].concat(SYN[f] || SYN[stem(f)] || []); }
        return [base].concat(alt);
      });
      var phrase = words.join(" ");
      var scored = list.map(function (it) {
        var sc = score(it, terms);
        if (sc && phrase.length > 5 && (it.t.indexOf(phrase) > -1 || it.h.indexOf(phrase) > -1)) sc += 20;
        if (v.length > 8 && (it.t.indexOf(v) > -1 || it.h.indexOf(v) > -1)) sc += 60;
        return { it: it, s: sc };
      }).filter(function (h) { return h.s > 0; });
      var loose = false;
      if (!scored.length && terms.length > 1) {
        loose = true;
        scored = list.map(function (it) { var t = 0, n = 0; terms.forEach(function (x) { var c = score(it, [x]); if (c) { t += c; n++; } }); return { it: it, s: t * n }; }).filter(function (h) { return h.s > 0; });
      }
      /* Intenciones claras: dar de baja o no renovar un seguro (no confundir con cancelar un viaje o un vuelo) */
      var INT = EN
        ? [{ re: /\b(cancel+(ing|ation)?|terminat\w*|end|stop|quit|get out of|not renew\w*)\b/, no: /\b(trip|travel|flight|holiday)\b/, go: { "en/rights/cancelling-a-policy/": 400, "en/tools/renewal-calendar/": 120, "en/tools/letter-templates/": 110, "en/rights/cooling-off-period/": 90 } }]
        : [{ re: /\b(cancel\w*|anul\w*|rescind\w*|resolver|baja|no renov\w*|quitar(me)?|desist\w*)\b/, no: /\b(viaje\w*|vuelo\w*|laboral|autonomo\w*|incapacidad|it)\b/, go: { "derechos/dar-de-baja-un-seguro/": 400, "herramientas/calendario-de-renovaciones/": 120, "herramientas/modelos-de-carta/": 110, "derechos/desistimiento-y-contratacion-a-distancia/": 90 } }];
      INT.forEach(function (r) {
        if (!r.re.test(v) || r.no.test(v)) return;
        Object.keys(r.go).forEach(function (url) {
          var h = scored.filter(function (x) { return x.it.p[0] === url; })[0];
          if (!h) { var it = list.filter(function (x) { return x.p[0] === url; })[0]; if (!it) return; h = { it: it, s: 0 }; scored.push(h); }
          h.s += r.go[url];
        });
        loose = false;
      });
      return { hits: scored.sort(function (a, b) { return b.s - a.s; }), terms: terms, fixed: fixed, loose: loose };
    });
  }
  function resultsUrl(v) { return pre + (EN ? "en/search/" : "buscar/") + (preview ? "index.html" : "") + "?q=" + encodeURIComponent(v); }
  function noteHtml(r) {
    var note = "";
    if (r.fixed.length) note += '<p class="ac-note">' + (EN ? "Showing results for " : "Resultados para ") + r.fixed.map(function (f) { return "<b>" + esc(f[1]) + "</b>"; }).join(", ") + "</p>";
    if (r.loose && r.hits.length) note += '<p class="ac-note">' + (EN ? "No page has all the words: these contain some of them." : "Ninguna página tiene todas las palabras: estas contienen alguna.") + "</p>";
    return note;
  }
  /* Autocompletado bajo una caja de búsqueda normal */
  function attach(form, input) {
    var dd = document.createElement("div");
    dd.className = "ac"; dd.hidden = true; dd.setAttribute("role", "listbox");
    form.appendChild(dd);
    var sel = -1, tmr, seq = 0;
    function items() { return dd.querySelectorAll(".ac-item"); }
    function hl() { items().forEach(function (a, i) { a.classList.toggle("on", i === sel); }); }
    function render() {
      var v = input.value, my = ++seq;
      if (!v.trim()) { dd.hidden = true; return; }
      compute(v).then(function (r) {
        if (my !== seq || !r) return;
        sel = -1;
        var top = r.hits.slice(0, 7);
        dd.innerHTML = noteHtml(r) + (top.length ? top.map(function (h) {
          var p = h.it.p;
          return '<a class="ac-item" role="option" href="' + href(p[0]) + '"><span class="ac-sec">' + esc(p[3] || (EN ? "Page" : "Página")) + "</span><span class=\"ac-t\">" + mark(p[1], r.terms) + "</span></a>";
        }).join("") + '<a class="ac-all" href="' + resultsUrl(v) + '">' + (EN ? "See all " + r.hits.length + " results" : "Ver los " + r.hits.length + " resultados") + " →</a>"
          : '<p class="ac-empty">' + (EN ? "No results. Try another word." : "Sin resultados. Prueba con otra palabra.") + "</p>");
        dd.hidden = false;
      });
    }
    input.addEventListener("input", function () { clearTimeout(tmr); tmr = setTimeout(render, 80); });
    input.addEventListener("focus", function () { load(); if (input.value.trim()) render(); });
    input.addEventListener("keydown", function (e) {
      var a = items();
      if (e.key === "ArrowDown" && a.length) { e.preventDefault(); sel = (sel + 1) % a.length; hl(); }
      else if (e.key === "ArrowUp" && a.length) { e.preventDefault(); sel = (sel - 1 + a.length) % a.length; hl(); }
      else if (e.key === "Escape") { dd.hidden = true; }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var a = items();
      if (sel > -1 && a[sel]) location.href = a[sel].href;
      else if (input.value.trim()) location.href = resultsUrl(input.value.trim());
    });
    document.addEventListener("click", function (e) { if (!form.contains(e.target)) dd.hidden = true; });
  }
  var lupa = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var ph = EN ? "Search the site: cancel a policy, flood, dog, excess…" : "Buscar en la web: dar de baja, DANA, perro, franquicia…";
  /* Barra de búsqueda bajo la cabecera (resto de páginas) */
  var bar = document.createElement("div");
  bar.className = "top-search"; bar.hidden = true;
  bar.innerHTML = '<div class="wrap"><form class="search-form" role="search">' + lupa + '<input type="search" name="q" autocomplete="off" spellcheck="false" aria-label="' + (EN ? "Search" : "Buscar") + '" placeholder="' + ph + '"><button class="btn" type="submit">' + (EN ? "Search" : "Buscar") + "</button></form></div>";
  var hdr = document.querySelector("header");
  if (hdr) hdr.parentNode.insertBefore(bar, hdr.nextSibling);
  var bf = bar.querySelector("form"), bi = bar.querySelector("input");
  attach(bf, bi);
  function toggle(show) {
    bar.hidden = show === undefined ? !bar.hidden : !show;
    btn.setAttribute("aria-expanded", String(!bar.hidden));
    if (!bar.hidden) setTimeout(function () { bi.focus(); }, 10);
  }
  btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", function () { toggle(); });
  bi.addEventListener("keydown", function (e) { if (e.key === "Escape" && !bi.value) toggle(false); });
  var hs = document.getElementById("heroSearch");
  if (hs) { hs.classList.add("search-form"); hs.querySelector("input").setAttribute("placeholder", ph); attach(hs, hs.querySelector("input")); }
  document.addEventListener("keydown", function (e) {
    var t = e.target.tagName;
    if ((e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) && !/INPUT|TEXTAREA|SELECT/.test(t)) {
      e.preventDefault();
      if (hs) hs.querySelector("input").focus(); else toggle(true);
    }
  });
  /* Página de resultados */
  var page = document.getElementById("searchPage");
  if (page) {
    page.innerHTML = '<form class="search-form search-big" role="search">' + lupa + '<input type="search" name="q" autocomplete="off" spellcheck="false" aria-label="' + (EN ? "Search" : "Buscar") + '" placeholder="' + ph + '"><button class="btn" type="submit">' + (EN ? "Search" : "Buscar") + '</button></form><div class="sr-info"></div><div class="sr-list"></div>';
    var pi = page.querySelector("input"), info = page.querySelector(".sr-info"), out = page.querySelector(".sr-list"), ptm;
    pi.value = new URLSearchParams(location.search).get("q") || "";
    function show() {
      var v = pi.value.trim();
      history.replaceState(null, "", v ? "?q=" + encodeURIComponent(v) : location.pathname);
      if (!v) { info.innerHTML = ""; out.innerHTML = ""; return; }
      compute(v).then(function (r) {
        if (!r) return;
        var list = r.hits.slice(0, 60);
        info.innerHTML = '<p class="sr-count">' + (EN ? r.hits.length + " results for " : r.hits.length + " resultados para ") + "<b>«" + esc(v) + "»</b></p>" + noteHtml(r);
        out.innerHTML = list.length ? list.map(function (h) {
          var p = h.it.p;
          return '<a class="sr-hit" href="' + href(p[0]) + '"><span class="ac-sec">' + esc(p[3] || (EN ? "Page" : "Página")) + '</span><strong>' + mark(p[1], r.terms) + '</strong><span class="sr-snip">' + snippet(h.it, r.terms) + "</span></a>";
        }).join("") : '<p class="ac-empty">' + (EN ? "No results. Try another word, e.g. “home”, “claim” or “renewal”." : "Sin resultados. Prueba con otra palabra, por ejemplo «hogar», «siniestro» o «renovar».") + "</p>";
      });
    }
    pi.addEventListener("input", function () { clearTimeout(ptm); ptm = setTimeout(show, 120); });
    page.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); show(); });
    show(); if (!pi.value) pi.focus();
  }
})();

/* Aviso de ámbito junto a los resultados de herramientas con plazos, derechos o reclamaciones */
(function () {
  var EN = document.documentElement.lang === "en";
  var txt = EN ? "<strong>Applicable jurisdiction: Spain.</strong> Insurance rules and deadlines may differ in other countries." : "<strong>Ámbito de aplicación: España.</strong> Los plazos pueden variar según el país, el tipo de seguro y las condiciones contractuales.";
  ["#ren", "#cartas", "#hogarResult"].forEach(function (sel) {
    var el = document.querySelector(sel); if (!el) return;
    var p = document.createElement("p"); p.className = "juris"; p.innerHTML = txt;
    el.parentNode.insertBefore(p, el.nextSibling);
  });
})();

/* Etiquetas de columna en cada celda (para ver las tablas como tarjetas en el móvil) */
(function () {
  var label = function () {
    document.querySelectorAll(".tool table").forEach(function (t) {
      var th = Array.prototype.map.call(t.querySelectorAll("thead th"), function (h) { return h.textContent.trim(); });
      t.querySelectorAll("tbody tr").forEach(function (tr) { Array.prototype.forEach.call(tr.children, function (td, i) { if (!td.hasAttribute("data-l") && th[i]) td.setAttribute("data-l", th[i]); }); });
    });
  };
  label();
  document.querySelectorAll(".tool tbody").forEach(function (tb) { new MutationObserver(label).observe(tb, { childList: true }); });
})();

/* Simulador de siniestro parcial e impresión (calculadora del hogar) */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  if (!$("#simTipo")) return;
  var EN = document.documentElement.lang === "en";
  var L = function (es, en) { return EN ? en : es; };
  var n = function (id) { return PSNum.parse($(id).value); };
  var f = function (x) { return new Intl.NumberFormat(EN ? "en-GB" : "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" }).format(x); };
  var touched = {};
  ["#simCap", "#simValor"].forEach(function (id) { $(id).addEventListener("input", function () { touched[id] = true; }); });
  var prefill = function () {
    var tipo = $("#simTipo").value, sum = 0;
    if (tipo === "cont") {
      var m2 = n("#m2"), e = n("#eurm2");
      if (!touched["#simValor"] && m2 && e) $("#simValor").value = Math.round(m2 * e);
      if (!touched["#simCap"] && n("#capContinente")) $("#simCap").value = n("#capContinente");
    } else {
      document.querySelectorAll("[data-cont], #joyas").forEach(function (i) { var v = PSNum.parse(i.value); if (v > 0) sum += v; });
      if (!touched["#simValor"] && sum) $("#simValor").value = Math.round(sum);
      if (!touched["#simCap"] && n("#capCont")) $("#simCap").value = n("#capCont");
    }
  };
  var run = function () {
    $("#simTolL").hidden = $("#simModo").value !== "tolerancia";
    var d = n("#simDano"), c = n("#simCap"), v = n("#simValor"), fr = n("#simFranq") || 0, modo = $("#simModo").value, tol = n("#simTol");
    var out = $("#simResult");
    if ([d, c, v, fr, tol].some(function (x) { return x !== null && (Number.isNaN(x) || x < 0); })) { out.innerHTML = "<p>" + L("Revisa los importes: deben ser números iguales o mayores que cero.", "Check the amounts: they must be numbers of zero or more.") + "</p>"; return; }
    if (!d || !c || (modo !== "primer" && !v)) { out.innerHTML = "<p>" + L("Indica el daño, el capital asegurado y el valor real para ver el cálculo.", "Enter the loss, the sum insured and the real value to see the calculation.") + "</p>"; return; }
    var ratio = modo === "primer" || !v ? 1 : Math.min(1, c / v), aplica = false, h = "";
    if (modo === "normal" && ratio < 1) aplica = true;
    if (modo === "tolerancia" && ratio < 1) { var t = (tol === null ? 15 : tol) / 100; aplica = c < v * (1 - t); }
    var base = aplica ? d * ratio : d;
    base = Math.min(base, c);
    var pago = Math.max(0, base - fr);
    h += "<p>" + L("Indemnización estimada: ", "Estimated payout: ") + "<strong>" + f(pago) + "</strong>" + L(" de un daño de ", " for a loss of ") + f(d) + ".</p><ul>";
    if (modo === "primer") h += "<li>" + L("A primer riesgo no se compara con el valor total: se paga el daño hasta el capital asegurado.", "First loss cover is not compared with the total value: the loss is paid up to the sum insured.") + "</li>";
    else if (modo === "sinregla") h += "<li>" + L("Sin regla proporcional, se paga el daño completo hasta el capital asegurado.", "With the average rule waived, the full loss is paid up to the sum insured.") + "</li>";
    else if (ratio >= 1) h += "<li>" + L("Tu capital cubre el valor real, así que no hay infraseguro.", "Your sum insured covers the real value, so there is no underinsurance.") + "</li>";
    else {
      h += "<li>" + L("Tu capital cubre el " + Math.round(ratio * 100) + " % del valor real.", "Your sum insured covers " + Math.round(ratio * 100) + "% of the real value.") + "</li>";
      h += aplica ? "<li>" + L("Se aplica la regla proporcional: " + f(d) + " × " + ratio.toFixed(2).replace(".", ",") + " = " + f(d * ratio) + ".", "The average rule applies: " + f(d) + " × " + ratio.toFixed(2) + " = " + f(d * ratio) + ".") + "</li>"
                  : "<li>" + L("El infraseguro está dentro del margen de tolerancia, así que no se aplica la regla proporcional.", "The underinsurance is within the tolerance margin, so the average rule does not apply.") + "</li>";
    }
    if (base < (aplica ? d * ratio : d)) h += "<li>" + L("El pago se limita al capital asegurado (" + f(c) + ").", "The payout is capped at the sum insured (" + f(c) + ").") + "</li>";
    if (fr) h += "<li>" + L("Se descuenta la franquicia de " + f(fr) + ".", "The excess of " + f(fr) + " is deducted.") + "</li>";
    if (d - pago > 0) h += "<li>" + L("Parte que pagarías tú: ", "Part you would pay yourself: ") + "<strong>" + f(d - pago) + "</strong>.</li>";
    h += "</ul><p class=\"small\">" + L("Cálculo orientativo. Lo que cuenta es lo que diga tu póliza y la valoración del perito.", "This is an estimate. What counts is your policy wording and the loss adjuster's assessment.") + "</p>";
    out.innerHTML = h;
  };
  document.querySelectorAll("#calcHogar input, #calcHogar select").forEach(function (e) { e.addEventListener("input", function () { if (!/^sim/.test(e.id) || e.id === "simTipo") prefill(); run(); }); e.addEventListener("change", run); });
  $("#simTipo").addEventListener("change", function () { touched = {}; prefill(); run(); });
  $("#simPrint").addEventListener("click", function () { window.print(); });
  prefill(); run();
})();

/* Herramientas nuevas: capital de vida, duplicados, necesidades, franquicias, hipoteca */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var EN = document.documentElement.lang === "en";
  var L = function (es, en) { return EN ? en : es; };
  var n = function (id) { var el = $(id); if (!el) return null; return PSNum.parse(el.value); };
  var bad = function (arr) { return arr.some(function (x) { return x !== null && (Number.isNaN(x) || x < 0); }); };
  var f = function (x) { return new Intl.NumberFormat(EN ? "en-GB" : "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" }).format(Math.round(x)); };
  var BADMSG = L("Revisa los importes: deben ser números iguales o mayores que cero.", "Check the amounts: they must be numbers of zero or more.");
  var bind = function (root, fn) { $$(root + " input, " + root + " select").forEach(function (e) { e.addEventListener("input", fn); e.addEventListener("change", fn); }); fn(); };

  /* Capital de vida */
  if ($("#calcVida")) bind("#calcVida", function () {
    var ids = ["#vHip", "#vDeu", "#vFin", "#vIng", "#vPct", "#vAnos", "#vEst", "#vAho", "#vSeg"], v = ids.map(n), out = $("#vidaResult");
    if (bad(v)) { out.innerHTML = "<p>" + BADMSG + "</p>"; return; }
    var hip = v[0] || 0, deu = v[1] || 0, fin = v[2] || 0, ing = v[3] || 0, pct = v[4] === null ? 70 : v[4], anos = v[5] === null ? 10 : v[5], est = v[6] || 0, aho = v[7] || 0, seg = v[8] || 0;
    var ingresos = ing * pct / 100 * anos, need = hip + deu + fin + ingresos + est, gap = need - aho - seg;
    if (!need) { out.innerHTML = "<p>" + L("Rellena los datos para ver la estimación.", "Fill in the details to see the estimate.") + "</p>"; return; }
    out.innerHTML = "<p>" + L("Necesidad total estimada: ", "Estimated total need: ") + "<strong>" + f(need) + "</strong></p><ul>" +
      (hip + deu ? "<li>" + L("Deudas: ", "Debts: ") + f(hip + deu) + "</li>" : "") +
      (ingresos ? "<li>" + L("Ingresos a sustituir: ", "Income to replace: ") + f(ingresos) + L(" (" + pct + " % de " + f(ing) + " durante " + anos + " años)", " (" + pct + "% of " + f(ing) + " for " + anos + " years)") + "</li>" : "") +
      (est ? "<li>" + L("Estudios: ", "Education: ") + f(est) + "</li>" : "") + (fin ? "<li>" + L("Gastos finales: ", "Final costs: ") + f(fin) + "</li>" : "") +
      (aho || seg ? "<li>" + L("Menos lo que ya tienes: ", "Minus what you already have: ") + f(aho + seg) + "</li>" : "") + "</ul>" +
      (gap > 0 ? "<p>" + L("Capital de vida adicional orientativo: ", "Indicative additional life cover: ") + "<strong>" + f(gap) + "</strong></p>"
               : "<p><strong>" + L("Con lo que ya tienes, la necesidad estimada parece cubierta.", "With what you already have, the estimated need appears covered.") + "</strong></p>") +
      '<p class="small">' + L("Estimación sin impuestos, inflación ni pensiones públicas.", "Estimate excluding tax, inflation and public pensions.") + "</p>";
  });

  /* Duplicados */
  if ($("#dupTool")) {
    var names = {}; $$("#dupTool tbody tr").forEach(function (tr) { var c = tr.querySelector("input").dataset.cov; names[c] = tr.querySelector("th").textContent; });
    var srcNames = {}; $$("#dupTool thead th").forEach(function (th, i) { if (i) { var inp = $$("#dupTool tbody tr")[0].querySelectorAll("input")[i - 1]; srcNames[inp.dataset.src] = th.textContent; } });
    var PERSON = { acc: 1, vida: 1 };
    bind("#dupTool", function () {
      var by = {}; $$("#dupTool input:checked").forEach(function (i) { (by[i.dataset.cov] = by[i.dataset.cov] || []).push(srcNames[i.dataset.src]); });
      var dups = Object.keys(by).filter(function (k) { return by[k].length > 1; }), out = $("#dupResult");
      if (!Object.keys(by).length) { out.innerHTML = "<p>" + L("Marca las coberturas que tienes para ver si hay duplicados.", "Tick the cover you have to see whether anything is duplicated.") + "</p>"; return; }
      if (!dups.length) { out.innerHTML = "<p><strong>" + L("No vemos duplicados en lo que has marcado.", "We see no duplicates in what you ticked.") + "</strong></p>"; return; }
      out.innerHTML = "<p><strong>" + L("Posibles duplicados: ", "Possible duplicates: ") + dups.length + "</strong></p><ul>" + dups.map(function (k) {
        return "<li><strong>" + names[k] + "</strong>: " + by[k].join(", ") + ". " + (PERSON[k] ? L("En seguros de personas los capitales se suman: puede tener sentido, pero revisa si necesitas tanto.", "With insurance of persons the amounts add up: it may make sense, but check whether you need that much.") : L("Solo cobrarás el daño real una vez: compara límites y valora quedarte con la mejor.", "You will only be paid the real loss once: compare limits and consider keeping the best one.")) + "</li>";
      }).join("") + "</ul>";
    });
  }

  /* Qué seguros necesito */
  if ($("#needTool")) {
    var B = EN ? "/en/insurance/" : "/seguros/";
    var S = EN ? {
      hogar: ["home-insurance", "Home insurance"], vida: ["life-insurance", "Life insurance"], salud: ["health-insurance", "Health insurance"], coche: ["car-and-motorbike-insurance", "Car and motorbike insurance"],
      rcperro: ["personal-liability-dogs-and-hunting", "Dog liability insurance"], viaje: ["travel-insurance", "Travel insurance"], alquiler: ["rental-and-rent-guarantee-insurance", "Rent guarantee and landlord insurance"],
      baja: ["self-employed-sick-pay-insurance", "Self-employed sick pay"], rcpro: ["professional-indemnity-insurance", "Professional indemnity"], negocio: ["business-insurance", "Business insurance"],
      dep: ["long-term-care-insurance", "Long-term care insurance"], decesos: ["funeral-insurance", "Funeral insurance"], acc: ["sports-accident-insurance", "Sports accident insurance"], bici: ["bicycle-and-e-scooter-insurance", "Bike and e-scooter insurance"],
      segunda: ["second-home-insurance", "Second home insurance"], incap: ["permanent-disability-insurance", "Permanent disability insurance"], dj: ["legal-expenses-insurance", "Legal expenses insurance"], medica: ["medical-malpractice-insurance", "Medical liability insurance"]
    } : {
      hogar: ["hogar", "Seguro de hogar"], vida: ["vida", "Seguro de vida"], salud: ["salud", "Seguro de salud"], coche: ["coche-y-moto", "Seguro de coche y moto"],
      rcperro: ["responsabilidad-civil-familiar-perros-y-caza", "Responsabilidad civil del perro"], viaje: ["viaje", "Seguro de viaje"], alquiler: ["alquiler-e-impago", "Seguro de alquiler e impago"],
      baja: ["baja-laboral-autonomos", "Baja laboral de autónomos"], rcpro: ["responsabilidad-civil-profesional", "Responsabilidad civil profesional"], negocio: ["negocio-y-comercio", "Seguro de negocio"],
      dep: ["dependencia", "Seguro de dependencia"], decesos: ["decesos", "Seguro de decesos"], acc: ["accidentes-deportivos", "Accidentes deportivos"], bici: ["bicicletas-y-movilidad-personal", "Bicis y patinetes"],
      segunda: ["segunda-residencia", "Segunda residencia"], incap: ["incapacidad-permanente", "Incapacidad permanente"], dj: ["defensa-juridica", "Defensa jurídica"], medica: ["responsabilidad-civil-medica", "RC médica y sanitaria"]
    };
    bind("#needTool", function () {
      var on = {}; $$("#needTool input:checked").forEach(function (i) { on[i.dataset.n] = 1; });
      var ob = [], rec = [], val = [], add = function (list, k, why) { if (![].concat(ob, rec, val).some(function (x) { return x[0] === k; })) list.push([k, why]); };
      if (on.coche) add(ob, "coche", L("La responsabilidad civil es obligatoria para circular.", "Third-party liability is compulsory to drive."));
      if (on.perro) add(ob, "rcperro", L("Obligatoria para perros potencialmente peligrosos y extendida a todos los perros por la Ley 7/2023.", "Compulsory for potentially dangerous dogs and extended to all dogs by Law 7/2023."));
      if (on.patinete) add(ob, "bici", L("Obligatoria para los patinetes y otros vehículos personales ligeros (Ley 5/2025); recomendable en bici.", "Compulsory for e-scooters and other light personal vehicles (Law 5/2025); advisable for bikes."));
      if (on.hipoteca) add(ob, "hogar", L("Con hipoteca, el seguro de daños de la vivienda es obligatorio (puedes elegir aseguradora).", "With a mortgage, buildings insurance is compulsory (you can choose the insurer)."));
      if (on.sanitario) add(ob, "medica", L("Obligatorio si ejerces en la sanidad privada; en otras profesiones, según tu colegio.", "Compulsory if you practise privately; in other professions, depending on your professional body."));
      if (on.propietario || on.inquilino) add(rec, "hogar", on.inquilino ? L("Como inquilino, protege tu contenido y tu responsabilidad civil.", "As a tenant, it protects your belongings and liability.") : L("Protege la vivienda y tu responsabilidad civil.", "Protects the home and your liability."));
      if (on.dependientes) { add(rec, "vida", L("Si otras personas dependen de tus ingresos.", "If other people depend on your income.")); add(val, "incap", L("Cubre que no puedas volver a trabajar.", "Covers being unable to work again.")); }
      if (on.autonomo) { add(rec, "baja", L("La prestación pública por baja suele ser menor que tus ingresos.", "The public sick pay is usually lower than your income.")); add(rec, "negocio", L("Local, mercancía y responsabilidad civil de la actividad.", "Premises, stock and business liability.")); add(val, "rcpro", L("Si tu actividad puede causar perjuicios económicos a clientes.", "If your work could cause financial loss to clients.")); }
      if (on.arrendador) add(rec, "alquiler", L("Impago, daños del inquilino y defensa jurídica.", "Unpaid rent, tenant damage and legal expenses."));
      if (on.segunda) add(rec, "segunda", L("Necesita su propia póliza y declararla como segunda residencia.", "It needs its own policy, declared as a second home."));
      if (on.viajo) add(rec, "viaje", L("Fuera de la UE, la atención médica puede ser muy cara.", "Outside the EU, medical care can be very expensive."));
      if (on.deporte) add(rec, "acc", L("Muchas pólizas excluyen los deportes de riesgo.", "Many policies exclude dangerous sports."));
      if (on.mayor65) { add(val, "dep", L("Cuanto antes se contrata, más barato.", "The earlier you buy it, the cheaper.")); add(val, "salud", L("Contratarlo más tarde es más difícil.", "Buying it later is harder.")); add(val, "decesos", L("Compara la prima natural con apartar ese dinero.", "Compare age-rated premiums with setting the money aside.")); }
      if (on.propietario || on.arrendador || on.autonomo) add(val, "dj", L("Para conflictos con vecinos, inquilinos o clientes.", "For disputes with neighbours, tenants or clients."));
      var out = $("#needResult");
      if (!ob.length && !rec.length && !val.length) { out.innerHTML = "<p>" + L("Marca las opciones que se aplican a ti.", "Tick the options that apply to you.") + "</p>"; return; }
      var block = function (title, list) { return list.length ? "<h4>" + title + "</h4><ul>" + list.map(function (x) { return '<li><a href="' + B + S[x[0]][0] + '/">' + S[x[0]][1] + "</a>: " + x[1] + "</li>"; }).join("") + "</ul>" : ""; };
      out.innerHTML = block(L("Obligatorios en tu caso", "Compulsory in your case"), ob) + block(L("Recomendables", "Advisable"), rec) + block(L("Para valorar", "Worth considering"), val) +
        '<p class="small">' + L("Antes de contratar, revisa si ya tienes estas coberturas en otras pólizas con el ", "Before buying, check whether other policies already give you this cover with the ") + '<a href="' + (EN ? "/en/tools/duplicate-cover-checker/" : "/herramientas/detector-de-seguros-duplicados/") + '">' + L("detector de duplicados", "duplicate cover checker") + "</a>.</p>";
    });
  }

  /* Franquicias */
  if ($("#franqTool")) bind("#franqTool", function () {
    var v = ["#fPa", "#fFa", "#fPb", "#fFb", "#fN", "#fC"].map(n), out = $("#franqResult");
    if (bad(v)) { out.innerHTML = "<p>" + BADMSG + "</p>"; return; }
    if (v[0] === null || v[2] === null) { out.innerHTML = "<p>" + L("Indica al menos la prima de las dos opciones.", "Enter at least the premium for both options.") + "</p>"; return; }
    var nn = v[4] === null ? 0.5 : v[4], c = v[5] === null ? 800 : v[5];
    var own = function (fr) { return Math.min(fr || 0, c); };
    var ca = v[0] + nn * own(v[1]), cb = v[2] + nn * own(v[3]);
    var dPrem = v[0] - v[2], dOwn = own(v[3]) - own(v[1]), h = "";
    h += "<p>" + L("Coste anual esperado: ", "Expected annual cost: ") + "<strong>A " + f(ca) + "</strong> · <strong>B " + f(cb) + "</strong></p>";
    h += "<p>" + (Math.abs(ca - cb) < 1 ? L("Las dos opciones cuestan prácticamente lo mismo con estos datos.", "Both options cost practically the same with these figures.") : L("Con " + String(nn).replace(".", ",") + " siniestros al año, sale más barata la opción ", "With " + nn + " claims a year, the cheaper option is ") + "<strong>" + (ca < cb ? "A" : "B") + "</strong>, " + L("con un ahorro de unos ", "saving about ") + f(Math.abs(ca - cb)) + L(" al año.", " a year.")) + "</p>";
    if (dPrem !== 0 && dOwn !== 0 && (dPrem > 0) === (dOwn > 0)) {
      var be = dPrem / dOwn;
      h += "<p>" + L("Punto de equilibrio: la opción con la prima más alta compensa a partir de ", "Break-even: the option with the higher premium pays off from ") + "<strong>" + be.toFixed(2).replace(".", EN ? "." : ",") + L(" siniestros al año", " claims a year") + "</strong>" + L(" (uno cada " + (be > 0 ? (1 / be).toFixed(1).replace(".", ",") : "–") + " años).", " (one every " + (be > 0 ? (1 / be).toFixed(1) : "–") + " years).") + "</p>";
    }
    h += '<p class="small">' + L("Estimación basada en tus datos; no incluye bonificaciones por no siniestralidad ni subidas tras un siniestro.", "Estimate based on your figures; it ignores no-claims discounts and increases after a claim.") + "</p>";
    out.innerHTML = h;
  });

  /* Hipoteca y seguros */
  if ($("#hipTool")) bind("#hipTool", function () {
    var v = ["#hCap", "#hAnos", "#hHor", "#hTb", "#hSb", "#hTs", "#hSs"].map(n), out = $("#hipResult");
    if (bad(v)) { out.innerHTML = "<p>" + BADMSG + "</p>"; return; }
    var cap = v[0], anos = v[1], hor = v[2] === null ? anos : Math.min(v[2], anos || 0);
    if (!cap || !anos || v[3] === null || v[5] === null) { out.innerHTML = "<p>" + L("Indica el importe, el plazo y los dos tipos de interés.", "Enter the amount, the term and both interest rates.") + "</p>"; return; }
    var cuota = function (t) { var i = t / 100 / 12, m = anos * 12; return i ? cap * i / (1 - Math.pow(1 + i, -m)) : cap / m; };
    var pend = function (t, k) { var i = t / 100 / 12, c = cuota(t); return i ? cap * Math.pow(1 + i, k) - c * (Math.pow(1 + i, k) - 1) / i : cap - c * k; };
    var calc = function (t, s) { var c = cuota(t), k = Math.round(hor * 12); return { c: c, tot: c * k + (s || 0) * hor, pend: Math.max(0, pend(t, k)) }; };
    var b = calc(v[3], v[4]), s = calc(v[5], v[6]);
    var costB = b.tot + b.pend, costS = s.tot + s.pend;
    out.innerHTML = "<p>" + L("Cuota mensual: ", "Monthly instalment: ") + "<strong>" + L("bonificada ", "discounted ") + f(b.c) + "</strong> · <strong>" + L("sin bonificar ", "without discount ") + f(s.c) + "</strong></p>" +
      "<p>" + L("En " + hor + " años pagarías, sumando cuotas y seguros: ", "Over " + hor + " years you would pay, adding instalments and insurance: ") + "<strong>" + f(b.tot) + "</strong> " + L("con bonificación y ", "with the discount and ") + "<strong>" + f(s.tot) + "</strong> " + L("sin ella.", "without it.") + "</p>" +
      (hor < anos ? "<p>" + L("Deuda pendiente al final de ese periodo: ", "Outstanding debt at the end of that period: ") + f(b.pend) + L(" (bonificada) y ", " (discounted) and ") + f(s.pend) + L(" (sin bonificar).", " (without discount).") + "</p>" : "") +
      "<p><strong>" + (Math.abs(costB - costS) < 1 ? L("Las dos opciones cuestan prácticamente lo mismo.", "Both options cost practically the same.") : (costB < costS ? L("Compensa la bonificación: ahorras unos " + f(costS - costB) + " con los seguros del banco.", "The discount pays off: you save about " + f(costS - costB) + " with the bank's insurance.") : L("No compensa la bonificación: ahorras unos " + f(costB - costS) + " contratando los seguros por tu cuenta.", "The discount does not pay off: you save about " + f(costB - costS) + " by arranging your own insurance."))) + "</strong></p>" +
      '<p class="small">' + L("Cálculo orientativo con tipo fijo y primas constantes. No incluye comisiones ni otros productos vinculados.", "Indicative calculation with a fixed rate and constant premiums. Excludes fees and other linked products.") + "</p>";
  });
})();

/* Herramientas nuevas: subida de primas, checklist, comparador de salud, coste familiar */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var EN = document.documentElement.lang === "en";
  var L = function (es, en) { return EN ? en : es; };
  var num = function (el) { if (!el) return null; return PSNum.parse(el.value); };
  var n = function (id) { return num($(id)); };
  var bad = function (arr) { return arr.some(function (x) { return x !== null && (Number.isNaN(x) || x < 0); }); };
  var f = function (x) { return new Intl.NumberFormat(EN ? "en-GB" : "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" }).format(Math.round(x)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var BADMSG = L("Revisa los importes: deben ser números iguales o mayores que cero.", "Check the amounts: they must be numbers of zero or more.");
  var bind = function (root, fn) { $$(root + " input, " + root + " select").forEach(function (e) { e.addEventListener("input", fn); e.addEventListener("change", fn); }); fn(); };

  /* Subida de primas */
  if ($("#subTool")) bind("#subTool", function () {
    var p = n("#sP"), r = n("#sR"), y = n("#sY"), out = $("#subResult");
    if (bad([p, r, y])) { out.innerHTML = "<p>" + BADMSG + "</p>"; return; }
    if (!p) { out.innerHTML = "<p>" + L("Escribe tu prima anual actual.", "Enter your current annual premium.") + "</p>"; return; }
    r = r === null ? 5 : r; y = Math.min(60, Math.round(y === null ? 20 : y));
    var rows = "", tot = 0, cur = p, marks = { 1: 1, 5: 1, 10: 1, 15: 1, 20: 1, 25: 1, 30: 1, 40: 1 };
    for (var i = 1; i <= y; i++) { tot += cur; if (marks[i] || i === y) rows += "<tr><td>" + L("Año ", "Year ") + i + "</td><td>" + f(cur) + "</td><td>" + f(tot) + "</td></tr>"; cur *= 1 + r / 100; }
    var last = p * Math.pow(1 + r / 100, y - 1);
    out.innerHTML = "<p>" + L("Dentro de " + y + " años la prima sería de unos ", "In " + y + " years the premium would be about ") + "<strong>" + f(last) + "</strong>" + L(" al año (" + (last / p).toFixed(1).replace(".", ",") + " veces la actual). En total habrías pagado ", " a year (" + (last / p).toFixed(1) + " times today's). In total you would have paid ") + "<strong>" + f(tot) + "</strong>.</p>" +
      '<div class="tablewrap"><table><thead><tr><th>' + L("Año", "Year") + "</th><th>" + L("Prima de ese año", "Premium that year") + "</th><th>" + L("Total acumulado", "Running total") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  });

  /* Checklist */
  if ($("#accTool")) {
    var show = function () {
      var k = $("#accTipo").value;
      $$(".acc-list").forEach(function (d) { d.hidden = d.dataset.acc !== k; });
      var all = $$('.acc-list[data-acc="' + k + '"] input'), done = all.filter(function (i) { return i.checked; }).length;
      $("#accResult").innerHTML = "<p><strong>" + done + " / " + all.length + "</strong> " + L("pasos hechos.", "steps done.") + (done === all.length ? " " + L("Guarda todos los justificantes hasta cobrar la indemnización.", "Keep all receipts until the claim is paid.") : "") + "</p>";
    };
    var q = location.hash.replace("#", ""); if ($('#accTipo option[value="' + q + '"]')) $("#accTipo").value = q;
    bind("#accTool", show);
    $("#accPrint").addEventListener("click", function () { window.print(); });
  }

  /* Comparador de salud */
  if ($("#saludTool")) bind("#saludTool", function () {
    var uG = n("#uG"), uE = n("#uE"), uP = n("#uP"), out = $("#saludResult");
    var get = function (k, i) { var el = $('[data-h="' + k + '"][data-i="' + i + '"]'); return el.tagName === "SELECT" || k === "name" ? el.value.trim() : num(el); };
    var all = [uG, uE, uP]; for (var i = 0; i < 3; i++) ["prima", "cG", "cE", "cP", "tope", "car"].forEach(function (k) { all.push(get(k, i)); });
    if (bad(all)) { out.innerHTML = "<p>" + BADMSG + "</p>"; return; }
    uG = uG === null ? 4 : uG; uE = uE === null ? 3 : uE; uP = uP === null ? 2 : uP;
    var res = [];
    for (var j = 0; j < 3; j++) {
      var pr = get("prima", j); if (pr === null) continue;
      var cop = uG * (get("cG", j) || 0) + uE * (get("cE", j) || 0) + uP * (get("cP", j) || 0), tope = get("tope", j);
      if (tope !== null && tope > 0) cop = Math.min(cop, tope);
      res.push({ name: get("name", j) || L("Oferta ", "Offer ") + (j + 1), prima: pr * 12, cop: cop, tot: pr * 12 + cop, car: get("car", j), re: get("reemb", j) });
    }
    if (res.length < 2) { out.innerHTML = "<p>" + L("Rellena al menos la prima mensual de dos ofertas.", "Enter at least the monthly premium for two offers.") + "</p>"; return; }
    res.sort(function (a, b) { return a.tot - b.tot; });
    out.innerHTML = "<p>" + L("Con tu uso previsto, la más barata al año es ", "With your expected use, the cheapest per year is ") + "<strong>" + esc(res[0].name) + "</strong> (" + f(res[0].tot) + ").</p><ul>" + res.map(function (r) {
      return "<li><strong>" + esc(r.name) + "</strong>: " + f(r.tot) + L(" al año (", " a year (") + f(r.prima) + L(" de prima + ", " premium + ") + f(r.cop) + L(" de copagos)", " co-payments)") + (r.car ? L(", carencias de " + r.car + " meses", ", " + r.car + "-month qualifying periods") : "") + (r.re === "si" ? L(", con reembolso", ", with reimbursement") : r.re === "no" ? L(", sin reembolso", ", no reimbursement") : "") + "</li>";
    }).join("") + '</ul><p class="small">' + L("El coste no incluye subidas futuras ni servicios no cubiertos.", "The cost excludes future increases and services not covered.") + "</p>";
  });

  /* Coste familiar */
  if ($("#famTool")) {
    var DEF = EN ? ["Home", "Car", "Health", "Life"] : ["Hogar", "Coche", "Salud", "Vida"];
    var PER = EN ? [["12", "Monthly"], ["4", "Quarterly"], ["2", "Every six months"], ["1", "Annually"]] : [["12", "Mensual"], ["4", "Trimestral"], ["2", "Semestral"], ["1", "Anual"]];
    var addRow = function (name) {
      var tr = document.createElement("tr");
      tr.innerHTML = '<td><input class="fn" aria-label="' + L("Seguro", "Policy") + '" value="' + esc(name || "") + '"></td><td><input class="fa" inputmode="decimal" aria-label="' + L("Importe", "Amount") + '"></td><td><select class="fp" aria-label="' + L("Periodicidad", "Frequency") + '">' + PER.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === "1" ? " selected" : "") + ">" + p[1] + "</option>"; }).join("") + '</select></td><td><button type="button" class="btn secondary btn-sm fdel" aria-label="' + L("Quitar", "Remove") + '">×</button></td>';
      $("#famRows").appendChild(tr);
      tr.querySelectorAll("input,select").forEach(function (e) { e.addEventListener("input", calcF); e.addEventListener("change", calcF); });
      tr.querySelector(".fdel").addEventListener("click", function () { tr.remove(); calcF(); });
    };
    var calcF = function () {
      var rows = $$("#famRows tr"), items = [], wrong = false;
      rows.forEach(function (tr) { var a = num(tr.querySelector(".fa")); if (a === null) return; if (Number.isNaN(a) || a < 0) { wrong = true; return; } items.push({ n: tr.querySelector(".fn").value.trim() || L("Seguro", "Policy"), y: a * Number(tr.querySelector(".fp").value) }); });
      var ing = n("#famIng"), out = $("#famResult");
      if (wrong || (ing !== null && (Number.isNaN(ing) || ing < 0))) { out.innerHTML = "<p>" + BADMSG + "</p>"; return; }
      if (!items.length) { out.innerHTML = "<p>" + L("Escribe el importe de cada seguro.", "Enter the amount of each policy.") + "</p>"; return; }
      var tot = items.reduce(function (s, x) { return s + x.y; }, 0); items.sort(function (a, b) { return b.y - a.y; });
      out.innerHTML = "<p>" + L("Gasto total en seguros: ", "Total insurance spend: ") + "<strong>" + f(tot) + L(" al año", " a year") + "</strong> (" + f(tot / 12) + L(" al mes", " a month") + ")" + (ing ? L(", el ", ", ") + (tot / ing * 100).toFixed(1).replace(".", EN ? "." : ",") + L(" % de vuestros ingresos", "% of your income") : "") + ".</p><ul>" +
        items.map(function (x) { return "<li>" + esc(x.n) + ": " + f(x.y) + " (" + Math.round(x.y / tot * 100) + " %)</li>"; }).join("") + "</ul>";
    };
    DEF.forEach(addRow);
    $("#famAdd").addEventListener("click", function () { addRow(""); });
    $("#famIng").addEventListener("input", calcF);
    calcF();
  }
})();

/* Portada: vídeo animado que explica la web (escenas con tipografía, cifras, fichas y pasos) */
(function () {
  var box = document.getElementById("promo");
  if (!box) return;
  var EN = document.documentElement.lang === "en", pre = box.getAttribute("data-pre") || "";
  var L = function (es, en) { return EN ? en : es; };
  var IV = {}; try { IV = JSON.parse(box.getAttribute("data-iv") || "{}"); } catch (e) {}
  var IMG = function (k) { return pre + "assets/img/" + k + ".webp" + (IV[k] ? "?v=" + IV[k] : ""); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var words = function (h) { return h.split(/(<br>)/).map(function (p) { return p === "<br>" ? p : p.split(" ").map(function (w) { return w ? '<span class="w"><span>' + w + "</span></span>" : ""; }).join(" "); }).join(""); };
  var STATS = [[45, L("tipos de seguro explicados", "types of insurance explained")], [50, L("guías para cuando pasa algo", "guides for when something happens")], [60, L("consejos para prevenir", "prevention guides")], [14, L("herramientas gratuitas", "free tools")]];
  var CARDS = [["hogar", L("Hogar", "Home")], ["coche", L("Coche y moto", "Car and motorbike")], ["salud", L("Salud", "Health")], ["viaje", L("Viaje", "Travel")], ["mascotas", L("Mascotas", "Pets")], ["vida", L("Vida", "Life")], ["negocio", L("Negocio", "Business")], ["decesos", L("Decesos", "Funeral")]];
  var STEPS = [[L("Seguridad primero", "Safety first"), L("Ante un peligro, llama al 112", "In danger, call 112")], [L("Avisa a tu seguro", "Tell your insurer"), L("Cuanto antes, por escrito", "As soon as possible, in writing")], [L("Documenta los daños", "Record the damage"), L("Fotos, facturas y testigos", "Photos, receipts and witnesses")], [L("Reclama si no cuadra", "Complain if it is wrong"), L("Tienes derechos y plazos", "You have rights and deadlines")]];
  var CHECK = [[L("Coberturas y capitales", "Cover and limits"), L("Qué protege", "What it protects")], [L("Exclusiones", "Exclusions"), L("Qué deja fuera", "What it leaves out")], [L("Franquicia", "Excess"), L("Qué pagas tú", "What you pay")], [L("Renovación", "Renewal"), L("Cómo salir a tiempo", "How to leave in time")]];
  var logo = '<span class="pm-logo">prevenir<i>.si</i></span>';
  box.innerHTML =
    '<div class="pm-stage" role="group" aria-label="' + L("Animación: qué ofrece prevenir.si", "Animation: what prevenir.si offers") + '">' +
    '<div class="pm-bg"><i class="pm-b1"></i><i class="pm-b2"></i></div>' +
    '<section class="pm-sc" data-d="4.2"><div class="pm-c">' + logo + '<h2 class="pm-h">' + words(L("Seguros,<br>con las cosas <em>claras.</em>", "Insurance,<br>made <em>clear.</em>")) + "</h2></div></section>" +
    '<section class="pm-sc" data-d="3.6"><div class="pm-c"><h2 class="pm-h">' + words(L("¿Sabes qué<br>cubre tu <em>seguro?</em>", "Do you know<br>what your <em>policy</em><br>covers?")) + "</h2></div></section>" +
    '<section class="pm-sc" data-d="6.4" id="pmStats"><div class="pm-c"><span class="pm-tag">' + L("Todo explicado, gratis", "All explained, for free") + '</span><div class="pm-num" id="pmNum">0</div><p class="pm-sub" id="pmLab"></p><div class="pm-dash" id="pmDash">' + STATS.map(function () { return "<i></i>"; }).join("") + "</div></div></section>" +
    '<section class="pm-sc" data-d="8.4" id="pmCards"><div class="pm-c pm-top"><span class="pm-tag">' + L("Qué cubre · Qué deja fuera", "What it covers · What it leaves out") + '</span><div class="pm-deck" id="pmDeck">' +
      CARDS.map(function (c) { return '<figure class="pm-card"><img src="' + IMG(c[0]) + '" alt="" loading="lazy" width="1200" height="600"><figcaption><small>' + L("Seguro de", "Insurance") + "</small>" + esc(c[1]) + "</figcaption></figure>"; }).join("") +
    "</div></div></section>" +
    '<section class="pm-sc" data-d="7.6" id="pmSteps"><div class="pm-c pm-left"><span class="pm-tag">' + L("Si pasa algo", "If something happens") + '</span><div class="pm-step"><span id="pmStepN"></span><small> / 04</small></div><div class="pm-stepname" id="pmStepT"></div><div class="pm-stepsub" id="pmStepS"></div><div class="pm-dash" id="pmSDash">' + STEPS.map(function () { return "<i></i>"; }).join("") + "</div></div></section>" +
    '<section class="pm-sc" data-d="6.2" id="pmCheck"><div class="pm-c pm-left"><span class="pm-tag">' + L("Antes de firmar", "Before you sign") + '</span><h2 class="pm-h pm-hs">' + words(L("No te quedes<br>solo con el <em>precio.</em>", "Look beyond<br>the <em>price.</em>")) + '</h2><ul class="pm-list">' +
      CHECK.map(function (c) { return "<li><span>" + esc(c[0]) + "</span><b>" + esc(c[1]) + "</b></li>"; }).join("") + "</ul></div></section>" +
    '<section class="pm-sc" data-d="6"><div class="pm-c">' + logo + '<h2 class="pm-h">' + words(L("Información clara.<br><em>Sin vender seguros.</em>", "Clear information.<br><em>No sales pitch.</em>")) + '</h2><a class="pm-cta" href="' + pre + L("seguros/", "en/insurance/") + '">' + L("Explorar seguros →", "Explore insurance →") + '</a><p class="pm-note">' + L("Gratis · Sin registro · Castellano e inglés", "Free · No sign-up · English and Spanish") + "</p></div></section>" +
    '<div class="pm-bar" id="pmBar"></div><div class="pm-ctrl"><button type="button" id="pmPP">' + L("Pausa", "Pause") + '</button><button type="button" id="pmRe">' + L("Repetir", "Replay") + "</button></div></div>";
  var scenes = [].slice.call(box.querySelectorAll(".pm-sc")), D = scenes.map(function (s) { return +s.getAttribute("data-d"); });
  var starts = [], tot = 0; D.forEach(function (d) { starts.push(tot); tot += d; });
  var cur = -1, t = 0, last = 0, playing = false, userPaused = false, raf;
  var num = box.querySelector("#pmNum"), lab = box.querySelector("#pmLab"), dash = box.querySelectorAll("#pmDash i");
  var cards = box.querySelectorAll(".pm-card"), stN = box.querySelector("#pmStepN"), stT = box.querySelector("#pmStepT"), stS = box.querySelector("#pmStepS"), sdash = box.querySelectorAll("#pmSDash i");
  var lis = box.querySelectorAll(".pm-list li"), bar = box.querySelector("#pmBar"), pp = box.querySelector("#pmPP");
  function scene(k, lt) {
    var id = scenes[k].id;
    if (id === "pmStats") {
      var per = D[k] / STATS.length, i = Math.min(STATS.length - 1, Math.floor(lt / per)), f = Math.min(1, (lt - i * per) / (per * 0.55));
      num.textContent = Math.round(STATS[i][0] * (1 - Math.pow(1 - f, 3)));
      if (lab.getAttribute("data-i") != i) { lab.setAttribute("data-i", i); lab.textContent = STATS[i][1]; }
      dash.forEach(function (d, j) { d.classList.toggle("on", j === i); });
    } else if (id === "pmCards") {
      var n = cards.length, p = lt / (D[k] / n), c = Math.floor(p) % n;
      cards.forEach(function (el, j) { var o = (j - c + n) % n; el.setAttribute("data-o", o === n - 1 ? "out" : o > 2 ? "x" : o); });
    } else if (id === "pmSteps") {
      var s = Math.min(STEPS.length - 1, Math.floor(lt / (D[k] / STEPS.length)));
      if (stN.textContent !== "0" + (s + 1)) { stN.textContent = "0" + (s + 1); stT.textContent = STEPS[s][0]; stS.textContent = STEPS[s][1]; stT.classList.remove("in"); void stT.offsetWidth; stT.classList.add("in"); }
      sdash.forEach(function (d, j) { d.classList.toggle("on", j <= s); });
    } else if (id === "pmCheck") {
      lis.forEach(function (li, j) { li.classList.toggle("on", lt > 0.9 + j * 0.8); });
    }
  }
  function render() {
    if (t < 0.05) stN.textContent = "";
    var k = 0; while (k < scenes.length - 1 && t >= starts[k + 1]) k++;
    if (k !== cur) { scenes.forEach(function (s, j) { s.classList.toggle("on", j === k); }); cur = k; }
    scene(k, t - starts[k]);
    bar.style.width = (100 * t / tot) + "%";
  }
  function loop(now) {
    if (!playing) return;
    t += Math.min(0.1, (now - last) / 1000); last = now;
    if (t >= tot + 1.5) { t = 0; cur = -1; }
    render(); raf = requestAnimationFrame(loop);
  }
  function play() { if (playing) return; playing = true; pp.textContent = L("Pausa", "Pause"); last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { playing = false; cancelAnimationFrame(raf); pp.textContent = L("Seguir", "Play"); }
  pp.addEventListener("click", function () { if (playing) { stop(); userPaused = true; } else { userPaused = false; play(); } });
  box.querySelector("#pmRe").addEventListener("click", function () { t = 0; cur = -1; render(); userPaused = false; play(); });
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) { t = starts[scenes.length - 1] + 2; render(); stop(); userPaused = true; return; }
  render(); stop();
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !userPaused) play(); else if (!e.isIntersecting && playing) stop(); }); }, { threshold: 0.35 }).observe(box);
  else play();
})();

/* Junto a cada importe, lo que la herramienta ha entendido; aviso si el formato es ambiguo. */
(function () {
  var EN = PSNum.EN;
  var upd = function (el) {
    if (!el.matches || !el.matches('input[inputmode="decimal"],input[inputmode="numeric"]')) return;
    var tip = el.nextElementSibling && el.nextElementSibling.classList.contains("num-read") ? el.nextElementSibling : null;
    var v = PSNum.parse(el.value);
    if (v === null || (/^\d+$/.test(el.value.trim()) && Number(el.value) < 1000)) { if (tip) tip.textContent = ""; el.removeAttribute("aria-invalid"); return; }
    if (!tip) { tip = document.createElement("span"); tip.className = "num-read"; tip.setAttribute("aria-live", "polite"); el.insertAdjacentElement("afterend", tip); }
    if (Number.isNaN(v)) { tip.textContent = EN ? "Format not recognised. Write 1,500 or 1500.50" : "Formato no reconocido. Escribe 1.500 o 1.500,50"; tip.classList.add("bad"); el.setAttribute("aria-invalid", "true"); }
    else { tip.textContent = (EN ? "Read as " : "Leído: ") + PSNum.show(v); tip.classList.remove("bad"); el.removeAttribute("aria-invalid"); }
  };
  document.addEventListener("input", function (e) { upd(e.target); });
  document.addEventListener("change", function (e) { upd(e.target); });
})();

/* Campos dentro de tablas: nombre accesible a partir de la fila y la columna (p. ej. «Prima mensual (€) · Oferta 2»). */
(function () {
  var name = function (el) {
    if (el.getAttribute("aria-label") || el.closest("label") || (el.id && document.querySelector('label[for="' + el.id + '"]'))) return;
    var td = el.closest("td,th"), tr = el.closest("tr"), table = el.closest("table");
    if (!td || !tr || !table) return;
    var row = tr.querySelector('th[scope="row"]'), idx = Array.prototype.indexOf.call(tr.children, td);
    var head = table.tHead && table.tHead.rows[0] && table.tHead.rows[0].children[idx];
    var parts = [row && row.textContent.trim(), head && head.textContent.trim()].filter(Boolean);
    if (!parts.length && el.placeholder) parts.push(el.placeholder);
    if (parts.length) el.setAttribute("aria-label", parts.join(" · "));
  };
  var all = function (root) { Array.prototype.forEach.call((root || document).querySelectorAll("table input, table select, table textarea"), name); };
  all();
  new MutationObserver(function (ms) { ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) all(n.parentNode || n); }); }); }).observe(document.body, { childList: true, subtree: true });
})();
