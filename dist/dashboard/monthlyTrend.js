export function calculateMonthlyTotals(filteredExpenses) {
    const monthlyTotals = {};
    for (const expense of filteredExpenses) {
        const date = new Date(`${expense.date}T00:00:00`);
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        const monthKey = `${year}-${String(month).padStart(2, "0")}`;
        monthlyTotals[monthKey] = (monthlyTotals[monthKey] || 0) + expense.amount;
    }
    return monthlyTotals;
}
function getMaxMonthlyExpense(sortedMonthlyTotals) {
    let maxExpense = 0;
    for (const [_, amount] of sortedMonthlyTotals) {
        if (amount > maxExpense) {
            maxExpense = amount;
        }
    }
    return maxExpense;
}
function calculateBarHeight(amount, maxExpense) {
    if (maxExpense === 0) {
        return 0;
    }
    return (amount / maxExpense) * 100;
}
function formatMonthLabel(monthKey) {
    const date = new Date(`${monthKey}-01T00:00:00`);
    return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
    });
}
function calculateYAxisValues(maxExpense) {
    const interval = maxExpense / 4;
    const yAxisValues = [];
    for (let i = 4; i >= 0; i--) {
        yAxisValues.push(interval * i);
    }
    return yAxisValues;
}
function getVisibleMonthKeys(range) {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    const year = range === "last-year" ? currentYear - 1 : currentYear;
    const firstMonth = range === "last-year" ? 8 : Math.max(1, currentMonth - 4);
    const lastMonth = range === "last-year" ? 12 : currentMonth;
    const monthKeys = [];
    for (let month = firstMonth; month <= lastMonth; month++) {
        monthKeys.push(`${year}-${String(month).padStart(2, "0")}`);
    }
    return monthKeys;
}
export function updateMonthlyTrend(expenses, range) {
    const monthlyTotals = calculateMonthlyTotals(expenses);
    const monthlyTotalsForChart = getVisibleMonthKeys(range).map((monthKey) => [monthKey, monthlyTotals[monthKey] ?? 0]);
    const maxExpense = getMaxMonthlyExpense(monthlyTotalsForChart);
    const monthlyChart = document.getElementById("monthly-chart");
    if (!monthlyChart) {
        return;
    }
    let chartHtml = "";
    for (const [monthKey, amount] of monthlyTotalsForChart) {
        const monthLabel = formatMonthLabel(monthKey);
        const barHeight = calculateBarHeight(amount, maxExpense);
        chartHtml += `
  <div class="bar-group">
    <div class="bar" style="height: ${barHeight}%;"></div>
    <span>${monthLabel}</span>
  </div>
`;
    }
    monthlyChart.innerHTML = chartHtml;
    const yAxisValues = calculateYAxisValues(maxExpense);
    const yAxisElement = document.getElementById("chart-y-axis");
    if (yAxisElement) {
        let yAxisHtml = "";
        for (const value of yAxisValues) {
            yAxisHtml += `<div class="y-axis-label">₹${value.toFixed(2)}</div>`;
        }
        yAxisElement.innerHTML = yAxisHtml;
    }
}
