
import { expenses } from "../expenses.js";
import { renderTransactionsTable } from "./transactionTable.js";
import { initializePagination } from "./pagination.js";

// Initialize Transactions page
export function initializeTransactions(): void {
  initializePagination();
  renderTransactionsTable(expenses);
}
