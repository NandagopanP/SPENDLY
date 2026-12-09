import type { Expense } from "../types.js";

const ITEMS_PER_PAGE = 6;
let currentPage = 1;


declare global {
  interface Window {
    lucide: {
      createIcons: () => void;
    };
  }
}

export function renderTransactionsTable(expenseList: Expense[]): void {
  let tableElement = document.getElementById("transaction-table-body");
  const prevButton = document.getElementById("prev-page") as HTMLButtonElement | null;
  const nextButton = document.getElementById("next-page") as HTMLButtonElement | null;

 



  if (tableElement) {
    let tableHtml = "";

    const startIndex:number = (currentPage-1)*ITEMS_PER_PAGE;
    const endIndex:number = startIndex + ITEMS_PER_PAGE;

    const startItem = startIndex + 1;
    const endItem = Math.min(endIndex, expenseList.length);

    const pageInfo = document.getElementById("pagination-info");
    if(pageInfo){
    pageInfo.textContent = `Showing ${startItem} - ${endItem} of ${expenseList.length} transactions`;
    }

    const paginatedExpenses = expenseList.slice(startIndex, endIndex)

    const totalPages:number = Math.ceil(expenseList.length/ITEMS_PER_PAGE);
    
    

    if(prevButton){
      prevButton.disabled = currentPage === 1;
    }
    if(nextButton){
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

export function initializePagination(expenseList:Expense[]): void {
 const nextButton = document.getElementById("next-page") as HTMLButtonElement | null;
 const prevButton = document.getElementById("prev-page") as HTMLButtonElement | null;

  nextButton?.addEventListener("click",()=>{
    currentPage ++;
    renderTransactionsTable(expenseList);
  })
  prevButton?.addEventListener("click",()=>{
    currentPage --;
    renderTransactionsTable(expenseList)
  })
}

function renderPageNumbers(totalPages: number): void {

}