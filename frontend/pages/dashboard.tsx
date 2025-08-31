"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import StatsCards from "@/components/dashboard/StatsCards";
import ExpensePieChart from "@/components/dashboard/ExpensePieChart";
import MonthlyTrendsChart from "@/components/dashboard/MonthlyTrendsChart";
import CategoryBreakdown from "@/components/dashboard/CategoryBreakdown";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import BudgetPlanner from "@/components/dashboard/BudgetPlanner";
import Insights from "@/components/dashboard/Insights";
import AnimatedCharts from "@/components/dashboard/AnimatedCharts";
import AISearch from "@/components/ai/AISearch";
import { sampleTransactions } from "@/utils/sampleData";

export default function Dashboard() {
  const [user, setUser] = useState<{ name: string } | null>(null);

  // ✅ Load logged-in user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser({ name: "Guest" });
    }
  }, []);

  const totalIncome = sampleTransactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = sampleTransactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const expensesByCategory = sampleTransactions.reduce((acc, t) => {
    if (t.amount < 0) {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    }
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value,
    color: "#" + Math.floor(Math.random() * 16777215).toString(16),
  }));

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out!");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* 🔹 Navbar (with user) */}
      <Navbar user={user || { name: "Guest" }} onLogout={handleLogout} />

      <main className="max-w-7xl mx-auto p-6 space-y-8 fade-in">
        {/* 🔹 Stats Cards */}
        <StatsCards income={totalIncome} expenses={totalExpenses} />

        {/* 🔹 AI Search */}
        <section className="card">
          <AISearch />
        </section>

        {/* 🔹 Smart Insights */}
        <section className="card">
          <Insights expenses={expensesByCategory} income={totalIncome} />
        </section>

        {/* 🔹 Budget Planner */}
        <section className="card">
          <BudgetPlanner
            categories={Object.keys(expensesByCategory)}
            expenses={expensesByCategory}
          />
        </section>

        {/* 🔹 Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="card">
            <ExpensePieChart transactions={sampleTransactions} />
          </section>
          <section className="card">
            <MonthlyTrendsChart />
          </section>
        </div>

        {/* 🔹 Animated Extra Chart */}
        <section className="card">
          <AnimatedCharts data={pieData} />
        </section>

        {/* 🔹 Category Breakdown & Recent Transactions */}
        <section className="card">
          <CategoryBreakdown transactions={sampleTransactions} />
        </section>

        <section className="card">
          <RecentTransactions transactions={sampleTransactions} />
        </section>
      </main>
    </div>
  );
}
