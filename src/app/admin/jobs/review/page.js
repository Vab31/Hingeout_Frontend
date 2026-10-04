"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileCheck,
  CheckCircle,
  XCircle,
  Clock,
  ArrowLeft,
  Building2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { fetchReviewQueue, publishJob, rejectJob } from "@/lib/api";

export default function JobReviewQueuePage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQueue();
  }, []);

  const getCookie = (name) => {
    if (typeof document === "undefined") return "";
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return "";
  };

  const loadQueue = async () => {
    setLoading(true);
    const token = getCookie("authToken") || localStorage.getItem("token");
    try {
      const res = await fetchReviewQueue(token);
      if (res.success) {
        setJobs(res.data || []);
      }
    } catch (e) {}
    setLoading(false);
  };

  const handlePublish = async (jobId) => {
    const token = getCookie("authToken") || localStorage.getItem("token");
    const res = await publishJob(jobId, token);
    if (res.success) {
      loadQueue();
    }
  };

  const handleReject = async (jobId) => {
    const token = getCookie("authToken") || localStorage.getItem("token");
    const res = await rejectJob(jobId, token);
    if (res.success) {
      loadQueue();
    }
  };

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
          <FileCheck className="text-blue-400" /> Job Import Review Queue
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Review, edit, and approve unverified or draft jobs before they go live on the public site.
        </p>
      </div>

      <div className="max-w-7xl mx-auto bg-[#0c0c0e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        {loading ? (
          <div className="p-12 text-center text-gray-400">Loading review queue...</div>
        ) : jobs.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            🎉 All caught up! No draft or unverified jobs awaiting review.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-300">
              <thead className="bg-white/5 text-xs text-gray-400 uppercase tracking-wider">
                <tr>
                  <th className="p-4">Position & Company</th>
                  <th className="p-4">Source</th>
                  <th className="p-4">Score</th>
                  <th className="p-4">Fresher</th>
                  <th className="p-4">Created Date</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {jobs.map((j) => (
                  <tr key={j._id} className="hover:bg-white/[0.02]">
                    <td className="p-4">
                      <div className="font-bold text-white">{j.title}</div>
                      <div className="text-xs text-gray-400 flex items-center gap-1">
                        <Building2 size={12} /> {j.companyId?.name || "Company"} • {j.location}
                      </div>
                    </td>
                    <td className="p-4 font-mono text-xs text-gray-400">{j.sourceType}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-500/20 text-blue-300">
                        {j.relevanceScore}/100
                      </span>
                    </td>
                    <td className="p-4">
                      {j.isFresherFriendly ? (
                        <span className="px-2 py-0.5 rounded text-xs bg-green-500/20 text-green-400">Yes</span>
                      ) : (
                        <span className="text-xs text-gray-500">No</span>
                      )}
                    </td>
                    <td className="p-4 text-xs text-gray-400">
                      {new Date(j.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleReject(j._id)}
                        className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg text-xs font-bold"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handlePublish(j._id)}
                        className="px-4 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded-lg text-xs font-bold"
                      >
                        Publish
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
