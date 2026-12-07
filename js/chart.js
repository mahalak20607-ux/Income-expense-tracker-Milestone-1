
/* =====================================
   FINTRACK PRO - CHARTS
===================================== */

let incomeExpenseChart = null;
let categoryChart = null;


// Create charts
function initializeCharts() {

    const incomeCanvas = document.getElementById("incomeExpenseChart");
    const categoryCanvas = document.getElementById("categoryChart");

    incomeExpenseChart = new Chart(incomeCanvas, {
        type: "bar",

        data: {
            labels: [],
            datasets: [
                {
                    label: "Income",
                    data: [],
                    backgroundColor: "#16A36A",
                    borderRadius: 6,
                    barThickness: 18
                },
                {
                    label: "Expenses",
                    data: [],
                    backgroundColor: "#E05252",
                    borderRadius: 6,
                    barThickness: 18
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            family: "Inter",
                            size: 11
                        }
                    }
                },

                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ": " +
                                formatCurrency(context.raw);
                        }
                    }
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: value => "₹" + value
                    },
                    grid: {
                        color: "#EEF1F5"
                    }
                },

                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });


    categoryChart = new Chart(categoryCanvas, {
        type: "doughnut",

        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    "#16A36A",
                    "#526FE5",
                    "#E7A33E",
                    "#E05252",
                    "#8B5CF6",
                    "#20A6B5",
                    "#DB70A5",
                    "#8795A8",
                    "#A3B18A"
                ],
                borderWidth: 3,
                borderColor: "#FFFFFF",
                hoverOffset: 8
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: "68%",

            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            family: "Inter",
                            size: 10
                        }
                    }
                },

                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ": " +
                                formatCurrency(context.raw);
                        }
                    }
                }
            }
        }
    });
}


// Update chart data
function updateCharts(transactions) {

    if (!incomeExpenseChart || !categoryChart) {
        return;
    }

    // Monthly income and expense totals
    const monthlyData = {};

    transactions.forEach(transaction => {

        const date = new Date(transaction.date + "T00:00:00");

        const monthKey =
            date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0");

        const monthName = date.toLocaleDateString("en-IN", {
            month: "short",
            year: "numeric"
        });

        if (!monthlyData[monthKey]) {
            monthlyData[monthKey] = {
                label: monthName,
                income: 0,
                expense: 0
            };
        }

        if (transaction.type === "income") {
            monthlyData[monthKey].income += Number(transaction.amount);
        } else {
            monthlyData[monthKey].expense += Number(transaction.amount);
        }
    });

    const sortedMonths = Object.keys(monthlyData).sort();

    incomeExpenseChart.data.labels = sortedMonths.map(
        key => monthlyData[key].label
    );

    incomeExpenseChart.data.datasets[0].data = sortedMonths.map(
        key => monthlyData[key].income
    );

    incomeExpenseChart.data.datasets[1].data = sortedMonths.map(
        key => monthlyData[key].expense
    );

    incomeExpenseChart.update();


    // Category-wise expense totals
    const categoryTotals = {};

    transactions
        .filter(transaction => transaction.type === "expense")
        .forEach(transaction => {

            const category = transaction.category;

            categoryTotals[category] =
                (categoryTotals[category] || 0) +
                Number(transaction.amount);
        });

    const categories = Object.keys(categoryTotals);

    categoryChart.data.labels = categories;

    categoryChart.data.datasets[0].data = categories.map(
        category => categoryTotals[category]
    );

    categoryChart.update();
}
