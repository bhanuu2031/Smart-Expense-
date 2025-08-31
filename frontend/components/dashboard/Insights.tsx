export default function Insights({ expenses, income }) {
  const totalExpenses = Object.values(expenses).reduce((a, b) => a + b, 0);
  const rent = expenses["Housing"] || 0;
  const food = expenses["Food & Dining"] || 0;

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">💡 Smart Insights</h3>
      <ul className="space-y-2 text-gray-700 dark:text-gray-200">
        <li>🏠 Rent is {(rent / totalExpenses * 100).toFixed(1)}% of total expenses</li>
        <li>🍕 Food makes up {(food / totalExpenses * 100).toFixed(1)}% of your spending</li>
        <li>💰 Savings = ₹{(income - totalExpenses).toFixed(0)} this year</li>
      </ul>
    </div>
  );
}
