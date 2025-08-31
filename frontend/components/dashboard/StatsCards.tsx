import { TrendingUp, DollarSign, Wallet, CreditCard } from "lucide-react";

export default function StatsCards({ income, expenses }) {
  const net = income - expenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-600">Total Income</p>
        <p className="text-2xl font-bold text-green-600">${income.toLocaleString()}</p>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-600">Total Expenses</p>
        <p className="text-2xl font-bold text-red-600">${expenses.toLocaleString()}</p>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-600">Net</p>
        <p className={`text-2xl font-bold ${net >= 0 ? "text-green-600" : "text-red-600"}`}>
          ${Math.abs(net).toLocaleString()}
        </p>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-600">Transactions</p>
        <p className="text-2xl font-bold text-blue-600">{income + expenses > 0 ? 15 : 0}</p>
      </div>
    </div>
  );
}
