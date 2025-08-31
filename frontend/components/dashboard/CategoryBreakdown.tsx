import { FileText } from "lucide-react";
import { categoryColors, categoryIcons } from "@/components/common/CategoryIcons";

export default function CategoryBreakdown({ transactions }) {
  const expenses = transactions.filter(t => t.amount < 0);
  const total = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const categories = [...new Set(expenses.map(t => t.category))];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Category Breakdown</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const Icon = categoryIcons[cat] || FileText;
          const amount = expenses.filter(e => e.category === cat).reduce((s, e) => s + Math.abs(e.amount), 0);
          const percent = ((amount / total) * 100).toFixed(1);

          return (
            <div key={cat} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div
                  className="h-10 w-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: (categoryColors[cat] || "#9CA3AF") + "20" }}
                >
                  <Icon className="h-5 w-5" style={{ color: categoryColors[cat] || "#9CA3AF" }} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{cat}</p>
                  <p className="text-sm text-gray-600">{percent}% of expenses</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${amount.toLocaleString()}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
