"use client";
import { motion } from "framer-motion";
import { Send, Building2, UserCircle2 } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to get <span className="text-blue-500">HingedOut?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Whether you are a student looking for your dream role or a company 
            looking to automate your hiring pipeline, we are ready for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Student Side */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="p-10 rounded-[32px] bg-gradient-to-br from-blue-600/10 to-transparent border border-blue-500/20 backdrop-blur-md flex flex-col justify-between group"
          >
            <div>
              <UserCircle2 className="text-blue-500 w-12 h-12 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-white mb-4">For Students</h3>
              <p className="text-gray-400 mb-8">
                Upload your resume, let our AI vet your skills, and get direct 
                interviews with our partner companies. No more "Apply and Wait."
              </p>
            </div>
            <a href='/login'>
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all">
                Join Now <Send size={18} />
              </button>
            </a>
          </motion.div>

          {/* Company Side */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="p-10 rounded-[32px] bg-gradient-to-br from-purple-600/10 to-transparent border border-purple-500/20 backdrop-blur-md flex flex-col justify-between group"
          >
            <div>
              <Building2 className="text-purple-500 w-12 h-12 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-white mb-4">For Partners</h3>
              <p className="text-gray-400 mb-8">
                Reduce your Cost-Per-Hire by 80%. Access a pre-vetted pool of 
                candidates and let us handle the scheduling.
              </p>
            </div>
            <button className="w-full py-4 border border-purple-500/30 hover:bg-purple-500/10 text-purple-400 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all">
              Become a Partner <Building2 size={18} />
            </button>
          </motion.div>

        </div>

        {/* Footer Credits */}
        <div className="mt-24 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-600 text-sm">
            © 2026 HingedOut AI. Built with ❤️ for the student community.
          </p>
        </div>
      </div>

      {/* Final Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}