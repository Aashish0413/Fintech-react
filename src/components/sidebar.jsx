import { Button } from "@/components/ui/button";
import { BarChart3, LayoutDashboard, LogOut, PiggyBank, ReceiptText, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import {useLocation } from "react-router-dom";

export function Sidebar(){
      const location = useLocation();

  const linkClass = (path) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      location.pathname === path
        ? "bg-indigo-600 text-white"
        : "text-muted-foreground hover:bg-gray-100"
    }`;

    return(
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
    );
}