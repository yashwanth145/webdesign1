"use client";
import { useState } from "react";
import { auth } from "@/lib/firebaseconfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const router = useRouter();

  async function handleLogin() {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-purple-900 bg-cover bg-center"
      style={{ backgroundImage: "url('/bank-vault.jpg')" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="backdrop-blur-lg bg-black/50 border border-purple-500/50 p-8 rounded-2xl shadow-2xl w-[90%] max-w-md"
      >
        <h1 className="text-4xl font-extrabold text-center text-white mb-6 tracking-tight">
          Secure Banking Portal <span className="text-purple-400">🔒</span>
        </h1>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-red-400 text-sm mb-4 text-center"
          >
            {error}
          </motion.p>
        )}

        <motion.div
          className="relative mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Mail className="absolute top-3 left-3 text-purple-300" size={18} />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 w-full p-3 rounded-lg bg-gray-900/80 border border-purple-600/50 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"
          />
        </motion.div>

        <motion.div
          className="relative mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Lock className="absolute top-3 left-3 text-purple-300" size={18} />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 w-full p-3 rounded-lg bg-gray-900/80 border border-purple-600/50 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"
          />
        </motion.div>

        <motion.button
          onClick={handleLogin}
          whileHover={{ scale: 1.05, backgroundColor: "#9333ea" }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="w-full bg-purple-600 text-white font-semibold p-3 rounded-lg hover:bg-purple-700 transition shadow-lg"
        >
          Sign In
        </motion.button>
      </motion.div>
    </div>
  );
}