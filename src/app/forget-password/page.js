"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const API_URL = rawApiUrl.replace(/\/api\/?$/, "");

    try {
      const res = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok || data.success) {
        setIsSubmitted(true);
        setMessage(data.message || "If an account with that email exists, a reset link has been sent.");
      } else {
        // Handle express-validator errors or basic field errors
        if (data.errors && data.errors.length > 0) {
          alert(data.errors[0].message);
        } else {
          alert(data.message || "Something went wrong.");
        }
      }
    } catch (error) {
      console.error("Forgot password submission error:", error);
      alert("Network error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-slate-100"
      >
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Reset Password
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            {!isSubmitted 
              ? "Enter your email address and we'll send you a link to reset your password." 
              : "Check your email inbox!"}
          </p>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input 
                type="email" 
                placeholder="name@company.com" 
                required
                value={email}
                className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50/50 focus:bg-white" 
                onChange={e => setEmail(e.target.value)} 
              />
            </motion.div>

            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-semibold text-white shadow-lg transition-all ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
              }`}
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </motion.button>
          </form>
        ) : (
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center text-sm font-medium text-emerald-800"
          >
            {message}
          </motion.div>
        )}

        <div className="mt-6 text-center text-sm">
          <span 
            onClick={() => router.push("/login")} 
            className="text-indigo-600 font-medium cursor-pointer hover:underline"
          >
            Back to Login
          </span>
        </div>
      </motion.div>
    </div>
  );
}