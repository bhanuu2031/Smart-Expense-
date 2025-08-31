export function classifyTransaction(description: string, amount: number) {
  const desc = description.toLowerCase();

  if (amount > 0 && (desc.includes("salary") || desc.includes("deposit"))) {
    return { category: "Income", confidence: 0.99 };
  }
  if (desc.includes("coffee") || desc.includes("restaurant") || desc.includes("food")) {
    return { category: "Food & Dining", confidence: 0.95 };
  }
  if (desc.includes("uber") || desc.includes("fuel") || desc.includes("gas")) {
    return { category: "Transportation", confidence: 0.93 };
  }
  if (desc.includes("amazon") || desc.includes("shopping") || desc.includes("walmart")) {
    return { category: "Shopping", confidence: 0.88 };
  }
  if (desc.includes("rent") || desc.includes("housing")) {
    return { category: "Housing", confidence: 0.99 };
  }
  return { category: "Other", confidence: 0.60 };
}
