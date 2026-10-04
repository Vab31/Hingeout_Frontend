"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  Share2,
  Copy,
  Check,
  TrendingUp,
  DollarSign,
  MousePointer,
  Sparkles,
  ExternalLink,
  Flame,
  Shield,
  Star,
  Trophy,
  Calendar,
  Lock,
  Camera,
  MapPin,
  Users,
  Briefcase,
  ArrowUpRight,
  RefreshCw,
  Award,
  ChevronRight,
  Info,
  X,
  Gift,
  FileText,
} from "lucide-react";
import CreatorSidebar from "@/component/CreatorSidebar";

function DashboardContent() {
  const [stats, setStats] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  // Time filter state
  const [timeFilter, setTimeFilter] = useState("This Month");
  const [leaderboardTab, setLeaderboardTab] = useState("Today");

  // Edit Profile Modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState("");
  const [editFormData, setEditFormData] = useState({
    name: "",
    phone: "",
    linkedInUrl: "",
    telegramChannel: "",
    primaryPlatform: "LinkedIn",
    audienceSize: "10k - 50k",
  });

  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const API_URL = rawApiUrl.replace(/\/api\/?$/, "");
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

  useEffect(() => {
    const token = localStorage.getItem("token") || localStorage.getItem("authToken");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchDashboardData(token);

    if (typeof window !== "undefined" && window.location.search.includes("editProfile=true")) {
      setIsEditModalOpen(true);
    }
  }, [leaderboardTab]);

  const handleOpenEditModal = () => {
    setEditFormData({
      name: user?.name || stats?.profile?.name || "",
      phone: stats?.phone || "+91 9876543210",
      linkedInUrl: stats?.linkedInUrl || "",
      telegramChannel: stats?.telegramChannel || "",
      primaryPlatform: stats?.primaryPlatform || "LinkedIn",
      audienceSize: stats?.audienceSize || "10k - 50k",
    });
    setProfileSuccessMsg("");
    setIsEditModalOpen(true);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setProfileSuccessMsg("");
    try {
      const token = localStorage.getItem("token") || localStorage.getItem("authToken");
      const res = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editFormData),
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        setProfileSuccessMsg("Profile updated successfully!");
        if (token) fetchDashboardData(token);
        setTimeout(() => {
          setIsEditModalOpen(false);
          setProfileSuccessMsg("");
        }, 1200);
      }
    } catch (err) {
      console.error("Error saving profile:", err);
    } finally {
      setIsSavingProfile(false);
    }
  };

  const fetchDashboardData = async (token, tf = timeFilter, lTab = leaderboardTab) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/creator/stats?timeframe=${encodeURIComponent(tf)}&leaderboardTab=${encodeURIComponent(lTab)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStats(data.data);
        setUser(data.data.profile);
      }
    } catch (err) {
      console.error("Error fetching creator dashboard stats:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTimeframeChange = (tf) => {
    setTimeFilter(tf);
    const token = localStorage.getItem("token") || localStorage.getItem("authToken");
    if (token) fetchDashboardData(token, tf, leaderboardTab);
  };

  const handleLeaderboardTabChange = (tab) => {
    setLeaderboardTab(tab);
    const token = localStorage.getItem("token") || localStorage.getItem("authToken");
    if (token) fetchDashboardData(token, timeFilter, tab);
  };

  const handleCopyProfileLink = () => {
    const profileLink = `${SITE_URL}/creator/${user?.handle || "vaibhav"}`;
    navigator.clipboard.writeText(profileLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
        <CreatorSidebar user={user} />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto" />
            <p className="text-xs font-semibold text-slate-500">Loading Creator Suite...</p>
          </div>
        </main>
      </div>
    );
  }

  const profile = stats?.profile || {
    name: "Vaibhav Singh",
    handle: "@vaibhav",
    initials: "VS",
    tier: "Newbie",
    score: 29,
    badge: "Bronze",
    streak: 2,
    shields: 0,
    rewardPoints: 70,
    niche: "Career/Job Sharing",
    followers: "31,200 followers",
    activeJobs: 3,
    location: "Delhi, India",
  };

  const overview = stats?.overview || {
    totalEarned: 22.05,
    cpcBillableClicks: 24,
    nextPayout: {
      netPayable: 22.23,
      expectedOn: "November 17, 2026",
      percentReached: 1,
      threshold: 4275,
    },
    cpcClicksPaid: 24,
    cpaTrafficUnpaid: 0,
    cpaAppliesEarned: 0,
    qualityPercent: 100,
  };

  const leaderboard = stats?.leaderboard || [
    { rank: 1, name: "Manya Srivastava", handle: "@manyasrivastava", initials: "MS", badge: "⚡", streak: 39, clicksToday: 643, applied: 0, earnings: 662, avatarBg: "bg-purple-100 text-purple-700" },
    { rank: 2, name: "Minal Thakur", handle: "@minal", initials: "MT", badge: "🛡️", streak: 8, clicksToday: 195, applied: 0, earnings: 200, avatarBg: "bg-blue-100 text-blue-700" },
    { rank: 3, name: "Sangeeta Gupta (Shivani)", handle: "@shivani", initials: "SG", badge: "🏅", streak: 18, clicksToday: 183, applied: 0, earnings: 197, avatarBg: "bg-purple-100 text-purple-700" },
    { rank: 4, name: "Adarsh Pandey", handle: "@adarshpandey", initials: "AP", badge: "⚡", streak: 80, clicksToday: 164, applied: 2, earnings: 178, avatarBg: "bg-amber-100 text-amber-700" },
    { rank: 5, name: "Amrita Y.", handle: "@amrita", initials: "AY", badge: "⭐", streak: 56, clicksToday: 142, applied: 1, earnings: 154, avatarBg: "bg-pink-100 text-pink-700" },
    { rank: 6, name: "Rohan Sharma", handle: "@rohansharma", initials: "RS", badge: "🌱", streak: 14, clicksToday: 128, applied: 0, earnings: 139, avatarBg: "bg-emerald-100 text-emerald-700" },
    { rank: 7, name: "Priya Patel", handle: "@priyapatel", initials: "PP", badge: "⭐", streak: 22, clicksToday: 115, applied: 3, earnings: 125, avatarBg: "bg-indigo-100 text-indigo-700" },
    { rank: 8, name: "Ananya Verma", handle: "@ananya", initials: "AV", badge: "⚡", streak: 31, clicksToday: 98, applied: 0, earnings: 106, avatarBg: "bg-rose-100 text-rose-700" },
    { rank: 9, name: "Karan Malhotra", handle: "@karanm", initials: "KM", badge: "🛡️", streak: 19, clicksToday: 87, applied: 1, earnings: 94, avatarBg: "bg-sky-100 text-sky-700" },
    { rank: 10, name: "Sneha Roy", handle: "@sneharoy", initials: "SR", badge: "🏅", streak: 27, clicksToday: 76, applied: 0, earnings: 82, avatarBg: "bg-teal-100 text-teal-700" },
    { rank: 11, name: "Vikram Singh", handle: "@vikramsingh", initials: "VS", badge: "⚡", streak: 45, clicksToday: 68, applied: 2, earnings: 73, avatarBg: "bg-cyan-100 text-cyan-700" },
    { rank: 12, name: "Divya Nair", handle: "@divyanair", initials: "DN", badge: "⭐", streak: 12, clicksToday: 59, applied: 0, earnings: 64, avatarBg: "bg-violet-100 text-violet-700" },
    { rank: 13, name: "Rahul Mehta", handle: "@rahulmehta", initials: "RM", badge: "🌱", streak: 9, clicksToday: 51, applied: 1, earnings: 55, avatarBg: "bg-lime-100 text-lime-700" },
    { rank: 14, name: "Neha Gupta", handle: "@nehagupta", initials: "NG", badge: "🏅", streak: 16, clicksToday: 44, applied: 0, earnings: 48, avatarBg: "bg-fuchsia-100 text-fuchsia-700" },
    { rank: 15, name: profile.name, handle: profile.handle, initials: profile.initials, badge: "🌱", streak: profile.streak || 2, clicksToday: overview.cpcBillableClicks || 4, applied: 0, earnings: overview.totalEarned || 3, avatarBg: "bg-blue-100 text-blue-700" },
    { rank: 16, name: "Tanya Kapoor", handle: "@tanyak", initials: "TK", badge: "⭐", streak: 5, clicksToday: 32, applied: 0, earnings: 35, avatarBg: "bg-amber-100 text-amber-700" },
    { rank: 17, name: "Amitabh Joshi", handle: "@ajoshi", initials: "AJ", badge: "⚡", streak: 11, clicksToday: 28, applied: 0, earnings: 30, avatarBg: "bg-purple-100 text-purple-700" },
    { rank: 18, name: "Shreya Saxena", handle: "@shreyas", initials: "SS", badge: "🌱", streak: 4, clicksToday: 21, applied: 0, earnings: 23, avatarBg: "bg-emerald-100 text-emerald-700" },
    { rank: 19, name: "Deepak Kumar", handle: "@deepakk", initials: "DK", badge: "🛡️", streak: 7, clicksToday: 15, applied: 0, earnings: 16, avatarBg: "bg-indigo-100 text-indigo-700" },
    { rank: 20, name: "Pooja Agarwal", handle: "@poojaa", initials: "PA", badge: "⭐", streak: 3, clicksToday: 9, applied: 0, earnings: 10, avatarBg: "bg-rose-100 text-rose-700" },
  ];

  const payoutHistory = stats?.payoutHistory || [
    { month: "September 2026", status: "Pending", gross: 22.05, netPayable: 22.05, expectedOn: "Nov 17, 2026" },
    { month: "August 2026", status: "Pending", gross: 0.00, netPayable: 0.00, expectedOn: "Oct 17, 2026" },
    { month: "July 2026", status: "Pending", gross: 0.00, netPayable: 0.00, expectedOn: "Sep 17, 2026" },
    { month: "June 2026", status: "Pending", gross: 0.00, netPayable: 0.00, expectedOn: "Aug 17, 2026" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans select-none">
      {/* Sidebar */}
      <CreatorSidebar user={user} />

      {/* Main View Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-7xl mx-auto space-y-8">

        {activeTab === "leaderboard" ? (
          /* ── DEDICATED FULL TOP 20 LEADERBOARD VIEW ────────────────────── */
          <LeaderboardView
            leaderboard={leaderboard}
            user={profile}
            leaderboardTab={leaderboardTab}
            onTabChange={handleLeaderboardTabChange}
          />
        ) : (
          /* ── MAIN DASHBOARD OVERVIEW ──────────────────────────────────── */
          <>
            {/* Header Welcome Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Welcome back, {profile.name}!
                </h1>
                <p className="text-xs text-slate-400 font-medium mt-1">
                  Track your tracked links, CPC earnings, and top creator leaderboard ranks.
                </p>
              </div>

              {/* Timeframe Filter Tabs */}
              <div className="flex items-center gap-3">
                <div className="bg-slate-100 p-1 rounded-2xl flex items-center gap-1 text-xs font-bold text-slate-600">
                  {["Today", "This Week", "This Month", "Previous Month", "This Year", "All Time"].map((tf) => (
                    <button
                      key={tf}
                      onClick={() => handleTimeframeChange(tf)}
                      className={`px-3 py-1.5 rounded-xl transition ${
                        timeFilter === tf
                          ? "bg-white text-slate-900 shadow-sm border border-slate-200"
                          : "hover:text-slate-900"
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>

                {/* Find Jobs CTA Button */}
                <Link
                  href="/jobs/artha"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-md shadow-blue-500/20 flex items-center gap-2"
                >
                  Find Jobs to Share <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Auto Update Notice */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200/60 text-slate-700 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Stats last updated at <strong className="text-slate-900">10:34 am</strong> · Auto-updates every 60 minutes
            </div>

            {/* Top Creators Leaderboard Section */}
            <LeaderboardView
              leaderboard={leaderboard}
              user={profile}
              leaderboardTab={leaderboardTab}
              onTabChange={handleLeaderboardTabChange}
            />

            {/* 3. 2-Column Main Overview Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

              {/* Left Column (4 cols): Creator Profile & Streak Card */}
              <div className="lg:col-span-4 space-y-6">

                {/* Profile Card */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 font-extrabold text-xl flex items-center justify-center shadow-inner border border-blue-200">
                        {profile.initials}
                      </div>
                      <button
                        onClick={handleOpenEditModal}
                        title="Edit profile photo"
                        className="absolute bottom-0 right-0 p-1 bg-white border border-slate-200 rounded-full shadow text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Camera size={12} />
                      </button>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">{profile.name}</h3>
                      <p className="text-xs text-slate-400 font-medium">{profile.handle}</p>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold border border-emerald-200">
                        🌱 {profile.tier}
                      </span>
                    </div>
                  </div>

                  {/* Score Progress Gauge */}
                  <div className="flex items-center gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <div className="relative w-14 h-14 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-slate-200"
                          strokeWidth="3.5"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className="text-amber-600"
                          strokeDasharray="29, 100"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <span className="absolute text-sm font-black text-slate-900">29</span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Score</h4>
                      <span className="text-xs font-bold text-amber-700">Bronze Tier</span>
                    </div>
                  </div>

                  {/* Streaks & Shields */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                      <span className="text-xs font-bold text-slate-500 block">Streak</span>
                      <span className="text-base font-extrabold text-amber-600 font-mono mt-0.5 block flex items-center justify-center gap-1">
                        <Flame size={16} /> {profile.streak}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                      <span className="text-xs font-bold text-slate-500 block">Shields</span>
                      <span className="text-base font-extrabold text-blue-600 font-mono mt-0.5 block flex items-center justify-center gap-1">
                        <Shield size={16} /> {profile.shields}
                      </span>
                    </div>
                  </div>

                  {/* Reward Points */}
                  <div className="bg-amber-50/60 border border-amber-200/60 rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <Star size={16} className="text-amber-500 fill-amber-500" /> Reward Points
                    </div>
                    <span className="text-sm font-black text-amber-700 font-mono font-bold">
                      ⭐ {profile.rewardPoints}
                    </span>
                  </div>

                  {/* Niche & Location details */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600 font-medium">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Niche</span>
                      <span className="font-bold text-slate-900">{profile.niche}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Audience</span>
                      <span className="font-bold text-slate-900">{profile.followers}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Active Jobs</span>
                      <span className="font-bold text-slate-900">{profile.activeJobs} active jobs</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Location</span>
                      <span className="font-bold text-slate-900">{profile.location}</span>
                    </div>
                  </div>

                  {/* Social Profiles Row */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">Social Profiles</span>
                      <button onClick={handleOpenEditModal} className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer">
                        Manage
                      </button>
                    </div>
                    <span className="block text-[10px] text-slate-400 font-medium">
                      Solid = connected · Dashed = tap to add
                    </span>

                    <div className="flex items-center gap-2 pt-1">
                      <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-sm cursor-pointer" title="LinkedIn Connected">
                        in
                      </div>

                      <div className="w-8 h-8 rounded-xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-blue-400 hover:text-blue-500 flex items-center justify-center transition cursor-pointer" title="Add Telegram" onClick={handleOpenEditModal}>
                        <Send size={14} />
                      </div>

                      <div className="w-8 h-8 rounded-xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-emerald-400 hover:text-emerald-500 flex items-center justify-center transition cursor-pointer" title="Add WhatsApp" onClick={handleOpenEditModal}>
                        <MessageCircle size={14} />
                      </div>
                    </div>
                  </div>

                  {/* Action Links */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                    <button
                      onClick={handleCopyProfileLink}
                      className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedLink ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      {copiedLink ? "Profile Link Copied!" : "Copy profile link"}
                    </button>

                    <div className="flex items-center justify-between text-[11px] font-bold text-blue-600 px-1">
                      <a href={`${SITE_URL}/creator/${user?.handle || "vaibhav"}`} target="_blank" className="hover:underline flex items-center gap-1">
                        View public profile <ExternalLink size={12} />
                      </a>
                      <button onClick={handleOpenEditModal} className="hover:underline cursor-pointer">Edit profile</button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column (8 cols): Overview Grid & Earnings Table */}
              <div className="lg:col-span-8 space-y-6">

                {/* ── Overview Metrics Grid ──────────────────────────── */}
                <div className="space-y-4">
                  
                  {/* Top 3 Metric Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    {/* Total Earned */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-sm relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">Total Earned</span>
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm">
                          ₹
                        </div>
                      </div>
                      <div className="text-2xl font-black text-slate-900 font-mono">
                        ₹{overview.totalEarned.toFixed(2)}
                      </div>
                      <span className="block text-[11px] text-slate-400 font-medium">This month</span>
                    </div>

                    {/* CPC Billable Clicks */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-sm relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">CPC Billable Clicks</span>
                        <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                          ↗
                        </div>
                      </div>
                      <div className="text-2xl font-black text-slate-900 font-mono">
                        {overview.cpcBillableClicks}
                      </div>
                      <span className="block text-[11px] text-slate-400 font-medium truncate">
                        Paid per click · 0 CPA traffic (unpaid)
                      </span>
                    </div>

                    {/* Next Payout */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-sm relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">Next Payout</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm">
                          ₹
                        </div>
                      </div>
                      <div className="text-2xl font-black text-slate-900 font-mono">
                        ₹{overview.nextPayout.netPayable.toFixed(2)}
                      </div>
                      <span className="block text-[11px] text-slate-400 font-medium">
                        {overview.nextPayout.expectedOn}
                      </span>
                    </div>

                  </div>

                  {/* Sub-Metrics Row (4 Cards) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">CPC Clicks (paid)</span>
                      <span className="text-lg font-extrabold text-slate-900 font-mono mt-1 block">
                        {overview.cpcClicksPaid}
                      </span>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">CPA Traffic (unpaid)</span>
                      <span className="text-lg font-extrabold text-slate-900 font-mono mt-1 block">
                        {overview.cpaTrafficUnpaid}
                      </span>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">CPA Applies (earned)</span>
                      <span className="text-lg font-extrabold text-slate-900 font-mono mt-1 block">
                        {overview.cpaAppliesEarned}
                      </span>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Quality %</span>
                      <span className="text-lg font-extrabold text-emerald-600 font-mono mt-1 block">
                        {overview.qualityPercent}%
                      </span>
                    </div>
                  </div>

                </div>

                {/* ── 4. Next Payout Ledger Table ─────────────────────── */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">Next Payout</h3>
                      <p className="text-xs text-slate-400">Monthly breakdown and payout schedule</p>
                    </div>
                    <button
                      onClick={() => router.push("/creator/dashboard?tab=earnings")}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      View all earnings →
                    </button>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                          <th className="pb-3 pl-2">Month</th>
                          <th className="pb-3">Gross</th>
                          <th className="pb-3">Net payable</th>
                          <th className="pb-3 pr-2">Expected on</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {payoutHistory.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3 pl-2 font-bold text-slate-900">
                              {row.month}
                              <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3 font-mono font-medium text-slate-600">
                              ₹{row.gross.toFixed(2)}
                            </td>
                            <td className="py-3 font-mono font-bold text-emerald-600">
                              ₹{row.netPayable.toFixed(2)}
                            </td>
                            <td className="py-3 pr-2 text-slate-500 font-medium">
                              {row.expectedOn}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Payout Threshold Bar */}
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold">Payout Threshold</span>
                      <span className="font-bold text-slate-900 font-mono">
                        {overview.nextPayout.percentReached}% of ₹{overview.nextPayout.threshold?.toLocaleString()} threshold reached
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(1, Math.min(100, overview.nextPayout.percentReached))}%` }}
                      />
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </>
        )}

      </main>

      {/* ── Edit Creator Profile Modal ───────────────────────────── */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-black text-slate-900">Edit Creator Profile</h2>
                <p className="text-xs text-slate-400">Update your account information and social links</p>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Success Toast Notification */}
            {profileSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-2">
                <Check size={16} className="text-emerald-600" /> {profileSuccessMsg}
              </div>
            )}

            {/* Profile Form */}
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-semibold">
              
              <div>
                <label className="block text-slate-700 font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={editFormData.phone}
                  onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  placeholder="+91 9876543210"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={editFormData.linkedInUrl}
                  onChange={(e) => setEditFormData({ ...editFormData, linkedInUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Telegram Channel / Username</label>
                <input
                  type="text"
                  value={editFormData.telegramChannel}
                  onChange={(e) => setEditFormData({ ...editFormData, telegramChannel: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  placeholder="@yourchannel or https://t.me/channel"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Primary Platform</label>
                  <select
                    value={editFormData.primaryPlatform}
                    onChange={(e) => setEditFormData({ ...editFormData, primaryPlatform: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  >
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Telegram">Telegram</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="YouTube">YouTube</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Audience Size</label>
                  <select
                    value={editFormData.audienceSize}
                    onChange={(e) => setEditFormData({ ...editFormData, audienceSize: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  >
                    <option value="< 1k">&lt; 1k</option>
                    <option value="1k - 10k">1k - 10k</option>
                    <option value="10k - 50k">10k - 50k</option>
                    <option value="50k+">50k+</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-md shadow-blue-500/20 flex items-center gap-2"
                >
                  {isSavingProfile ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-b-transparent rounded-full animate-spin" /> Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}
    </div>
  );
}

// 🏆 FULL TOP 20 LEADERBOARD VIEW COMPONENT (Exact Match to Reference Screenshot)
function LeaderboardView({ leaderboard, user, leaderboardTab, onTabChange }) {
  const top1 = leaderboard[0] || { name: "Manya Srivastava", handle: "@manyasrivastava", initials: "MS", badge: "⚡", streak: 39, clicksToday: 643, earnings: 662 };
  const top2 = leaderboard[1] || { name: "Minal Thakur", handle: "@minal", initials: "MT", badge: "🛡️", streak: 8, clicksToday: 195, earnings: 200 };
  const top3 = leaderboard[2] || { name: "Sangeeta Gupta (Shivani)", handle: "@shivani", initials: "SG", badge: "🏅", streak: 18, clicksToday: 183, earnings: 197 };

  // Calculate user rank (default 15 if not found)
  const userRankItem = leaderboard.find((item) => item.handle === user?.handle || item.name === user?.name) || { rank: 15, clicksToday: 4, earnings: 3 };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* 1. Header & Timeframe Dropdown */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
            🏆 Leaderboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Top creators by genuine clicks — <span className="text-slate-700 font-bold">{leaderboardTab}</span>
          </p>
        </div>

        {/* Timeframe Select Dropdown matching image top-right */}
        <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
          <select
            value={leaderboardTab}
            onChange={(e) => onTabChange(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="Today">Today</option>
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
            <option value="Yearly">Yearly</option>
            <option value="All Time">All Time</option>
          </select>
        </div>
      </div>

      {/* 2. Personal Rank Banner matching light blue card in screenshot */}
      <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="text-3xl sm:text-4xl font-black text-indigo-950 font-mono">
            {userRankItem.rank || 15}
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500">
              Your rank · <span className="text-slate-700">{leaderboardTab}</span>
            </div>
            <div className="text-sm font-extrabold text-indigo-600 font-mono">
              {userRankItem.clicksToday || 4} clicks
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-sm font-extrabold text-emerald-600 font-mono block">
              ₹{userRankItem.earnings || 3} earned
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Keep sharing links to climb the board!
            </span>
          </div>
        </div>
      </div>

      {/* 3. Top 3 Podium Display (2nd | 1st | 3rd Column Layout matching screenshot) */}
      <div className="pt-6 pb-2">
        <div className="flex items-end justify-center gap-3 sm:gap-6 max-w-2xl mx-auto">
          
          {/* 2nd Place (Left) */}
          <div className="flex-1 flex flex-col items-center">
            {/* Rank 2 Avatar & Details */}
            <div className="flex flex-col items-center text-center space-y-1 mb-2">
              <div className="relative">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-blue-100 text-blue-700 font-extrabold text-base sm:text-lg flex items-center justify-center border-2 border-slate-300 shadow-md">
                  {top2.initials || "MT"}
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-slate-200 text-slate-800 text-[10px] font-black px-1.5 py-0.5 rounded-full border border-white shadow-sm flex items-center gap-0.5">
                  🥈 2
                </div>
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 line-clamp-1">{top2.name}</h3>
              <p className="text-[10px] text-slate-400 font-medium">{top2.handle}</p>
              <div className="text-xs text-slate-500 font-bold">{top2.badge || "🛡️"}</div>
              <div className="text-[11px] font-bold text-amber-600">🔥 {top2.streak} days</div>
              <div className="text-[11px] text-slate-500 font-medium">{top2.clicksToday} clicks</div>
              <div className="text-xs font-mono font-extrabold text-emerald-600">₹{top2.earnings}</div>
            </div>
            {/* Podium Block 2 */}
            <div className="w-full bg-slate-100/80 border border-slate-200/80 rounded-t-2xl h-24 sm:h-32 shadow-inner" />
          </div>

          {/* 1st Place (Center - Tallest) */}
          <div className="flex-1 flex flex-col items-center">
            {/* Rank 1 Avatar & Details */}
            <div className="flex flex-col items-center text-center space-y-1 mb-2">
              <div className="relative">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-purple-100 text-purple-700 font-extrabold text-lg sm:text-xl flex items-center justify-center border-2 border-amber-400 shadow-lg">
                  {top1.initials || "MS"}
                </div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded-full border border-white shadow-md flex items-center gap-0.5">
                  🥇 1
                </div>
              </div>
              <h3 className="text-xs sm:text-base font-extrabold text-slate-900 line-clamp-1">{top1.name}</h3>
              <p className="text-[10px] text-slate-400 font-medium">{top1.handle}</p>
              <div className="text-xs text-slate-500 font-bold">{top1.badge || "⚡"}</div>
              <div className="text-[11px] font-bold text-amber-600">🔥 {top1.streak} days</div>
              <div className="text-[11px] text-slate-500 font-medium">{top1.clicksToday} clicks</div>
              <div className="text-xs sm:text-sm font-mono font-extrabold text-emerald-600">₹{top1.earnings}</div>
            </div>
            {/* Podium Block 1 */}
            <div className="w-full bg-amber-50/80 border border-amber-300/80 rounded-t-2xl h-32 sm:h-44 shadow-inner" />
          </div>

          {/* 3rd Place (Right) */}
          <div className="flex-1 flex flex-col items-center">
            {/* Rank 3 Avatar & Details */}
            <div className="flex flex-col items-center text-center space-y-1 mb-2">
              <div className="relative">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-purple-100 text-purple-700 font-extrabold text-base sm:text-lg flex items-center justify-center border-2 border-amber-600 shadow-md">
                  {top3.initials || "SG"}
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-700 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border border-white shadow-sm flex items-center gap-0.5">
                  🥉 3
                </div>
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 line-clamp-1">{top3.name}</h3>
              <p className="text-[10px] text-slate-400 font-medium">{top3.handle}</p>
              <div className="text-xs text-slate-500 font-bold">{top3.badge || "🏅"}</div>
              <div className="text-[11px] font-bold text-amber-600">🔥 {top3.streak} days</div>
              <div className="text-[11px] text-slate-500 font-medium">{top3.clicksToday} clicks</div>
              <div className="text-xs font-mono font-extrabold text-emerald-600">₹{top3.earnings}</div>
            </div>
            {/* Podium Block 3 */}
            <div className="w-full bg-orange-50/80 border border-orange-200/80 rounded-t-2xl h-20 sm:h-28 shadow-inner" />
          </div>

        </div>
      </div>

      {/* 4. Top 20 Leaderboard Table */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="pb-3 pl-3">RANK</th>
                <th className="pb-3">CREATOR</th>
                <th className="pb-3 text-center">BADGE</th>
                <th className="pb-3 text-center">STREAK</th>
                <th className="pb-3 text-right">BILLABLE CLICKS</th>
                <th className="pb-3 text-center">APPLIED</th>
                <th className="pb-3 text-right pr-3">EARNINGS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaderboard.slice(0, 20).map((item, idx) => {
                const rankNum = item.rank || idx + 1;
                const isUser = item.handle === user?.handle || item.name === user?.name;

                return (
                  <tr
                    key={idx}
                    className={`transition-colors ${
                      isUser
                        ? "bg-blue-50/60 font-bold"
                        : "hover:bg-slate-50/80"
                    }`}
                  >
                    {/* Rank */}
                    <td className="py-3.5 pl-3 font-extrabold text-slate-900">
                      {rankNum === 1 ? (
                        <span className="text-base" title="Gold Medal">🥇</span>
                      ) : rankNum === 2 ? (
                        <span className="text-base" title="Silver Medal">🥈</span>
                      ) : rankNum === 3 ? (
                        <span className="text-base" title="Bronze Medal">🥉</span>
                      ) : (
                        <span className="text-slate-600 font-mono text-sm ml-1">{rankNum}</span>
                      )}
                    </td>

                    {/* Creator Info */}
                    <td className="py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${item.avatarBg || "bg-purple-100 text-purple-700"} font-extrabold text-xs flex items-center justify-center shrink-0 border border-slate-200`}>
                          {item.initials}
                        </div>
                        <div>
                          <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                            {item.name}
                            {isUser && (
                              <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded font-bold uppercase">
                                You
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400 font-medium">{item.handle}</div>
                        </div>
                      </div>
                    </td>

                    {/* Badge */}
                    <td className="py-3.5 text-center text-sm">
                      {item.badge || "🌱"}
                    </td>

                    {/* Streak */}
                    <td className="py-3.5 text-center">
                      <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full text-[11px] font-bold">
                        🔥 {item.streak} <span className="text-[10px] font-medium">days</span>
                      </span>
                    </td>

                    {/* Billable Clicks */}
                    <td className="py-3.5 text-right font-mono font-extrabold text-blue-600 text-sm">
                      ↖ {item.clicksToday || 0}
                    </td>

                    {/* Applied */}
                    <td className="py-3.5 text-center text-slate-400 font-medium">
                      {item.applied && item.applied > 0 ? item.applied : "—"}
                    </td>

                    {/* Earnings */}
                    <td className="py-3.5 text-right pr-3 font-mono font-extrabold text-emerald-600 text-sm">
                      ₹{item.earnings || Math.round((item.clicksToday || 0) * 1.84)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Helper icons
function Send(props) {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" {...props}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
  );
}

function MessageCircle(props) {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-5.46-4.45-9.92-9.91-9.92zm5.72 14c-.24.67-1.39 1.32-1.92 1.37-.53.05-1.22.25-3.95-.85-3.28-1.33-5.38-4.66-5.54-4.88-.16-.22-1.33-1.77-1.33-3.38 0-1.61.84-2.4 1.14-2.73.3-.33.66-.41.88-.41.22 0 .44 0 .63.01.2.01.47-.08.73.55.27.65.91 2.22.99 2.38.08.16.13.36.03.56-.1.2-.16.33-.31.5-.16.17-.33.38-.47.51-.15.14-.3.3-.13.6.17.3.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.36 1.45.3.15.47.13.65-.08.18-.2.77-.9 1-.1.22-.22.46-.18.77-.1.3.01 1.94.94 2.28 1.11.34.17.57.25.65.39.08.14.08.81-.16 1.48z" />
    </svg>
  );
}

export default function CreatorDashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs font-semibold text-slate-500">Loading Dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
