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
<h3>3. Simulador de un siniestro parcial</h3>
<p class="small">Calcula cuánto podría pagar la aseguradora por un daño concreto si tu capital es menor que el valor real. Si has rellenado los apartados 1 y 2, los valores se copian solos, pero puedes cambiarlos.</p>
<div class="fields3"><label>¿Qué se ha dañado?<select id="simTipo"><option value="cont">Continente (paredes, suelos, instalaciones)</option><option value="contenido">Contenido (muebles, electrodomésticos, ropa)</option></select></label><label>Importe del daño (€)<input id="simDano" inputmode="decimal" placeholder="6000"></label><label>Capital asegurado de esa partida (€)<input id="simCap" inputmode="decimal" placeholder="80000"></label><label>Valor real de esa partida (€)<input id="simValor" inputmode="decimal" placeholder="100000"></label><label>Franquicia (€)<input id="simFranq" inputmode="decimal" placeholder="0"></label><label>Modalidad de la póliza<select id="simModo"><option value="normal">Valor total (con regla proporcional)</option><option value="tolerancia">Con margen de tolerancia</option><option value="primer">A primer riesgo</option><option value="sinregla">Sin regla proporcional pactada</option></select></label><label id="simTolL" hidden>Margen de tolerancia (%)<input id="simTol" inputmode="decimal" placeholder="15"></label></div>
<div class="result" id="simResult" role="status" aria-live="polite"></div>
<div class="btn-row"><button type="button" class="btn" id="simPrint">Imprimir o guardar en PDF</button></div>
</div>

## Cómo usar el resultado

- Si tu capital está **muy por debajo** de la estimación, pregunta a tu aseguradora y revisa la [regla proporcional](/guias/infraseguro-y-regla-proporcional/).
- Si está **muy por encima**, puede que estés pagando de más: nunca te indemnizarán por encima del daño real.
- Revisa los **límites de joyas y objetos de valor**: suelen tener un tope propio y a veces hay que declararlos uno a uno.

## Continente y contenido: dos capitales distintos

- **Continente** es la vivienda en sí: paredes, techos, suelos, puertas y ventanas, instalaciones fijas de agua, luz y gas, y elementos como la cocina amueblada o los armarios empotrados. Su capital debe acercarse al **coste de reconstruir**, no al precio de mercado del piso, porque el suelo no se destruye.
- **Contenido** es lo que te llevarías en una mudanza: muebles, electrodomésticos, ropa, electrónica y objetos personales. Su capital debe acercarse al **coste de volver a comprarlo**.
- La regla proporcional se aplica **por separado** a cada partida. Puedes tener bien asegurado el continente e infraasegurado el contenido, o al revés. Algunas pólizas permiten **compensar capitales**: si una partida va corta y la otra sobrada, el sobrante cubre la que falta. Mira si la tuya lo incluye.

## Un ejemplo de regla proporcional

Tu vivienda costaría **100.000 €** reconstruirla, pero el capital de continente es de **80.000 €**. Una fuga de agua causa **6.000 €** de daños.

- Tu capital cubre el 80 % del valor real (80.000 ÷ 100.000).
- La aseguradora puede pagar el 80 % del daño: 6.000 × 0,80 = **4.800 €**.
- Si hay una franquicia de 150 €, se descuenta después: **4.650 €**.
- Los 1.350 € restantes los pagas tú, aunque el daño sea muy inferior al capital.

Es lo que dice el artículo 30 de la Ley de Contrato de Seguro: si la suma asegurada es inferior al valor del interés en el momento del siniestro, el asegurador indemniza el daño en la misma proporción en que aquella lo cubre.

## Cuándo la regla proporcional puede no aplicarse

- **Seguro a primer riesgo.** Se asegura una cantidad fija y se paga el daño hasta ese límite, sin comparar con el valor total. Es habitual para el contenido, las joyas o el robo.
- **Renuncia pactada.** El mismo artículo 30 permite excluir la regla en la póliza o después. Algunas aseguradoras la eliminan si aceptas sus capitales recomendados o si el daño no supera cierta cantidad.
- **Margen de tolerancia.** Muchas pólizas no la aplican si el infraseguro no supera un porcentaje, a menudo entre el 10 % y el 20 %. Por encima de ese margen, la regla vuelve a aplicarse.
- **Valor estimado o convenido.** Si la aseguradora y tú habéis aceptado expresamente un valor en la póliza, se toma ese valor para calcular la indemnización (artículo 28). Solo puede impugnarse en casos de violencia, intimidación, dolo o error.
- **Actualización automática de capitales.** Si la póliza tiene un pacto para que la suma asegurada siga cubriendo el valor (artículo 29), por ejemplo con revalorización según un índice, el infraseguro es menos probable. Aun así, conviene revisarlo cuando hagas obras o compres cosas caras.

En todos los casos, la suma asegurada es el límite máximo de lo que te pagarán por cada siniestro (artículo 27), y nunca cobrarás más que el daño real (artículo 26).

## Fuentes

1. Ley 50/1980, de Contrato de Seguro, artículos 26 a 31 (BOE).
