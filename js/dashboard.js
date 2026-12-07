
/* =====================================
   FINTRACK PRO - DASHBOARD
===================================== */

// Check whether a transaction belongs to the selected period
function isInSelectedPeriod(transaction) {

    const filter = document.getElementById("overviewFilter").value;

    const transactionDate = new Date(transaction.date + "T00:00:00");
    const today = new Date();

    if (filter === "all") {
        return true;
    }

    if (filter === "month") {
        return (
            transactionDate.getMonth() === today.getMonth() &&
            transactionDate.getFullYear() === today.getFullYear()
        );
    }

    if (filter === "year") {
        return transactionDate.getFullYear() === today.getFullYear();
    }

    if (filter === "week") {

        const startOfWeek = new Date(today);
        const day = startOfWeek.getDay();

        startOfWeek.setDate(
            startOfWeek.getDate() - (day === 0 ? 6 : day - 1)
        );

        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(endOfWeek.getDate() + 7);

        return (
            transactionDate >= startOfWeek &&
            transactionDate < endOfWeek
        );
    }

    return true;
}


// Update dashboard calculations
function updateDashboard() {

    const transactions = getTransactions();

    // All-time income and expenses
    const allIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + Number(item.amount), 0);

    const allExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + Number(item.amount), 0);

    // Available balance
    const balance = allIncome - allExpense;

    // Selected period calculations
    const filteredTransactions = transactions.filter(
        isInSelectedPeriod
    );

    const income = filteredTransactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + Number(item.amount), 0);

    const expense = filteredTransactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + Number(item.amount), 0);

    const savings = income - expense;

    // Update cards
    document.getElementById("totalBalance").textContent =
        formatCurrency(balance);

    document.getElementById("totalIncome").textContent =
        formatCurrency(income);

    document.getElementById("totalExpense").textContent =
        formatCurrency(expense);

    document.getElementById("totalSavings").textContent =
        formatCurrency(savings);

    // Update charts
    updateCharts(filteredTransactions);
}
