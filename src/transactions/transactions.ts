
import type { Expense } from "../types.js";

declare global {
  interface Window {
    lucide: {
      createIcons: () => void;
    };
  }
}

export function renderTransactionsTable(expenseList: Expense[]): void {
  let tableElement = document.getElementById("transaction-table-body");

  if (tableElement) {
    let tableHtml = "";

    for (const expense of expenseList) {
      tableHtml += `<tr>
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

          <td class="transaction-amount">₹${expense.amount.toFixed(2)}</td>

          <td>
            <div class="transaction-actions">
              <button class="edit-expense-btn"
                aria-label="Edit expense">
                <i data-lucide="pencil"></i>
              </button>

              <button class="delete-expense-btn"
                aria-label="Delete expense">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </td>
        </tr>`;
    }
    tableElement.innerHTML = tableHtml;
    window.lucide.createIcons();
  }
}
