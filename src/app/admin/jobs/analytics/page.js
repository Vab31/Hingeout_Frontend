"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  BarChart3,
  Eye,
  MousePointerClick,
  TrendingUp,
  Briefcase,
  ArrowLeft,
  Building2,
  Globe,
} from "lucide-react";
import { fetchAdminAnalytics } from "@/lib/api";

export default function AnalyticsDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const getCookie = (name) => {
    if (typeof document === "undefined") return "";
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return "";
  };

  const loadAnalytics = async () => {
    setLoading(true);
    const token = getCookie("authToken") || localStorage.getItem("token");
    try {
      const res = await fetchAdminAnalytics(token);
      if (res.success) {
        setData(res);
      }
    } catch (e) {}
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] text-white p-10 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const summary = data?.summary || {};

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 sm:p-10 font-sans">
      <div className="max-w-7xl mx-auto mb-8">
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white mb-2"
        >
          <ArrowLeft size={14} /> Admin Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          <BarChart3 className="text-blue-400" /> Platform Job Analytics
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Monitor job views, apply clicks, global CTR %, company engagement, and source performance.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0c0c0e] border border-white/10 p-5 rounded-2xl">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase">Total Views</span>
            <Eye size={18} className="text-blue-400" />
          </div>
          <span className="text-3xl font-extrabold text-white">{summary.totalJobViews || 0}</span>
        </div>

        <div className="bg-[#0c0c0e] border border-white/10 p-5 rounded-2xl">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase">Apply Clicks</span>
            <MousePointerClick size={18} className="text-green-400" />
          </div>
          <span className="text-3xl font-extrabold text-green-400">{summary.totalApplyClicks || 0}</span>
        </div>

        <div className="bg-[#0c0c0e] border border-white/10 p-5 rounded-2xl">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase">Apply CTR</span>
            <TrendingUp size={18} className="text-purple-400" />
          </div>
          <span className="text-3xl font-extrabold text-purple-400">{summary.applyCtr || 0}%</span>
        </div>

        <div className="bg-[#0c0c0e] border border-white/10 p-5 rounded-2xl">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase">Active Jobs</span>
            <Briefcase size={18} className="text-amber-400" />
          </div>
          <span className="text-3xl font-extrabold text-amber-400">{summary.activeJobs || 0}</span>
        </div>
      </div>

      {/* Tables Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Company Analytics */}
        <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 shadow-2xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Building2 className="text-blue-400" size={18} /> Company Engagement Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-white/5 uppercase text-gray-400">
                <tr>
                  <th className="p-3">Company</th>
                  <th className="p-3">Jobs</th>
                  <th className="p-3">Views</th>
                  <th className="p-3">Clicks</th>
                  <th className="p-3 text-right">CTR %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(data?.companyAnalytics || []).map((c) => (
                  <tr key={c.companyId}>
                    <td className="p-3 font-bold text-white">{c.companyName}</td>
                    <td className="p-3">{c.jobCount}</td>
                    <td className="p-3">{c.views}</td>
                    <td className="p-3 text-green-400 font-bold">{c.clicks}</td>
                    <td className="p-3 text-right text-purple-400 font-mono font-bold">
                      {Number(c.ctr || 0).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Source Yield Analytics */}
        <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 shadow-2xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Globe className="text-blue-400" size={18} /> Ingestion Source Yield
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-white/5 uppercase text-gray-400">
                <tr>
                  <th className="p-3">Source Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Jobs Found</th>
                  <th className="p-3 text-right">Clicks Generated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(data?.sourceAnalytics || []).map((s) => (
                  <tr key={s.sourceId}>
                    <td className="p-3 font-bold text-white">{s.sourceName}</td>
                    <td className="p-3 font-mono">{s.type}</td>
                    <td className="p-3">{s.jobsFound}</td>
                    <td className="p-3 text-right text-green-400 font-bold">{s.clicksGenerated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Top User Referrers Leaderboard */}
      <div className="max-w-7xl mx-auto mt-8 bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="text-purple-400" size={18} /> User Referral Leaderboard (Candidate Traffic Driven by Promoters)
        </h3>
        {(!data?.referralAnalytics || data.referralAnalytics.length === 0) ? (
          <p className="text-xs text-gray-500 italic py-4">
            No referral links shared yet. Users can click "Share & Track" on any job detail page to generate their personal link!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-white/5 uppercase text-gray-400">
                <tr>
                  <th className="p-3">Referral Code / User ID</th>
                  <th className="p-3">Last Active Click</th>
                  <th className="p-3 text-right">Candidate Clicks Generated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.referralAnalytics.map((r) => (
                  <tr key={r._id}>
                    <td className="p-3 font-mono font-bold text-blue-400">{r.referralCode}</td>
                    <td className="p-3 text-gray-400">{new Date(r.lastClickAt).toLocaleString()}</td>
                    <td className="p-3 text-right font-extrabold text-green-400 text-sm">
                      {r.totalClicks} clicks
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
