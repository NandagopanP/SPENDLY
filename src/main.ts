
import { expenses, filterExpensesByDate } from "./expenses.js";
import { updateSummary } from "./dashboard/summary.js";
import { renderTransactions } from "./dashboard/recentTransactions.js";
import { updateCategoryChart } from "./dashboard/categoryChart.js";
import { updateMonthlyTrend } from "./dashboard/monthlyTrend.js";
import { initializeNavigation } from "./navigation.js";
import { renderTransactionsTable, initializePagination, renderPageNumbers } from "./transactions/transactions.js";

function updateDashboard(range: string): void {
  const filteredExpenses = filterExpensesByDate(range);

  updateSummary(filteredExpenses);
  updateCategoryChart(filteredExpenses);
  updateMonthlyTrend(expenses, range);
}

const dateFilter = document.getElementById("date-filter") as HTMLSelectElement | null;

if (dateFilter) {
  updateDashboard(dateFilter.value);

  dateFilter.addEventListener("change", () => {
    updateDashboard(dateFilter.value);
  });
}

renderTransactions(expenses);
initializeNavigation();
renderTransactionsTable(expenses);
initializePagination(expenses);

