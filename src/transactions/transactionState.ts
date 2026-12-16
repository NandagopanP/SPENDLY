export const ITEMS_PER_PAGE = 6;

export let currentPage = 1;
export let editingExpenseId: number | null = null;
export let deletingExpenseId: number | null = null;

export function setCurrentPage(page: number): void {
  currentPage = page;
}

export function setEditingExpenseId(id: number | null): void {
  editingExpenseId = id;
}

export function setDeletingExpenseId(id: number | null): void {
  deletingExpenseId = id;
}
