---
title: Modelos de carta
desc: Genera una carta para no renovar un seguro (oposición a la prórroga), para comunicar un siniestro o para reclamar al servicio de atención al cliente de la aseguradora. Lista para copiar o imprimir.
orden: 5
rel: derechos/dar-de-baja-un-seguro, derechos/reclamar-a-la-aseguradora, siniestros, herramientas/calendario-de-renovaciones
---
Rellena los campos y la carta se completa sola. **No se envía ni se guarda nada**: cópiala o imprímela y envíala tú por un medio que deje constancia (burofax, carta certificada, correo electrónico o área de clientes de la aseguradora).

<div class="tool" id="cartas">
<label>Tipo de carta<select id="tipo"><option value="baja">No renovar un seguro (oposición a la prórroga)</option><option value="siniestro">Comunicar un siniestro</option><option value="reclamacion">Reclamar al servicio de atención al cliente</option></select></label>
<div class="fields"><label>Nombre y apellidos<input id="nombre" autocomplete="off"></label><label>DNI o NIE<input id="dni" autocomplete="off"></label><label>Localidad<input id="lugar" autocomplete="off"></label><label>Aseguradora<input id="entidad" autocomplete="off"></label><label>Número de póliza<input id="poliza" autocomplete="off"></label><label id="fVencL">Fecha<input id="venc" type="date"></label></div>
<label id="fExp">Referencia del siniestro o expediente<input id="exp" autocomplete="off"></label>
<label id="fHechosL">Hechos<textarea id="hechos" maxlength="2000"></textarea></label>
<label id="fPideL">Petición<textarea id="pide" maxlength="2000"></textarea></label>
<h3>Tu carta</h3>
<div class="letter" id="carta" aria-live="polite"></div>
<div class="btn-row"><button class="btn btn-sm" type="button" id="copiar">Copiar la carta</button><button class="btn secondary btn-sm" type="button" id="imprimir">Imprimir</button></div>
</div>

::: alerta
**Importante.** Estas cartas son modelos generales. Revisa que los datos sean correctos y adáptalas a tu caso. Para no renovar, la carta debe llegar **al menos un mes antes** del vencimiento.
:::
