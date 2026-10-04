"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Link as LinkIcon,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Building2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { importSourceUrl, createAdminJob } from "@/lib/api";

export default function ManualUrlImportPage() {
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("Tech");
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [extractedJobs, setExtractedJobs] = useState([]);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [importing, setImporting] = useState(false);

  const getCookie = (name) => {
    if (typeof document === "undefined") return "";
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return "";
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url) return alert("Please enter a valid career URL.");

    setLoading(true);
    setSummary(null);
    setExtractedJobs([]);
    setSelectedIndices([]);

    const token = getCookie("authToken") || localStorage.getItem("token");

    try {
      const res = await importSourceUrl({ url, category, companyName }, token);
      if (res.success) {
        setSummary(res.summary);
        setExtractedJobs(res.data || []);
        // Select all valid non-duplicates by default
        const autoSelected = (res.data || [])
          .map((item, idx) => (!item.isDuplicate && item.isUrlValid ? idx : null))
          .filter((val) => val !== null);
        setSelectedIndices(autoSelected);
      } else {
        alert(res.message || "Failed to analyze source URL.");
      }
    } catch (err) {
      alert("Error analyzing URL: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleImportSelected = async () => {
    if (selectedIndices.length === 0) return alert("No jobs selected for import.");

    setImporting(true);
    const token = getCookie("authToken") || localStorage.getItem("token");
    let count = 0;

    for (const idx of selectedIndices) {
      const item = extractedJobs[idx];
      try {
        const res = await createAdminJob(
          {
            companyId: item.companyId,
            title: item.title,
            description: item.description,
            shortDescription: item.shortDescription,
            location: item.location,
            country: item.country,
            experienceMin: item.experienceMin,
            experienceMax: item.experienceMax,
            employmentType: item.employmentType,
            workMode: item.workMode,
            salaryMin: item.salaryMin,
            salaryMax: item.salaryMax,
            salaryCurrency: item.salaryCurrency,
            category: item.category,
            skills: item.skills,
            sourceId: item.sourceId,
            originalUrl: item.originalUrl,
            canonicalUrl: item.canonicalUrl,
            isFresherFriendly: item.isFresherFriendly,
            status: "DRAFT",
          },
          token
        );
        if (res.success) count++;
      } catch (e) {}
    }

    setImporting(false);
    alert(`Successfully imported ${count} jobs to Review Queue as DRAFT!`);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 sm:p-10 font-sans">
      <div className="max-w-5xl mx-auto mb-8">
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white mb-2"
        >
          <ArrowLeft size={14} /> Admin Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          <LinkIcon className="text-blue-400" /> Manual Source URL Import
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Analyze career portal pages, extract individual listings, deduplicate, and import normalized drafts.
        </p>
      </div>

      {/* Analyzer Form */}
      <div className="max-w-5xl mx-auto bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 sm:p-8 mb-8 shadow-2xl">
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Career Page / Source URL
              </label>
              <input
                type="url"
                required
                placeholder="https://company.com/careers"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Target Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
              >
                <option value="Tech">Tech / Software</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Design">Design / UX</option>
                <option value="Product">Product Management</option>
                <option value="Data & AI">Data & AI</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing Source & Running Deduplication...
              </>
            ) : (
              <>
                <Sparkles size={16} /> Analyze Source & Extract Jobs
              </>
            )}
          </button>
        </form>
      </div>

      {/* Discovery Summary Grid */}
      {summary && (
        <div className="max-w-5xl mx-auto mb-8 grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="bg-[#0c0c0e] border border-white/10 p-4 rounded-xl text-center">
            <span className="text-xs text-gray-500 block">Total Found</span>
            <span className="text-2xl font-extrabold text-white">{summary.jobsFound}</span>
          </div>
          <div className="bg-[#0c0c0e] border border-white/10 p-4 rounded-xl text-center">
            <span className="text-xs text-gray-500 block">Relevant (Score ≥ 60)</span>
            <span className="text-2xl font-extrabold text-blue-400">{summary.relevantCount}</span>
          </div>
          <div className="bg-[#0c0c0e] border border-white/10 p-4 rounded-xl text-center">
            <span className="text-xs text-gray-500 block">Fresher Friendly</span>
            <span className="text-2xl font-extrabold text-green-400">{summary.fresherCount}</span>
          </div>
          <div className="bg-[#0c0c0e] border border-white/10 p-4 rounded-xl text-center">
            <span className="text-xs text-gray-500 block">Duplicates</span>
            <span className="text-2xl font-extrabold text-amber-400">{summary.duplicatesCount}</span>
          </div>
          <div className="bg-[#0c0c0e] border border-white/10 p-4 rounded-xl text-center col-span-2 sm:col-span-1">
            <span className="text-xs text-gray-500 block">Failed Validation</span>
            <span className="text-2xl font-extrabold text-red-400">{summary.failedValidationCount}</span>
          </div>
        </div>
      )}

      {/* Extracted Jobs Preview List */}
      {extractedJobs.length > 0 && (
        <div className="max-w-5xl mx-auto bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
            <h3 className="text-lg font-bold text-white">Extracted Jobs Preview ({extractedJobs.length})</h3>
            <button
              onClick={handleImportSelected}
              disabled={importing || selectedIndices.length === 0}
              className="px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl text-sm transition-all disabled:opacity-40"
            >
              {importing ? "Importing..." : `Import Selected (${selectedIndices.length})`}
            </button>
          </div>

          <div className="space-y-4">
            {extractedJobs.map((item, idx) => (
              <div
                key={idx}
                className="bg-black/40 border border-white/10 rounded-xl p-5 flex items-start gap-4"
              >
                <input
                  type="checkbox"
                  checked={selectedIndices.includes(idx)}
                  onChange={(e) => {
                    if (e.target.checked) setSelectedIndices([...selectedIndices, idx]);
                    else setSelectedIndices(selectedIndices.filter((i) => i !== idx));
                  }}
                  className="mt-1 w-4 h-4 accent-blue-600 rounded"
                />

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-base font-bold text-white">{item.title}</h4>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300">
                      Score: {item.relevanceScore}/100
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mb-3">{item.companyName} • {item.location} • {item.employmentType}</p>

                  <div className="flex flex-wrap gap-2 text-xs">
                    {item.isFresherFriendly && (
                      <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-400 font-medium">
                        Fresher Friendly
                      </span>
                    )}
                    {item.isDuplicate && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-medium flex items-center gap-1">
                        <AlertTriangle size={12} /> Duplicate ({item.duplicateReason})
                      </span>
                    )}
                    {item.isUrlValid ? (
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 font-medium flex items-center gap-1">
                        <ShieldCheck size={12} /> URL Verified
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 font-medium">
                        URL Invalid
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
