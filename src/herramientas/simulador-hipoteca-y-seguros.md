---
title: Simulador de hipoteca con seguros vinculados
short: Hipoteca y seguros
desc: Compara el coste total de una hipoteca con los seguros del banco y bonificación del tipo de interés frente a la misma hipoteca sin bonificar y con seguros de otra aseguradora.
orden: 9
rel: guias/hipoteca-elegir-y-cambiar-seguros, derechos/hipoteca-y-seguros-vinculados, seguros/hogar, seguros/vida
---
Los bancos suelen rebajar el tipo de interés si contratas sus seguros. Esta herramienta compara las dos opciones **sumando cuotas y primas**, para que veas si la bonificación compensa lo que pagas de más en seguros.

<div class="tool" id="hipTool">
<div class="fields3"><label>Importe del préstamo (€)<input id="hCap" inputmode="decimal" placeholder="150000"></label><label>Plazo (años)<input id="hAnos" inputmode="decimal" placeholder="25"></label><label>Años que quieres comparar<input id="hHor" inputmode="decimal" placeholder="25"></label></div>
<h3>Con los seguros del banco (bonificada)</h3>
<div class="fields"><label>Tipo de interés bonificado (%)<input id="hTb" inputmode="decimal" placeholder="2,5"></label><label>Coste anual de los seguros del banco (€)<input id="hSb" inputmode="decimal" placeholder="900"></label></div>
<h3>Sin bonificación (seguros por tu cuenta)</h3>
<div class="fields"><label>Tipo de interés sin bonificar (%)<input id="hTs" inputmode="decimal" placeholder="3,2"></label><label>Coste anual de tus seguros (€)<input id="hSs" inputmode="decimal" placeholder="400"></label></div>
<div class="result" id="hipResult" role="status" aria-live="polite"></div>
</div>

## Qué tener en cuenta

- **El seguro de daños de la vivienda es obligatorio** en las dos opciones: inclúyelo en ambos costes.
- **Las primas suelen subir con los años,** sobre todo en vida. Usa una media o pide al banco la evolución prevista.
- **Si el banco exige un seguro** como condición del préstamo, debe aceptar uno equivalente de otra aseguradora sin empeorar el préstamo. Consulta [seguros con hipoteca](/guias/hipoteca-elegir-y-cambiar-seguros/).
- **El cálculo usa el sistema francés** con tipo fijo. En hipotecas variables o mixtas, el resultado es solo una aproximación.
