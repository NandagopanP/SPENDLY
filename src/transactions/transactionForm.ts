
import type { Expense } from "../types.js";
import { expenses } from "../expenses.js";
import { renderTransactionsTable } from "./transactionTable.js";
import {
  editingExpenseId,
  setEditingExpenseId,
  setCurrentPage,
} from "./transactionState.js";

const addExpenseButton = document.getElementById("add-expense-btn");
const expenseModal = document.getElementById("expense-modal");
const closeButton = document.getElementById("close-expense-modal");
const cancelButton = document.getElementById("cancel-expense-btn");

const expenseForm = document.getElementById(
  "expense-form",
) as HTMLFormElement | null;

const description = document.getElementById(
  "expense-description",
) as HTMLInputElement;

const amount = document.getElementById(
  "expense-amount",
) as HTMLInputElement;

const category = document.getElementById(
  "expense-category",
) as HTMLSelectElement;

const date = document.getElementById(
  "expense-date",
) as HTMLInputElement;

const submitExpenseButton = document.getElementById("submit-expense-btn");

// Open Add Expense modal
addExpenseButton?.addEventListener("click", () => {
  setEditingExpenseId(null);

  if (submitExpenseButton) {
    submitExpenseButton.textContent = "Add Expense";
  }

  expenseForm?.reset();
  expenseModal?.removeAttribute("hidden");
});

// Close modal
closeButton?.addEventListener("click", closeExpenseModal);
cancelButton?.addEventListener("click", closeExpenseModal);

function closeExpenseModal(): void {
  setEditingExpenseId(null);

  if (submitExpenseButton) {
    submitExpenseButton.textContent = "Add Expense";
  }

  expenseForm?.reset();
  expenseModal?.setAttribute("hidden", "");
}

// Submit Add/Edit form
expenseForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const descriptionValue = description.value.trim();
  const amountValue = Number(amount.value);
  const categoryValue = category.value;
  const dateValue = date.value;

  if (
    !descriptionValue ||
    !Number.isFinite(amountValue) ||
    amountValue <= 0 ||
    !categoryValue ||
    !dateValue
  ) {
    alert("Please fill in all fields correctly.");
    return;
  }

  const newId =
    expenses.length > 0
      ? Math.max(...expenses.map((expense) => expense.id)) + 1
      : 1;

  const newExpense: Expense = {
    id: editingExpenseId ?? newId,
    description: descriptionValue,
    amount: amountValue,
    category: categoryValue as Expense["category"],
    date: dateValue,
  };

  if (editingExpenseId !== null) {
    const expenseIndex = expenses.findIndex(
      (expense) => expense.id === editingExpenseId,
    );

    if (expenseIndex !== -1) {
      expenses[expenseIndex] = newExpense;
    } else {
      alert("Expense not found.");
      return;
    }
  } else {
    expenses.push(newExpense);
  }

  setCurrentPage(1);
  renderTransactionsTable(expenses);

  closeExpenseModal();
});

// Initialize Edit buttons
export function initializeEditButtons(): void {
  const editButtons = document.querySelectorAll(".edit-expense-btn");

  editButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const expenseId = Number(
        (button as HTMLButtonElement).dataset.id,
      );

      const selectedExpense = expenses.find(
        (expense) => expense.id === expenseId,
      );

      if (!selectedExpense) return;

      setEditingExpenseId(selectedExpense.id);

      if (submitExpenseButton) {
        submitExpenseButton.textContent = "Save Changes";
      }

      description.value = selectedExpense.description;
      amount.value = String(selectedExpense.amount);
      category.value = selectedExpense.category;
      date.value = selectedExpense.date;

      expenseModal?.removeAttribute("hidden");
    });
  });
}
