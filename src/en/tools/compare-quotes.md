---
title: Compare two insurance quotes
short: Compare quotes
desc: A tool for comparing two insurance offers you already have: annual cost, excess and a list of cover and conditions to check point by point.
orden: 1
es: herramientas/comparar-presupuestos
rel: en/guides/how-to-read-a-policy, en/guides/questions-before-buying, en/guides/before-you-renew, en/tools/letter-templates
---
Enter the details of two offers you already have. The tool **organises your data**: it does not fetch quotes, check policies or pick a winner.

<div id="cmp">
<div class="tool"><label>Currency<select id="currency"><option value="€">Euros (EUR)</option><option value="MXN">Mexican pesos (MXN)</option><option value="CLP">Chilean pesos (CLP)</option><option value="ARS">Argentine pesos (ARS)</option><option value="COP">Colombian pesos (COP)</option><option value="PEN">Peruvian soles (PEN)</option><option value="USD">US dollars (USD)</option></select></label></div>
<div class="form-grid">
<section class="quote"><h3>Quote A</h3><label>Label (no personal data)<input id="name-a" maxlength="40" placeholder="e.g. Option A" autocomplete="off"></label><div class="fields"><label>Premium amount<input id="amount-a" inputmode="decimal" placeholder="0"></label><label>Frequency<select id="period-a"><option value="1">Annual</option><option value="2">Every 6 months</option><option value="4">Quarterly</option><option value="12">Monthly</option></select></label></div><div class="fields"><label>Extra charges in the year<input id="fees-a" inputmode="decimal" placeholder="0"></label><label>Excess<input id="ded-a" inputmode="decimal" placeholder="0"></label></div><label>Notes<textarea id="notes-a" maxlength="1000" placeholder="Differences you should confirm in writing."></textarea></label></section>
<section class="quote"><h3>Quote B</h3><label>Label (no personal data)<input id="name-b" maxlength="40" placeholder="e.g. Option B" autocomplete="off"></label><div class="fields"><label>Premium amount<input id="amount-b" inputmode="decimal" placeholder="0"></label><label>Frequency<select id="period-b"><option value="1">Annual</option><option value="2">Every 6 months</option><option value="4">Quarterly</option><option value="12">Monthly</option></select></label></div><div class="fields"><label>Extra charges in the year<input id="fees-b" inputmode="decimal" placeholder="0"></label><label>Excess<input id="ded-b" inputmode="decimal" placeholder="0"></label></div><label>Notes<textarea id="notes-b" maxlength="1000" placeholder="Differences you should confirm in writing."></textarea></label></section>
</div>
<div class="compare-output" id="costResult" role="status" aria-live="polite"></div>
<div class="tool"><h3>Point by point</h3><p class="small">For each offer, mark whether the point is included, not included or you don't know. We will flag the differences.</p>
<div class="tablewrap"><table><thead><tr><th>Point</th><th>A</th><th>B</th></tr></thead><tbody>
<tr data-cmp-row><th>Same main cover</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
<tr data-cmp-row><th>Sums insured or limits sufficient</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
<tr data-cmp-row><th>No significant sub-limits</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
<tr data-cmp-row><th>Acceptable exclusions</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
<tr data-cmp-row><th>No waiting periods, or acceptable ones</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
<tr data-cmp-row><th>24-hour assistance</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
<tr data-cmp-row><th>Free choice (repairer, doctor, lawyer)</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
<tr data-cmp-row><th>Insurer checked with the DGSFP</th><td><select aria-label="A"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td><td><select aria-label="B"><option value="">—</option><option>Yes</option><option>No</option><option>Don't know</option></select></td></tr>
</tbody></table></div><p id="cmpDiff" role="status" aria-live="polite" style="font-weight:600"></p></div>
<div class="btn-row"><button class="btn secondary" id="resetQuotes" type="button">Clear</button><button class="btn secondary" type="button" data-print>Print or save as PDF</button></div>
</div>

::: clave
**Remember.** Use the same currency and equivalent items. The calculation adds up the year's premiums and any extra charges you enter; it does not include excesses, co-payments or claim payments. The price difference does not tell you which offer protects you better.
:::

## What else to compare

| Item | What to compare | Useful question |
|---|---|---|
| Cover | Risks included, territory, people or property protected | Does it cover the same situation in both offers? |
| Sums insured and limits | Amount per claim, person, service and year | Are there sub-limits that change the protection? |
| Excess | Amount, percentage and when it applies | How much could I end up paying myself? |
| Exclusions and waiting periods | What is not covered and when cover starts | From when, and in which cases, am I protected? |
| Renewal | How the premium changes, who can refuse renewal | What will happen next year? |
