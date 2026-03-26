export class Chart {
    constructor(data) {
        this.data = data;
    }

    dibujar() {
        google.charts.load('current', { packages: ['corechart'] });
        google.charts.setOnLoadCallback(() => {
            const dataTable = google.visualization.arrayToDataTable(this.data);
            const options = {
                title: 'Datos Aleatorios',
                curveType: 'function',
                legend: { position: 'bottom' }
            };
            const chart = new google.visualization.LineChart(document.getElementById('chart_div'));
            chart.draw(dataTable, options);
            window.addEventListener('resize', () => chart.draw(dataTable, options));
        });
    }
}