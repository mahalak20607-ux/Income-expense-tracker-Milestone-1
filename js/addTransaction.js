
/* =====================================
   FINTRACK PRO - ADD TRANSACTION
===================================== */

function initializeAddTransaction() {

    const form = document.getElementById("transactionForm");

    // Set today's date automatically
    document.getElementById("transactionDate").value = getTodayDate();

    form.addEventListener("submit", event => {

        event.preventDefault();

        const title = document.getElementById("transactionTitle").value.trim();
        const amount = Number(document.getElementById("transactionAmount").value);
        const type = document.getElementById("transactionType").value;
        const category = document.getElementById("transactionCategory").value;
        const date = document.getElementById("transactionDate").value;

        // Validate form
        if (!title || !category || !date || !type) {
            alert("Please fill in all fields.");
            return;
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Please enter a valid amount.");
            return;
        }

        if (!["income", "expense"].includes(type)) {
            alert("Please select a valid transaction type.");
            return;
        }

        if (Number.isNaN(new Date(date + "T00:00:00").getTime())) {
            alert("Please enter a valid date.");
            return;
        }

        // Create transaction
        const transaction = {
            id: generateTransactionId(),
            title,
            amount,
            type,
            category,
            date
        };

        // Save transaction
        const success = addTransactionToStorage(transaction);

        if (!success) return;

        // Reset form
        form.reset();

        document.getElementById("transactionDate").value = getTodayDate();

        // Update dashboard and history
        renderTransactions();
        updateDashboard();

        alert("Transaction added successfully!");

        document.getElementById("transactionTitle").focus();
    });
}
