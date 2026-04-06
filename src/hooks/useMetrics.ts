import { useMemo } from 'react';
import type { Transaction } from '../types';
import { format, subMonths, isSameMonth, parseISO } from 'date-fns';

export const useMetrics = (transactions: Transaction[]) => {
  
  // Compute core aggregate values
  const { totalBalance, totalIncome, totalExpense, totalSavings } = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      if (curr.type === 'income') {
        acc.totalIncome += curr.amount;
        acc.totalBalance += curr.amount;
      } else {
        acc.totalExpense += curr.amount;
        acc.totalBalance -= curr.amount;
      }
      acc.totalSavings = acc.totalIncome - acc.totalExpense;
      return acc;
    }, { totalBalance: 0, totalIncome: 0, totalExpense: 0, totalSavings: 0 });
  }, [transactions]);

  // Aggregate spending by category
  const spendingData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(grouped)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value); 
  }, [transactions]);

  // Monthly Comparison Data (Income vs Expense)
  const monthlyComparisonData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();
    
    const monthlyAcc = months.reduce((acc, month, idx) => {
      acc[month] = { name: month, income: 0, expense: 0, monthIdx: idx };
      return acc;
    }, {} as Record<string, any>);

    transactions.forEach(t => {
      const date = parseISO(t.date);
      if (date.getFullYear() === currentYear) {
        const monthName = months[date.getMonth()];
        if (t.type === 'income') monthlyAcc[monthName].income += t.amount;
        else monthlyAcc[monthName].expense += t.amount;
      }
    });

    return Object.values(monthlyAcc).sort((a, b) => a.monthIdx - b.monthIdx);
  }, [transactions]);

  // Insights Data
  const insights = useMemo(() => {
    const now = new Date();
    const currentMonthTx = transactions.filter(t => isSameMonth(parseISO(t.date), now));
    const prevMonthTx = transactions.filter(t => isSameMonth(parseISO(t.date), subMonths(now, 1)));

    const currentIncome = currentMonthTx.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const currentExpense = currentMonthTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    
    const prevExpense = prevMonthTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    const savingsRate = currentIncome > 0 ? ((currentIncome - currentExpense) / currentIncome) * 100 : 0;
    
    const expenseComparison = prevExpense > 0 
      ? ((currentExpense - prevExpense) / prevExpense) * 100 
      : 0;

    const topCategory = spendingData[0] || { name: 'None', value: 0 };
    const topCategoryPercent = totalExpense > 0 ? (topCategory.value / totalExpense) * 100 : 0;

    return {
      savingsRate: Math.round(savingsRate),
      expenseComparison: Math.round(expenseComparison),
      topCategory: topCategory.name,
      topCategoryPercent: Math.round(topCategoryPercent)
    };
  }, [transactions, spendingData, totalExpense]);

  // Compute date-based trajectory for Area chart
  const trendData = useMemo(() => {
    const groupedByDate = transactions.reduce((acc, curr) => {
      if (!acc[curr.date]) acc[curr.date] = { income: 0, expense: 0 };
      if (curr.type === 'income') acc[curr.date].income += curr.amount;
      else acc[curr.date].expense += curr.amount;
      return acc;
    }, {} as Record<string, { income: number; expense: number }>);

    const sortedDates = Object.keys(groupedByDate).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    let runningBalance = 0; 
    
    return sortedDates.map(date => {
      runningBalance += groupedByDate[date].income - groupedByDate[date].expense;
      const d = parseISO(date);
      const formattedLabel = format(d, 'MMM dd');

      return {
        name: formattedLabel,
        originalDate: date,
        balance: runningBalance,
        income: groupedByDate[date].income,
        expense: groupedByDate[date].expense
      };
    }).slice(-14); 
  }, [transactions]);

  return {
    totalBalance,
    totalIncome,
    totalExpense,
    totalSavings,
    spendingData,
    trendData,
    monthlyComparisonData,
    insights
  };
};

