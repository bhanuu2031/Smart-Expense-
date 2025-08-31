"use client";
import { useState } from "react";

export default function AISearch() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = async () => {
    const res = await fetch("http://localhost:5000/api/ai/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    setAnswer(data.answer);
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-2">🤖 AI Search</h3>
      <div className="flex space-x-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. How much did I spend on Food in July?"
          className="flex-1 border rounded-lg p-2"
        />
        <button onClick={askAI} className="btn-primary">Ask</button>
      </div>
      {answer && <p className="mt-3 text-gray-800 dark:text-gray-200">💡 {answer}</p>}
    </div>
  );
}
