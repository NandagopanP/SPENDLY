import { expenses } from "../expenses.js";
import { renderTransactionsTable } from "./transactionTable.js";
import { deletingExpenseId, setDeletingExpenseId, setCurrentPage, } from "./transactionState.js";
const deleteModal = document.getElementById("delete-modal");
const cancelDeleteButton = document.getElementById("cancel-delete-btn");
const confirmDeleteButton = document.getElementById("confirm-delete-btn");
// Initialize Delete buttons
export function initializeDeleteButtons() {
    const deleteButtons = document.querySelectorAll(".delete-expense-btn");
    deleteButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const expenseId = Number(button.dataset.id);
            const selectedExpense = expenses.find((expense) => expense.id === expenseId);
            if (!selectedExpense)
                return;
            setDeletingExpenseId(selectedExpense.id);
            const deleteDescription = document.getElementById("delete-expense-description");
            const deleteAmount = document.getElementById("delete-expense-amount");
            const deleteCategory = document.getElementById("delete-expense-category");
            const deleteDate = document.getElementById("delete-expense-date");
            if (deleteDescription) {
                deleteDescription.textContent = selectedExpense.description;
            }
            if (deleteAmount) {
                deleteAmount.textContent = `₹${selectedExpense.amount.toFixed(2)}`;
            }
            if (deleteCategory) {
                deleteCategory.textContent = selectedExpense.category;
            }
            if (deleteDate) {
                deleteDate.textContent = selectedExpense.date;
            }
            deleteModal?.removeAttribute("hidden");
        });
    });
}
// Cancel deletion
cancelDeleteButton?.addEventListener("click", () => {
    setDeletingExpenseId(null);
    deleteModal?.setAttribute("hidden", "");
});
// Confirm deletion
confirmDeleteButton?.addEventListener("click", () => {
    if (deletingExpenseId === null)
        return;
    const expenseIndex = expenses.findIndex((expense) => expense.id === deletingExpenseId);
    if (expenseIndex === -1)
        return;
    expenses.splice(expenseIndex, 1);
    setDeletingExpenseId(null);
    deleteModal?.setAttribute("hidden", "");
    setCurrentPage(1);
    renderTransactionsTable(expenses);
});
