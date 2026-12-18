---
title: Life insurance cover calculator
short: Life cover
desc: Work out roughly how much life cover your family would need: debts, years of income to replace, children's education, savings and policies you already have.
orden: 6
es: herramientas/capital-seguro-de-vida
rel: en/insurance/life-insurance, en/insurance/permanent-disability-insurance, en/guides/duplicate-insurance, en/guides/insurance-through-life
---
This calculator helps you **put numbers** on a hard question: if you died tomorrow, how much money would your family need? It is an estimate: it does not account for tax, inflation or public benefits such as widow's or orphan's pensions.

<div class="tool" id="calcVida">
<h3>1. What would need paying</h3>
<div class="fields3"><label>Outstanding mortgage (€)<input id="vHip" inputmode="decimal" placeholder="0"></label><label>Other debts (€)<input id="vDeu" inputmode="decimal" placeholder="0"></label><label>Funeral and paperwork costs (€)<input id="vFin" inputmode="decimal" placeholder="0"></label></div>
<h3>2. The income you want to replace</h3>
<div class="fields3"><label>Annual income you bring home (€)<input id="vIng" inputmode="decimal" placeholder="0"></label><label>Share your family would need (%)<input id="vPct" inputmode="decimal" placeholder="70"></label><label>For how many years<input id="vAnos" inputmode="decimal" placeholder="10"></label></div>
<div class="fields3"><label>Children's education (€)<input id="vEst" inputmode="decimal" placeholder="0"></label></div>
<h3>3. What you already have</h3>
<div class="fields3"><label>Available savings and investments (€)<input id="vAho" inputmode="decimal" placeholder="0"></label><label>Life cover you already have (€)<input id="vSeg" inputmode="decimal" placeholder="0"></label></div>
<div class="result" id="vidaResult" role="status" aria-live="polite"></div>
</div>

## How to use the result

- **Include all your life cover:** mortgage life insurance, employer cover under a collective agreement, cover from cards or loans. Many people already have more than they think ([duplicate insurance](/en/guides/duplicate-insurance/)).
- **Consider public benefits:** a widow's or orphan's pension may replace part of the income. Ask Spanish Social Security.
- **If your mortgage is already covered by a policy** with the bank as beneficiary, do not count it twice.
- **Review it** when your family, mortgage or income changes.
