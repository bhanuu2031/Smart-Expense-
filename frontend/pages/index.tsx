import Link from "next/link";
import { PieChart, Zap, ShieldCheck, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      <header className="flex justify-between items-center px-10 py-6">
        <h1 className="flex items-center space-x-2 text-2xl font-bold text-gray-800 dark:text-white">
          <PieChart className="h-6 w-6 text-blue-600" />
          <span>Smart Expense</span>
        </h1>
        <Link
          href="/auth"
          className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105"
        >
          Sign In
        </Link>
      </header>

      <main className="flex flex-col items-center justify-center flex-grow text-center px-6">
        <h2 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
          Smarter Expense Tracking with AI
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-10">
          Upload your bank statements, let AI categorize expenses, and visualize
          your finances with modern dashboards, insights, and budget alerts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 max-w-5xl">
          <div className="p-6 rounded-xl bg-white shadow-lg dark:bg-gray-800">
            <Zap className="h-8 w-8 text-yellow-500 mb-3" />
            <h3 className="text-lg font-semibold">AI Categorization</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Automatically categorize food, rent, shopping, and more.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white shadow-lg dark:bg-gray-800">
            <BarChart3 className="h-8 w-8 text-blue-500 mb-3" />
            <h3 className="text-lg font-semibold">Interactive Dashboards</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Visualize income, expenses, budgets, and insights in real-time.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white shadow-lg dark:bg-gray-800">
            <ShieldCheck className="h-8 w-8 text-green-500 mb-3" />
            <h3 className="text-lg font-semibold">Secure & Private</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Your financial data is protected and stays private.
            </p>
          </div>
        </div>

        <Link
          href="/auth"
          className="mt-12 px-8 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium hover:from-green-600 hover:to-emerald-700 transition transform hover:scale-105"
        >
          Get Started
        </Link>
      </main>

      <footer className="text-center py-6 text-gray-500 dark:text-gray-400 text-sm">
        © {new Date().getFullYear()} Smart Expense. All rights reserved.
      </footer>
    </div>
  );
}
