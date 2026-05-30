"use client";
import { motion } from "framer-motion";
import { Building2, ArrowRight, ShieldCheck, Stars } from "lucide-react";
import React, { useState } from "react";
import Navbar from "@/component/nav";
import Footer from "@/component/footer";

export default function CorporatePage() {
  const [joined, setJoined] = useState(false);

  return (
    <>
    <Navbar/>
    <div className="relative min-h-screen bg-[#050505] text-white flex items-center justify-center py-24 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto max-w-3xl text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-mono mb-6 tracking-widest uppercase">
          <Building2 size={12} /> Corporate Portal Pipeline
        </div>

        {/* Header Heading */}
        <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 mb-6 tracking-tighter">
          Direct-to-Inbox <br />
          <span className="text-blue-500">Vetted Talent Pipelines</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Skip generic job board scraping and unvetted candidate spam. We are fine-tuning our enterprise engine to drop pre-packaged, top-tier student matches right into your recruiting workflows.
        </p>

        {/* Lead Form Box */}
        {/* <div className="max-w-md mx-auto border border-white/10 bg-white/5 p-8 rounded-2xl backdrop-blur-md">
          {joined ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
              <Stars className="text-amber-400 mx-auto mb-3 animate-bounce" size={24} />
              <p className="text-sm font-semibold text-white">Priority Waitlist Secured</p>
              <p className="text-xs text-gray-400 mt-1">Our enterprise relations manager will contact your talent organization directly.</p>
            </motion.div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setJoined(true); }} className="space-y-4">
              <p className="text-xs text-gray-400 text-left font-mono font-medium uppercase tracking-wider mb-2">Request Priority Early Pilot Access:</p>
              <input type="text" required placeholder="Company Name" className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition" />
              <input type="email" required placeholder="Work Email Address" className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition" />
              <button type="submit" className="w-full py-3 bg-white text-black font-bold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer transition hover:opacity-95">
                Join Corporate Waitlist <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div> */}

        <div className="flex gap-6 justify-center items-center mt-12 text-xs font-mono text-gray-500">
          <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-green-500" /> Secure Encryption</span>
          <span>•</span>
          <span>Launching Q3 2026</span>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}