
import type { Expense } from "../types.js";
import { expenses } from "../expenses.js";
import {
  ITEMS_PER_PAGE,
  currentPage,
} from "./transactionState.js";
import { renderPageNumbers } from "./pagination.js";
import { initializeEditButtons } from "./transactionForm.js";
import { initializeDeleteButtons } from "./deleteExpense.js";
declare global {
  interface Window {
    lucide: {
      createIcons: () => void;
    };
  }
}

export function renderTransactionsTable(expenseList: Expense[]): void {
  const tableElement = document.getElementById("transaction-table-body");

  const prevButton = document.getElementById(
    "prev-page",
  ) as HTMLButtonElement | null;

  const nextButton = document.getElementById(
    "next-page",
  ) as HTMLButtonElement | null;

  if (!tableElement) return;

  let tableHtml = "";

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const startItem = expenseList.length === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(endIndex, expenseList.length);

  const pageInfo = document.getElementById("pagination-info");

  if (pageInfo) {
    pageInfo.textContent = `Showing ${startItem} - ${endItem} of ${expenseList.length} transactions`;
  }

  const sortedExpenses = [...expenseList].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const paginatedExpenses = sortedExpenses.slice(startIndex, endIndex);

  const totalPages = Math.ceil(expenseList.length / ITEMS_PER_PAGE);

  if (prevButton) {
    prevButton.disabled = currentPage === 1;
  }

  if (nextButton) {
    nextButton.disabled = currentPage >= totalPages;
  }

  for (const expense of paginatedExpenses) {
    tableHtml += `
      <tr>
        <td>${expense.description}</td>

        <td>
          <div class="transaction-category">
            <span class="category-dot"
              style="background-color: #10B981">
            </span>
            <span>${expense.category}</span>
          </div>
        </td>

        <td>${expense.date}</td>

        <td class="transaction-amount">
          ₹${expense.amount.toFixed(2)}
        </td>

        <td>
          <div class="transaction-actions">
            <button class="edit-expense-btn"
              data-id="${expense.id}"
              aria-label="Edit expense">
              <i data-lucide="pencil"></i>
            </button>

            <button class="delete-expense-btn"
              data-id="${expense.id}"
              aria-label="Delete expense">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  tableElement.innerHTML = tableHtml;

  window.lucide.createIcons();

  initializeEditButtons();
  initializeDeleteButtons();

  renderPageNumbers(totalPages);
}
