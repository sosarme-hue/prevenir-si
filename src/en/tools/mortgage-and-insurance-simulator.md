---
title: Mortgage with linked insurance simulator
short: Mortgage and insurance
desc: Compare the total cost of a mortgage with the bank's insurance and an interest rate discount against the same mortgage without the discount and with insurance from another provider.
orden: 9
es: herramientas/simulador-hipoteca-y-seguros
rel: en/guides/mortgage-insurance-choose-and-switch, en/rights/mortgages-and-linked-insurance, en/insurance/home-insurance, en/insurance/life-insurance
---
Spanish banks often lower the interest rate if you take out their insurance. This tool compares both options **adding up instalments and premiums**, so you can see whether the discount makes up for the extra you pay in insurance.

<div class="tool" id="hipTool">
<div class="fields3"><label>Loan amount (€)<input id="hCap" inputmode="decimal" placeholder="150000"></label><label>Term (years)<input id="hAnos" inputmode="decimal" placeholder="25"></label><label>Years to compare<input id="hHor" inputmode="decimal" placeholder="25"></label></div>
<h3>With the bank's insurance (discounted rate)</h3>
<div class="fields"><label>Discounted interest rate (%)<input id="hTb" inputmode="decimal" placeholder="2.5"></label><label>Annual cost of the bank's insurance (€)<input id="hSb" inputmode="decimal" placeholder="900"></label></div>
<h3>Without the discount (your own insurance)</h3>
<div class="fields"><label>Interest rate without discount (%)<input id="hTs" inputmode="decimal" placeholder="3.2"></label><label>Annual cost of your own insurance (€)<input id="hSs" inputmode="decimal" placeholder="400"></label></div>
<div class="result" id="hipResult" role="status" aria-live="polite"></div>
</div>

## Things to bear in mind

- **Buildings insurance is compulsory** in both options: include it in both costs.
- **Premiums usually rise over time,** especially for life cover. Use an average or ask the bank for the expected trend.
- **If the bank requires insurance** as a condition of the loan, it must accept an equivalent policy from another insurer without worsening the loan. See [mortgage insurance](/en/guides/mortgage-insurance-choose-and-switch/).
- **The calculation uses a standard repayment (French) system** with a fixed rate. For variable or mixed mortgages, the result is only an approximation.
