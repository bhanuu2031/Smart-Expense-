"use client";
import { useState } from "react";

export default function BudgetPlanner({ categories, expenses }) {
  const [budgets, setBudgets] = useState({ Food: 500, Shopping: 800, Transport: 300 });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">🔔 Budget Planner</h3>
      <div className="space-y-4">
        {Object.keys(budgets).map((cat) => {
          const spent = expenses[cat] || 0;
          const limit = budgets[cat];
          const percent = ((spent / limit) * 100).toFixed(1);
          const over = spent > limit;
          return (
            <div key={cat}>
              <div className="flex justify-between text-sm font-medium">
                <span>{cat}</span>
                <span className={over ? "text-red-500" : "text-gray-600"}>
                  ₹{spent.toFixed(0)} / ₹{limit}
                </span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className={`h-2 rounded-full ${over ? "bg-red-500" : "bg-blue-500"}`}
                  style={{ width: `${Math.min(100, percent)}%` }}
                />
              </div>
              {over && <p className="text-red-600 text-xs mt-1">⚠ Over budget!</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
