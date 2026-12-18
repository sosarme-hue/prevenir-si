---
title: Calculadora del capital de un seguro de vida
short: Capital de vida
desc: Calcula de forma orientativa qué capital de seguro de vida necesitaría tu familia: deudas, años de ingresos que quieres cubrir, estudios de los hijos, ahorros y seguros que ya tienes.
orden: 6
rel: seguros/vida, seguros/incapacidad-permanente, guias/seguros-duplicados, guias/seguros-a-lo-largo-de-la-vida
---
Esta calculadora te ayuda a **poner cifras** a una pregunta difícil: si faltaras mañana, ¿cuánto dinero necesitaría tu familia? Es una estimación: no tiene en cuenta impuestos, inflación ni prestaciones públicas como la pensión de viudedad u orfandad.

<div class="tool" id="calcVida">
<h3>1. Lo que habría que pagar</h3>
<div class="fields3"><label>Hipoteca pendiente (€)<input id="vHip" inputmode="decimal" placeholder="0"></label><label>Otras deudas (€)<input id="vDeu" inputmode="decimal" placeholder="0"></label><label>Gastos finales y trámites (€)<input id="vFin" inputmode="decimal" placeholder="0"></label></div>
<h3>2. Los ingresos que quieres sustituir</h3>
<div class="fields3"><label>Ingresos anuales que aportas a casa (€)<input id="vIng" inputmode="decimal" placeholder="0"></label><label>Porcentaje que necesitaría tu familia (%)<input id="vPct" inputmode="decimal" placeholder="70"></label><label>Durante cuántos años<input id="vAnos" inputmode="decimal" placeholder="10"></label></div>
<div class="fields3"><label>Estudios de los hijos (€)<input id="vEst" inputmode="decimal" placeholder="0"></label></div>
<h3>3. Lo que ya tienes</h3>
<div class="fields3"><label>Ahorros e inversiones disponibles (€)<input id="vAho" inputmode="decimal" placeholder="0"></label><label>Seguros de vida que ya tienes (€)<input id="vSeg" inputmode="decimal" placeholder="0"></label></div>
<div class="result" id="vidaResult" role="status" aria-live="polite"></div>
</div>

## Cómo usar el resultado

- **Incluye todos tus seguros de vida:** el de la hipoteca, el de la empresa por convenio, el de tarjetas o préstamos. Muchas personas ya tienen más capital del que creen ([seguros duplicados](/guias/seguros-duplicados/)).
- **Ten en cuenta las prestaciones públicas:** la pensión de viudedad u orfandad puede cubrir parte de los ingresos. Consulta a la Seguridad Social.
- **Si el capital de la hipoteca ya lo cubre un seguro** cuyo beneficiario es el banco, no lo sumes dos veces.
- **Revísalo** cuando cambie tu familia, tu hipoteca o tus ingresos.
