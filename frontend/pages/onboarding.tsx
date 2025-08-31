import { Upload } from "lucide-react";
import { BarChart3 } from "lucide-react";
import { useRouter } from "next/router";

export default function Onboarding() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Smart Expense Categorizer
          </h1>
          <p className="text-xl text-gray-600">
            Let's get your finances organized with AI-powered insights
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="text-center">
              <div className="h-16 w-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Upload Statements</h3>
              <p className="text-gray-600">
                Upload your bank statements in CSV, Excel, or PDF format
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Categorization</h3>
              <p className="text-gray-600">
                Our AI automatically categorizes your expenses with 95% accuracy
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => router.push("/upload")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 mr-4"
            >
              Get Started
            </button>
            <button
              onClick={() => router.push("/dashboard")}
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              View Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
