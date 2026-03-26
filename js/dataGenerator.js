export class DataGenerator {
    constructor(cantidad) {
        this.cantidad = cantidad;
    }

    generar() {
        let datos = [["Elemento", "Valor"]];
        for (let i = 1; i <= this.cantidad; i++) {
            datos.push([`Dato ${i}`, Math.floor(Math.random() * 100)]);
        }
        return datos;
    }
}