"use client";
import Link from "next/link";
import { motion } from "framer-motion";
// 1. Remove Github, Linkedin, and Twitter from the lucide-react import
import { ArrowUpRight, Globe, MessageSquare, Code } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: "Early Access", href: "/register" },
      // { name: "AI Vetting Process", href: "#" },
      { name: "Corporate Partner", href: "/corporate" },
    ],
    Company: [
      { name: "About Us", href: "/about" },
      // { name: "Foundation Hub", href: "#" },
      { name: "Contact", href: "/contact" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  };

  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 relative z-10 overflow-hidden">
      {/* Subtle ambient blur light source */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[150px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-12 border-b border-white/5">
          
          {/* Brand & Description Column */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-xl font-black tracking-tighter text-white bg-gradient-to-r from-white to-blue-500 bg-clip-text text-transparent">
                HingeOut
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Bridging the gap between elite talent and real positions. Skip traditional applicant tracking systems and jump directly into the sequence.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-2">
              {[
                { icon: <Code size={18} />, href: "https://linkedin.com" },
                { icon: <Globe size={18} />, href: "#" },
                { icon: <MessageSquare size={18} />, href: "#" },
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, color: "#3b82f6" }}
                  className="text-gray-500 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href} passHref legacyBehavior>
                      <motion.a 
                        whileHover={{ x: 2, color: "#ffffff" }}
                        className="text-sm text-gray-400 transition-colors inline-flex items-center gap-1 group cursor-pointer"
                      >
                        {link.name}
                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                      </motion.a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {currentYear} HingeOut. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}