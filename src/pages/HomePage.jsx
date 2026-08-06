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
import { Link, useLocation } from "react-router-dom";

export function HomePage() {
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
      <aside className="w-64 bg-white border-r flex flex-col">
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
      <main className="flex-1 p-6">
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
        <div className="bg-white border rounded-xl p-6 mt-8">
          <h2 className="font-semibold text-lg">Cash Flow</h2>
          <p className="text-sm text-muted-foreground">
            Income vs Expenses - Last 8 Months
          </p>

          <div className="h-72 flex items-center justify-center text-muted-foreground">
            Recharts Line Chart Here
          </div>
        </div>
      </main>
    </div>
  );
}
