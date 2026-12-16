export const ITEMS_PER_PAGE = 6;
export let currentPage = 1;
export let editingExpenseId = null;
export let deletingExpenseId = null;
export function setCurrentPage(page) {
    currentPage = page;
}
export function setEditingExpenseId(id) {
    editingExpenseId = id;
}
export function setDeletingExpenseId(id) {
    deletingExpenseId = id;
}
