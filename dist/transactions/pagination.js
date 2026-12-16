import { expenses } from "../expenses.js";
import { currentPage, setCurrentPage } from "./transactionState.js";
import { renderTransactionsTable } from "./transactionTable.js";
export function renderPageNumbers(totalPages) {
    const pageNumbers = document.getElementById("page-numbers");
    if (!pageNumbers)
        return;
    let buttonsHtml = "";
    if (currentPage <= 3) {
        for (let page = 1; page <= Math.min(5, totalPages); page++) {
            buttonsHtml += `
        <button class="page-number ${page === currentPage ? "active" : ""}">
          ${page}
        </button>
      `;
        }
        if (totalPages > 5) {
            buttonsHtml += `<span class="page-ellipsis">...</span>`;
            buttonsHtml += `<button class="page-number">${totalPages}</button>`;
        }
    }
    else if (currentPage < totalPages - 2) {
        buttonsHtml += `<button class="page-number">1</button>`;
        buttonsHtml += `<span class="page-ellipsis">...</span>`;
        for (let page = currentPage - 2; page <= currentPage + 2; page++) {
            buttonsHtml += `
        <button class="page-number ${page === currentPage ? "active" : ""}">
          ${page}
        </button>
      `;
        }
        buttonsHtml += `<span class="page-ellipsis">...</span>`;
        buttonsHtml += `<button class="page-number">${totalPages}</button>`;
    }
    else {
        buttonsHtml += `<button class="page-number">1</button>`;
        buttonsHtml += `<span class="page-ellipsis">...</span>`;
        for (let page = totalPages - 4; page <= totalPages; page++) {
            buttonsHtml += `
        <button class="page-number ${page === currentPage ? "active" : ""}">
          ${page}
        </button>
      `;
        }
    }
    pageNumbers.innerHTML = buttonsHtml;
    const pageButtons = pageNumbers.querySelectorAll(".page-number");
    pageButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setCurrentPage(Number(button.textContent));
            renderTransactionsTable(expenses);
        });
    });
}
export function initializePagination() {
    const nextButton = document.getElementById("next-page");
    const prevButton = document.getElementById("prev-page");
    nextButton?.addEventListener("click", () => {
        setCurrentPage(currentPage + 1);
        renderTransactionsTable(expenses);
    });
    prevButton?.addEventListener("click", () => {
        setCurrentPage(currentPage - 1);
        renderTransactionsTable(expenses);
    });
}
