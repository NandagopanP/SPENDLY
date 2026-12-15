import type { Expense } from "../types.js";
import { expenses } from "../expenses.js";

declare global {
  interface Window {
    lucide: {
      createIcons: () => void;
    };
  }
}

const ITEMS_PER_PAGE = 6;
let currentPage = 1;
let editingExpenseId: number | null = null;
const addExpenseButton = document.getElementById("add-expense-btn");
const expenseModal = document.getElementById("expense-modal");
const closeButton = document.getElementById("close-expense-modal");
const cancelButton = document.getElementById("cancel-expense-btn");
const expenseForm = document.getElementById("expense-form") as HTMLFormElement | null;
const description = document.getElementById("expense-description") as HTMLInputElement;
const amount = document.getElementById("expense-amount") as HTMLInputElement;
const category = document.getElementById("expense-category") as HTMLSelectElement;
const date = document.getElementById("expense-date") as HTMLInputElement;


addExpenseButton?.addEventListener("click", () => {
  expenseModal?.removeAttribute("hidden");
});
closeButton?.addEventListener("click", () => {
  expenseModal?.setAttribute("hidden", "");
});
cancelButton?.addEventListener("click", () => {
  expenseModal?.setAttribute("hidden", "");
});

expenseForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const descriptionValue = description.value.trim();
  const amountValue = Number(amount.value);
  const categoryValue = category.value;
  const dateValue = date.value;

  if (!descriptionValue || amountValue <= 0 || !categoryValue || !dateValue) {
  alert("Please fill in all fields correctly.");
  return;
}

const newId = Math.max(...expenses.map((expense)=>expense.id))+1;

const newExpense: Expense = {
  id: newId,
  description: descriptionValue,
  amount: amountValue,
  category:categoryValue as Expense["category"],
  date: dateValue
}
if (editingExpenseId !== null) {
  const expenseIndex = expenses.findIndex(
    (expense) => expense.id === editingExpenseId
  );

  if (expenseIndex !== -1) {
    expenses[expenseIndex] = newExpense;
  }
} else {
  expenses.push(newExpense);
}
currentPage = 1;
renderTransactionsTable(expenses);

expenseForm?.reset();
expenseModal?.setAttribute("hidden", "");


});


export function renderTransactionsTable(expenseList: Expense[]): void {
  let tableElement = document.getElementById("transaction-table-body");
  const prevButton = document.getElementById(
    "prev-page",
  ) as HTMLButtonElement | null;
  const nextButton = document.getElementById(
    "next-page",
  ) as HTMLButtonElement | null;

  if (tableElement) {
    let tableHtml = "";

    const startIndex: number = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex: number = startIndex + ITEMS_PER_PAGE;

    const startItem = startIndex + 1;
    const endItem = Math.min(endIndex, expenseList.length);

    const pageInfo = document.getElementById("pagination-info");
    if (pageInfo) {
      pageInfo.textContent = `Showing ${startItem} - ${endItem} of ${expenseList.length} transactions`;
    }

    const sortedExpenses = [...expenseList].sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    const paginatedExpenses = sortedExpenses.slice(startIndex, endIndex);

    const totalPages: number = Math.ceil(expenseList.length / ITEMS_PER_PAGE);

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
                data-id="${expense.id}"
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
    initializeEditButtons();
    renderPageNumbers(totalPages);
  }
}

export function initializeEditButtons():void{

  const editButtons = document.querySelectorAll(".edit-expense-btn")

  editButtons.forEach((button)=>{
    button.addEventListener("click",()=>{
      const expenseId = Number((button as HTMLButtonElement).dataset.id);
      const selectedExpense = expenses.find((expense) => expense.id === expenseId);
      if (!selectedExpense) {
        return;
        
      }
      description.value = selectedExpense.description;
      amount.value = String(selectedExpense.amount);
      category.value = selectedExpense.category;
      date.value = selectedExpense.date;
      expenseModal?.removeAttribute("hidden");
      
      
      console.log(expenseId);
    })
  })
}

export function initializePagination(expenseList: Expense[]): void {
  const nextButton = document.getElementById(
    "next-page",
  ) as HTMLButtonElement | null;
  const prevButton = document.getElementById(
    "prev-page",
  ) as HTMLButtonElement | null;

  nextButton?.addEventListener("click", () => {
    currentPage++;
    renderTransactionsTable(expenseList);
  });
  prevButton?.addEventListener("click", () => {
    currentPage--;
    renderTransactionsTable(expenseList);
  });
}

export function renderPageNumbers(totalPages: number): void {
  const pageNumbers = document.getElementById("page-numbers");

  if (pageNumbers) {
    let buttonsHtml = "";

    // Beginning pages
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

        buttonsHtml += `
          <button class="page-number">
            ${totalPages}
          </button>
        `;
      }
    }

    // Middle pages
    else if (currentPage > 3 && currentPage < totalPages - 2) {
      buttonsHtml += `
        <button class="page-number">1</button>
      `;

      buttonsHtml += `<span class="page-ellipsis">...</span>`;

      for (let page = currentPage - 2; page <= currentPage + 2; page++) {
        buttonsHtml += `
    <button class="page-number ${page === currentPage ? "active" : ""}">
      ${page}
    </button>
  `;
      }

      buttonsHtml += `<span class="page-ellipsis">...</span>`;

      buttonsHtml += `
  <button class="page-number">${totalPages}</button>
`;
    } else {
      // Ending pages
      buttonsHtml += `
    <button class="page-number">1</button>
  `;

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
        currentPage = Number(button.textContent);
        renderTransactionsTable(expenses);
      });
    });
  }
}
