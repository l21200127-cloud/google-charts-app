import { DataGenerator } from './dataGenerator.js';
import { Chart } from './chart.js';
import { cargarFavicon } from './favicon.js';

cargarFavicon();

document.getElementById("generar").addEventListener("click", () => {
    const cantidad = parseInt(document.getElementById("cantidad").value);
    const generator = new DataGenerator(cantidad);
    const datos = generator.generar();
    const chart = new Chart(datos);
    chart.dibujar();
});