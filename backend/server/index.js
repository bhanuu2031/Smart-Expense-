import express from "express";
import cors from "cors";
import aiRoutes from "../routes/ai.js";

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Health Check route (for testing/demo)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend is running 🚀" });
});

// ✅ AI Routes
app.use("/api/ai", aiRoutes);

// ✅ Error handling middleware
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
