import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { TrendingUp, TrendingDown} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sidebar } from "@/components/sidebar";

export function Transaction() {
  //     const data = [
  //   {
  //     title: "Salary",
  //     category: "Income",
  //     date: "20 Aug 2026",
  //     amount: "$4,500",
  //   },
  //   {
  //     title: "Netflix",
  //     category: "Entertainment",
  //     date: "19 Aug 2026",
  //     amount: "-$15.99",
  //   },
  //   {
  //     title: "Shopping",
  //     category: "Lifestyle",
  //     date: "18 Aug 2026",
  //     amount: "-$120.00",
  //   },
  // ];

  return (
    <div className="bg-white  rounded-xl flex-1 p-6 ml-64">
      <Sidebar/>
      <div className="flex items-center justify-between p-1 border-b ">
        <div>
          <h2 className="text-xl font-semibold">Transactions</h2>
          <p className="text-sm text-muted-foreground">
            Manage all your income and expense records.
          </p>
        </div>

        <Button>+ Add Transaction</Button>
      </div>

    <div className="flex items-center gap-4 p-5 border-b">

  {/* Search */}
  <Input
    placeholder="Search transactions..."
    className="flex-1"
  />

  {/* Category */}
  <select className="h-10 rounded-md border bg-background px-4">
    <option>All Categories</option>
    <option>All Categories</option>
    <option>All Categories</option>
    <option>All Categories</option>
    <option>All Categories</option>
    <option>All Categories</option>
    <option>All Categories</option>
  </select>

  {/* Type */}
  <select className="h-10 rounded-md border bg-background px-4">
    <option>All Types</option>
    <option>All Types</option>
    <option>All Types</option>

  </select>

  {/* Push Export to right */}
  <div className="ml-auto">
    <Button variant="outline">
      Export
    </Button>
  </div>

</div>
      {/* Table */}

      <div className="m-5 overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>

              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            <TableRow>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>

                  <div>
                    <p className="font-medium">Salary</p>

                    <p className="text-xs text-muted-foreground">
                      Monthly Income
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>Income</TableCell>

              <TableCell>Aug 20, 2026</TableCell>

              <TableCell className="text-right font-semibold text-green-600">
                +$2,500.00
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  </div>

                  <div>
                    <p className="font-medium">Grocery Shopping</p>

                    <p className="text-xs text-muted-foreground">Supermarket</p>
                  </div>
                </div>
              </TableCell>

              <TableCell>Food</TableCell>

              <TableCell>Aug 18, 2026</TableCell>

              <TableCell className="text-right font-semibold text-red-600">
                -$78.50
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  </div>

                  <div>
                    <p className="font-medium">Netflix</p>

                    <p className="text-xs text-muted-foreground">
                      Subscription
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>Entertainment</TableCell>

              <TableCell>Aug 16, 2026</TableCell>

              <TableCell className="text-right font-semibold text-red-600">
                -$14.99
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  </div>

                  <div>
                    <p className="font-medium">Electricity Bill</p>

                    <p className="text-xs text-muted-foreground">Utility</p>
                  </div>
                </div>
              </TableCell>

              <TableCell>Utilities</TableCell>

              <TableCell>Aug 15, 2026</TableCell>

              <TableCell className="text-right font-semibold text-red-600">
                -$95.00
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
