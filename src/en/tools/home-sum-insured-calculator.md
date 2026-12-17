---
title: Home sum insured calculator
short: Home calculator
desc: Estimate the cost of rebuilding your home and the value of its contents to check whether your buildings and contents sums insured are enough and avoid underinsurance.
orden: 2
es: herramientas/calculadora-del-hogar
rel: en/guides/underinsurance-and-average, en/insurance/home-insurance, en/tools/home-inventory, en/insurance/building-insurance-for-owners-associations
---
This calculator helps you **estimate** whether your home insurance sums insured are close to the real value. It does not replace a valuation or the insurer's assessment.

<div class="tool" id="calcHogar">
<h3>1. Buildings (rebuilding cost)</h3>
<div class="fields3"><label>Built area (m²)<input id="m2" inputmode="decimal" placeholder="90"></label><label>Building cost per m² (€)<input id="eurm2" inputmode="decimal" placeholder="1200"></label><label>Buildings sum insured on your policy (€)<input id="capContinente" inputmode="decimal" placeholder="0"></label></div>
<p class="small">Building costs vary a lot by area and quality. You can use the reference figures published by Spanish architects' associations or ask for a quote. It does not include the value of the land, which is not destroyed. In a flat, the policy usually includes your share of the common elements.</p>
<h3>2. Contents (what is inside)</h3>
<div class="fields3"><label>Living and dining room (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Kitchen and appliances (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Bedrooms: furniture and clothes (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Bathrooms (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Electronics and computers (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Storage room, garage, bicycles (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Jewellery and valuables (€)<input id="joyas" inputmode="decimal" placeholder="0"></label><label>Contents sum insured on your policy (€)<input id="capCont" inputmode="decimal" placeholder="0"></label></div>
<div class="result" id="hogarResult" role="status" aria-live="polite"></div>
<h3>3. Partial loss simulator</h3>
<p class="small">Work out how much the insurer might pay for a specific loss if your sum insured is lower than the real value. If you filled in sections 1 and 2, the values are copied over automatically, but you can change them.</p>
<div class="fields3"><label>What was damaged?<select id="simTipo"><option value="cont">Buildings (walls, floors, fixtures)</option><option value="contenido">Contents (furniture, appliances, clothes)</option></select></label><label>Amount of the loss (€)<input id="simDano" inputmode="decimal" placeholder="6000"></label><label>Sum insured for that item (€)<input id="simCap" inputmode="decimal" placeholder="80000"></label><label>Real value of that item (€)<input id="simValor" inputmode="decimal" placeholder="100000"></label><label>Excess (€)<input id="simFranq" inputmode="decimal" placeholder="0"></label><label>Type of cover<select id="simModo"><option value="normal">Full value (average rule applies)</option><option value="tolerancia">With a tolerance margin</option><option value="primer">First loss</option><option value="sinregla">Average rule waived</option></select></label><label id="simTolL" hidden>Tolerance margin (%)<input id="simTol" inputmode="decimal" placeholder="15"></label></div>
<div class="result" id="simResult" role="status" aria-live="polite"></div>
<div class="btn-row"><button type="button" class="btn" id="simPrint">Print or save as PDF</button></div>
</div>

## How to use the result

- If your sum insured is **well below** the estimate, ask your insurer and read about the [proportional rule](/en/guides/underinsurance-and-average/).
- If it is **well above**, you may be paying too much: you will never be paid more than the real loss.
- Check the **limits for jewellery and valuables**: they usually have their own cap and sometimes have to be declared item by item.

## Buildings and contents: two separate sums insured

- **Buildings** means the home itself: walls, roofs, floors, doors and windows, fixed water, power and gas installations, and items such as a fitted kitchen or built-in wardrobes. Its sum insured should be close to the **cost of rebuilding**, not the market price of the flat, because the land is not destroyed.
- **Contents** means what you would take with you if you moved: furniture, appliances, clothes, electronics and personal belongings. Its sum insured should be close to the **cost of buying it all again**.
- The average rule is applied to each item **separately**. You can have your buildings well insured and your contents underinsured, or the other way round. Some policies allow **transfer of surplus**: if one item is short and the other has room to spare, the surplus covers the shortfall. Check whether yours does.

## An example of the average rule

Rebuilding your home would cost **€100,000**, but your buildings sum insured is **€80,000**. A water leak causes **€6,000** of damage.

- Your sum insured covers 80% of the real value (80,000 ÷ 100,000).
- The insurer can pay 80% of the loss: 6,000 × 0.80 = **€4,800**.
- If there is a €150 excess, it is deducted afterwards: **€4,650**.
- You pay the remaining €1,350 yourself, even though the loss is far below the sum insured.

This is what article 30 of Spain's Insurance Contract Act says: if the sum insured is lower than the value of the insured interest at the time of the loss, the insurer pays the loss in the same proportion as the sum insured covers that value.

## When the average rule may not apply

- **First loss cover.** A fixed amount is insured and losses are paid up to that limit, without comparing with the total value. It is common for contents, jewellery or theft.
- **Agreed waiver.** Article 30 itself allows the rule to be excluded in the policy or later. Some insurers drop it if you accept their recommended sums insured, or if the loss is below a set amount.
- **Tolerance margin.** Many policies do not apply it if the underinsurance is within a percentage, often between 10% and 20%. Above that margin, the rule applies again.
- **Agreed value.** If you and the insurer have expressly accepted a value in the policy, that value is used to calculate the claim (article 28). It can only be challenged in cases of violence, intimidation, fraud or error.
- **Automatic updating of sums insured.** If the policy includes an agreement to keep the sum insured in line with the value (article 29), for example by index-linking, underinsurance is less likely. Even so, review it when you renovate or buy expensive items.

In every case, the sum insured is the maximum the insurer will pay for each loss (article 27), and you will never be paid more than the real loss (article 26).

## Sources

1. Ley 50/1980, de Contrato de Seguro (Insurance Contract Act), articles 26 to 31 (BOE).
