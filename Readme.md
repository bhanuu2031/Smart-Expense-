💸 Smart Expense Categorizer (AI-Powered)

AI-driven web app that helps users upload bank statements, automatically categorize expenses, track budgets, and gain financial insights with an engaging modern UI.

✨ Features
🔐 User Authentication – Login/Signup with onboarding
📂 Bank Statement Uploads – Upload CSV, Excel, or PDF files
🤖 AI-Powered Categorization – Automatic expense classification using Ollama llama3.2:3b
📊 Interactive Dashboard – Real-time stats, pie charts, and trends
🌗 Dark Mode – Toggle between light and dark themes
🛠 Budget Planner – Set category-wise budget limits with alerts
💡 Smart Insights – AI-generated suggestions and spending highlights
🔍 AI Search – Natural language queries like “How much did I spend on Food in July?”
⚡ Animated Visuals – Smooth, modern charts with Framer Motion
📱 Mobile Responsive – Works seamlessly on desktop & mobile

🏗️ Tech Stack

Frontend
Next.js
(React + TypeScript)
Tailwind CSS
Recharts
Framer Motion
Lucide Icons

Backend
Express.js
Ollama
(llama3.2:3b for AI search & insights)
Node.js
Dev Tools
Nodemon, ESLint, CORS

📂 Project Structure
smart-expense-categorizer/
│
├── frontend/          # Next.js (React + Tailwind) app
│   ├── pages/         # Routes (login, dashboard, upload, transactions)
│   ├── components/    # Reusable UI components
│   ├── styles/        # Global TailwindCSS + custom styling
│   └── utils/         # Sample data & helpers
│
└── backend/           # Express.js + Ollama server
    ├── server/        # Main entry (index.js)
    ├── routes/        # API routes (ai.js, auth.js, etc.)
    └── package.json   # Backend dependencies

⚡ Installation & Setup
1️⃣ Clone repo
git clone https://github.com/your-username/smart-expense-categorizer.git
cd smart-expense-categorizer
2️⃣ Setup Backend
cd backend
npm install
npm run dev


Server runs on: http://localhost:5000
Ensure you have Ollama
installed locally and model pulled:
ollama pull llama3.2:3b
3️⃣ Setup Frontend
cd ../frontend
npm install
npm run dev
App runs on: http://localhost:3000

🎯 Usage
Sign up / log in
Upload your bank statement (CSV, Excel, or PDF)
View auto-categorized expenses on dashboard
Explore smart insights, trends, and AI search
Set budgets & receive alerts when overspending

👨‍💻 Contributors
Chitrabhanu Srivastava – Fullstack Developer
Aamya Pandey - Fullstack Developer