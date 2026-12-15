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
</div>

## How to use the result

- If your sum insured is **well below** the estimate, ask your insurer and read about the [proportional rule](/en/guides/underinsurance-and-average/).
- If it is **well above**, you may be paying too much: you will never be paid more than the real loss.
- Check the **limits for jewellery and valuables**: they usually have their own cap and sometimes have to be declared item by item.
