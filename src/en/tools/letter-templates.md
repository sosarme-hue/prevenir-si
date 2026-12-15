---
title: Letter templates
desc: Generate a letter in Spanish to stop a policy renewing, to report a loss or to complain to your insurer's customer service department. Ready to copy or print.
orden: 5
es: herramientas/modelos-de-carta
rel: en/rights/cancelling-a-policy, en/rights/complaining-to-your-insurer, en/claims, en/tools/renewal-calendar
---
Fill in the fields and the letter completes itself. The letter is generated **in Spanish**, the language your insurer will process fastest. **Nothing is sent or saved**: copy or print it and send it yourself by a method that leaves a record (burofax, registered letter, email or the insurer's customer area).

<div class="tool" id="cartas">
<label>Type of letter<select id="tipo"><option value="baja">Stop a policy renewing</option><option value="siniestro">Report a loss</option><option value="reclamacion">Complain to customer service</option></select></label>
<div class="fields"><label>Full name<input id="nombre" autocomplete="off"></label><label>DNI, NIE or passport number<input id="dni" autocomplete="off"></label><label>Town or city<input id="lugar" autocomplete="off"></label><label>Insurer<input id="entidad" autocomplete="off"></label><label>Policy number<input id="poliza" autocomplete="off"></label><label id="fVencL">Date<input id="venc" type="date"></label></div>
<label id="fExp">Claim or reference number<input id="exp" autocomplete="off"></label>
<label id="fHechosL">What happened<textarea id="hechos" maxlength="2000"></textarea></label>
<label id="fPideL">What you are asking for<textarea id="pide" maxlength="2000"></textarea></label>
<h3>Your letter</h3>
<div class="letter" id="carta" aria-live="polite"></div>
<div class="btn-row"><button class="btn btn-sm" type="button" id="copiar">Copy the letter</button><button class="btn secondary btn-sm" type="button" id="imprimir">Print</button></div>
</div>

::: alerta
**Important.** These letters are general templates. Check that the details are correct and adapt them to your case. To stop renewal, the letter must arrive **at least one month before** the expiry date. Write the facts and your request in Spanish if you can; if not, write them in simple English and the insurer should still process them.
:::
