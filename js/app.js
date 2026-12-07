
/* =====================================
   FINTRACK PRO - MAIN APPLICATION
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("FinTrack Pro initialized successfully!");

    // Initialize transaction form
    initializeAddTransaction();

    // Initialize transaction search and filters
    initializeTransactionControls();

    // Initialize charts
    initializeCharts();

    // Initial dashboard and transaction display
    renderTransactions();
    updateDashboard();

    // Export CSV
    document.getElementById("exportBtn")
        .addEventListener("click", exportTransactions);

    // Header add button
    document.getElementById("headerAddBtn")
        .addEventListener("click", () => {

            document.getElementById("add-transaction")
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            document.getElementById("transactionTitle").focus();
        });

    // Overview filter
    document.getElementById("overviewFilter")
        .addEventListener("change", updateDashboard);

    // Sidebar navigation active state
    document.querySelectorAll(".menu-item").forEach(link => {

        link.addEventListener("click", () => {

            document.querySelectorAll(".menu-item")
                .forEach(item => item.classList.remove("active"));

            link.classList.add("active");
        });
    });

});
