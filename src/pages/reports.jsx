import { useState, useMemo } from "react";
import { Sidebar } from "@/components/sidebar";

import {
  ResponsiveContainer,
  BarChart,
  AreaChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Area,
} from "recharts";

export function Reports() {
  // Sample data for now — your backend teammate will replace this
  // with: const [transactions, setTransactions] = useState([]);
  // then fetch("/api/transactions") in a useEffect. Nothing else
  // below needs to change when that happens.
  const [transactions] = useState([
    {
      id: 1,
      title: "Salary",
      category: "Income",
      date: "2026-08-05",
      amount: 2500,
      type: "income",
    },
    {
      id: 2,
      title: "Grocery Shopping",
      category: "Food",
      date: "2026-08-04",
      amount: 78.5,
      type: "expense",
    },
    {
      id: 3,
      title: "Netflix",
      category: "Entertainment",
      date: "2026-07-16",
      amount: 14.99,
      type: "expense",
    },
    {
      id: 4,
      title: "Electricity Bill",
      category: "Utilities",
      date: "2026-07-15",
      amount: 95,
      type: "expense",
    },
    {
      id: 5,
      title: "Freelance Payment",
      category: "Income",
      date: "2026-07-10",
      amount: 600,
      type: "income",
    },
  ]);

  // Total income: sum of all "income" type transactions
  const totalIncome = useMemo(() => {
    return transactions
      .filter((item) => item.type === "income")
      .reduce((total, item) => total + Number(item.amount), 0);
  }, [transactions]);

  // Total expense: sum of all "expense" type transactions
  const totalExpense = useMemo(() => {
    return transactions
      .filter((item) => item.type === "expense")
      .reduce((total, item) => total + Number(item.amount), 0);
  }, [transactions]);

  // Balance: income minus expense
  const balance = totalIncome - totalExpense;

  // Average monthly income: groups income by month, then averages
  const averageMonthlyIncome = useMemo(() => {
    const monthlyIncome = {};

    transactions
      .filter((item) => item.type === "income")
      .forEach((item) => {
        const month = new Date(item.date).toLocaleString("en-US", {
          month: "short",
          year: "numeric",
        });
        monthlyIncome[month] = (monthlyIncome[month] || 0) + Number(item.amount);
      });

    const values = Object.values(monthlyIncome);
    if (values.length === 0) return 0;

    return values.reduce((total, amount) => total + amount, 0) / values.length;
  }, [transactions]);

  // Cash flow chart data: income + expense grouped by month, in date order
  const monthlyData = useMemo(() => {
    const months = {};

    transactions.forEach((item) => {
      const date = new Date(item.date);
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      const label = date.toLocaleString("en-US", { month: "short" });

      if (!months[key]) {
        months[key] = { key, month: label, income: 0, expense: 0 };
      }

      if (item.type === "income") months[key].income += Number(item.amount);
      if (item.type === "expense") months[key].expense += Number(item.amount);
    });

    return Object.values(months).sort((a, b) => (a.key > b.key ? 1 : -1));
  }, [transactions]);

  // Expense trend chart data: expenses grouped by month, in date order
  const expenseTrend = useMemo(() => {
    const months = {};

    transactions
      .filter((item) => item.type === "expense")
      .forEach((item) => {
        const date = new Date(item.date);
        const key = `${date.getFullYear()}-${date.getMonth()}`;
        const label = date.toLocaleString("en-US", { month: "short" });

        if (!months[key]) {
          months[key] = { key, month: label, amount: 0 };
        }
        months[key].amount += Number(item.amount);
      });

    return Object.values(months).sort((a, b) => (a.key > b.key ? 1 : -1));
  }, [transactions]);

  return (
    <div className="bg-white rounded-xl flex-1 p-6 ml-64">
      <Sidebar />

      {/* PAGE HEADER */}
      <div className="flex items-center justify-between p-1 border-b">
        <div>
          <h2 className="text-xl font-semibold">Reports</h2>
          <p className="text-sm text-muted-foreground">
            Analyze your income and expenses
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">
              Average Monthly Income
            </p>
            <p className="text-xl font-semibold font-mono text-emerald-500">
              ${averageMonthlyIncome.toFixed(2)}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Income</p>
            <p className="text-xl font-semibold font-mono text-emerald-500">
              ${totalIncome.toFixed(2)}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Expenses</p>
            <p className="text-xl font-semibold font-mono text-red-500">
              ${totalExpense.toFixed(2)}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Current Balance</p>
            <p
              className={`text-xl font-semibold font-mono ${
                balance >= 0 ? "text-emerald-500" : "text-red-500"
              }`}
            >
              ${balance.toFixed(2)}
            </p>
          </div>
        </div>

        {/* CASH FLOW CHART */}
        <div className="bg-white border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-lg">Cash Flow</h2>
              <p className="text-sm text-muted-foreground">
                Income vs Expenses
              </p>
            </div>

            <div className="flex items-center gap-5 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span>Income</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span>Expenses</span>
              </div>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" name="Income" fill="#22c55e" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" name="Expenses" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* EXPENSE TREND CHART */}
        <div className="bg-white border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-lg">Expense Trend</h2>
              <p className="text-sm text-muted-foreground">
                Monthly expense trend
              </p>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={expenseTrend}>
                <CartesianGrid strokeDasharray="4 4" vertical horizontal />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="amount"
                  name="Expenses"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="#6366f1"
                  fillOpacity={0.15}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* EMPTY STATE */}
        {transactions.length === 0 && (
          <div className="border rounded-xl p-8 text-center">
            <p className="font-medium">No transaction data available</p>
            <p className="text-sm text-muted-foreground mt-1">
              Reports will appear here once transactions are added.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}