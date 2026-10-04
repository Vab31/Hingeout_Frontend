"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Share2, User, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("user");
      const token = localStorage.getItem("token") || localStorage.getItem("authToken");
      if (stored && token) {
        try {
          setUser(JSON.parse(stored));
        } catch (e) {
          setUser({ role: "student" });
        }
      }
    }
  }, []);

  return (
    <nav className="w-full bg-[#050505]/85 backdrop-blur-md border-b border-white/5 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between h-20 items-center">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center">
            <motion.span 
              whileHover={{ scale: 1.02 }}
              className="text-2xl font-black tracking-tighter text-white bg-gradient-to-r from-white via-white to-blue-500 bg-clip-text text-transparent"
            >
              HingeOut AI
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">
            <Link href="/jobs">
              <motion.button
                whileHover={{ textShadow: "0px 0px 8px rgba(255,255,255,0.5)", color: "#ffffff" }}
                className="px-3.5 py-2 text-sm font-semibold text-blue-400 hover:text-white transition-colors cursor-pointer"
              >
                Find Jobs
              </motion.button>
            </Link>

            <Link href="/jobs/artha">
              <motion.button
                whileHover={{ textShadow: "0px 0px 8px rgba(255,255,255,0.5)", color: "#ffffff" }}
                className="px-3.5 py-2 text-sm font-semibold text-sky-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
              >
                <Sparkles size={14} /> Creator Paid Jobs
              </motion.button>
            </Link>

            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="px-3.5 py-2 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 size={15} /> Join as Creator
              </motion.button>
            </Link>

            {user ? (
              <Link href={user.role === "creator" ? "/creator/dashboard" : user.role === "admin" ? "/admin/dashboard" : "/jobs"}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 text-xs font-bold text-white bg-white/10 hover:bg-white/20 rounded-xl border border-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <User size={14} /> My Dashboard
                </motion.button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <motion.button
                    whileHover={{ textShadow: "0px 0px 8px rgba(255,255,255,0.5)", color: "#ffffff" }}
                    className="px-3.5 py-2 text-sm font-medium text-gray-400 transition-colors cursor-pointer"
                  >
                    Sign In
                  </motion.button>
                </Link>

                <Link href="/register">
                  <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)" }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 text-xs font-bold text-black bg-white rounded-xl shadow-lg transition-all flex items-center gap-1 cursor-pointer"
                  >
                    Sign Up
                    <ArrowUpRight size={15} />
                  </motion.button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white transition-colors p-2 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full bg-[#050505] border-b border-white/5 absolute top-20 left-0 overflow-hidden z-40"
          >
            <div className="px-6 pt-4 pb-8 space-y-4 flex flex-col">
              <Link href="/jobs" onClick={() => setIsOpen(false)}>
                <button className="w-full text-left py-2.5 text-sm font-medium text-blue-400 hover:text-white transition-colors">
                  Find Jobs
                </button>
              </Link>
              <Link href="/creator/dashboard" onClick={() => setIsOpen(false)}>
                <button className="w-full text-left py-2.5 text-sm font-medium text-purple-400 hover:text-white transition-colors flex items-center gap-2">
                  <Share2 size={16} /> Creator Dashboard
                </button>
              </Link>
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <button className="w-full text-left py-2.5 text-sm font-medium text-gray-400 hover:text-white border-b border-white/5 transition-colors">
                  Sign In
                </button>
              </Link>
              <Link href="/register" onClick={() => setIsOpen(false)}>
                <button className="w-full text-center py-3 text-sm font-bold text-black bg-white rounded-xl transition-all">
                  Create Account
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}