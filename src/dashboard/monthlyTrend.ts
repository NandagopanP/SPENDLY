import type { Expense } from "../types";


export function calculateMonthlyTotals(filteredExpenses: Expense[]):
Record<string,number>{
  
  const monthlyTotals: Record<string, number> = {};

  for (const expense of filteredExpenses) {
    const date = new Date(`${expense.date}T00:00:00`);

    const month = date.getMonth()+1;
    const year = date.getFullYear();

    const monthKey = `${year}-${String(month).padStart(2, "0")}`

    monthlyTotals[monthKey] = (monthlyTotals[monthKey] || 0) + expense.amount;
  }

  return monthlyTotals;
}

function sortMonthlyTotals(monthlyTotals: Record<string, number>):[string,number][]{

  return Object.entries(monthlyTotals).sort(
    (a,b)=>a[0].localeCompare(b[0])
  )

}