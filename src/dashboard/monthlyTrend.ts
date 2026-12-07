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

function getMaxMonthlyExpense(sortedMonthlyTotals: [string, number][]):number{

  let maxExpense = 0;
  
  for (const [_, amount] of sortedMonthlyTotals) {
    if (amount > maxExpense) {
      maxExpense = amount;
    }
  }

  return maxExpense;
}

function calculateBarHeight(amount:number, maxExpense:number):number{
  if(maxExpense === 0){
    return 0;
  }
  return (amount / maxExpense) * 100;
}

function formatMonthLabel(monthKey:string):string{

  const date = new Date(`${monthKey}-01T00:00:00`);

  const formattedDate = date.toLocaleDateString("en-US",{
    month: "short",
    year: "numeric"
  })

  return formattedDate;
}

