import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { TrendingUp, TrendingDown } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sidebar } from "@/components/sidebar";
import { useState } from "react";

export function Transaction() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newTransaction, setNewTransaction] = useState({
    title: "",
    description: "",
    category: "",
    amount: "",
    type: "expense",
    date: "",
  });
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: "Salary",
      description: "Monthly Income",
      category: "Income",
      date: "Aug 20, 2026",
      amount: 2500,
      type: "income",
    },
    {
      id: 2,
      title: "Grocery Shopping",
      description: "Supermarket",
      category: "Food",
      date: "Aug 18, 2026",
      amount: 78.5,
      type: "expense",
    },
    {
      id: 3,
      title: "Netflix",
      description: "Subscription",
      category: "Entertainment",
      date: "Aug 16, 2026",
      amount: 14.99,
      type: "expense",
    },
    {
      id: 4,
      title: "Electricity Bill",
      description: "Utility",
      category: "Utilities",
      date: "Aug 15, 2026",
      amount: 95,
      type: "expense",
    },
  ]);

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    const matchesType = selectedType === "all" || item.type === selectedType;

    return matchesSearch && matchesCategory && matchesType;
  });

  const categories = [
    "all",
    ...new Set(transactions.map((item) => item.category)),
  ];

  const addTransaction = () => {
    if (
      !newTransaction.title ||
      !newTransaction.category ||
      !newTransaction.amount ||
      !newTransaction.date
    ) {
      return;
    }

      if (editingId) {
    setTransactions(
      transactions.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: newTransaction.title,
              description: newTransaction.description,
              category: newTransaction.category,
              amount: Number(newTransaction.amount),
              type: newTransaction.type,
              date: newTransaction.date,
            }
          : item
      )
    );
  } else {
    const transaction = {
      id: Date.now(),
      title: newTransaction.title,
      description: newTransaction.description,
      category: newTransaction.category,
      date: newTransaction.date,
      amount: Number(newTransaction.amount),
      type: newTransaction.type,
    };

    setTransactions([...transactions, transaction]);
  }

setNewTransaction({
  title: "",
  description: "",
  category: "",
  amount: "",
  type: "expense",
  date: "",
});

setEditingId(null);
setShowForm(false);
  };
  const editTransaction = (item) => {
  setEditingId(item.id);

  setNewTransaction({
    title: item.title,
    description: item.description,
    category: item.category,
    amount: item.amount,
    type: item.type,
    date: item.date,
  });

  setShowForm(true);
};

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-white  rounded-xl flex-1 p-6 ml-64">
      <Sidebar />
      <div className="flex items-center justify-between p-1 border-b ">
        <div>
          <h2 className="text-xl font-semibold">Transactions</h2>
          <p className="text-sm text-muted-foreground">
            Manage all your income and expense records.
          </p>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Blurred Background */}
            <div
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              onClick={() => setShowForm(false)}
            />

            {/* Form */}
            <div className="relative z-10 w-full max-w-lg bg-white rounded-xl shadow-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Add Transaction</h2>

                  <p className="text-sm text-muted-foreground">
                    Add a new income or expense
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-500 hover:text-gray-900 text-xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="text-sm font-medium">
                    Transaction Title
                  </label>

                  <Input
                    className="mt-1"
                    placeholder="e.g. Grocery Shopping"
                    value={newTransaction.title}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        title: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium">Description</label>

                  <Input
                    className="mt-1"
                    placeholder="e.g. Monthly groceries"
                    value={newTransaction.description}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Category + Type */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Category</label>

                    <Input
                      className="mt-1"
                      placeholder="Food"
                      value={newTransaction.category}
                      onChange={(e) =>
                        setNewTransaction({
                          ...newTransaction,
                          category: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Type</label>

                    <select
                      className="w-full border rounded-md px-3 py-2 mt-1"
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
                </div>

                {/* Amount + Date */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Amount</label>

                    <Input
                      type="number"
                      className="mt-1"
                      placeholder="0.00"
                      value={newTransaction.amount}
                      onChange={(e) =>
                        setNewTransaction({
                          ...newTransaction,
                          amount: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Date</label>

                    <Input
                      type="date"
                      className="mt-1"
                      value={newTransaction.date}
                      onChange={(e) =>
                        setNewTransaction({
                          ...newTransaction,
                          date: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>

                <Button onClick={addTransaction}>Add Transaction</Button>
              </div>
            </div>
          </div>
        )}
        <Button onClick={() => setShowForm(true)}>+ Add Transaction</Button>
      </div>

      <div className="flex items-center gap-4 p-5 border-b">
        {/* Search */}
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search transactions..."
        />

        {/* Category */}
        <select
          className="border rounded-md px-3 py-2"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "all" ? "All Categories" : category}
            </option>
          ))}
        </select>
        {/* Type */}
        <select
          className="border rounded-md px-3 py-2"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>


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
    <TableHead className="text-right">Actions</TableHead>
  </TableRow>
</TableHeader>

          <TableBody>
            {filteredTransactions.map((item) => (
              <TableRow key={item.id}>
                {/* Description */}
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        item.type === "income" ? "bg-green-100" : "bg-red-100"
                      }`}
                    >
                      {item.type === "income" ? (
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-600" />
                      )}
                    </div>

                    <div>
                      <p className="font-medium">{item.title}</p>

                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </TableCell>

                {/* Category */}
                <TableCell>{item.category}</TableCell>

                {/* Date */}
                <TableCell>{item.date}</TableCell>

                {/* Amount */}
                <TableCell
                  className={`text-right font-semibold ${
                    item.type === "income" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {item.type === "income" ? "+" : "-"}${item.amount.toFixed(2)}
                </TableCell>
                
               {/* Actions */}
<TableCell className="text-right">
  <div className="flex justify-end gap-2">

    <Button
      variant="outline"
      size="sm"
      onClick={() => editTransaction(item)}
    >
      Edit
    </Button>

    <Button
      variant="destructive"
      size="sm"
      onClick={() => deleteTransaction(item.id)}
    >
      Delete
    </Button>

  </div>
</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
