
/* =====================================
   FINTRACK PRO - TRANSACTIONS
===================================== */

// Get filtered transactions
function getVisibleTransactions() {
    const transactions = getTransactions();

    const searchValue = document
        .getElementById("searchTransaction")
        .value.toLowerCase()
        .trim();

    const typeValue = document.getElementById("filterType").value;
    const categoryValue = document.getElementById("filterCategory").value;

    return transactions
        .filter(transaction => {
            const matchesSearch =
                transaction.title.toLowerCase().includes(searchValue) ||
                transaction.category.toLowerCase().includes(searchValue);

            const matchesType =
                typeValue === "all" ||
                transaction.type === typeValue;

            const matchesCategory =
                categoryValue === "all" ||
                transaction.category === categoryValue;

            return matchesSearch && matchesType && matchesCategory;
        })
        .sort((a, b) => {
            return b.date.localeCompare(a.date);
        });
}


// Display transactions
function renderTransactions() {
    const transactionList = document.getElementById("transactionList");

    const transactions = getVisibleTransactions();

    if (transactions.length === 0) {
        transactionList.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    No matching transactions found.
                </td>
            </tr>
        `;
        return;
    }

    transactionList.innerHTML = transactions.map(transaction => {
        const isIncome = transaction.type === "income";

        const typeClass = isIncome ? "type-income" : "type-expense";
        const amountClass = isIncome ? "amount-income" : "amount-expense";
        const sign = isIncome ? "+" : "-";

        return `
            <tr>
                <td>
                    <strong>${escapeHTML(transaction.title)}</strong>
                </td>

                <td>
                    <span class="category-badge">
                        ${escapeHTML(transaction.category)}
                    </span>
                </td>

                <td>${formatDate(transaction.date)}</td>

                <td>
                    <span class="type-badge ${typeClass}">
                        ${isIncome ? "Income" : "Expense"}
                    </span>
                </td>

                <td class="${amountClass}">
                    ${sign}${formatCurrency(transaction.amount)}
                </td>

                <td>
                    <button
                        class="delete-btn"
                        data-delete-id="${escapeHTML(transaction.id)}"
                        aria-label="Delete ${escapeHTML(transaction.title)}"
                    >
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}


// Delete transaction
function handleDeleteTransaction(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    const success = deleteTransactionFromStorage(id);

    if (success) {
        renderTransactions();
        updateDashboard();
    }
}


// Search and filter events
function initializeTransactionControls() {

    document.getElementById("searchTransaction")
        .addEventListener("input", renderTransactions);

    document.getElementById("filterType")
        .addEventListener("change", renderTransactions);

    document.getElementById("filterCategory")
        .addEventListener("change", renderTransactions);

    document.getElementById("transactionList")
        .addEventListener("click", event => {

            const button = event.target.closest("[data-delete-id]");

            if (!button) return;

            handleDeleteTransaction(button.dataset.deleteId);
        });
}


// Export CSV
function exportTransactions() {
    const transactions = getVisibleTransactions();

    if (transactions.length === 0) {
        alert("No transactions available to export.");
        return;
    }

    const headers = [
        "Transaction Name",
        "Category",
        "Date",
        "Type",
        "Amount"
    ];

    const rows = transactions.map(transaction => [
        transaction.title,
        transaction.category,
        transaction.date,
        transaction.type,
        transaction.amount
    ]);

    const escapeCSV = value =>
        `"${String(value).replace(/"/g, '""')}"`;

    const csvContent = [
        headers,
        ...rows
    ].map(row => row.map(escapeCSV).join(",")).join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "FinTrack-Transactions.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}
