const ITEMS_PER_PAGE = 6;
let currentPage = 1;
export function renderTransactionsTable(expenseList) {
    let tableElement = document.getElementById("transaction-table-body");
    const prevButton = document.getElementById("prev-page");
    const nextButton = document.getElementById("next-page");
    if (tableElement) {
        let tableHtml = "";
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const startItem = startIndex + 1;
        const endItem = Math.min(endIndex, expenseList.length);
        const pageInfo = document.getElementById("pagination-info");
        if (pageInfo) {
            pageInfo.textContent = `Showing ${startItem} - ${endItem} of ${expenseList.length} transactions`;
        }
        const paginatedExpenses = expenseList.slice(startIndex, endIndex);
        const totalPages = Math.ceil(expenseList.length / ITEMS_PER_PAGE);
        if (prevButton) {
            prevButton.disabled = currentPage === 1;
        }
        if (nextButton) {
            nextButton.disabled = currentPage === totalPages;
        }
        for (const expense of paginatedExpenses) {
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
export function initializePagination(expenseList) {
    const nextButton = document.getElementById("next-page");
    const prevButton = document.getElementById("prev-page");
    nextButton?.addEventListener("click", () => {
        currentPage++;
        renderTransactionsTable(expenseList);
    });
    prevButton?.addEventListener("click", () => {
        currentPage--;
        renderTransactionsTable(expenseList);
    });
}
function renderPageNumbers(totalPages) {
}
