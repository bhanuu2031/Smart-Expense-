import express from "express";
import * as ollama from "ollama"; // ✅ correct


const router = express.Router();

// Example: POST /api/ai/search
router.post("/search", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    // ✅ Call Ollama with llama3.2:3b
    const response = await ollama.chat({
      model: "llama3.2:3b",
      messages: [
        {
          role: "system",
          content:
            "You are a financial assistant. Answer user queries about their expenses in clear, concise language.",
        },
        {
          role: "user",
          content: query,
        },
      ],
    });

    // Ollama’s response is structured; extract latest message
    const answer =
      response?.message?.content || response?.messages?.[0]?.content || "No response";

    res.json({ answer });
  } catch (error) {
    console.error("AI Search Error:", error);
    res.status(500).json({ error: "Failed to process query" });
  }
});

export default router;
