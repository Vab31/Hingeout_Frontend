"use client";
import { motion } from "framer-motion";
import { FileText, Search, PhoneForwarded, CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Resume Ingestion",
    detail: "AI parses skillsets, projects, and intent.",
    icon: <FileText className="text-blue-400" />,
    color: "from-blue-500/20",
  },
  {
    title: "Direct Matching",
    detail: "Aligned with exclusive partner requirements.",
    icon: <Search className="text-emerald-400" />,
    color: "from-emerald-500/20",
  },
  {
    title: "AI Voice Vetting",
    detail: "Automated pre-screening to verify fit.",
    icon: <PhoneForwarded className="text-purple-400" />,
    color: "from-purple-500/20",
  },
  {
    title: "Direct Interview",
    detail: "Calendar synced. Company meets the best.",
    icon: <CheckCircle2 className="text-orange-400" />,
    color: "from-orange-500/20",
  },
];

export default function PipelineSection() {
  return (
    <section className="py-24 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              From <span className="text-blue-500">Document</span> to <br />
              <span className="text-purple-500">Dialogue</span> in hours.
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              We’ve replaced the "Black Hole" of job applications with a transparent, 
              automated pipeline. Your data doesn't just sit in a database; it moves.
            </p>
            
            <div className="space-y-6">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 p-2 rounded-lg bg-white/5 border border-white/10">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{step.title}</h4>
                    <p className="text-sm text-gray-500">{step.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Futuristic Visualization */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
            <div className="relative border border-white/10 bg-white/[0.03] backdrop-blur-3xl rounded-[40px] p-8 overflow-hidden">
              
              {/* Simulated UI Track */}
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <motion.div 
                    key={item}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3, 
                      delay: item * 1,
                      ease: "linear" 
                    }}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 opacity-50" />
                      <div className="h-2 w-24 bg-white/20 rounded" />
                    </div>
                    <div className="h-6 w-16 bg-blue-500/20 border border-blue-500/50 rounded-full flex items-center justify-center">
                      <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Matched</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Central Connection Graphic */}
              <div className="mt-12 flex justify-center">
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 border-2 border-dashed border-white/10 rounded-full flex items-center justify-center"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 bg-blue-600 rounded-full blur-2xl opacity-20 animate-pulse" />
                    <CheckCircle2 size={48} className="text-blue-500 relative z-10" />
                  </div>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Processing Partner Nodes...</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}