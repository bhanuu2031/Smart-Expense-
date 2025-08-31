import { FileText } from "lucide-react";
import { categoryColors, categoryIcons } from "@/components/common/CategoryIcons";

export default function RecentTransactions({ transactions }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
      </div>
      <div className="space-y-3">
        {transactions.slice(0, 5).map((t) => {
          const Icon = categoryIcons[t.category] || FileText;
          return (
            <div key={t.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div
                className="h-10 w-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: (categoryColors[t.category] || "#9CA3AF") + "20" }}
              >
                <Icon className="h-5 w-5" style={{ color: categoryColors[t.category] || "#9CA3AF" }} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{t.description}</p>
                <p className="text-sm text-gray-600">{t.merchant} • {t.date}</p>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${t.amount >= 0 ? "text-green-600" : "text-gray-900"}`}>
                  {t.amount >= 0 ? "+" : "-"}${Math.abs(t.amount).toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">{(t.confidence * 100).toFixed(0)}% confidence</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
