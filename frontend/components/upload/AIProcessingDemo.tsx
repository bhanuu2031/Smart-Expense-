import { BarChart3 } from "lucide-react";

export default function AIProcessingDemo({ progress }) {
  const steps = [
    "Parsing bank statement...",
    "Extracting transaction data...",
    "Analyzing merchant patterns...",
    "Applying ML classification...",
    "Calculating confidence scores...",
    "Organizing by categories..."
  ];
  const step = steps[Math.floor(progress / 20) % steps.length];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
        <div className="h-16 w-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
          <BarChart3 className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Processing</h3>
        <p className="text-gray-600 mb-4">{step}</p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
