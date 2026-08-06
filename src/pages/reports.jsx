import { Sidebar } from "@/components/sidebar";
import { Button } from "@/components/ui/button";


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
  const data = [
    { month: "Jan", income: 5200, expense: 5100 },
    { month: "Feb", income: 4900, expense: 4900 },
    { month: "Mar", income: 6100, expense: 5600 },
    { month: "Apr", income: 4700, expense: 5000 },
    { month: "May", income: 6800, expense: 6200 },
    { month: "Jun", income: 5900, expense: 5700 },
    { month: "Jul", income: 6400, expense: 5800 },
    { month: "Aug", income: 6100, expense: 5700 },
  ];

  const linedata = [
    { month: "Jan", amount: 1300 },
    { month: "Feb", amount: 800 },
    { month: "Mar", amount: 2100 },
    { month: "Apr", amount: 300 },
    { month: "May", amount: 2100 },
    { month: "Jun", amount: 1800 },
    { month: "Jul", amount: 1300 },
    { month: "Aug", amount: 3600 },
  ];
  return (
    <div className="bg-white  rounded-xl flex-1 p-6 ml-64">
      <Sidebar />

      <div className="flex items-center justify-between p-1 border-b ">
        <div>
          <h2 className="text-xl font-semibold">Reports</h2>
          <p className="text-sm text-muted-foreground">See your Report</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className=" mt-4 flex gap-1 rounded-lg p-1 w-fit bg-gray-400">
          <Button>Overview</Button>
          <Button>Categories</Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className=" border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">
              Average Monthly Income
            </p>
            <p className="text-xl font-semibold font-mono text-emerald-500">
              {" "}
              $5,5500.50
            </p>
          </div>
          <div className=" border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">
              Average Monthly Income
            </p>
            <p className="text-xl font-semibold font-mono text-emerald-500">
              {" "}
              $5,5500.50
            </p>
          </div>
          <div className=" border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">
              Average Monthly Income
            </p>
            <p className="text-xl font-semibold font-mono text-emerald-500">
              {" "}
              $5,5500.50
            </p>
          </div>
          <div className=" border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">
              Average Monthly Income
            </p>
            <p className="text-xl font-semibold font-mono text-emerald-500">
              {" "}
              $5,5500.50
            </p>
          </div>
        </div>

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
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span>Expenses</span>
              </div>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar dataKey="income" fill="#22c55e" radius={[6, 6, 0, 0]} />

                <Bar dataKey="expense" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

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
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span>Expenses</span>
              </div>
            </div>
          </div>

         <div className="h-80">
  <ResponsiveContainer width="100%" height="100%">
    <AreaChart data={linedata}>
      <CartesianGrid
        strokeDasharray="4 4"
        vertical={true}
        horizontal={true}
      />

      <XAxis
        dataKey="month"
        axisLine={false}
        tickLine={false}
      />

      <YAxis
        axisLine={false}
        tickLine={false}
        tickFormatter={(value) => `$${value / 1000}k`}
      />

      <Tooltip />

      <Area
        type="monotone"
        dataKey="amount"
        stroke="#6366f1"
        strokeWidth={3}
        fill="#6366f1"
        fillOpacity={0.15}
      />
    </AreaChart>
  </ResponsiveContainer>
</div>
        </div>
      </div>


      
    </div>
  );
}
