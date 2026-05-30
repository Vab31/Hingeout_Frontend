"use client";
import { motion } from "framer-motion";
import { Users, Target, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/component/nav";
import Footer from "@/component/footer";

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="text-blue-500" size={24} />,
      title: "Skip the ATS Black Hole",
      description: "Traditional resume screeners drop highly capable applicants for missing arbitrary keywords. We deliver complete, application-ready talent directly to decision-makers.",
    },
    {
      icon: <Users className="text-purple-500" size={24} />,
      title: "Hand-Picked Alignment",
      description: "We don't believe in mass-applying. Our matching stack maps candidate capabilities into precise organizational profiles.",
    },
    {
      icon: <ShieldCheck className="text-amber-500" size={24} />,
      title: "Verified Networks Only",
      description: "Building trustworthy pipelines requires vetted positions and elite student profiles. No filler, no spam.",
    },
  ];

  return (
    <>
    <Navbar />
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden py-24 px-6">
      {/* Background ambient glows */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-600 rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 mb-6"
          >
            Bridging the Gap Between <br/>
            <span className="text-blue-500">Elite Talent & Real Positions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl leading-relaxed"
          >
            HingeOut was built because traditional hiring systems are fundamentally broken. We curate high-match packages and deliver them straight to your destination, keeping you entirely out of the sequence queue.
          </motion.p>
        </div>

        {/* Core Values / Pillar Sections */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx + 0.3 }}
              className="p-8 border border-white/10 bg-white/5 rounded-2xl backdrop-blur-sm"
            >
              <div className="mb-4 p-3 bg-white/5 rounded-xl inline-block">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="border border-white/10 bg-gradient-to-r from-blue-950/40 to-purple-950/40 p-12 rounded-3xl text-center relative overflow-hidden"
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-4 tracking-tight">Ready to bypass traditional applications?</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">Secure your path forward before the limited lifetime placement access closes completely.</p>
          <Link href="/register">
            <button className="px-6 py-3 bg-white text-black font-bold rounded-xl transition hover:scale-105 inline-flex items-center gap-2 cursor-pointer">
              Get Started Now <ArrowRight size={16} />
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
    <Footer />
    </>
  );
}