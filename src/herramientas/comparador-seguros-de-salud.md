---
title: Comparador de seguros de salud
short: Comparar seguros de salud
desc: Compara hasta tres seguros de salud por su coste anual real: prima, copagos según el uso que prevés, carencias y si permiten reembolso fuera del cuadro médico.
orden: 12
rel: seguros/salud, guias/exclusion-por-edad-seguro-medico, guias/enfermedades-preexistentes, herramientas/comparar-presupuestos
---
La prima no lo es todo: con copagos, un seguro barato puede salir caro si vas mucho al médico. Escribe los datos de las ofertas que tengas y cuántas veces prevés usar cada servicio al año.

<div class="tool" id="saludTool">
<h3>Tu uso previsto al año</h3>
<div class="fields3"><label>Consultas de medicina general o pediatría<input id="uG" inputmode="decimal" placeholder="4"></label><label>Consultas de especialista<input id="uE" inputmode="decimal" placeholder="3"></label><label>Pruebas (análisis, radiografías…)<input id="uP" inputmode="decimal" placeholder="2"></label></div>
<div class="tablewrap"><table class="healthtable"><thead><tr><th></th><th>Oferta 1</th><th>Oferta 2</th><th>Oferta 3</th></tr></thead><tbody>
<tr><th scope="row">Nombre</th><td><input data-h="name" data-i="0" placeholder="Oferta 1"></td><td><input data-h="name" data-i="1" placeholder="Oferta 2"></td><td><input data-h="name" data-i="2" placeholder="Oferta 3"></td></tr>
<tr><th scope="row">Prima mensual (€)</th><td><input data-h="prima" data-i="0" inputmode="decimal"></td><td><input data-h="prima" data-i="1" inputmode="decimal"></td><td><input data-h="prima" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Copago medicina general (€)</th><td><input data-h="cG" data-i="0" inputmode="decimal"></td><td><input data-h="cG" data-i="1" inputmode="decimal"></td><td><input data-h="cG" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Copago especialista (€)</th><td><input data-h="cE" data-i="0" inputmode="decimal"></td><td><input data-h="cE" data-i="1" inputmode="decimal"></td><td><input data-h="cE" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Copago pruebas (€)</th><td><input data-h="cP" data-i="0" inputmode="decimal"></td><td><input data-h="cP" data-i="1" inputmode="decimal"></td><td><input data-h="cP" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Tope anual de copagos (€)</th><td><input data-h="tope" data-i="0" inputmode="decimal"></td><td><input data-h="tope" data-i="1" inputmode="decimal"></td><td><input data-h="tope" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Carencias (meses)</th><td><input data-h="car" data-i="0" inputmode="decimal"></td><td><input data-h="car" data-i="1" inputmode="decimal"></td><td><input data-h="car" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">¿Reembolso fuera del cuadro?</th><td><select data-h="reemb" data-i="0"><option value="">—</option><option value="si">Sí</option><option value="no">No</option></select></td><td><select data-h="reemb" data-i="1"><option value="">—</option><option value="si">Sí</option><option value="no">No</option></select></td><td><select data-h="reemb" data-i="2"><option value="">—</option><option value="si">Sí</option><option value="no">No</option></select></td></tr>
</tbody></table></div>
<div class="result" id="saludResult" role="status" aria-live="polite"></div>
</div>

## Lo que el número no dice

- **Cuadro médico:** comprueba que estén los centros y especialistas que te interesan, cerca de casa.
- **Exclusiones y enfermedades previas:** lee qué no cubre cada póliza ([enfermedades preexistentes](/guias/enfermedades-preexistentes/)).
- **Subidas por edad:** pide la tabla de primas por edad ([simulador de subida de primas](/herramientas/simulador-subida-de-primas/)).
- **Hospitalización, parto y prótesis:** las carencias suelen ser más largas en estos servicios.
