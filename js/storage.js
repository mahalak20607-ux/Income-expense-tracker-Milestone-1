
/* =====================================
   FINTRACK PRO - STORAGE MANAGEMENT
===================================== */

const STORAGE_KEY = "fintrack_transactions";

// Get all saved transactions
function getTransactions() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        const transactions = data ? JSON.parse(data) : [];

        return Array.isArray(transactions) ? transactions : [];
    } catch (error) {
        console.error("Unable to load transactions:", error);
        return [];
    }
}

// Save transactions
function saveTransactions(transactions) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(transactions)
        );
        return true;
    } catch (error) {
        console.error("Unable to save transactions:", error);
        alert("Unable to save data. Please check browser storage.");
        return false;
    }
}

// Add a transaction
function addTransactionToStorage(transaction) {
    const transactions = getTransactions();

    transactions.push(transaction);

    return saveTransactions(transactions);
}

// Delete a transaction
function deleteTransactionFromStorage(id) {
    const transactions = getTransactions();

    const updatedTransactions = transactions.filter(
        transaction => transaction.id !== id
    );

    return saveTransactions(updatedTransactions);
}

// Clear all transactions if required
function clearAllTransactions() {
    localStorage.removeItem(STORAGE_KEY);
}
