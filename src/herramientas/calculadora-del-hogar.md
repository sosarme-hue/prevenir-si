---
title: Calculadora de capitales del hogar
short: Calculadora del hogar
desc: Estima el coste de reconstruir tu vivienda y el valor de su contenido para comprobar si tus capitales de continente y contenido son suficientes y evitar el infraseguro.
orden: 2
rel: guias/infraseguro-y-regla-proporcional, seguros/hogar, herramientas/inventario-del-hogar, seguros/comunidad-de-propietarios
---
Esta calculadora te ayuda a **estimar** si los capitales de tu seguro de hogar se acercan al valor real. No sustituye una tasación ni la valoración de la aseguradora.

<div class="tool" id="calcHogar">
<h3>1. Continente (coste de reconstrucción)</h3>
<div class="fields3"><label>Superficie construida (m²)<input id="m2" inputmode="decimal" placeholder="90"></label><label>Coste de construcción por m² (€)<input id="eurm2" inputmode="decimal" placeholder="1200"></label><label>Capital de continente de tu póliza (€)<input id="capContinente" inputmode="decimal" placeholder="0"></label></div>
<p class="small">El coste de construcción varía mucho según la zona y la calidad. Puedes orientarte con los módulos de los colegios de arquitectos o pedir un presupuesto. No incluye el valor del suelo, que no se destruye. En un piso, la póliza suele incluir tu parte de los elementos comunes.</p>
<h3>2. Contenido (lo que hay dentro)</h3>
<div class="fields3"><label>Salón y comedor (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Cocina y electrodomésticos (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Dormitorios: muebles y ropa (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Baños (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Electrónica e informática (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Trastero, garaje, bicicletas (€)<input data-cont inputmode="decimal" placeholder="0"></label><label>Joyas y objetos de valor (€)<input id="joyas" inputmode="decimal" placeholder="0"></label><label>Capital de contenido de tu póliza (€)<input id="capCont" inputmode="decimal" placeholder="0"></label></div>
<div class="result" id="hogarResult" role="status" aria-live="polite"></div>
</div>

## Cómo usar el resultado

- Si tu capital está **muy por debajo** de la estimación, pregunta a tu aseguradora y revisa la [regla proporcional](/guias/infraseguro-y-regla-proporcional/).
- Si está **muy por encima**, puede que estés pagando de más: nunca te indemnizarán por encima del daño real.
- Revisa los **límites de joyas y objetos de valor**: suelen tener un tope propio y a veces hay que declararlos uno a uno.
