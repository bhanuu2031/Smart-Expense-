import { FileText, Edit3, Trash2 } from "lucide-react";
import { categoryColors, categoryIcons } from "@/components/common/CategoryIcons";

export default function TransactionsTable({ transactions, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Confidence</th>
            <th className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {transactions.map((t) => {
            const Icon = categoryIcons[t.category] || FileText;
            return (
              <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900">{new Date(t.date).toLocaleDateString()}</td>
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-gray-900">{t.description}</p>
                  <p className="text-xs text-gray-500">{t.merchant} • {t.type}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div
                      className="h-8 w-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: (categoryColors[t.category] || "#9CA3AF") + "20" }}
                    >
                      <Icon className="h-4 w-4" style={{ color: categoryColors[t.category] || "#9CA3AF" }} />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{t.category}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-semibold">
                  <span className={t.amount >= 0 ? "text-green-600" : "text-gray-900"}>
                    {t.amount >= 0 ? "+" : "-"}${Math.abs(t.amount).toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${t.confidence * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{(t.confidence * 100).toFixed(0)}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-right space-x-2">
                  <button onClick={() => onEdit(t)} className="text-blue-600 hover:text-blue-900">
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button onClick={() => onDelete(t.id)} className="text-red-600 hover:text-red-900">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {transactions.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
          <p className="text-gray-600">Try uploading a file or add sample data</p>
        </div>
      )}
    </div>
  );
}
