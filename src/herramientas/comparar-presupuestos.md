---
title: Comparar dos presupuestos de seguro
short: Comparar presupuestos
desc: Herramienta para comparar dos ofertas de seguro que ya tengas: coste anual, franquicia y una lista de coberturas y condiciones para contrastar punto por punto.
orden: 1
rel: guias/como-leer-una-poliza, guias/preguntas-antes-de-contratar, guias/antes-de-renovar, herramientas/modelos-de-carta
---
Introduce los datos de dos ofertas que ya tengas. La herramienta **ordena tus datos**: no obtiene cotizaciones, no comprueba pólizas y no elige una ganadora.

<div id="cmp">
<div class="tool"><label>Moneda<select id="currency"><option value="€">Euros (EUR)</option><option value="MXN">Pesos mexicanos (MXN)</option><option value="CLP">Pesos chilenos (CLP)</option><option value="ARS">Pesos argentinos (ARS)</option><option value="COP">Pesos colombianos (COP)</option><option value="PEN">Soles (PEN)</option><option value="USD">Dólares (USD)</option></select></label></div>
<div class="form-grid">
<section class="quote"><h3>Presupuesto A</h3><label>Etiqueta (sin datos personales)<input id="name-a" maxlength="40" placeholder="Ej.: Opción A" autocomplete="off"></label><div class="fields"><label>Importe de la cuota<input id="amount-a" inputmode="decimal" placeholder="0"></label><label>Periodicidad<select id="period-a"><option value="1">Anual</option><option value="2">Semestral</option><option value="4">Trimestral</option><option value="12">Mensual</option></select></label></div><div class="fields"><label>Cargos extra del año<input id="fees-a" inputmode="decimal" placeholder="0"></label><label>Franquicia<input id="ded-a" inputmode="decimal" placeholder="0"></label></div><label>Notas<textarea id="notes-a" maxlength="1000" placeholder="Diferencias que debes confirmar por escrito."></textarea></label></section>
<section class="quote"><h3>Presupuesto B</h3><label>Etiqueta (sin datos personales)<input id="name-b" maxlength="40" placeholder="Ej.: Opción B" autocomplete="off"></label><div class="fields"><label>Importe de la cuota<input id="amount-b" inputmode="decimal" placeholder="0"></label><label>Periodicidad<select id="period-b"><option value="1">Anual</option><option value="2">Semestral</option><option value="4">Trimestral</option><option value="12">Mensual</option></select></label></div><div class="fields"><label>Cargos extra del año<input id="fees-b" inputmode="decimal" placeholder="0"></label><label>Franquicia<input id="ded-b" inputmode="decimal" placeholder="0"></label></div><label>Notas<textarea id="notes-b" maxlength="1000" placeholder="Diferencias que debes confirmar por escrito."></textarea></label></section>
</div>
<div class="compare-output" id="costResult" role="status" aria-live="polite"></div>
<div class="tool"><h3>Punto por punto</h3><p class="small">Marca para cada oferta si el punto está incluido, no está o no lo sabes. Te avisaremos de las diferencias.</p>
<div class="tablewrap"><table><thead><tr><th>Punto</th><th>A</th><th>B</th></tr></thead><tbody>
<tr data-cmp-row><th>Coberturas principales iguales</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
<tr data-cmp-row><th>Capitales o límites suficientes</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
<tr data-cmp-row><th>Sin sublímites importantes</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
<tr data-cmp-row><th>Exclusiones aceptables</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
<tr data-cmp-row><th>Sin carencias o aceptables</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
<tr data-cmp-row><th>Asistencia 24 horas</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
<tr data-cmp-row><th>Libre elección (taller, médico, abogado)</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
<tr data-cmp-row><th>Entidad comprobada en la DGSFP</th><td><select aria-label="A"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td><td><select aria-label="B"><option value="">—</option><option>Sí</option><option>No</option><option>No lo sé</option></select></td></tr>
</tbody></table></div><p id="cmpDiff" role="status" aria-live="polite" style="font-weight:600"></p></div>
<div class="btn-row"><button class="btn secondary" id="resetQuotes" type="button">Limpiar</button><button class="btn secondary" type="button" data-print>Imprimir o guardar como PDF</button></div>
</div>

::: clave
**Recuerda.** Usa la misma moneda y conceptos equivalentes. El cálculo suma las cuotas del año y los cargos extra que introduzcas; no incluye franquicias, copagos ni pagos por siniestros. La diferencia de precio no dice qué oferta protege mejor.
:::

## Qué más contrastar

| Concepto | Qué comparar | Pregunta útil |
|---|---|---|
| Cobertura | Riesgos incluidos, territorio, personas o bienes protegidos | ¿Cubre el mismo supuesto en las dos ofertas? |
| Capitales y límites | Importe por siniestro, persona, servicio y año | ¿Hay sublímites que cambian la protección? |
| Franquicia | Importe, porcentaje y cuándo se aplica | ¿Cuánto podría quedar a mi cargo? |
| Exclusiones y carencias | Lo que no se cubre y desde cuándo hay cobertura | ¿Desde cuándo y en qué casos estoy protegido? |
| Renovación | Cómo evoluciona la prima, quién puede no renovar | ¿Qué pasará el año que viene? |
