// "use client";
// import { motion } from "framer-motion";
// import { ArrowRight, Zap, ShieldCheck, Globe } from "lucide-react";

// export default function HeroSection() {
//   return (
//     <div className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden">
//       {/* Futuristic Background Element */}
//       <div className="absolute top-0 left-0 w-full h-full opacity-20">
//         <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] animate-pulse" />
//         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px]" />
//       </div>

//       <div className="container mx-auto px-6 relative z-10 text-center">
//         {/* Animated Badge */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
//         >
//           <Zap size={16} className="text-yellow-400" />
//           <span className="text-sm text-gray-400 font-medium tracking-wide">Next-Gen Career Intelligence</span>
//         </motion.div>

//         {/* Main Heading */}
//         <motion.h1 
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//           className="text-6xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 mb-6 tracking-tighter"
//         >
//           HingedOut <br /> 
//           <span className="text-blue-500">Beyond the Resume.</span>
//         </motion.h1>

//         <motion.p 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.4 }}
//           className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10"
//         >
//           We don't just find jobs; we bridge the gap. AI-vetted candidates met with 
//           direct company partnerships. Skip the queue, start the interview.
//         </motion.p>

//         {/* Action Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <a href='/login'>
//           <motion.button 
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2"
//           >
//             Get Early Access <ArrowRight size={20} />
//           </motion.button>
//           </a>
//           <motion.button 
//             whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
//             className="px-8 py-4 border border-white/20 text-white font-medium rounded-xl backdrop-blur-sm"
//           >
//             For Corporate Partners
//           </motion.button>
//         </div>
//       </div>
//     </div>
//   );
// }


// "use client";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ArrowRight, Zap, Mail, Sparkles } from "lucide-react";

// export default function HeroSection() {
//   return (
//     <div className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden">
//       {/* Futuristic Background Element */}
//       <div className="absolute top-0 left-0 w-full h-full opacity-20">
//         <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] animate-pulse" />
//         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px]" />
//       </div>

//       <div className="container mx-auto px-6 relative z-10 text-center">
//         {/* Animated Badge */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
//         >
//           <Sparkles size={16} className="text-blue-400 animate-pulse" />
//           <span className="text-sm text-gray-400 font-medium tracking-wide">AI-Powered Student Career Co-Pilot</span>
//         </motion.div>

//         {/* Main Heading */}
//         <motion.h1 
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//           className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 mb-6 tracking-tighter leading-tight"
//         >
//           HingeOut <br /> 
//           <span className="text-blue-500">Your Inbox, Hand-Picked.</span>
//         </motion.h1>

//         {/* Subtitle / Description */}
//         <motion.p 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.4 }}
//           className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed"
//         >
//           Stop chasing applications. Our AI curates high-match career opportunities 
//           and drops personalized, application-ready packages straight to your student email. 
//           Wake up, look at your inbox, and choose your next interview.
//         </motion.p>

//         {/* Action Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//           <Link href='/register' passHref legacyBehavior>
//             <motion.button 
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer shadow-lg shadow-white/5"
//             >
//               Get Your First Match <Mail size={18} className="ml-1" />
//             </motion.button>
//           </Link>
          
//           {/* <motion.button 
//             whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
//             whileTap={{ scale: 0.98 }}
//             className="px-8 py-4 border border-white/20 text-white font-medium rounded-xl backdrop-blur-sm w-full sm:w-auto"
//           >
//             How the AI Works
//           </motion.button> */}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Mail, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden mt-4">
      {/* Futuristic Background Element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Animated Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md mb-8"
        >
          <Sparkles size={16} className="text-amber-400 animate-pulse" />
          <span className="text-sm text-amber-300 font-medium tracking-wide">Exclusive: Free for the First 100 Students</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 mb-6 tracking-tighter leading-tight"
        >
          HingeOut <br /> 
          <span className="text-blue-500">Your Inbox, Hand-Picked.</span>
        </motion.h1>

        {/* Subtitle / Description */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed"
        >
          Stop chasing endless applications. Our AI drops high-match, application-ready packages straight to your student email. 
          <span className="block mt-2 text-white font-semibold">
            Spots are filling fast claim 1 of 100 free lifetime slots today.
          </span>
        </motion.p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href='/register' passHref legacyBehavior>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer shadow-lg shadow-white/5"
            >
              Secure Your Free Slot <Zap size={18} className="ml-1 text-amber-500 fill-amber-500" />
            </motion.button>
          </Link>
          
          <motion.div 
            className="px-6 py-4 border border-white/10 text-gray-400 text-sm font-medium rounded-xl backdrop-blur-sm w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5"
          >
            <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            <span>Only a few slots remaining</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}