---
title: Health insurance comparison
short: Compare health insurance
desc: Compare up to three health insurance offers by their real annual cost: premium, co-payments based on your expected use, qualifying periods and whether they reimburse care outside the network.
orden: 12
es: herramientas/comparador-seguros-de-salud
rel: en/insurance/health-insurance, en/guides/age-and-health-insurance, en/guides/pre-existing-conditions, en/tools/compare-quotes
---
The premium is not everything: with co-payments, a cheap policy can turn out expensive if you see the doctor often. Enter the details of the offers you have and how many times a year you expect to use each service.

<div class="tool" id="saludTool">
<h3>Your expected use per year</h3>
<div class="fields3"><label>GP or paediatrician visits<input id="uG" inputmode="decimal" placeholder="4"></label><label>Specialist visits<input id="uE" inputmode="decimal" placeholder="3"></label><label>Tests (blood tests, X-rays…)<input id="uP" inputmode="decimal" placeholder="2"></label></div>
<div class="tablewrap"><table class="healthtable"><thead><tr><td></td><th>Offer 1</th><th>Offer 2</th><th>Offer 3</th></tr></thead><tbody>
<tr><th scope="row">Name</th><td><input data-h="name" data-i="0" placeholder="Offer 1"></td><td><input data-h="name" data-i="1" placeholder="Offer 2"></td><td><input data-h="name" data-i="2" placeholder="Offer 3"></td></tr>
<tr><th scope="row">Monthly premium (€)</th><td><input data-h="prima" data-i="0" inputmode="decimal"></td><td><input data-h="prima" data-i="1" inputmode="decimal"></td><td><input data-h="prima" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">GP co-payment (€)</th><td><input data-h="cG" data-i="0" inputmode="decimal"></td><td><input data-h="cG" data-i="1" inputmode="decimal"></td><td><input data-h="cG" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Specialist co-payment (€)</th><td><input data-h="cE" data-i="0" inputmode="decimal"></td><td><input data-h="cE" data-i="1" inputmode="decimal"></td><td><input data-h="cE" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Tests co-payment (€)</th><td><input data-h="cP" data-i="0" inputmode="decimal"></td><td><input data-h="cP" data-i="1" inputmode="decimal"></td><td><input data-h="cP" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Annual co-payment cap (€)</th><td><input data-h="tope" data-i="0" inputmode="decimal"></td><td><input data-h="tope" data-i="1" inputmode="decimal"></td><td><input data-h="tope" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Qualifying periods (months)</th><td><input data-h="car" data-i="0" inputmode="decimal"></td><td><input data-h="car" data-i="1" inputmode="decimal"></td><td><input data-h="car" data-i="2" inputmode="decimal"></td></tr>
<tr><th scope="row">Reimbursement outside the network?</th><td><select data-h="reemb" data-i="0"><option value="">—</option><option value="si">Yes</option><option value="no">No</option></select></td><td><select data-h="reemb" data-i="1"><option value="">—</option><option value="si">Yes</option><option value="no">No</option></select></td><td><select data-h="reemb" data-i="2"><option value="">—</option><option value="si">Yes</option><option value="no">No</option></select></td></tr>
</tbody></table></div>
<div class="result" id="saludResult" role="status" aria-live="polite"></div>
</div>

## What the number does not tell you

- **Provider network:** check that the hospitals and specialists you want are included, near home.
- **Exclusions and previous conditions:** read what each policy does not cover ([pre-existing conditions](/en/guides/pre-existing-conditions/)).
- **Age increases:** ask for the table of premiums by age ([premium increase simulator](/en/tools/premium-increase-simulator/)).
- **Hospital stays, childbirth and prostheses:** qualifying periods are usually longer for these services.
