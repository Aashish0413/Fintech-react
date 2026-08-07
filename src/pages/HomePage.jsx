import { Sidebar } from "@/components/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DollarSign,
  MoveDownRight,
  MoveUpRight,
  TrendingDown,
  TrendingUp,
  UserRound,
  Wallet,
} from "lucide-react";
import { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { PieChart, Pie, Cell } from "recharts";

export function HomePage() {
  const [showForm, setShowForm] = useState(false);
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: "Dividend Payment",
      category: "Income",
      amount: 85.2,
      date: "Aug 19, 2026",
      type: "income",
    },
    {
      id: 2,
      title: "Salary",
      category: "Income",
      amount: 1250,
      date: "Aug 18, 2026",
      type: "income",
    },
    {
      id: 3,
      title: "Netflix Subscription",
      category: "Entertainment",
      amount: 15.99,
      date: "Aug 17, 2026",
      type: "expense",
    },
    {
      id: 4,
      title: "Rent",
      category: "Housing",
      amount: 1200,
      date: "Jul 10, 2026",
      type: "expense",
    },
  ]);

  const [newTransaction, setNewTransaction] = useState({
    title: "",
    category: "",
    amount: "",
    type: "expense",
  });

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  // Placeholder default budget until backend/settings provides a real one
  const budget = 5000;

  const remainingBudget = budget - totalExpense;

  const budgetUsedPercent =
    budget > 0 ? (totalExpense / budget) * 100 : 0;

  const categoryTotals = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = 0;
      }

      acc[item.category] += item.amount;

      return acc;
    }, {});

  const Piedata = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  const data = transactions.reduce((acc, item) => {
    const month = item.date.split(" ")[0];

    const existingMonth = acc.find((data) => data.month === month);

    if (existingMonth) {
      if (item.type === "income") {
        existingMonth.income += item.amount;
      } else {
        existingMonth.expense += item.amount;
      }
    } else {
      acc.push({
        month,
        income: item.type === "income" ? item.amount : 0,
        expense: item.type === "expense" ? item.amount : 0,
      });
    }

    return acc;
  }, []);

  const COLORS = [
    "#f59e0b", // Orange
    "#3b82f6", // Blue
    "#8b5cf6", // Purple
    "#22c55e", // Green
    "#06b6d4", // Cyan
    "#84cc16", // Lime
    "#ef4444", // Red
  ];

 
  const monthlyTotals = useMemo(() => {
    const groups = {};

    transactions.forEach((item) => {
      const date = new Date(item.date);
      const key = date.getFullYear() * 12 + date.getMonth(); 

      if (!groups[key]) {
        groups[key] = { key, date, income: 0, expense: 0 };
      }

      if (item.type === "income") {
        groups[key].income += item.amount;
      } else {
        groups[key].expense += item.amount;
      }
    });

    return Object.values(groups).sort((a, b) => b.key - a.key); 
  }, [transactions]);

  const currentMonth = monthlyTotals[0] || null;
  const previousMonth = monthlyTotals[1] || null;

  // Returns null when there's no previous month to compare against
  // (so the UI can hide the badge instead of showing a fake 0%)
  const percentChange = (currentValue, previousValue) => {
    if (previousMonth === null || previousValue === 0) return null;
    return ((currentValue - previousValue) / previousValue) * 100;
  };

  const incomeChange = currentMonth
    ? percentChange(currentMonth.income, previousMonth?.income ?? 0)
    : null;

  const expenseChange = currentMonth
    ? percentChange(currentMonth.expense, previousMonth?.expense ?? 0)
    : null;

  const currentBalance = currentMonth
    ? currentMonth.income - currentMonth.expense
    : null;
  const previousBalance = previousMonth
    ? previousMonth.income - previousMonth.expense
    : null;

  const balanceChange =
    currentBalance !== null && previousBalance !== null
      ? percentChange(currentBalance, previousBalance)
      : null;


  const TrendBadge = ({ value }) => {
    if (value === null) {
      return (
        <span className="text-xs text-muted-foreground">
          No prior month data
        </span>
      );
    }

    const isPositive = value >= 0;

    return (
      <div className="flex items-center gap-1 mt-3">
        {isPositive ? (
          <MoveUpRight className="text-green-500 w-4 h-4" />
        ) : (
          <MoveDownRight className="text-red-500 w-4 h-4" />
        )}
        <span
          className={`text-xs ${
            isPositive ? "text-green-600" : "text-red-600"
          }`}
        >
          {isPositive ? "+" : ""}
          {value.toFixed(1)}%
        </span>
        <span className="text-xs text-muted-foreground">vs last month</span>
      </div>
    );
  };

  // Label for the Spending Breakdown card — uses the most recent
  // transaction's month/year, falling back to today's date if empty
  const spendingBreakdownLabel = currentMonth
    ? currentMonth.date.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      })
    : new Date().toLocaleString("en-US", { month: "long", year: "numeric" });

  const addTransaction = () => {
    if (
      !newTransaction.title ||
      !newTransaction.category ||
      !newTransaction.amount
    ) {
      return;
    }

    const transaction = {
      id: Date.now(),
      title: newTransaction.title,
      category: newTransaction.category,
      amount: Number(newTransaction.amount),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      type: newTransaction.type,
    };

    setTransactions([...transactions, transaction]);

    setNewTransaction({
      title: "",
      category: "",
      amount: "",
      type: "expense",
    });

    setShowForm(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />
      {/* Main Content */}
      <main className="flex-1 p-6 ml-64">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-bold text-3xl flex items-center gap-3">
              Good Morning, Ankit
            </h1>

            <p className="text-muted-foreground">Check your finance today</p>
          </div>

          <div className="flex gap-3">
            <Button onClick={() => setShowForm(true)}>+ Add Expense</Button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white border rounded-xl p-6 mt-6">
            <h2 className="font-semibold text-lg mb-4">Add Transaction</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="Transaction title"
                value={newTransaction.title}
                onChange={(e) =>
                  setNewTransaction({
                    ...newTransaction,
                    title: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Category"
                value={newTransaction.category}
                onChange={(e) =>
                  setNewTransaction({
                    ...newTransaction,
                    category: e.target.value,
                  })
                }
              />

              <Input
                type="number"
                placeholder="Amount"
                value={newTransaction.amount}
                onChange={(e) =>
                  setNewTransaction({
                    ...newTransaction,
                    amount: e.target.value,
                  })
                }
              />

              <select
                className="border rounded-md px-3"
                value={newTransaction.type}
                onChange={(e) =>
                  setNewTransaction({
                    ...newTransaction,
                    type: e.target.value,
                  })
                }
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="flex gap-3 mt-5">
              <Button onClick={addTransaction}>Add Transaction</Button>

              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">
          {/* Total Balance */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <p className="text-xs text-muted-foreground">Total Balance</p>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Wallet />
              </div>
            </div>

            <h2 className="text-2xl font-bold">${totalBalance.toFixed(2)}</h2>

            <TrendBadge value={balanceChange} />
          </div>

          {/* Income */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <p className="text-xs text-muted-foreground">Monthly Income</p>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <TrendingUp />
              </div>
            </div>

            <h2 className="text-2xl font-bold">${totalIncome.toFixed(2)}</h2>

            <TrendBadge value={incomeChange} />
          </div>

          {/* Expense */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <p className="text-xs text-muted-foreground">Monthly Expense</p>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <TrendingDown />
              </div>
            </div>

            <h2 className="text-2xl font-bold">${totalExpense.toFixed(2)}</h2>

            <TrendBadge value={expenseChange} />
          </div>

          {/* Budget */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <p className="text-xs text-muted-foreground">Budget Remaining</p>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <DollarSign />
              </div>
            </div>

            <h2 className="text-2xl font-bold">
              ${remainingBudget.toFixed(2)}
            </h2>

            <div className="flex items-center gap-1 mt-3">
              <span className="text-xs text-muted-foreground">
                {budgetUsedPercent.toFixed(1)}% of budget used
              </span>
            </div>
          </div>
        </div>

        {/* Cash Flow Placeholder */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
          {/* Cash Flow */}
          <div className=" bg-white border rounded-xl p-6">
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
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span>Expenses</span>
                </div>
              </div>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />
                  <Legend />

                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#22c55e"
                    fill="#22c55e"
                    fillOpacity={0.12}
                  />

                  <Area
                    type="monotone"
                    dataKey="expense"
                    stroke="#ef4444"
                    fill="#ef4444"
                    fillOpacity={0.12}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Spending Breakdown */}
          <div className="bg-white border rounded-xl p-6">
            <h2 className="font-semibold text-lg">Spending Breakdown</h2>

            <p className="text-sm text-muted-foreground mb-5">
              {spendingBreakdownLabel}
            </p>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={Piedata}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                  >
                    {Piedata.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 space-y-3">
              {Piedata.slice(0, 4).map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    />

                    <span className="text-sm">{item.name}</span>
                  </div>

                  <span className="font-medium">
                    ${item.value.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-border rounded-xl mt-10 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground">
              Recent Transactions
            </h3>

            <span className="text-xs text-muted-foreground">
              Showing {transactions.length} transactions
            </span>
          </div>

          {transactions.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 px-5 py-4 border-b border-border hover:bg-gray-100 transition-colors"
            >
              {/* Icon */}
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  item.type === "income" ? "bg-green-100" : "bg-red-100"
                }`}
              >
                {item.type === "income" ? (
                  <TrendingUp className="w-5 h-5 text-green-600" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-600" />
                )}
              </div>

              {/* Transaction information */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{item.title}</p>

                <p className="text-xs text-muted-foreground">
                  {item.category} • {item.date}
                </p>
              </div>

              {/* Amount */}
              <span
                className={`text-sm font-semibold font-mono ${
                  item.type === "income" ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {item.type === "income" ? "+" : "-"}${item.amount.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}