"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CreatorSidebar from "@/component/CreatorSidebar";
import {
  Link2,
  MousePointer,
  CheckCircle2,
  Copy,
  XCircle,
  Clock,
  Globe,
  Timer,
  TrendingUp,
  Sparkles,
  RefreshCw,
  ExternalLink,
  Check,
  MessageCircle,
} from "lucide-react";

export default function SharedLinksPage() {
  const [data, setData] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [timeframe, setTimeframe] = useState("This Month");
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const router = useRouter();
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const API_URL = rawApiUrl.replace(/\/api\/?$/, "");

  useEffect(() => {
    const token = localStorage.getItem("token") || localStorage.getItem("authToken");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchSharedLinksData(token, timeframe);
  }, [timeframe]);

  const fetchSharedLinksData = async (token, tf) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/creator/shared-links?timeframe=${encodeURIComponent(tf)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        setData(resData.data);
      }
    } catch (err) {
      console.error("Error fetching shared links data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyLink = (id, linkUrl) => {
    navigator.clipboard.writeText(linkUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const summary = data?.summary || {
    totalLinks: 37,
    billableClicks: 33,
    appliedCpa: 0,
    duplicate: 0,
    invalid: 1,
    expired: 0,
    foreign: 0,
    latent: 9,
    totalClicks: 43,
    activeLinks: 12,
  };

  const linksList = data?.links || [
    {
      id: "1",
      title: "Backend Developer Intern",
      companyName: "Ferri AI",
      status: "Archived",
      source: "• Direct",
      timeAgo: "• ~1d ago",
      shareUrl: "https://hingeout.com/api/v1/go/vaibhav/e541a9bd-405d-42a1-9d1e-ac1cd7e827cb",
      billableClicks: 11,
      appliedCount: 0,
      estRevenue: 13.24,
    },
    {
      id: "2",
      title: "Founder's Office Intern (Rs 45,000/month)",
      companyName: "Dharmik Life",
      status: "Archived",
      source: "• Direct",
      timeAgo: "• ~1d ago",
      shareUrl: "https://hingeout.com/api/v1/go/vaibhav/415804a8-c85a-4a31-88cf-f10fe0187347",
      billableClicks: 6,
      appliedCount: 0,
      estRevenue: 8.32,
    },
    {
      id: "3",
      title: "Internship - Content Writing",
      companyName: "Abhyaz",
      status: "Archived",
      source: "• Direct",
      timeAgo: "• ~2d ago",
      shareUrl: "https://hingeout.com/api/v1/go/vaibhav/99214b71-12cd-41ef-88d0-12ab99f84820",
      billableClicks: 5,
      appliedCount: 0,
      estRevenue: 6.93,
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 relative">
      {/* Left Sidebar */}
      <CreatorSidebar user={userProfile} />

      {/* Main Shared Links View */}
      <main className="flex-1 p-4 sm:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Shared Links
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Track all your job links — clicks, revenue, applications per platform
            </p>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-3">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
              <option value="Previous Month">Previous Month</option>
              <option value="This Year">This Year</option>
              <option value="All Time">All Time</option>
            </select>

            <button
              onClick={() => {
                const token = localStorage.getItem("token") || localStorage.getItem("authToken");
                if (token) fetchSharedLinksData(token, timeframe);
              }}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition shadow-sm flex items-center gap-1.5"
            >
              <RefreshCw size={14} className={isLoading ? "animate-spin text-blue-600" : "text-slate-500"} /> Refresh
            </button>
          </div>
        </div>

        {/* 10 Metrics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: TOTAL LINKS */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">TOTAL LINKS</span>
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Link2 size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.totalLinks}
            </div>
          </div>

          {/* Card 2: BILLABLE CLICKS */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">BILLABLE CLICKS</span>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <MousePointer size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.billableClicks}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">CPC earns</span>
          </div>

          {/* Card 3: APPLIED (CPA) */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">APPLIED (CPA)</span>
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <CheckCircle2 size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.appliedCpa}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">confirmed applies</span>
          </div>

          {/* Card 4: DUPLICATE */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">DUPLICATE</span>
              <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Copy size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.duplicate}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">same IP 10m</span>
          </div>

          {/* Card 5: INVALID */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">INVALID</span>
              <div className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                <XCircle size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.invalid}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">bot / fraud</span>
          </div>

          {/* Card 6: EXPIRED */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">EXPIRED</span>
              <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <Clock size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.expired}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">job expired</span>
          </div>

          {/* Card 7: FOREIGN */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">FOREIGN</span>
              <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Globe size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.foreign}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">outside India</span>
          </div>

          {/* Card 8: LATENT */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">LATENT</span>
              <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
                <Timer size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.latent}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">24h window</span>
          </div>

          {/* Card 9: TOTAL CLICKS */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">TOTAL CLICKS</span>
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <TrendingUp size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.totalClicks}
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">all types</span>
          </div>

          {/* Card 10: ACTIVE LINKS */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">ACTIVE LINKS</span>
              <div className="w-7 h-7 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center">
                <Sparkles size={16} />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">
              {summary.activeLinks}
            </div>
          </div>

        </div>

        {/* Shared Links List */}
        <div className="space-y-4">
          {linksList.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3 hover:shadow-md transition"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Left side: Job Title, Company, Link Subtext */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.status === "Archived"
                          ? "bg-amber-100/70 text-amber-800 border border-amber-200"
                          : "bg-emerald-100/70 text-emerald-800 border border-emerald-200"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-600">
                    {item.companyName}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 font-medium pt-1">
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-bold text-[10px]">
                      {item.source}
                    </span>
                    <span>{item.timeAgo}</span>
                    <span className="font-mono text-slate-400 truncate max-w-md">
                      {item.shareUrl}
                    </span>
                  </div>
                </div>

                {/* Right side: Stats & Buttons */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                  
                  {/* Billable Clicks */}
                  <div className="text-center">
                    <span className="text-sm font-black text-slate-900 font-mono block">
                      {item.billableClicks}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block">
                      BILLABLE CLICKS
                    </span>
                  </div>

                  {/* Applied */}
                  <div className="text-center">
                    <span className="text-sm font-black text-slate-900 font-mono block">
                      {item.appliedCount}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block">
                      APPLIED
                    </span>
                  </div>

                  {/* Est. Revenue */}
                  <div className="text-center">
                    <span className="text-sm font-black text-emerald-600 font-mono block">
                      ₹{Number(item.estRevenue).toFixed(2)}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block">
                      EST. REVENUE
                    </span>
                  </div>

                  {/* Copy Link Button */}
                  <button
                    onClick={() => handleCopyLink(item.id, item.shareUrl)}
                    className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check size={14} className="text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy Link
                      </>
                    )}
                  </button>

                  {/* Open Link Button */}
                  <a
                    href={item.shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <ExternalLink size={14} /> Open
                  </a>

                </div>

              </div>
            </div>
          ))}
        </div>

      </main>

      {/* Floating WhatsApp / Help Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 z-50"
        title="Contact Creator Support"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
