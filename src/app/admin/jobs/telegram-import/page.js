"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Send,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Building2,
  ExternalLink,
  Edit3,
} from "lucide-react";
import { importTelegramPost, createAdminJob } from "@/lib/api";

export default function TelegramImportPage() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Tech");
  const [loading, setLoading] = useState(false);
  const [extractedJob, setExtractedJob] = useState(null);
  const [editing, setEditing] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const getCookie = (name) => {
    if (typeof document === "undefined") return "";
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return "";
  };

  const handleExtract = async (e) => {
    e.preventDefault();
    if (!text.trim()) return alert("Please paste Telegram job post text.");

    setLoading(true);
    setExtractedJob(null);

    const token = getCookie("authToken") || localStorage.getItem("token");

    try {
      const res = await importTelegramPost({ text, category }, token);
      if (res.success && res.data) {
        setExtractedJob(res.data);
      } else {
        alert(res.message || "Failed to extract job from Telegram text.");
      }
    } catch (err) {
      alert("Extraction error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!extractedJob) return;
    setPublishing(true);
    const token = getCookie("authToken") || localStorage.getItem("token");

    try {
      const res = await createAdminJob(
        {
          companyId: extractedJob.companyId,
          title: extractedJob.title,
          description: extractedJob.description,
          shortDescription: extractedJob.shortDescription,
          location: extractedJob.location,
          country: extractedJob.country,
          experienceMin: extractedJob.experienceMin,
          experienceMax: extractedJob.experienceMax,
          employmentType: extractedJob.employmentType,
          workMode: extractedJob.workMode,
          salaryMin: extractedJob.salaryMin,
          salaryMax: extractedJob.salaryMax,
          salaryCurrency: extractedJob.salaryCurrency,
          category: extractedJob.category,
          skills: extractedJob.skills,
          sourceId: extractedJob.sourceId,
          sourceType: "TELEGRAM",
          originalUrl: extractedJob.originalUrl,
          canonicalUrl: extractedJob.canonicalUrl,
          isFresherFriendly: extractedJob.isFresherFriendly,
          status: "ACTIVE", // Publish directly
        },
        token
      );

      if (res.success) {
        alert("🎉 Job successfully published to HingOut platform!");
        setExtractedJob(null);
        setText("");
      } else {
        alert("Publish failed: " + res.message);
      }
    } catch (e) {
      alert("Error: " + e.message);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 sm:p-10 font-sans">
      <div className="max-w-4xl mx-auto mb-8">
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white mb-2"
        >
          <ArrowLeft size={14} /> Admin Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          <Send className="text-blue-400" /> Telegram Job Import
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Paste a raw job post copied from Telegram. AI will structure and normalize the job details for 1-click publishing.
        </p>
      </div>

      {/* Input Box */}
      <div className="max-w-4xl mx-auto bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 sm:p-8 mb-8 shadow-2xl">
        <form onSubmit={handleExtract} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Paste Telegram Message Content
            </label>
            <textarea
              rows={6}
              required
              placeholder="e.g. Company X is hiring Software Engineers. Location: Pune. Freshers eligible. Apply: https://..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-blue-500 leading-relaxed font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Extracting & Normalizing Job Information...
              </>
            ) : (
              <>
                <Sparkles size={16} /> Extract Job Information
              </>
            )}
          </button>
        </form>
      </div>

      {/* Extracted Preview Card */}
      {extractedJob && (
        <div className="max-w-4xl mx-auto bg-[#0c0c0e] border border-blue-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="text-green-400" /> Extracted Job Preview
            </h3>
            <span className="px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/30 rounded-full text-xs font-bold">
              Score: {extractedJob.relevanceScore}/100
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block mb-1">Company</span>
              <input
                type="text"
                value={extractedJob.companyName}
                onChange={(e) => setExtractedJob({ ...extractedJob, companyName: e.target.value })}
                className="w-full bg-transparent font-bold text-white focus:outline-none focus:border-b border-blue-500"
              />
            </div>

            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block mb-1">Position Title</span>
              <input
                type="text"
                value={extractedJob.title}
                onChange={(e) => setExtractedJob({ ...extractedJob, title: e.target.value })}
                className="w-full bg-transparent font-bold text-white focus:outline-none focus:border-b border-blue-500"
              />
            </div>

            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block mb-1">Location</span>
              <input
                type="text"
                value={extractedJob.location}
                onChange={(e) => setExtractedJob({ ...extractedJob, location: e.target.value })}
                className="w-full bg-transparent text-gray-200 focus:outline-none focus:border-b border-blue-500"
              />
            </div>

            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block mb-1">Apply URL</span>
              <input
                type="url"
                value={extractedJob.originalUrl}
                onChange={(e) => setExtractedJob({ ...extractedJob, originalUrl: e.target.value })}
                className="w-full bg-transparent text-blue-400 focus:outline-none focus:border-b border-blue-500 font-mono text-xs"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              onClick={() => setExtractedJob(null)}
              className="px-5 py-2.5 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-xl text-sm font-bold transition-all"
            >
              Reject
            </button>
            <button
              onClick={handlePublish}
              disabled={publishing}
              className="px-8 py-2.5 bg-green-600 hover:bg-green-500 text-white font-extrabold rounded-xl text-sm transition-all shadow-lg shadow-green-600/20"
            >
              {publishing ? "Publishing..." : "Approve & Publish"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
