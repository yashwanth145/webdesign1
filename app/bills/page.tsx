"use client";
import { useEffect, useState } from "react";
import { getUserBills } from "@/lib/actions";
import { auth } from "@/lib/firebaseconfig";
import { onAuthStateChanged } from "firebase/auth";

export default function Bills() {
  const [bills, setBills] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const data = await getUserBills(currentUser.email);
        setBills(data);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Your Bills</h1>
      <div className="space-y-4">
        {bills.map((bill) => (
          <div key={bill.id} className="p-4 border border-blue-500 rounded-lg">
            <p><strong>Bill:</strong> {bill.title}</p>
            <p><strong>Amount:</strong> ${bill.amount}</p>
            <p><strong>Due Date:</strong> {new Date(bill.due_date).toLocaleDateString()}</p>
            <p><strong>Status:</strong> {bill.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
