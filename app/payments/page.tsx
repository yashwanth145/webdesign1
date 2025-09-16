"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebaseconfig";
import { onAuthStateChanged } from "firebase/auth";
import { processPayment } from "@/lib/actions";

export default function Payments() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    transferer: "",
    recipient: "",
    accountNumber: "",
    amount: "",
    note: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setFormData((prev) => ({
          ...prev,
          transferer: currentUser.email,
        }));
      } else {
        router.push("/");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    try {
      const result = await processPayment({ ...formData, userEmail: user.email });
      setSuccess(result.message);
      setFormData({
        transferer: user.email,
        recipient: "",
        accountNumber: "",
        amount: "",
        note: "",
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Head>
        <title>BankEase - Make a Payment</title>
      </Head>
      <div className="bg-gradient-to-br from-black to-purple-900 min-h-screen flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-md w-full mx-auto px-4"
        >
          <h1 className="text-3xl font-bold text-white mb-6 text-center">
            Send Money
          </h1>
          <form
            onSubmit={handleSubmit}
            className="bg-black/50 backdrop-blur-lg border border-purple-500/50 rounded-lg p-6"
          >
            <input
              type="text"
              name="transferer"
              value={formData.transferer}
              className="w-full mb-4 px-3 py-2 bg-gray-900/80 text-white border border-purple-600/50 rounded-md"
              disabled
            />
            <input
              type="text"
              name="recipient"
              value={formData.recipient}
              onChange={handleChange}
              placeholder="Recipient Name"
              className="w-full mb-4 px-3 py-2 bg-gray-900/80 text-white border border-purple-600/50 rounded-md"
              required
            />
            <input
              type="text"
              name="accountNumber"
              value={formData.accountNumber}
              onChange={handleChange}
              placeholder="Account Number"
              className="w-full mb-4 px-3 py-2 bg-gray-900/80 text-white border border-purple-600/50 rounded-md"
              required
            />
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Amount ($)"
              step="0.01"
              className="w-full mb-4 px-3 py-2 bg-gray-900/80 text-white border border-purple-600/50 rounded-md"
              required
            />
            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Note (optional)"
              className="w-full mb-4 px-3 py-2 bg-gray-900/80 text-white border border-purple-600/50 rounded-md"
              rows="3"
            />
            {error && <p className="text-red-400 mb-4">{error}</p>}
            {success && <p className="text-green-400 mb-4">{success}</p>}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
            >
              Send Money
            </motion.button>
          </form>
        </motion.div>
      </div>
    </>
  );
}
