"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Globe,
  Plus,
  Play,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Trash2,
  RefreshCw,
  ArrowLeft,
  Building2,
} from "lucide-react";
import { fetchJobSources, createJobSource, triggerSourceCrawl } from "@/lib/api";

export default function SourcesManagementPage() {
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSource, setNewSource] = useState({
    name: "",
    companyId: "",
    type: "COMPANY_CAREER_PAGE",
    url: "",
    crawlFrequencyHours: 24,
    autoPublish: false,
  });

  useEffect(() => {
    loadSources();
  }, []);

  const getCookie = (name) => {
    if (typeof document === "undefined") return "";
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return "";
  };

  const loadSources = async () => {
    setLoading(true);
    const token = getCookie("authToken") || localStorage.getItem("token");
    try {
      const res = await fetchJobSources(token);
      if (res.success) {
        setSources(res.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch sources:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCrawlNow = async (sourceId) => {
    const token = getCookie("authToken") || localStorage.getItem("token");
    alert("Triggering crawl...");
    const res = await triggerSourceCrawl(sourceId, token);
    if (res.success) {
      alert(`Crawl completed! Found ${res.data?.jobsFound || 0} jobs.`);
      loadSources();
    } else {
      alert(`Crawl failed: ${res.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 sm:p-10 font-sans">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white mb-2"
          >
            <ArrowLeft size={14} /> Admin Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            <Globe className="text-blue-400" /> Job Sources Manager
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Configure, manage and trigger automated crawling for 50+ company career sources.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/admin/jobs/import">
            <button className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition-all">
              Manual URL Import
            </button>
          </Link>
          <Link href="/admin/jobs/telegram-import">
            <button className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition-all">
              Telegram Import
            </button>
          </Link>
        </div>
      </div>

      {/* Main Table */}
      <div className="max-w-7xl mx-auto bg-[#0c0c0e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="font-bold text-lg text-white">Active Ingestion Sources ({sources.length})</h3>
          <button
            onClick={loadSources}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all"
          >
            <RefreshCw size={16} />
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-400">Loading company sources...</div>
        ) : sources.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No company sources configured yet. Use Manual URL import or add sources to begin.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-300">
              <thead className="bg-white/5 text-xs text-gray-400 uppercase tracking-wider">
                <tr>
                  <th className="p-4">Source Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Frequency</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Last Crawl</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {sources.map((src) => (
                  <tr key={src._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 font-semibold text-white">
                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-blue-400 shrink-0" />
                        <div>
                          <div>{src.name}</div>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] text-gray-500 hover:underline line-clamp-1"
                          >
                            {src.url}
                          </a>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 font-mono">
                        {src.type}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400">Every {src.crawlFrequencyHours}h</td>
                    <td className="p-4">
                      {src.status === "HEALTHY" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-500/15 text-green-400 border border-green-500/30">
                          <CheckCircle size={12} /> Healthy
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/15 text-red-400 border border-red-500/30">
                          <XCircle size={12} /> {src.status}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-xs text-gray-400">
                      {src.lastCrawledAt ? new Date(src.lastCrawledAt).toLocaleString() : "Never"}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleCrawlNow(src._id)}
                        className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-1"
                      >
                        <Play size={12} /> Crawl Now
                      </button>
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
