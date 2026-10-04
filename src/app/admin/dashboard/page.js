"use client";

import Link from "next/link";
import {
  Globe,
  Send,
  Link as LinkIcon,
  FileCheck,
  BarChart3,
  Briefcase,
  Shield,
  ArrowUpRight,
} from "lucide-react";

export default function AdminDashboard() {
  const adminModules = [
    {
      title: "Job Sources Management",
      description: "Manage 50+ company career pages, crawl frequencies, health statuses and triggers.",
      href: "/admin/jobs/sources",
      icon: Globe,
      color: "from-blue-500/20 to-indigo-500/20",
      iconColor: "text-blue-400",
    },
    {
      title: "Manual Source URL Import",
      description: "Paste career page URLs to auto-extract, deduplicate, and validate application links.",
      href: "/admin/jobs/import",
      icon: LinkIcon,
      color: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
    },
    {
      title: "Telegram Job Import",
      description: "Paste raw Telegram posts to parse details with AI and publish in 1 click.",
      href: "/admin/jobs/telegram-import",
      icon: Send,
      color: "from-green-500/20 to-emerald-500/20",
      iconColor: "text-green-400",
    },
    {
      title: "Job Import Review Queue",
      description: "Review, edit, and approve unverified/draft jobs before public publishing.",
      href: "/admin/jobs/review",
      icon: FileCheck,
      color: "from-amber-500/20 to-orange-500/20",
      iconColor: "text-amber-400",
    },
    {
      title: "Platform Analytics & CTR",
      description: "Track total views, apply clicks, global CTR %, top companies, and source yields.",
      href: "/admin/jobs/analytics",
      icon: BarChart3,
      color: "from-cyan-500/20 to-blue-500/20",
      iconColor: "text-cyan-400",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 sm:p-12 font-sans">
      <div className="max-w-6xl mx-auto mb-10">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full w-fit mb-3 border border-blue-500/20">
          <Shield size={14} /> Admin Access Granted
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          HingOut Job Aggregation Control Center
        </h1>
        <p className="text-gray-400 text-base mt-2">
          Manage job sources, automated crawlers, AI ingestion pipelines, review queues, and apply tracking.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminModules.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link key={mod.title} href={mod.href}>
              <div className="h-full bg-[#0c0c0e] border border-white/10 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between group">
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mod.color} border border-white/10 flex items-center justify-center mb-4`}
                  >
                    <Icon size={24} className={mod.iconColor} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{mod.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform">
                  <span>Open Tool</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
