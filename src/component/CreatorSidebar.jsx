"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Star,
  Share2,
  TrendingUp,
  Award,
  Trophy,
  BarChart3,
  DollarSign,
  Gift,
  FileText,
  User,
  CreditCard,
  Bell,
  LogOut,
  Sparkles,
} from "lucide-react";

export default function CreatorSidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { label: "Dashboard", href: "/creator/dashboard", icon: LayoutDashboard },
    { label: "Paid Jobs", href: "/jobs/artha", icon: Briefcase },
    { label: "Valuable Unpaid Jobs", href: "/creator/dashboard?tab=unpaid", icon: Star },
    { label: "Shared Links", href: "/creator/shared-links", icon: Share2 },
    { label: "Achievements", href: "/creator/dashboard?tab=achievements", icon: Award },
    { label: "Leaderboard", href: "/creator/dashboard?tab=leaderboard", icon: Trophy },
    { label: "Referral Program", href: "/creator/dashboard?tab=referral", icon: Gift },
    { label: "Caption Templates", href: "/creator/dashboard?tab=captions", icon: FileText },
  ];

  const accountItems = [
    { label: "Profile", href: "/creator/dashboard?editProfile=true", icon: User },
    { label: "Bank & KYC", href: "/creator/dashboard?tab=kyc", icon: CreditCard },
    { label: "Notifications", href: "/creator/dashboard?tab=notifications", icon: Bell },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const userName = user?.name || "Vaibhav Singh";
  const userHandle = user?.handle || `@${userName.toLowerCase().replace(/[^a-z0-9]/g, "") || "vaibhav"}`;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 min-h-screen text-slate-700 shadow-sm select-none">
      <div className="p-4 space-y-6">
        
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 px-2 pt-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-blue-500/20">
            H
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight leading-none flex items-center gap-1">
              HingeOut <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">CREATOR</span>
            </h2>
            <span className="text-[10px] text-slate-400 font-medium">Creator Partner Portal</span>
          </div>
        </div>

        {/* Main Menu */}
        <div className="space-y-1">
          <span className="block px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Menu
          </span>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-600 shadow-sm border border-blue-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={16} className={isActive ? "text-blue-600" : "text-slate-400"} />
                  <span>{item.label}</span>
                </div>
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
              </Link>
            );
          })}
        </div>

        {/* Account & Support */}
        <div className="space-y-1 pt-2 border-t border-slate-100">
          <span className="block px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Account & Support
          </span>
          {accountItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
              >
                <Icon size={16} className="text-slate-400" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* User Footer Bar */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
              {userName.charAt(0)}
            </div>
            <div className="truncate">
              <h4 className="text-xs font-bold text-slate-900 truncate leading-tight">{userName}</h4>
              <p className="text-[10px] text-slate-400 truncate">{userHandle}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
