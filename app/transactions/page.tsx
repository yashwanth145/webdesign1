"use client";
import { useEffect, useState } from "react";
import { getUserTransactions } from "@/lib/actions";
import { auth } from "@/lib/firebaseconfig";
import { onAuthStateChanged } from "firebase/auth";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const data = await getUserTransactions(currentUser.email);
        setTransactions(data);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Your Transactions</h1>
      <div className="space-y-4">
        {transactions.map((txn) => (
          <div
            key={txn.id} // ✅ use auto-increment ID
            className="p-4 border border-purple-500 rounded-lg"
          >
            <p><strong>Transaction ID:</strong> {txn.transaction_id}</p>
            <p>
              <strong>Type:</strong>{" "}
              {txn.transaction_type === "credit" ? "Credit" : "Debit"}
            </p>
            <p><strong>Amount:</strong> ${Number(txn.money).toFixed(2)}</p>
            <p><strong>From:</strong> {txn.sender}</p>
            <p><strong>To:</strong> {txn.receiver}</p>
            <p><strong>Date:</strong> {new Date(txn.date_time).toLocaleString()}</p>
            <p><strong>Status:</strong> {txn.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
