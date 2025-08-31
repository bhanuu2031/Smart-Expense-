import { Upload } from "lucide-react";
import { useRouter } from "next/router";
import { sampleTransactions } from "@/utils/sampleData";

export default function FileUpload() {
  const router = useRouter();

  const handleFile = (file: File) => {
    // Mock processing
    setTimeout(() => {
      console.log("Processed:", file.name);
      router.push("/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Upload Your Bank Statements</h2>
          <p className="text-gray-600">Supports CSV, Excel, or PDF (max 10MB)</p>
        </div>
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-400">
          <Upload className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Drop files here or click to upload</h3>
          <input
            type="file"
            accept=".csv,.xlsx,.xls,.pdf"
            onChange={(e) => {
              if (e.target.files?.[0]) handleFile(e.target.files[0]);
            }}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700"
          >
            Choose File
          </label>
        </div>
        <div className="mt-6 text-center">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Or try with sample data
          </button>
        </div>
      </div>
    </div>
  );
}
