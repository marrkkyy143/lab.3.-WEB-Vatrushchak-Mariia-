
//дфаграми і тд
document.addEventListener("DOMContentLoaded", function () {

    /* ПІДРАХУНОК ТИПІВ */
    const labels = [];
    const values = [];

    products.forEach(p => {

        const index = labels.indexOf(p.type);

        if(index === -1){
            labels.push(p.type);
            values.push(1);
        } else {
            values[index]++;
        }
    });

    const ctx = document.getElementById("myChart");

    let chart;

    function createChart(type){

        if(chart){
            chart.destroy();
        }

        chart = new Chart(ctx, {
            type: type,
            data: {
                labels: labels,
                datasets: [{
                    label: "Кількість товарів",
                    data: values
                }]
            }
        });
    }

    document.getElementById("chartSelector").addEventListener("change", function(){
        createChart(this.value);
    });

    createChart("pie");

});