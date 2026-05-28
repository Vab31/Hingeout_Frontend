"use client";
import { motion } from "framer-motion";
import { Cpu, Handshake, Calendar, PhoneCall, Layers } from "lucide-react";

const features = [
  {
    title: "AI Pulse Screening",
    description: "Our AI doesn't just read keywords; it understands context, projects, and potential, matching you to the right role instantly.",
    icon: <Cpu className="text-blue-400" />,
    className: "md:col-span-2",
  },
  {
    title: "Direct Partnerships",
    description: "Skip the job boards. We partner with companies to bring you roles that aren't even listed publicly.",
    icon: <Handshake className="text-emerald-400" />,
    className: "md:col-span-1",
  },
  {
    title: "Automated Vetting",
    description: "We handle the initial screening calls, saving hours for HR and ensuring you get a fair shot.",
    icon: <PhoneCall className="text-purple-400" />,
    className: "md:col-span-1",
  },
  {
    title: "Smart Scheduling",
    description: "No more back-and-forth emails. We sync your calendar with the company’s interviewers automatically.",
    icon: <Calendar className="text-orange-400" />,
    className: "md:col-span-2",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-24 bg-[#050505] relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            The Ecosystem of <span className="text-blue-500">Fast-Track Hiring</span>
          </motion.h2>
          <p className="text-gray-500 max-w-xl">
            We've automated the friction out of the recruitment process for both students and companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl flex flex-col justify-between group ${feature.className}`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              
              <div className="mt-8 flex items-center text-sm font-medium text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <Layers size={14} className="ml-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Gradient Flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-10">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent top-0" />
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent bottom-0" />
      </div>
    </section>
  );
}