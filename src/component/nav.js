"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[#050505]/60 backdrop-blur-md border-b border-white/5 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between h-20 items-center">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center">
            <motion.span 
              whileHover={{ scale: 1.02 }}
              className="text-2xl font-black tracking-tighter text-white bg-gradient-to-r from-white via-white to-blue-500 bg-clip-text text-transparent"
            >
              HingedOut AI
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/login">
              <motion.button
                whileHover={{ textShadow: "0px 0px 8px rgba(255,255,255,0.5)", color: "#ffffff" }}
                className="px-4 py-2 text-sm font-medium text-gray-400 transition-colors"
              >
                Sign In
              </motion.button>
            </Link>

            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)" }}
                whileTap={{ scale: 0.98 }}
                className="px-5 py-2.5 text-sm font-bold text-black bg-white/90 rounded-xl shadow-lg shadow-blue-500/10 transition-all flex items-center gap-1.5"
              >
                Create Account
                <ArrowUpRight size={16} className="text-black" />
              </motion.button>
            </Link>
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
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <button className="w-full text-left py-3 text-base font-medium text-gray-400 hover:text-white border-b border-white/5 transition-colors">
                  Sign In
                </button>
              </Link>
              <Link href="/register" onClick={() => setIsOpen(false)}>
                <button className="w-full text-center py-3 text-base font-bold text-black bg-white rounded-xl transition-all shadow-md shadow-blue-500/5">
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