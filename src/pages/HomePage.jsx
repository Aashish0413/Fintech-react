import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DollarSign,
  LayoutDashboard,
  LogOut,
  MoveDownRight,
  MoveUpRight,
  PiggyBank,
  ReceiptText,
  Settings,
  TrendingDown,
  TrendingUp,
  UserRound,
  Wallet,
  BarChart3,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  PieChart,
  Pie,
  Cell,

} from "recharts";
import { Link, useLocation } from "react-router-dom";

export function HomePage() {
    const data = [
  { month: "Jan", expense: 5200 },
  { month: "Feb", expense: 5000 },
  { month: "Mar", expense: 5600 },
  { month: "Apr", expense: 5100 },
  { month: "May", expense: 6200 },
  { month: "Jun", expense: 5700 },
  { month: "Jul", expense: 5850 },
  { month: "Aug", expense: 5700 },
];

const Piedata = [
  { name: "Housing", value: 1450.0 },
  { name: "Shopping", value: 322.81 },
  { name: "Utilities", value: 149.39 },
  { name: "Food & Dining", value: 116.83 },
  { name: "Healthcare", value: 85.0 },
  { name: "Transportation", value: 70.6 },
  { name: "Entertainment", value: 25.98 },
];

const COLORS = [
  "#f59e0b", // Orange
  "#3b82f6", // Blue
  "#8b5cf6", // Purple
  "#22c55e", // Green
  "#06b6d4", // Cyan
  "#84cc16", // Lime
  "#ef4444", // Red
];
  const location = useLocation();

  const linkClass = (path) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      location.pathname === path
        ? "bg-indigo-600 text-white"
        : "text-muted-foreground hover:bg-gray-100"
    }`;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col fixed left-0 top-0 h-screen">
        <div className="flex items-center gap-3 p-6 border-b">
          <div className="bg-indigo-500 text-white p-2 rounded-lg">
            <PiggyBank size={22} />
          </div>

          <div>
            <h2 className="font-bold text-lg">Expense Track</h2>
            <p className="text-xs text-muted-foreground">Personal Finance</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link to="/" className={linkClass("/")}>
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link to="/transactions" className={linkClass("/transactions")}>
            <ReceiptText size={18} />
            Transactions
          </Link>
          <Link to="/reports" className={linkClass("/reports")}>
            <BarChart3 size={18} />
            Reports
          </Link>

          <Link to="/settings" className={linkClass("/settings")}>
            <Settings size={18} />
            Settings
          </Link>
        </nav>

        <div className="p-4 border-t">
          <Button variant="outline" className="w-full">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 ml-64">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-bold text-3xl flex items-center gap-3">
              Good Morning, Ankit
              <UserRound />
            </h1>

            <p className="text-muted-foreground">Check your finance today</p>
          </div>

          <div className="flex gap-3">
            <Input type="date" className="w-44" />
            <Button>+ Add Expense</Button>
          </div>
        </div>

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

            <h2 className="text-2xl font-bold">$3,440.44</h2>

            <div className="flex items-center gap-1 mt-3">
              <MoveUpRight className="text-green-500 w-4 h-4" />
              <span className="text-xs text-green-600">+8.2%</span>
              <span className="text-xs text-muted-foreground">
                vs last month
              </span>
            </div>
          </div>

          {/* Income */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <p className="text-xs text-muted-foreground">Monthly Income</p>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <TrendingUp />
              </div>
            </div>

            <h2 className="text-2xl font-bold">$5,697.70</h2>

            <div className="flex items-center gap-1 mt-3">
              <MoveUpRight className="text-green-500 w-4 h-4" />
              <span className="text-xs text-green-600">+3.5%</span>
              <span className="text-xs text-muted-foreground">
                vs last month
              </span>
            </div>
          </div>

          {/* Expense */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <p className="text-xs text-muted-foreground">Monthly Expense</p>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <TrendingDown />
              </div>
            </div>

            <h2 className="text-2xl font-bold">$2,220.61</h2>

            <div className="flex items-center gap-1 mt-3">
              <MoveDownRight className="text-red-500 w-4 h-4" />
              <span className="text-xs text-red-600">-2.1%</span>
              <span className="text-xs text-muted-foreground">
                vs last month
              </span>
            </div>
          </div>

          {/* Budget */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <p className="text-xs text-muted-foreground">Budget Remaining</p>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <DollarSign />
              </div>
            </div>

            <h2 className="text-2xl font-bold">$1,229.39</h2>

            <div className="flex items-center gap-1 mt-3">
              <MoveUpRight className="text-green-500 w-4 h-4" />
              <span className="text-xs text-green-600">+1.8%</span>
              <span className="text-xs text-muted-foreground">
                vs last month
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
          Income vs Expenses - Last 8 Months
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
    <h2 className="font-semibold text-lg">
      Spending Breakdown
    </h2>

    <p className="text-sm text-muted-foreground mb-5">
      August 2024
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
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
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
                backgroundColor: COLORS[index],
              }}
            />

            <span className="text-sm">
              {item.name}
            </span>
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
      Showing 5 of 20
    </span>
  </div>

  <div className="flex items-center gap-4 px-5 py-4 border-b border-border hover:bg-gray-100 transition-colors">
    <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
      <TrendingUp className="w-5 h-5 text-green-600" />
    </div>

    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium">Dividend Payment</p>
      <p className="text-xs text-muted-foreground">
        Income • Aug 19, 2026
      </p>
    </div>

    <span className="text-sm font-semibold text-emerald-600 font-mono">
      +$85.20
    </span>
  </div>

  <div className="flex items-center gap-4 px-5 py-4 border-b border-border hover:bg-gray-100 transition-colors">
    <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
      <TrendingUp className="w-5 h-5 text-green-600" />
    </div>

    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium">Salary</p>
      <p className="text-xs text-muted-foreground">
        Income • Aug 18, 2026
      </p>
    </div>

    <span className="text-sm font-semibold text-emerald-600 font-mono">
      +$1,250.00
    </span>
  </div>

  <div className="flex items-center gap-4 px-5 py-4 hover:bg-gray-100 transition-colors">
    <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center shrink-0">
      <TrendingDown className="w-5 h-5 text-red-600" />
    </div>

    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium">Netflix Subscription</p>
      <p className="text-xs text-muted-foreground">
        Entertainment • Aug 17, 2026
      </p>
    </div>

    <span className="text-sm font-semibold text-red-600 font-mono">
      -$15.99
    </span>
  </div>

</div>
      </main>
    </div>
  );
}
