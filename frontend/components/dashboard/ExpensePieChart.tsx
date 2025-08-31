import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

export default function ExpensePieChart({ transactions }) {
  const expenses = transactions.filter(t => t.amount < 0);
  const categories = [...new Set(expenses.map(t => t.category))];
  const data = categories.map(cat => ({
    name: cat,
    value: expenses.filter(e => e.category === cat).reduce((sum, e) => sum + Math.abs(e.amount), 0)
  }));

  const colors = ["#10B981", "#3B82F6", "#8B5CF6", "#F59E0B", "#EF4444"];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Expense Categories</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={120} innerRadius={60} paddingAngle={5}>
              {data.map((entry, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
