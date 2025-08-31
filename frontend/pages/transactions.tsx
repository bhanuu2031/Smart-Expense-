import Header from "@/components/layout/Header";
import TransactionsTable from "@/components/transactions/TransactionsTable";
import { sampleTransactions } from "@/utils/sampleData";
import { useState } from "react";
import TransactionEditModal from "@/components/transactions/TransactionEditModal";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState(sampleTransactions);
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={{ name: "Demo User" }} />
      <div className="max-w-7xl mx-auto p-6">
        <TransactionsTable
          transactions={transactions}
          onEdit={setSelected}
          onDelete={(id) => setTransactions(transactions.filter((t) => t.id !== id))}
        />
      </div>

      {selected && (
        <TransactionEditModal
          transaction={selected}
          onSave={(updated) => {
            setTransactions(transactions.map((t) => (t.id === updated.id ? updated : t)));
            setSelected(null);
          }}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
